"use client";

import { useId, useState } from "react";
import {
  CASCADE_VIEW, OUTAGE_START_HOUR, SERVICES, STATE_LABELS, cascadeDefaults, run,
  type CascadeNodeDef, type CascadeParams, type CascadeTimelinePoint, type NodeState,
} from "@/lib/simulations/infrastructure-cascade";
import {
  ChartFigure, Interpretation, NumberControl, SeriesTable, SimLayout, SimLineChart, Stat, StatGrid, fmt, useModel,
} from "./shared";

const SERVICE_LABELS: Record<(typeof SERVICES)[number], string> = {
  grid: "Grid power", water: "Water utility", telecom: "Telecom network", transport: "Transport network",
  cloud: "Cloud / EHR hosting", depot: "Supplier depot",
};

/** State is shown by text label, border style and a glyph as well as colour. */
const STATE_STYLE: Record<NodeState, { fill: string; stroke: string; dash?: string; width: number; glyph: string }> = {
  0: { fill: "var(--green-soft)", stroke: "var(--green)", width: 1.5, glyph: "●" },
  1: { fill: "var(--amber-soft)", stroke: "var(--amber)", dash: "6 3", width: 2, glyph: "▲" },
  2: { fill: "var(--rose-soft)", stroke: "var(--rose)", width: 3.5, glyph: "✕" },
};

const size = (nd: CascadeNodeDef) => (nd.kind === "generator" ? { w: 96, h: 34 } : nd.kind === "hospital" ? { w: 122, h: 44 } : { w: 136, h: 42 });

export default function InfrastructureCascadeSim() {
  const [params, setParams] = useState<CascadeParams>(cascadeDefaults);
  const [viewHour, setViewHour] = useState<number | null>(null); // null = hour of peak impact
  const { result, error } = useModel(run, params, cascadeDefaults);
  const { nodes, states, timeline, outcomes, summary: s } = result;
  const selectId = useId();
  const hourId = useId();

  const update = (patch: Partial<CascadeParams>) => { setParams((prev) => ({ ...prev, ...patch })); setViewHour(null); };
  const reset = () => { setParams(cascadeDefaults); setViewHour(null); };

  const defaultHour = s.peakImpactHour ?? OUTAGE_START_HOUR + 1;
  const hour = Math.min(viewHour ?? defaultHour, s.horizonHours - 1);
  const row = states[hour];
  const index = new Map(nodes.map((nd, i) => [nd.id, i]));
  const outageEnd = OUTAGE_START_HOUR + params.outageHours;
  const counts = [0, 1, 2].map((st) => row.filter((x) => x === st).length);
  const recovery = s.timeToFullRecoveryHours === null ? "Not within horizon" : `${s.timeToFullRecoveryHours} h`;
  const hospitalsHit = outcomes.filter((o) => o.kind === "hospital" && o.worstState !== 0);

  return (
    <SimLayout title="Healthcare infrastructure cascade" onReset={reset} error={error}
      controls={
        <>
          <div>
            <label htmlFor={selectId} className="text-sm font-medium text-fg">Service to interrupt</label>
            <select id={selectId} className="input mt-1 w-full" value={params.target} onChange={(e) => update({ target: e.target.value as CascadeParams["target"] })}>
              {SERVICES.map((id) => <option key={id} value={id}>{SERVICE_LABELS[id]}</option>)}
            </select>
          </div>
          <NumberControl label="Outage duration" min={1} max={168} step={1} unit="hours" value={params.outageHours} onChange={(v) => update({ outageHours: v })} />
          <NumberControl label="Redundancy level" min={0} max={48} step={1} unit="hours" value={params.redundancyHours} onChange={(v) => update({ redundancyHours: v })} help="Local backup coverage each node has for unmet dependencies." />
          <NumberControl label="Generator fuel" min={1} max={96} step={1} unit="hours" value={params.fuelHours} onChange={(v) => update({ fuelHours: v })} help="Reference fuel; hospitals hold 0.25× to 1.5× this." />
          <NumberControl label="Recovery delay" min={1} max={24} step={1} unit="hours" value={params.recoveryDelayHours} onChange={(v) => update({ recoveryDelayHours: v })} help="Restart time after dependencies return (lower = faster recovery)." />
        </>
      }>
      <StatGrid>
        <Stat label="Peak impact" value={`${fmt(s.peakImpactPct, 0)}%`} hint={s.peakImpactHour !== null && s.peakImpactPct > 0 ? `Hospital capacity lost, first at hour ${s.peakImpactHour}` : "No hospital capacity lost"} />
        <Stat label="Time to full recovery" value={recovery} hint="From outage start until all nodes operate" />
        <Stat label="Area under degraded curve" value={`${fmt(s.areaUnderDegradedCurve, 1)}`} hint="Hospital-hours of capacity lost" />
        <Stat label="Nodes affected" value={`${s.nodesAffected} of ${nodes.length}`} hint={`${s.hospitalsAffected} of 4 hospitals`} />
      </StatGrid>

      <section className="card" aria-label="Dependency graph">
        <h2 className="h3">Dependency graph at hour {hour}</h2>
        <div className="mt-2">
          <label htmlFor={hourId} className="text-sm font-medium text-fg">Hour shown: <span className="font-mono">{hour}</span> <span className="text-muted">(outage runs from hour {OUTAGE_START_HOUR} to {outageEnd})</span></label>
          <input id={hourId} type="range" className="mt-1 w-full accent-[var(--accent)]" min={0} max={s.horizonHours - 1} step={1} value={hour}
            aria-valuetext={`Hour ${hour}`} onChange={(e) => setViewHour(Number(e.target.value))} />
        </div>
        <p className="mt-1 text-sm text-muted" aria-live="polite">
          At hour {hour}: {counts[0]} operating, {counts[1]} degraded, {counts[2]} down.
        </p>
        <svg viewBox={`0 0 ${CASCADE_VIEW.width} ${CASCADE_VIEW.height}`} className="diagram mt-2 h-auto w-full" role="img"
          aria-label={`Dependency graph at hour ${hour}. ${nodes.map((nd, i) => `${nd.label}: ${STATE_LABELS[row[i]]}`).join("; ")}.`}>
          <defs>
            <marker id="cascade-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--muted)" />
            </marker>
          </defs>
          <g aria-hidden>
            {nodes.flatMap((nd) => nd.deps.flatMap((d) => d.anyOf.map((from) => {
              const a = nodes[index.get(from) as number];
              const sa = size(a), sb = size(nd);
              const failed = row[index.get(from) as number] !== 0;
              return (
                <line key={`${from}-${nd.id}`} x1={a.x} y1={a.y + sa.h / 2} x2={nd.x} y2={nd.y - sb.h / 2 - 2}
                  stroke={failed ? "var(--fg)" : "var(--muted)"} strokeOpacity={failed ? 0.8 : 0.35} strokeWidth={failed ? 1.6 : 1}
                  strokeDasharray={d.severity === "degraded" ? "4 3" : undefined} markerEnd="url(#cascade-arrow)" />
              );
            })))}
          </g>
          {nodes.map((nd, i) => {
            const st = STATE_STYLE[row[i]];
            const { w, h } = size(nd);
            const isTarget = nd.id === params.target;
            return (
              <g key={nd.id}>
                <rect x={nd.x - w / 2} y={nd.y - h / 2} width={w} height={h} rx={nd.kind === "hospital" ? 4 : 10}
                  fill={st.fill} stroke={st.stroke} strokeWidth={st.width} strokeDasharray={st.dash} />
                <text x={nd.x} y={nd.y - 3} textAnchor="middle" fontSize={nd.kind === "generator" ? 10.5 : 12} fontWeight={600}>{nd.label}{isTarget ? " ⚡" : ""}</text>
                <text x={nd.x} y={nd.y + 11} textAnchor="middle" fontSize={10.5}>{st.glyph} {STATE_LABELS[row[i]]}</text>
              </g>
            );
          })}
        </svg>
        <p className="text-xs text-muted">
          Arrows point from a service to the nodes that depend on it. Solid arrows: losing the service takes the dependent node Down; dashed arrows: it Degrades the node.
          ⚡ marks the interrupted service. Synthetic graph — no real facilities, networks or vulnerabilities.
        </p>
      </section>

      <Interpretation>
        <p>
          Interrupting <strong>{SERVICE_LABELS[params.target]}</strong> for {params.outageHours} hours affected {s.nodesAffected} of {nodes.length} nodes.{" "}
          {s.hospitalsAffected === 0
            ? "No hospital lost capacity: local backup outlasted the disruption."
            : `Hospitals first lost capacity at hour ${s.firstHospitalImpactHour}, ${(s.firstHospitalImpactHour ?? 0) - OUTAGE_START_HOUR} hours after the outage began — the delay is the backup (generator fuel and ${params.redundancyHours} h of local redundancy) running out.`}
        </p>
        {hospitalsHit.length > 0 && (
          <p>
            Worst states: {hospitalsHit.map((o) => `${o.label} ${STATE_LABELS[o.worstState]} (${o.hoursImpaired} h impaired)`).join("; ")}.
            Differences come from each hospital&apos;s generator fuel and whether it depends on hosted records.
          </p>
        )}
        <p>
          {s.timeToFullRecoveryHours === null
            ? "The system had not fully recovered by the end of the simulated horizon."
            : `Full recovery took ${s.timeToFullRecoveryHours} hours from the start of a ${params.outageHours}-hour outage: nodes restart in dependency order, each adding the ${params.recoveryDelayHours}-hour recovery delay.`}{" "}
          Total loss was {fmt(s.areaUnderDegradedCurve, 1)} hospital-hours. Raising redundancy delays or prevents failures; shortening the recovery delay shrinks the tail.
        </p>
      </Interpretation>

      <ChartFigure title="Operational capacity over time"
        summary={`Mean hospital capacity fell to ${fmt(100 - s.peakImpactPct, 0)}% at its lowest; ${recovery === "Not within horizon" ? "the system did not fully recover within the horizon" : `all nodes were operating again ${recovery.replace(" h", " hours")} after the outage began`}.`}>
        <SimLineChart data={timeline} xKey="hour" xLabel="Hour" yLabel="Capacity (%)" yDomain={[0, 100]} height={280}
          valueFormatter={(v) => `${fmt(v, 0)}%`}
          referenceAreas={[{ x1: OUTAGE_START_HOUR, x2: Math.min(outageEnd, s.horizonHours - 1), label: "Outage" }]}
          referenceLinesX={[{ x: hour, label: `Shown: hour ${hour}` }]}
          series={[
            { key: "hospitalCapacityPct", name: "Hospitals (solid)", style: 0 },
            { key: "infrastructureCapacityPct", name: "Infrastructure services (dashed)", style: 1 },
          ]} />
        <SeriesTable<CascadeTimelinePoint> caption="Hourly operational capacity" rows={timeline} maxRows={120}
          columns={[
            { key: "h", label: "Hour", value: (r) => String(r.hour) },
            { key: "hc", label: "Hospital capacity", value: (r) => `${fmt(r.hospitalCapacityPct, 1)}%` },
            { key: "ic", label: "Infrastructure capacity", value: (r) => `${fmt(r.infrastructureCapacityPct, 1)}%` },
            { key: "n", label: "Nodes impaired", value: (r) => String(r.nodesImpaired) },
          ]} />
      </ChartFigure>

      <section className="card" aria-label="Node outcomes">
        <h2 className="h3">Node outcomes</h2>
        <div className="mt-2 overflow-x-auto">
          <table className="table-atlas">
            <caption className="sr-only">Worst state, first impaired hour and hours impaired for each node</caption>
            <thead><tr><th scope="col">Node</th><th scope="col">State at hour {hour}</th><th scope="col">Worst state</th><th scope="col">First impaired</th><th scope="col">Hours impaired</th></tr></thead>
            <tbody>
              {outcomes.map((o, i) => (
                <tr key={o.id}>
                  <td>{o.label}</td>
                  <td>{STATE_STYLE[row[i]].glyph} {STATE_LABELS[row[i]]}</td>
                  <td>{STATE_LABELS[o.worstState]}</td>
                  <td className="font-mono">{o.firstImpairedHour === null ? "–" : `hour ${o.firstImpairedHour}`}</td>
                  <td className="font-mono">{o.hoursImpaired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SimLayout>
  );
}
