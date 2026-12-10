import { z } from "zod";
import { binomial, mulberry32, poisson } from "./rng";

/**
 * Hospital patient flow — a transparent discrete-time (hourly) stochastic queueing model.
 * SYNTHETIC AND EDUCATIONAL: not a validated operational forecasting tool.
 */
export const patientFlowSchema = z.object({
  /** Mean emergency department arrivals per hour (Poisson). */
  arrivalRate: z.number().min(0).max(40).default(6),
  /** Staffed inpatient beds. */
  beds: z.number().int().min(1).max(1000).default(120),
  /** Clinicians assessing and treating ED patients. */
  clinicians: z.number().int().min(1).max(60).default(5),
  /** Average clinician time per ED patient, in hours. */
  treatmentHours: z.number().min(0.1).max(8).default(0.75),
  /** Fraction of occupied inpatient beds discharged per day (mean length of stay = 1 / rate). */
  dischargeRate: z.number().min(0.02).max(1).default(0.25),
  /** Physical ED capacity: patients waiting plus admitted patients boarding. */
  edCapacity: z.number().int().min(1).max(500).default(40),
  /** Fraction of assessed ED patients who need an inpatient bed. */
  admitFraction: z.number().min(0).max(1).default(0.2),
  /** Days simulated. */
  days: z.number().int().min(1).max(60).default(14),
  /** Random seed. */
  seed: z.number().int().min(0).max(4294967295).default(42),
});
export type PatientFlowParams = z.infer<typeof patientFlowSchema>;
export const patientFlowDefaults: PatientFlowParams = patientFlowSchema.parse({});

export type Bottleneck = "beds" | "clinicians" | "ed-capacity" | "none";

export interface PatientFlowPoint {
  hour: number;
  /** Time in days (hour / 24), for plotting. */
  day: number;
  arrivals: number;
  diverted: number;
  /** Patients in the ED waiting for a clinician at the end of the hour. */
  queue: number;
  /** Admitted patients held in the ED because no inpatient bed is free. */
  boarding: number;
  occupiedBeds: number;
  /** Bed occupancy in percent. */
  bedOccupancyPct: number;
  /** Estimated wait for a newly arriving patient, in hours (queue / hourly assessment capacity). */
  waitHours: number;
  /** Clinician utilisation this hour in percent. */
  clinicianUtilPct: number;
}

export interface PatientFlowSummary {
  totalArrivals: number;
  totalDiverted: number;
  totalAssessed: number;
  totalAdmitted: number;
  totalDischarged: number;
  divertedPct: number;
  meanQueue: number;
  peakQueue: number;
  finalQueue: number;
  meanBoarding: number;
  peakBoarding: number;
  meanWaitHours: number;
  peakWaitHours: number;
  meanBedOccupancyPct: number;
  peakBedOccupancyPct: number;
  meanClinicianUtilPct: number;
  /** Share of hours in which at least one patient was boarding. */
  boardingHoursPct: number;
  /** M/M/c-style offered load for the ED: rho = lambda / (c * mu), mu = 1 / treatmentHours. */
  rhoClinicians: number;
  /** Offered load for inpatient beds: rho = lambda * admitFraction / (beds * dischargeRate / 24). */
  rhoBeds: number;
  /** Hourly assessment capacity c * mu. */
  assessmentCapacityPerHour: number;
  bottleneck: Bottleneck;
}

export interface PatientFlowResult {
  params: PatientFlowParams;
  series: PatientFlowPoint[];
  summary: PatientFlowSummary;
}

/** Runs the model. Throws a ZodError when a parameter is missing a valid value (NaN, out of range, non-integer). */
export function run(input: Partial<PatientFlowParams> = {}): PatientFlowResult {
  const p = patientFlowSchema.parse(input);
  const rng = mulberry32(p.seed);
  const hours = p.days * 24;
  const capacityPerHour = p.clinicians / p.treatmentHours;
  // Hourly discharge probability such that the expected daily discharged fraction equals dischargeRate
  // for small rates: hazard = dischargeRate per day, p_hour = 1 - exp(-rate / 24).
  const pDischarge = 1 - Math.exp(-p.dischargeRate / 24);

  // Start near the analytical steady state so that the warm-up transient is short.
  const steadyBeds = (p.arrivalRate * p.admitFraction) / (p.dischargeRate / 24);
  let occupied = Math.min(p.beds, Math.round(steadyBeds));
  let queue = 0;
  let boarding = 0;
  let carry = 0; // fractional assessment capacity carried between hours

  const series: PatientFlowPoint[] = [];
  const tot = { arrivals: 0, diverted: 0, assessed: 0, admitted: 0, discharged: 0 };
  let sumQueue = 0, sumBoarding = 0, sumWait = 0, sumOcc = 0, sumUtil = 0;
  let peakQueue = 0, peakBoarding = 0, peakWait = 0, peakOcc = 0, boardingHours = 0;

  for (let h = 1; h <= hours; h += 1) {
    // 1. Inpatient discharges free beds.
    const discharged = binomial(rng, occupied, pDischarge);
    occupied -= discharged;

    // 2. Arrivals; those who do not fit in the ED are diverted.
    const arrivals = poisson(rng, p.arrivalRate);
    const space = Math.max(0, p.edCapacity - queue - boarding);
    const accepted = Math.min(arrivals, space);
    const diverted = arrivals - accepted;
    queue += accepted;

    // 3. Clinicians assess up to c / treatmentHours patients per hour.
    carry = Math.min(carry + capacityPerHour, capacityPerHour + 1);
    const slots = Math.floor(carry);
    const assessed = Math.min(queue, slots);
    carry -= slots; // unused whole slots are not banked; only the fractional remainder carries over
    queue -= assessed;
    const admitted = binomial(rng, assessed, p.admitFraction);
    boarding += admitted;

    // 4. Boarding patients move to free inpatient beds.
    const placed = Math.min(boarding, p.beds - occupied);
    boarding -= placed;
    occupied += placed;

    const waitHours = queue / capacityPerHour;
    const util = slots > 0 ? assessed / slots : queue > 0 ? 1 : 0;
    const occPct = (occupied / p.beds) * 100;

    tot.arrivals += arrivals; tot.diverted += diverted; tot.assessed += assessed;
    tot.admitted += admitted; tot.discharged += discharged;
    sumQueue += queue; sumBoarding += boarding; sumWait += waitHours; sumOcc += occPct; sumUtil += util;
    peakQueue = Math.max(peakQueue, queue); peakBoarding = Math.max(peakBoarding, boarding);
    peakWait = Math.max(peakWait, waitHours); peakOcc = Math.max(peakOcc, occPct);
    if (boarding > 0) boardingHours += 1;

    series.push({
      hour: h, day: h / 24, arrivals, diverted, queue, boarding, occupiedBeds: occupied,
      bedOccupancyPct: occPct, waitHours, clinicianUtilPct: util * 100,
    });
  }

  const rhoClinicians = p.arrivalRate / capacityPerHour;
  const rhoBeds = (p.arrivalRate * p.admitFraction) / (p.beds * (p.dischargeRate / 24));
  const meanOcc = sumOcc / hours;
  const meanUtil = (sumUtil / hours) * 100;
  const boardingHoursPct = (boardingHours / hours) * 100;
  const divertedPct = tot.arrivals > 0 ? (tot.diverted / tot.arrivals) * 100 : 0;

  const bedsSaturated = meanOcc > 90 && boardingHoursPct > 20;
  const cliniciansSaturated = meanUtil > 95 || rhoClinicians >= 1;
  let bottleneck: Bottleneck = "none";
  if (bedsSaturated && cliniciansSaturated) bottleneck = rhoBeds >= rhoClinicians ? "beds" : "clinicians";
  else if (bedsSaturated) bottleneck = "beds";
  else if (cliniciansSaturated) bottleneck = "clinicians";
  else if (divertedPct > 2) bottleneck = "ed-capacity";

  return {
    params: p,
    series,
    summary: {
      totalArrivals: tot.arrivals, totalDiverted: tot.diverted, totalAssessed: tot.assessed,
      totalAdmitted: tot.admitted, totalDischarged: tot.discharged, divertedPct,
      meanQueue: sumQueue / hours, peakQueue, finalQueue: queue,
      meanBoarding: sumBoarding / hours, peakBoarding,
      meanWaitHours: sumWait / hours, peakWaitHours: peakWait,
      meanBedOccupancyPct: meanOcc, peakBedOccupancyPct: peakOcc,
      meanClinicianUtilPct: meanUtil, boardingHoursPct,
      rhoClinicians, rhoBeds, assessmentCapacityPerHour: capacityPerHour, bottleneck,
    },
  };
}
