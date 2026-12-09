import { z } from "zod";
import { mulberry32, poisson } from "./rng";

/**
 * Healthcare supply chain disruption — discrete-time (daily) three-echelon base-stock model:
 * manufacturer -> distributor -> hospital. SYNTHETIC AND EDUCATIONAL.
 */
export const supplyChainSchema = z.object({
  /** Mean hospital demand, units per day (Poisson). */
  meanDemand: z.number().min(1).max(1000).default(100),
  /** Days of safety stock added to each echelon's order-up-to level. */
  safetyDays: z.number().min(0).max(30).default(3),
  /** Manufacturer production lead time, days. */
  leadTimeManufacturer: z.number().int().min(1).max(30).default(5),
  /** Manufacturer -> distributor transit lead time, days. */
  leadTimeDistributor: z.number().int().min(1).max(30).default(3),
  /** Distributor -> hospital delivery lead time, days. */
  leadTimeHospital: z.number().int().min(1).max(14).default(1),
  /** Nominal manufacturer output, units per day. */
  productionCapacity: z.number().min(1).max(5000).default(150),
  /** Supplier availability: percent of nominal output achievable outside the interruption window. */
  supplierAvailabilityPct: z.number().min(0).max(100).default(100),
  /** First day of the supply interruption (manufacturer output is zero during the window). */
  interruptionStartDay: z.number().int().min(1).max(365).default(20),
  /** Interruption duration in days (0 = no interruption). */
  interruptionDays: z.number().int().min(0).max(180).default(14),
  days: z.number().int().min(30).max(365).default(120),
  seed: z.number().int().min(0).max(4294967295).default(7),
});
export type SupplyChainParams = z.infer<typeof supplyChainSchema>;
export const supplyChainDefaults: SupplyChainParams = supplyChainSchema.parse({});

export interface SupplyChainPoint {
  day: number;
  manufacturer: number;
  distributor: number;
  hospital: number;
  demand: number;
  served: number;
  unmet: number;
  cumulativeUnmet: number;
  /** Hospital stock in the counterfactual run (same seed, no interruption). */
  hospitalNoInterruption: number;
  /** Cumulative fill rate in percent up to this day. */
  fillRatePct: number;
  production: number;
}

export interface SupplyChainSummary {
  totalDemand: number;
  totalServed: number;
  totalUnmet: number;
  fillRatePct: number;
  stockoutDays: number;
  firstShortageDay: number | null;
  minHospitalInventory: number;
  /** Order-up-to levels S for each echelon. */
  baseStock: { manufacturer: number; distributor: number; hospital: number };
  /** Expected end-of-day hospital stock in steady state. */
  hospitalBaseline: number;
  interruptionEndDay: number | null;
  /**
   * Days from the end of the interruption until the hospital is back on its no-interruption trajectory:
   * the run is compared with a counterfactual using the same seed (identical demand) and no interruption.
   * A day is "affected" when stock is below 80% of the counterfactual stock or unmet demand exceeds the
   * counterfactual. 0 if no affected day follows the interruption end; null if still affected at the horizon.
   */
  timeToRecoverDays: number | null;
  /** True when effective capacity is below mean demand, so shortage is structural, not transient. */
  chronicUndersupply: boolean;
}

export interface SupplyChainResult {
  params: SupplyChainParams;
  series: SupplyChainPoint[];
  summary: SupplyChainSummary;
}

interface Echelon { onHand: number; pipeline: number[]; baseStock: number; lead: number }
type RawPoint = Omit<SupplyChainPoint, "hospitalNoInterruption">;

function simulate(p: SupplyChainParams, withInterruption: boolean) {
  // The RNG is used only for demand, so both runs see exactly the same demand sequence.
  const rng = mulberry32(p.seed);
  const d = p.meanDemand;
  const perDay = Math.round(d);

  // Order-up-to level S = d * (L + 1 + safetyDays): lead-time demand + one review period + safety stock.
  const make = (lead: number): Echelon => {
    const baseStock = Math.round(d * (lead + 1 + p.safetyDays));
    // pipeline[k] arrives in k + 1 days. Start in steady state: one day of demand in each slot.
    const pipeline = Array.from({ length: lead }, () => perDay);
    return { onHand: Math.max(0, baseStock - perDay * lead), pipeline, baseStock, lead };
  };
  const M = make(p.leadTimeManufacturer);
  const D = make(p.leadTimeDistributor);
  const H = make(p.leadTimeHospital);

  const receive = (e: Echelon) => { e.onHand += e.pipeline.shift() ?? 0; e.pipeline.push(0); };
  const position = (e: Echelon) => e.onHand + e.pipeline.reduce((a, b) => a + b, 0);
  const wanted = (e: Echelon) => Math.max(0, e.baseStock - position(e));

  const intStart = p.interruptionStartDay;
  const intEnd = withInterruption && p.interruptionDays > 0 ? intStart + p.interruptionDays - 1 : null; // inclusive
  const nominal = Math.floor(p.productionCapacity * (p.supplierAvailabilityPct / 100));

  const series: RawPoint[] = [];
  let totalDemand = 0, totalServed = 0, cumUnmet = 0;

  for (let day = 1; day <= p.days; day += 1) {
    // 1. Deliveries due today arrive.
    receive(M); receive(D); receive(H);

    // 2. Hospital demand; unmet demand is lost (recorded as shortage), not backordered.
    const demand = poisson(rng, d);
    const served = Math.min(demand, H.onHand);
    const unmet = demand - served;
    H.onHand -= served;

    // 3. Replenishment orders flow upstream; each supplier ships what it has (no backorders:
    //    the unfilled part never enters the pipeline, so it is simply re-requested the next day).
    const shipH = Math.min(wanted(H), D.onHand);
    D.onHand -= shipH;
    H.pipeline[H.lead - 1] += shipH;

    const shipD = Math.min(wanted(D), M.onHand);
    M.onHand -= shipD;
    D.pipeline[D.lead - 1] += shipD;

    // 4. Manufacturer starts production, limited by supplier availability and the interruption window.
    const interrupted = intEnd !== null && day >= intStart && day <= intEnd;
    const production = Math.min(wanted(M), interrupted ? 0 : nominal);
    M.pipeline[M.lead - 1] += production;

    totalDemand += demand; totalServed += served; cumUnmet += unmet;
    series.push({
      day, manufacturer: M.onHand, distributor: D.onHand, hospital: H.onHand, demand, served, unmet,
      cumulativeUnmet: cumUnmet, fillRatePct: totalDemand > 0 ? (totalServed / totalDemand) * 100 : 100, production,
    });
  }
  return {
    series, totalDemand, totalServed, cumUnmet, intEnd, nominal,
    baseStock: { manufacturer: M.baseStock, distributor: D.baseStock, hospital: H.baseStock },
    hospitalBaseline: H.baseStock - perDay * H.lead,
  };
}

/** Runs the model. Throws a ZodError on invalid parameters (NaN, out of range, non-integer). */
export function run(input: Partial<SupplyChainParams> = {}): SupplyChainResult {
  const p = supplyChainSchema.parse(input);
  const sim = simulate(p, true);
  const base = simulate(p, false);

  const series: SupplyChainPoint[] = sim.series.map((s, i) => ({ ...s, hospitalNoInterruption: base.series[i].hospital }));

  let stockoutDays = 0;
  let firstShortageDay: number | null = null;
  let minHospital = Infinity;
  let lastAffectedDay: number | null = null;
  for (let i = 0; i < series.length; i += 1) {
    const s = series[i];
    const b = base.series[i];
    if (s.unmet > 0) { stockoutDays += 1; if (firstShortageDay === null) firstShortageDay = s.day; }
    minHospital = Math.min(minHospital, s.hospital);
    if (s.unmet > b.unmet || s.hospital < 0.8 * b.hospital) lastAffectedDay = s.day;
  }

  let timeToRecoverDays: number | null = null;
  if (sim.intEnd !== null) {
    if (lastAffectedDay === null || lastAffectedDay <= sim.intEnd) timeToRecoverDays = 0;
    else if (lastAffectedDay < p.days) timeToRecoverDays = lastAffectedDay + 1 - sim.intEnd;
  }

  return {
    params: p,
    series,
    summary: {
      totalDemand: sim.totalDemand, totalServed: sim.totalServed, totalUnmet: sim.cumUnmet,
      fillRatePct: sim.totalDemand > 0 ? (sim.totalServed / sim.totalDemand) * 100 : 100,
      stockoutDays, firstShortageDay, minHospitalInventory: minHospital,
      baseStock: sim.baseStock,
      hospitalBaseline: sim.hospitalBaseline,
      interruptionEndDay: sim.intEnd,
      timeToRecoverDays,
      chronicUndersupply: sim.nominal < p.meanDemand,
    },
  };
}
