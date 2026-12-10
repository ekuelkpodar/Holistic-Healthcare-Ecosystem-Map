"use client";
import { useState } from "react";
import Link from "next/link";

type Sys = { id: string; name: string; slug: string; number: number };
type Flow = { from: string; to: string; kind: string; label: string };
const KINDS: Record<string, { color: string; dash: string; label: string }> = {
  information: { color: "var(--blue)", dash: "", label: "Information flow (solid)" },
  financial: { color: "var(--amber)", dash: "8 4", label: "Financial flow (long dash)" },
  resources: { color: "var(--green)", dash: "2 4", label: "Resource dependency (dotted)" },
  patients: { color: "var(--purple)", dash: "10 3 2 3", label: "Patients and demand (dash-dot)" },
  regulation: { color: "var(--rose)", dash: "4 4", label: "Regulation and oversight (short dash)" },
};

/** System-flow view: eight macro-systems around the ecosystem, with typed, directed flows. */
export default function SystemFlow({ systems, flows }: { systems: Sys[]; flows: Flow[] }) {
  const [kinds, setKinds] = useState<Set<string>>(new Set(Object.keys(KINDS)));
  const [focus, setFocus] = useState<string | null>(null);
  const W = 900, H = 720, cx = W / 2, cy = H / 2, R = 265;
  const pos = new Map(systems.map((s, i) => { const a = (i / systems.length) * 2 * Math.PI - Math.PI / 2; return [s.id, { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }]; }));
  const shownFlows = flows.filter((f) => kinds.has(f.kind) && (!focus || f.from === focus || f.to === focus));
  return (
    <div data-testid="system-flow">
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Flow types">
        {Object.entries(KINDS).map(([k, v]) => (
          <button key={k} type="button" className="btn" aria-pressed={kinds.has(k)} onClick={() => { const n = new Set(kinds); if (n.has(k)) n.delete(k); else n.add(k); setKinds(n); }}>
            <svg width="26" height="8" aria-hidden><line x1="0" y1="4" x2="26" y2="4" stroke={v.color} strokeWidth="2.5" strokeDasharray={v.dash} /></svg>{v.label}
          </button>
        ))}
        {focus && <button type="button" className="btn" onClick={() => setFocus(null)}>Show all systems</button>}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="overflow-x-auto rounded-xl border border-border bg-surface p-2">
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 560 }} role="img" aria-labelledby="sf-t sf-d" className="diagram">
            <title id="sf-t">Flows between the eight healthcare macro-systems</title>
            <desc id="sf-d">Directed arrows show conceptual information, financial, resource, patient and regulatory flows between macro-systems. The same content is listed as text beside the diagram.</desc>
            <defs>
              {Object.entries(KINDS).map(([k, v]) => (<marker key={k} id={`sf-arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={v.color} /></marker>))}
            </defs>
            <circle cx={cx} cy={cy} r={54} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
            <text x={cx} y={cy - 4} textAnchor="middle" fontSize={13} fontWeight={600}>Healthcare</text>
            <text x={cx} y={cy + 13} textAnchor="middle" fontSize={13} fontWeight={600}>ecosystem</text>
            {shownFlows.map((f, i) => {
              const a = pos.get(f.from), b = pos.get(f.to);
              if (!a || !b) return null;
              const k = KINDS[f.kind];
              const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
              const ux = dx / len, uy = dy / len, pad = 62;
              const sx = a.x + ux * pad, sy = a.y + uy * pad, ex = b.x - ux * pad, ey = b.y - uy * pad;
              // curve towards the centre differently for each direction so opposite flows do not overlap
              const mx = (sx + ex) / 2 - uy * 34, my = (sy + ey) / 2 + ux * 34;
              return <path key={i} d={`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`} fill="none" stroke={k.color} strokeWidth={2} strokeDasharray={k.dash} markerEnd={`url(#sf-arrow-${f.kind})`} opacity={0.9}><title>{f.label}</title></path>;
            })}
            {systems.map((s) => {
              const p = pos.get(s.id)!;
              const words = s.name.split(" "); const mid = Math.ceil(words.length / 2);
              const active = focus === s.id;
              return (
                <g key={s.id} role="button" tabIndex={0} aria-pressed={active} aria-label={`${s.name}: show only its flows`} style={{ cursor: "pointer" }}
                  onClick={() => setFocus(active ? null : s.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFocus(active ? null : s.id); } }}>
                  <rect x={p.x - 86} y={p.y - 30} width={172} height={60} rx={12} fill="var(--surface-2)" stroke={active ? "var(--accent)" : "var(--border)"} strokeWidth={active ? 3 : 1.5} />
                  <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize={12} fontWeight={600}>{s.number}. {words.slice(0, mid).join(" ")}</text>
                  <text x={p.x} y={p.y + 12} textAnchor="middle" fontSize={12} fontWeight={600}>{words.slice(mid).join(" ")}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="card !p-4 lg:max-h-[720px] lg:overflow-y-auto">
          <h3 className="label mb-2">{focus ? `Flows involving ${systems.find((s) => s.id === focus)?.name}` : "All flows"} ({shownFlows.length})</h3>
          <ul className="space-y-2 text-sm">
            {shownFlows.map((f, i) => (
              <li key={i} className="rounded-lg border border-border p-2">
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: KINDS[f.kind].color }}>{f.kind}</p>
                <p><Link className="link" href={`/ecosystem/systems/${systems.find((s) => s.id === f.from)?.slug}`}>{systems.find((s) => s.id === f.from)?.name}</Link> → <Link className="link" href={`/ecosystem/systems/${systems.find((s) => s.id === f.to)?.slug}`}>{systems.find((s) => s.id === f.to)?.name}</Link></p>
                <p className="text-muted">{f.label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Conceptual editorial model for teaching; flows are not measured quantities.</p>
        </div>
      </div>
    </div>
  );
}
