import { z } from "zod";
import { binomial, mulberry32 } from "./rng";

/**
 * Healthcare financial workflow — synthetic claims cohort simulation by day.
 * Amounts are in a SYNTHETIC currency. Educational only; not a revenue forecasting tool.
 */
export const claimsSchema = z.object({
  /** Claims submitted per day. */
  claimsPerDay: z.number().int().min(1).max(2000).default(200),
  /** Average claim amount (synthetic currency units). */
  averageClaimAmount: z.number().min(1).max(100_000).default(450),
  /** Probability a claim is rejected by clearinghouse edits and must be corrected and resubmitted. */
  rejectionProbability: z.number().min(0).max(1).default(0.08),
  /** Probability an accepted claim is denied at payer adjudication. */
  denialProbability: z.number().min(0).max(1).default(0.12),
  /** Probability a denied claim is overturned on resubmission / appeal. */
  appealSuccessProbability: z.number().min(0).max(1).default(0.55),
  /** Days from an accepted submission (or appeal) to the payer's decision and payment. */
  paymentDelayDays: z.number().int().min(1).max(120).default(30),
  /** Administrative cost of reworking one denied claim (synthetic currency units). */
  reworkCostPerDenial: z.number().min(0).max(1000).default(40),
  days: z.number().int().min(30).max(365).default(180),
  seed: z.number().int().min(0).max(4294967295).default(11),
});
export type ClaimsParams = z.infer<typeof claimsSchema>;
export const claimsDefaults: ClaimsParams = claimsSchema.parse({});

/** Days needed to correct and resubmit a claim rejected at the clearinghouse (fixed model constant). */
export const REJECTION_CORRECTION_DAYS = 3;

export interface ClaimsPoint {
  day: number;
  cumulativeBilled: number;
  cumulativeCollected: number;
  cumulativeDenied: number;
  cumulativeWrittenOff: number;
  /** Outstanding accounts receivable = billed - collected - written off. */
  accountsReceivable: number;
  /** Simplified days in A/R = outstanding A/R / average daily billed amount. */
  daysInAR: number;
  collectedToday: number;
}

export interface ClaimsSummary {
  claimsSubmitted: number;
  claimsRejected: number;
  claimsDenied: number;
  claimsPaid: number;
  claimsWrittenOff: number;
  /** Claims still in process at the end of the horizon. */
  claimsOutstanding: number;
  totalBilled: number;
  totalCollected: number;
  totalDeniedAmount: number;
  totalWrittenOff: number;
  outstandingAR: number;
  finalDaysInAR: number;
  peakDaysInAR: number;
  /** Collected / billed within the horizon, percent (depressed by claims still in process). */
  collectionRatePct: number;
  /** Long-run expected yield: (1 - d) + d * a, percent. */
  expectedYieldPct: number;
  /** Expected mean days from first submission to resolution. */
  expectedDaysToResolution: number;
  /** Rework touches = clearinghouse rejections + denials worked. */
  reworkTouches: number;
  reworkCost: number;
  reworkCostPctOfCollected: number;
  /** Expected share of claims paid with no rejection or denial: (1 - r) * (1 - d), percent. */
  expectedFirstPassPct: number;
}

export interface ClaimsResult {
  params: ClaimsParams;
  series: ClaimsPoint[];
  summary: ClaimsSummary;
}

/** Runs the model. Throws a ZodError on invalid parameters (NaN, out of range, non-integer). */
export function run(input: Partial<ClaimsParams> = {}): ClaimsResult {
  const p = claimsSchema.parse(input);
  const rng = mulberry32(p.seed);
  const T = p.days;
  const amt = p.averageClaimAmount;

  // Event buckets indexed by day (1..T). Events scheduled past the horizon stay outstanding.
  const toAdjudicate = new Array<number>(T + 2).fill(0); // claims whose first decision lands on this day
  const toAppealDecision = new Array<number>(T + 2).fill(0); // appealed claims decided on this day

  const schedule = (bucket: number[], day: number, n: number) => { if (n > 0 && day <= T) bucket[day] += n; };

  const series: ClaimsPoint[] = [];
  let billed = 0, collected = 0, deniedAmt = 0, writtenOff = 0;
  let submitted = 0, rejected = 0, denied = 0, paid = 0, lost = 0, peakDar = 0;
  const dailyBilled = p.claimsPerDay * amt;

  for (let day = 1; day <= T; day += 1) {
    // 1. Today's cohort is submitted; the clearinghouse rejects some, which are corrected and resubmitted.
    const n = p.claimsPerDay;
    submitted += n;
    billed += n * amt;
    const rej = binomial(rng, n, p.rejectionProbability);
    rejected += rej;
    schedule(toAdjudicate, day + p.paymentDelayDays, n - rej);
    schedule(toAdjudicate, day + REJECTION_CORRECTION_DAYS + p.paymentDelayDays, rej);

    // 2. Payer adjudication of claims due today: paid, or denied and sent to rework/appeal.
    const due = toAdjudicate[day];
    const den = binomial(rng, due, p.denialProbability);
    const paidNow = due - den;
    denied += den;
    deniedAmt += den * amt;
    schedule(toAppealDecision, day + p.paymentDelayDays, den);

    // 3. Appeal decisions due today: overturned (paid) or written off.
    const appeals = toAppealDecision[day];
    const won = binomial(rng, appeals, p.appealSuccessProbability);
    const lostNow = appeals - won;
    lost += lostNow;
    writtenOff += lostNow * amt;

    const paidClaims = paidNow + won;
    paid += paidClaims;
    const collectedToday = paidClaims * amt;
    collected += collectedToday;

    const ar = billed - collected - writtenOff;
    const dar = ar / dailyBilled;
    peakDar = Math.max(peakDar, dar);
    series.push({
      day, cumulativeBilled: billed, cumulativeCollected: collected, cumulativeDenied: deniedAmt,
      cumulativeWrittenOff: writtenOff, accountsReceivable: ar, daysInAR: dar, collectedToday,
    });
  }

  const d = p.denialProbability, a = p.appealSuccessProbability, r = p.rejectionProbability;
  const reworkCost = denied * p.reworkCostPerDenial;
  const ar = billed - collected - writtenOff;
  return {
    params: p,
    series,
    summary: {
      claimsSubmitted: submitted, claimsRejected: rejected, claimsDenied: denied, claimsPaid: paid,
      claimsWrittenOff: lost, claimsOutstanding: submitted - paid - lost,
      totalBilled: billed, totalCollected: collected, totalDeniedAmount: deniedAmt, totalWrittenOff: writtenOff,
      outstandingAR: ar, finalDaysInAR: ar / dailyBilled, peakDaysInAR: peakDar,
      collectionRatePct: billed > 0 ? (collected / billed) * 100 : 0,
      expectedYieldPct: ((1 - d) + d * a) * 100,
      expectedDaysToResolution: r * REJECTION_CORRECTION_DAYS + p.paymentDelayDays + d * p.paymentDelayDays,
      reworkTouches: rejected + denied, reworkCost,
      reworkCostPctOfCollected: collected > 0 ? (reworkCost / collected) * 100 : 0,
      expectedFirstPassPct: (1 - r) * (1 - d) * 100,
    },
  };
}
