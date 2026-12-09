"use client";

import { run, supplyChainDefaults, type SupplyChainPoint } from "@/lib/simulations/supply-chain";
import {
  ChartFigure, Fields, Interpretation, SeedNote, SeriesTable, SimLayout, SimLineChart, Stat, StatGrid, fmt, useModel, useSimParams,
  type FieldSpec,
} from "./shared";

const FIELDS: FieldSpec[] = [
  { key: "meanDemand", label: "Mean daily demand", min: 1, max: 1000, step: 1, unit: "units/day", help: "Hospital demand (Poisson)." },
  { key: "safetyDays", label: "Safety stock", min: 0, max: 30, step: 0.5, unit: "days", help: "Days of cover added to each order-up-to level." },
  { key: "leadTimeHospital", label: "Distributor → hospital lead time", min: 1, max: 14, step: 1, unit: "days" },
  { key: "leadTimeDistributor", label: "Manufacturer → distributor lead time", min: 1, max: 30, step: 1, unit: "days" },
  { key: "leadTimeManufacturer", label: "Production lead time", min: 1, max: 30, step: 1, unit: "days" },
  { key: "productionCapacity", label: "Production capacity", min: 1, max: 5000, step: 1, unit: "units/day" },
  { key: "supplierAvailabilityPct", label: "Supplier availability", min: 0, max: 100, step: 1, unit: "%", help: "Share of capacity achievable outside the interruption." },
  { key: "interruptionStartDay", label: "Interruption start", min: 1, max: 365, step: 1, unit: "day" },
  { key: "interruptionDays", label: "Interruption duration", min: 0, max: 180, step: 1, unit: "days", help: "0 = no interruption." },
  { key: "days", label: "Days simulated", min: 30, max: 365, step: 1, unit: "days" },
  { key: "seed", label: "Random seed", min: 0, max: 999999, step: 1, help: "Same seed and inputs give an identical run." },
];

export default function SupplyChainSim() {
  const { params, setNumber, reset } = useSimParams(supplyChainDefaults);
  const { result, error } = useModel(run, params, supplyChainDefaults);
  const { series, summary: s } = result;
  const end = s.interruptionEndDay;
  const area = end !== null && params.interruptionStartDay <= params.days
    ? [{ x1: params.interruptionStartDay, x2: Math.min(end, params.days), label: "Supply interruption" }]
    : undefined;
  const recover = end === null ? "n/a" : s.timeToRecoverDays === null ? "Not recovered" : `${s.timeToRecoverDays} days`;

  return (
    <SimLayout title="Healthcare supply chain disruption" onReset={reset} error={error}
      controls={<Fields fields={FIELDS} params={params} onChange={setNumber} />}>
      <StatGrid>
        <Stat label="Fill rate" value={`${fmt(s.fillRatePct, 1)}%`} hint="Demand served ÷ total demand" />
        <Stat label="Unmet demand" value={fmt(s.totalUnmet)} hint={`of ${fmt(s.totalDemand)} units`} />
        <Stat label="Stock-out days" value={fmt(s.stockoutDays)} hint={s.firstShortageDay ? `First on day ${s.firstShortageDay}` : "No shortage"} />
        <Stat label="Time to recover" value={recover} hint="After the interruption ends" />
        <Stat label="Lowest hospital stock" value={fmt(s.minHospitalInventory)} hint={`Typical ≈ ${fmt(s.hospitalBaseline)} units`} />
        <Stat label="Order-up-to levels" value={`${fmt(s.baseStock.hospital)} / ${fmt(s.baseStock.distributor)} / ${fmt(s.baseStock.manufacturer)}`} hint="Hospital / distributor / manufacturer" />
      </StatGrid>

      <Interpretation>
        {s.chronicUndersupply && (
          <p><strong>Structural undersupply.</strong> Effective production ({fmt(Math.floor(params.productionCapacity * params.supplierAvailabilityPct / 100))} units/day) is below mean demand ({fmt(params.meanDemand)} units/day), so stock drains and shortages persist regardless of the interruption.</p>
        )}
        {end === null ? (
          <p>No interruption is configured. The fill rate of {fmt(s.fillRatePct, 1)}% reflects only day-to-day demand variability against the chosen safety stock.</p>
        ) : s.totalUnmet === 0 ? (
          <p>The {params.interruptionDays}-day interruption was absorbed by inventory buffers: stock was drawn down upstream first, and the hospital never ran out. The chain held roughly {fmt(params.safetyDays * 3 + 3, 1)} days of on-hand cover across its three echelons, on top of stock already in transit.</p>
        ) : (
          <p>
            The interruption began on day {params.interruptionStartDay}, but the hospital did not feel it until day {s.firstShortageDay}: upstream buffers and goods already in transit delay the impact.
            In total {fmt(s.totalUnmet)} units of demand went unmet over {s.stockoutDays} stock-out day{s.stockoutDays === 1 ? "" : "s"} (fill rate {fmt(s.fillRatePct, 1)}%).
          </p>
        )}
        {end !== null && s.timeToRecoverDays !== null && s.timeToRecoverDays > 0 && (
          <p>Hospital stock returned to its no-interruption trajectory {s.timeToRecoverDays} days after the interruption ended — recovery takes longer than the outage because every echelon must refill through its lead time, limited by production capacity.</p>
        )}
        {end !== null && s.timeToRecoverDays === null && (
          <p>The hospital had not returned to its no-interruption trajectory by the end of the horizon.</p>
        )}
      </Interpretation>

      <ChartFigure title="Inventory at each echelon"
        summary={`Hospital stock ranged down to ${fmt(s.minHospitalInventory)} units against a typical level near ${fmt(s.hospitalBaseline)}. The long-dashed line shows hospital stock in the same scenario without the interruption.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Units on hand" height={320} referenceAreas={area}
          valueFormatter={(v) => fmt(v, 0)}
          series={[
            { key: "hospital", name: "Hospital (solid)", style: 0 },
            { key: "distributor", name: "Distributor (dashed)", style: 1 },
            { key: "manufacturer", name: "Manufacturer (dotted)", style: 2 },
            { key: "hospitalNoInterruption", name: "Hospital, no interruption (dash-dot)", style: 3 },
          ]} />
      </ChartFigure>

      <ChartFigure title="Unmet demand per day"
        summary={s.totalUnmet === 0 ? "No demand went unmet in this run." : `Shortage occurred on ${s.stockoutDays} days, starting day ${s.firstShortageDay}, totalling ${fmt(s.totalUnmet)} units.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Units" height={220} referenceAreas={area}
          valueFormatter={(v) => fmt(v, 0)}
          series={[{ key: "demand", name: "Demand (solid)", style: 0 }, { key: "unmet", name: "Unmet demand (long dash)", style: 4 }]} />
        <SeriesTable<SupplyChainPoint> caption="Daily inventory and shortage series" rows={series} maxRows={120}
          columns={[
            { key: "d", label: "Day", value: (r) => String(r.day) },
            { key: "h", label: "Hospital", value: (r) => fmt(r.hospital) },
            { key: "di", label: "Distributor", value: (r) => fmt(r.distributor) },
            { key: "m", label: "Manufacturer", value: (r) => fmt(r.manufacturer) },
            { key: "dem", label: "Demand", value: (r) => fmt(r.demand) },
            { key: "u", label: "Unmet", value: (r) => fmt(r.unmet) },
            { key: "f", label: "Fill rate to date", value: (r) => `${fmt(r.fillRatePct, 1)}%` },
          ]} />
      </ChartFigure>
      <p className="text-xs text-muted"><SeedNote /></p>
    </SimLayout>
  );
}
