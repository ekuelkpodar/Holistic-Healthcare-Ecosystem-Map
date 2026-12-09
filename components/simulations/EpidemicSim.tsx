"use client";

import { useId } from "react";
import { epidemicDefaults, run, type EpidemicPoint } from "@/lib/simulations/epidemic";
import {
  ChartFigure, Fields, Interpretation, SeriesTable, SimLayout, SimLineChart, Stat, StatGrid, fmt, useModel, useSimParams,
  type FieldSpec,
} from "./shared";

const FIELDS: FieldSpec[] = [
  { key: "population", label: "Population", min: 100, max: 1000000, step: 100, unit: "people" },
  { key: "initialInfected", label: "Initial infections", min: 1, max: 10000, step: 1, unit: "people", help: "Clamped to the population size." },
  { key: "beta", label: "Transmission rate β", min: 0, max: 3, step: 0.01, unit: "per day" },
  { key: "gamma", label: "Recovery rate γ", min: 0.01, max: 1, step: 0.01, unit: "per day", help: "Mean infectious period = 1 ÷ γ days." },
  { key: "sigma", label: "Incubation rate σ", min: 0.01, max: 2, step: 0.01, unit: "per day", help: "SEIR only. Mean latent period = 1 ÷ σ days." },
  { key: "interventionIntensity", label: "Intervention intensity", min: 0, max: 1, step: 0.01, unit: "0–1", help: "Fractional reduction of β from the start day." },
  { key: "interventionStartDay", label: "Intervention start", min: 0, max: 730, step: 1, unit: "day" },
  { key: "days", label: "Days simulated", min: 10, max: 730, step: 1, unit: "days" },
];

export default function EpidemicSim() {
  const { params, set, setNumber, reset } = useSimParams(epidemicDefaults);
  const { result, error } = useModel(run, params, epidemicDefaults);
  const { series, summary: s } = result;
  const seir = params.model === "SEIR";
  const groupId = useId();
  const hasIntervention = params.interventionIntensity > 0 && params.interventionStartDay <= params.days;
  const compartments = seir
    ? [{ key: "S", name: "Susceptible (solid)", style: 0 }, { key: "E", name: "Exposed (dotted)", style: 2 }, { key: "I", name: "Infectious (dashed)", style: 1 }, { key: "R", name: "Recovered (dash-dot)", style: 3 }]
    : [{ key: "S", name: "Susceptible (solid)", style: 0 }, { key: "I", name: "Infectious (dashed)", style: 1 }, { key: "R", name: "Recovered (dash-dot)", style: 3 }];

  return (
    <SimLayout title="Infectious disease transmission" onReset={reset} error={error}
      controls={
        <>
          <fieldset>
            <legend id={groupId} className="text-sm font-medium text-fg">Model</legend>
            <div className="mt-1 flex gap-2" role="group" aria-labelledby={groupId}>
              {(["SIR", "SEIR"] as const).map((m) => (
                <button key={m} type="button" className="btn" aria-pressed={params.model === m} onClick={() => set("model", m)}>{m}</button>
              ))}
            </div>
            <p className="mt-1 text-xs text-muted">SEIR adds an Exposed (infected, not yet infectious) compartment.</p>
          </fieldset>
          <Fields fields={FIELDS} params={params} onChange={setNumber} disabledKeys={seir ? [] : ["sigma"]} />
        </>
      }>
      <StatGrid>
        <Stat label="R₀ = β ÷ γ" value={fmt(s.r0, 2)} hint={hasIntervention ? `${fmt(s.r0WithIntervention, 2)} under intervention` : "Basic reproduction number"} />
        <Stat label="Effective R at end" value={fmt(s.finalRt, 2)} hint="R₀ × S ÷ N (with intervention)" />
        <Stat label="Peak infectious" value={fmt(s.peakInfections, 0)} hint={`${fmt((s.peakInfections / result.params.population) * 100, 1)}% of population`} />
        <Stat label="Day of peak" value={fmt(s.peakDay)} />
        <Stat label="Final size" value={fmt(s.finalSize, 0)} hint={`Attack rate ${fmt(s.attackRatePct, 1)}%`} />
        <Stat label="Herd-immunity threshold" value={`${fmt(s.herdImmunityThresholdPct, 1)}%`} hint="1 − 1 ÷ R₀" />
      </StatGrid>

      <Interpretation>
        <p>
          {s.r0 <= 1
            ? `With R₀ = ${fmt(s.r0, 2)} (≤ 1) each infection causes on average at most one more, so the outbreak fades without taking off.`
            : `With R₀ = ${fmt(s.r0, 2)} (> 1) infections grow until enough people have been infected that the effective R falls below 1. Infectious cases peak at about ${fmt(s.peakInfections, 0)} on day ${s.peakDay}.`}
        </p>
        {hasIntervention && (
          <p>
            From day {params.interventionStartDay} the intervention cuts β by {fmt(params.interventionIntensity * 100, 0)}%, giving an R₀-equivalent of {fmt(s.r0WithIntervention, 2)}.
            {s.r0WithIntervention < 1 ? " That is below 1, so infections decline while the intervention holds." : " That is still above 1, so the epidemic is slowed and flattened rather than stopped."}
          </p>
        )}
        <p>
          By day {params.days}, about {fmt(s.finalSize, 0)} people ({fmt(s.attackRatePct, 1)}%) have been infected.
          {s.stillActive ? " Transmission is still ongoing at the end of the horizon, so this is not yet the final size — extend the days simulated." : " Transmission has effectively ended."}
        </p>
      </Interpretation>

      <ChartFigure title={`${params.model} compartments over time`}
        summary={`Susceptible falls from ${fmt(series[0].S, 0)} to ${fmt(series[series.length - 1].S, 0)}; infectious peaks at ${fmt(s.peakInfections, 0)} on day ${s.peakDay}; recovered ends at ${fmt(series[series.length - 1].R, 0)}.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="People" series={compartments} height={320}
          valueFormatter={(v) => fmt(v, 0)}
          referenceLinesX={hasIntervention ? [{ x: params.interventionStartDay, label: "Intervention starts" }] : undefined} />
        <SeriesTable<EpidemicPoint> caption={`${params.model} daily compartment sizes`} rows={series}
          columns={[
            { key: "d", label: "Day", value: (r) => String(r.day) },
            { key: "S", label: "S", value: (r) => fmt(r.S, 0) },
            ...(seir ? [{ key: "E", label: "E", value: (r: EpidemicPoint) => fmt(r.E, 0) }] : []),
            { key: "I", label: "I", value: (r) => fmt(r.I, 0) },
            { key: "R", label: "R", value: (r) => fmt(r.R, 0) },
            { key: "Rt", label: "Effective R", value: (r) => fmt(r.Rt, 2) },
          ]} />
      </ChartFigure>

      <ChartFigure title="Effective reproduction number"
        summary={`Effective R starts at ${fmt(series[0].Rt, 2)} and ends at ${fmt(s.finalRt, 2)}. Infections grow while it is above 1 and shrink below 1.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Effective R" height={220}
          valueFormatter={(v) => fmt(v, 2)} yTickFormatter={(v) => fmt(v, 1)}
          series={[{ key: "Rt", name: "Effective R", style: 0 }]}
          referenceLinesY={[{ y: 1, label: "R = 1 threshold" }]} />
      </ChartFigure>
    </SimLayout>
  );
}
