"use client";

import { patientFlowDefaults, run, type Bottleneck, type PatientFlowPoint } from "@/lib/simulations/patient-flow";
import {
  ChartFigure, Fields, Interpretation, SeedNote, SeriesTable, SimLayout, SimLineChart, Stat, StatGrid, fmt, useModel, useSimParams,
  type FieldSpec,
} from "./shared";

const FIELDS: FieldSpec[] = [
  { key: "arrivalRate", label: "Arrival rate", min: 0, max: 40, step: 0.5, unit: "per hour", help: "Mean ED arrivals per hour (Poisson)." },
  { key: "clinicians", label: "Clinicians", min: 1, max: 60, step: 1, unit: "staff", help: "Clinicians assessing ED patients." },
  { key: "treatmentHours", label: "Average treatment duration", min: 0.1, max: 8, step: 0.05, unit: "hours", help: "Clinician time per ED patient." },
  { key: "edCapacity", label: "ED capacity", min: 1, max: 500, step: 1, unit: "spaces", help: "Waiting plus boarding patients the ED can hold." },
  { key: "beds", label: "Inpatient beds", min: 1, max: 1000, step: 1, unit: "beds" },
  { key: "dischargeRate", label: "Discharge rate", min: 0.02, max: 1, step: 0.01, unit: "per day", help: "Fraction of inpatients discharged per day (length of stay = 1 ÷ rate)." },
  { key: "admitFraction", label: "Admitted fraction", min: 0, max: 1, step: 0.01, unit: "0–1", help: "Share of ED patients needing a bed." },
  { key: "days", label: "Days simulated", min: 1, max: 60, step: 1, unit: "days" },
  { key: "seed", label: "Random seed", min: 0, max: 999999, step: 1, help: "Same seed and inputs give an identical run." },
];

const BOTTLENECK_LABEL: Record<Bottleneck, string> = {
  beds: "Inpatient beds",
  clinicians: "Clinicians",
  "ed-capacity": "ED capacity",
  none: "None identified",
};

export default function PatientFlowSim() {
  const { params, setNumber, reset } = useSimParams(patientFlowDefaults);
  const { result, error } = useModel(run, params, patientFlowDefaults);
  const { series, summary: s } = result;
  const dayTick = (v: number) => fmt(v, 0);

  return (
    <SimLayout title="Hospital patient flow" onReset={reset} error={error}
      controls={<Fields fields={FIELDS} params={params} onChange={setNumber} />}>
      <StatGrid>
        <Stat label="Bottleneck" value={BOTTLENECK_LABEL[s.bottleneck]} hint="Identified from this run" />
        <Stat label="Mean bed occupancy" value={`${fmt(s.meanBedOccupancyPct, 1)}%`} hint={`Peak ${fmt(s.peakBedOccupancyPct, 0)}%`} />
        <Stat label="Mean ED queue" value={fmt(s.meanQueue, 1)} hint={`Peak ${fmt(s.peakQueue)} patients`} />
        <Stat label="Mean boarding" value={fmt(s.meanBoarding, 1)} hint={`Peak ${fmt(s.peakBoarding)}; ${fmt(s.boardingHoursPct, 0)}% of hours`} />
        <Stat label="Estimated wait" value={`${fmt(s.meanWaitHours, 2)} h`} hint={`Peak ${fmt(s.peakWaitHours, 1)} h`} />
        <Stat label="Clinician utilisation" value={`${fmt(s.meanClinicianUtilPct, 1)}%`} hint={`${fmt(s.assessmentCapacityPerHour, 1)} assessments/hour possible`} />
        <Stat label="Diverted arrivals" value={`${fmt(s.divertedPct, 1)}%`} hint={`${fmt(s.totalDiverted)} of ${fmt(s.totalArrivals)}`} />
        <Stat label="M/M/c ρ (ED)" value={fmt(s.rhoClinicians, 2)} hint="λ ÷ (c·μ); approximation" />
        <Stat label="ρ (beds)" value={fmt(s.rhoBeds, 2)} hint="Bed demand ÷ bed capacity" />
      </StatGrid>

      <Interpretation>
        <p>
          <strong>Bottleneck: {BOTTLENECK_LABEL[s.bottleneck]}.</strong>{" "}
          {s.bottleneck === "beds" && `Inpatient beds are ${fmt(s.meanBedOccupancyPct, 0)}% occupied on average and admitted patients were boarding in the ED during ${fmt(s.boardingHoursPct, 0)}% of hours. Boarders consume ED space, so adding clinicians alone would not help; more beds or faster discharge would.`}
          {s.bottleneck === "clinicians" && `Clinicians can assess about ${fmt(s.assessmentCapacityPerHour, 1)} patients per hour against ${fmt(result.params.arrivalRate, 1)} arriving, and were busy ${fmt(s.meanClinicianUtilPct, 0)}% of the time. The waiting queue ${s.rhoClinicians >= 1 ? "grows without limit until the ED is full" : "builds up during random surges"}.`}
          {s.bottleneck === "ed-capacity" && `Neither beds nor clinicians are saturated, yet ${fmt(s.divertedPct, 1)}% of arrivals could not enter because the ED was physically full during surges.`}
          {s.bottleneck === "none" && "No resource is persistently saturated in this run; queues come from random variation in arrivals rather than a structural shortfall."}
        </p>
        <p>
          Steady-state intuition: ED offered load ρ = λ/(c·μ) = {fmt(s.rhoClinicians, 2)} and bed load = {fmt(s.rhoBeds, 2)}.
          Values at or above 1 mean demand exceeds capacity on average; values just below 1 still produce long queues because of randomness.
          These are textbook approximations, not properties of a real department.
        </p>
      </Interpretation>

      <ChartFigure title="ED queue and boarding"
        summary={`Patients waiting for a clinician averaged ${fmt(s.meanQueue, 1)} (peak ${fmt(s.peakQueue)}); admitted patients boarding in the ED averaged ${fmt(s.meanBoarding, 1)} (peak ${fmt(s.peakBoarding)}).`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Patients" xTickFormatter={dayTick}
          series={[{ key: "queue", name: "ED queue (solid)", style: 0 }, { key: "boarding", name: "Boarding (dashed)", style: 1 }]}
          referenceLinesY={[{ y: result.params.edCapacity, label: "ED capacity" }]} />
      </ChartFigure>

      <ChartFigure title="Bed occupancy and clinician utilisation"
        summary={`Bed occupancy averaged ${fmt(s.meanBedOccupancyPct, 1)}% and clinician utilisation ${fmt(s.meanClinicianUtilPct, 1)}%.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Percent" yDomain={[0, 100]} xTickFormatter={dayTick}
          valueFormatter={(v) => `${fmt(v, 0)}%`}
          series={[{ key: "bedOccupancyPct", name: "Bed occupancy (solid)", style: 0 }, { key: "clinicianUtilPct", name: "Clinician utilisation (dotted)", style: 2 }]} />
      </ChartFigure>

      <ChartFigure title="Estimated waiting time"
        summary={`Estimated wait to be seen (queue ÷ hourly assessment capacity) averaged ${fmt(s.meanWaitHours, 2)} hours, peaking at ${fmt(s.peakWaitHours, 1)} hours.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Hours" height={220} xTickFormatter={dayTick}
          valueFormatter={(v) => `${fmt(v, 2)} h`}
          series={[{ key: "waitHours", name: "Estimated wait", style: 0 }]} />
        <SeriesTable<PatientFlowPoint> caption="Hourly patient flow series"
          rows={series}
          columns={[
            { key: "h", label: "Hour", value: (r) => String(r.hour) },
            { key: "a", label: "Arrivals", value: (r) => String(r.arrivals) },
            { key: "q", label: "ED queue", value: (r) => String(r.queue) },
            { key: "b", label: "Boarding", value: (r) => String(r.boarding) },
            { key: "o", label: "Beds occupied", value: (r) => String(r.occupiedBeds) },
            { key: "w", label: "Wait (h)", value: (r) => fmt(r.waitHours, 2) },
            { key: "d", label: "Diverted", value: (r) => String(r.diverted) },
          ]} />
      </ChartFigure>
      <p className="text-xs text-muted"><SeedNote /></p>
    </SimLayout>
  );
}
