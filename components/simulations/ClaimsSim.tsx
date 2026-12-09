"use client";

import { REJECTION_CORRECTION_DAYS, claimsDefaults, run, type ClaimsPoint } from "@/lib/simulations/claims";
import {
  ChartFigure, Fields, Interpretation, SeedNote, SeriesTable, SimLayout, SimLineChart, Stat, StatGrid, fmt, fmtCompact, useModel, useSimParams,
  type FieldSpec,
} from "./shared";

const FIELDS: FieldSpec[] = [
  { key: "claimsPerDay", label: "Claim volume", min: 1, max: 2000, step: 1, unit: "per day" },
  { key: "averageClaimAmount", label: "Average claim amount", min: 1, max: 100000, step: 1, unit: "credits", help: "Synthetic currency units (“credits”)." },
  { key: "rejectionProbability", label: "Clearinghouse rejection probability", min: 0, max: 1, step: 0.01, unit: "0–1", help: `Rejected claims are corrected and resubmitted after ${REJECTION_CORRECTION_DAYS} days.` },
  { key: "denialProbability", label: "Denial probability", min: 0, max: 1, step: 0.01, unit: "0–1", help: "At payer adjudication." },
  { key: "appealSuccessProbability", label: "Resubmission / appeal success", min: 0, max: 1, step: 0.01, unit: "0–1" },
  { key: "paymentDelayDays", label: "Payment delay", min: 1, max: 120, step: 1, unit: "days", help: "Submission (or appeal) to decision and payment." },
  { key: "reworkCostPerDenial", label: "Rework cost per denied claim", min: 0, max: 1000, step: 1, unit: "credits" },
  { key: "days", label: "Days simulated", min: 30, max: 365, step: 1, unit: "days" },
  { key: "seed", label: "Random seed", min: 0, max: 999999, step: 1, help: "Same seed and inputs give an identical run." },
];

export default function ClaimsSim() {
  const { params, setNumber, reset } = useSimParams(claimsDefaults);
  const { result, error } = useModel(run, params, claimsDefaults);
  const { series, summary: s } = result;
  const credits = (v: number) => `${fmtCompact(v)} cr`;

  return (
    <SimLayout title="Healthcare financial workflow" onReset={reset} error={error}
      controls={<Fields fields={FIELDS} params={params} onChange={setNumber} />}>
      <StatGrid>
        <Stat label="Billed" value={credits(s.totalBilled)} hint={`${fmt(s.claimsSubmitted)} claims`} />
        <Stat label="Collected" value={credits(s.totalCollected)} hint={`${fmt(s.collectionRatePct, 1)}% of billed so far`} />
        <Stat label="Days in A/R" value={fmt(s.finalDaysInAR, 1)} hint={`Peak ${fmt(s.peakDaysInAR, 1)} (simplified)`} />
        <Stat label="Outstanding A/R" value={credits(s.outstandingAR)} hint={`${fmt(s.claimsOutstanding)} claims in process`} />
        <Stat label="Denied (initial)" value={credits(s.totalDeniedAmount)} hint={`${fmt(s.claimsDenied)} claims`} />
        <Stat label="Written off" value={credits(s.totalWrittenOff)} hint={`${fmt(s.claimsWrittenOff)} claims`} />
        <Stat label="Rework burden" value={credits(s.reworkCost)} hint={`${fmt(s.reworkTouches)} touches; ${fmt(s.reworkCostPctOfCollected, 2)}% of collections`} />
        <Stat label="Expected yield" value={`${fmt(s.expectedYieldPct, 1)}%`} hint="Long-run share of billed collected" />
      </StatGrid>

      <Interpretation>
        <p>
          Of {fmt(s.claimsSubmitted)} synthetic claims, {fmt(s.claimsRejected)} were rejected at the clearinghouse and {fmt(s.claimsDenied)} were denied at adjudication.
          About {fmt(s.expectedFirstPassPct, 0)}% of claims are expected to be paid on the first pass; each of the rest needs at least one rework touch.
        </p>
        <p>
          Collections lag billing by roughly the payment delay: {credits(s.outstandingAR)} is still outstanding, equal to about {fmt(s.finalDaysInAR, 1)} days of billing.
          A claim takes about {fmt(s.expectedDaysToResolution, 0)} days on average to resolve, so days in A/R settles near that figure once the pipeline fills.
        </p>
        <p>
          Denials that fail on appeal become write-offs ({credits(s.totalWrittenOff)} so far); in the long run about {fmt(100 - s.expectedYieldPct, 1)}% of billed value is lost this way.
          Working denials cost {credits(s.reworkCost)} — lowering the denial probability reduces both write-offs and this administrative burden.
        </p>
      </Interpretation>

      <ChartFigure title="Cumulative billed versus collected"
        summary={`By day ${params.days}, ${credits(s.totalBilled)} was billed and ${credits(s.totalCollected)} collected; ${credits(s.totalDeniedAmount)} was initially denied and ${credits(s.totalWrittenOff)} written off.`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Synthetic credits" height={320}
          valueFormatter={credits}
          series={[
            { key: "cumulativeBilled", name: "Billed (solid)", style: 0 },
            { key: "cumulativeCollected", name: "Collected (dash-dot)", style: 3 },
            { key: "cumulativeDenied", name: "Denied (dashed)", style: 1 },
            { key: "cumulativeWrittenOff", name: "Written off (dotted)", style: 2 },
          ]} />
      </ChartFigure>

      <ChartFigure title="Days in accounts receivable (simplified)"
        summary={`Outstanding A/R divided by average daily billing rises as the pipeline fills and levels off near ${fmt(s.finalDaysInAR, 1)} days (peak ${fmt(s.peakDaysInAR, 1)}).`}>
        <SimLineChart data={series} xKey="day" xLabel="Day" yLabel="Days" height={220}
          valueFormatter={(v) => `${fmt(v, 1)} days`}
          series={[{ key: "daysInAR", name: "Days in A/R", style: 0 }]} />
        <SeriesTable<ClaimsPoint> caption="Daily cumulative claims cash flow" rows={series} maxRows={90}
          columns={[
            { key: "d", label: "Day", value: (r) => String(r.day) },
            { key: "b", label: "Billed", value: (r) => fmt(r.cumulativeBilled) },
            { key: "c", label: "Collected", value: (r) => fmt(r.cumulativeCollected) },
            { key: "dn", label: "Denied", value: (r) => fmt(r.cumulativeDenied) },
            { key: "w", label: "Written off", value: (r) => fmt(r.cumulativeWrittenOff) },
            { key: "ar", label: "A/R", value: (r) => fmt(r.accountsReceivable) },
            { key: "dar", label: "Days in A/R", value: (r) => fmt(r.daysInAR, 1) },
          ]} />
      </ChartFigure>
      <p className="text-xs text-muted"><SeedNote /></p>
    </SimLayout>
  );
}
