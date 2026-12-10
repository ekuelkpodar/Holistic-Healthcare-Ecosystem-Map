import { z } from "zod";

/**
 * Healthcare infrastructure cascade — deterministic discrete-time (hourly) failure propagation on a
 * SYNTHETIC dependency graph. Generic and educational: no real facilities, networks or vulnerabilities.
 */
export const SERVICES = ["grid", "water", "telecom", "transport", "cloud", "depot"] as const;
export type ServiceId = (typeof SERVICES)[number];

export const cascadeSchema = z.object({
  /** Which service is interrupted. */
  target: z.enum(SERVICES).default("grid"),
  /** Outage duration in hours. */
  outageHours: z.number().int().min(1).max(168).default(24),
  /** Redundancy level: hours of local backup coverage each node has for unmet dependencies. */
  redundancyHours: z.number().int().min(0).max(48).default(4),
  /** Reference backup-generator fuel, hours (each hospital holds a multiple of this). */
  fuelHours: z.number().int().min(1).max(96).default(12),
  /** Recovery delay: hours a node needs to restart after all its dependencies are restored. */
  recoveryDelayHours: z.number().int().min(1).max(24).default(3),
});
export type CascadeParams = z.infer<typeof cascadeSchema>;
export const cascadeDefaults: CascadeParams = cascadeSchema.parse({});

/** 0 = Operating, 1 = Degraded, 2 = Down. */
export type NodeState = 0 | 1 | 2;
export const STATE_LABELS = ["Operating", "Degraded", "Down"] as const;
const CAPACITY = [1, 0.5, 0] as const;

export type NodeKind = "infrastructure" | "generator" | "hospital";
export interface Dependency {
  /** The dependency is met by the best-available member of this group (alternatives). */
  anyOf: string[];
  /** State the dependent node falls to when this dependency is unavailable and local backup is exhausted. */
  severity: "down" | "degraded";
  label: string;
}
export interface CascadeNodeDef {
  id: string;
  label: string;
  kind: NodeKind;
  x: number;
  y: number;
  deps: Dependency[];
  /** Generators only: multiple of the reference fuel hours held on site. */
  fuelFactor?: number;
  /** Generators only: the hospital served. */
  serves?: string;
}

export const CASCADE_VIEW = { width: 760, height: 500 };

const dep = (ids: string | string[], severity: Dependency["severity"], label: string): Dependency => ({
  anyOf: Array.isArray(ids) ? ids : [ids], severity, label,
});

const HOSPITALS = [
  { key: "a", name: "Hospital A", x: 80, fuelFactor: 1, cloud: true },
  { key: "b", name: "Hospital B", x: 270, fuelFactor: 0.5, cloud: true },
  { key: "c", name: "Hospital C", x: 460, fuelFactor: 1.5, cloud: true },
  { key: "d", name: "Hospital D", x: 650, fuelFactor: 0.25, cloud: false }, // keeps records on site
];

/** The synthetic dependency graph. Order matters only for display. */
export const CASCADE_NODES: CascadeNodeDef[] = [
  { id: "grid", label: "Grid power", kind: "infrastructure", x: 380, y: 40, deps: [] },
  { id: "water", label: "Water utility", kind: "infrastructure", x: 130, y: 130, deps: [dep("grid", "down", "pumping power")] },
  { id: "telecom", label: "Telecom network", kind: "infrastructure", x: 380, y: 130, deps: [dep("grid", "down", "power")] },
  { id: "transport", label: "Transport network", kind: "infrastructure", x: 630, y: 130, deps: [dep("telecom", "degraded", "dispatch and signalling")] },
  { id: "cloud", label: "Cloud / EHR hosting", kind: "infrastructure", x: 250, y: 230, deps: [dep("grid", "down", "power"), dep("telecom", "down", "connectivity")] },
  { id: "depot", label: "Supplier depot", kind: "infrastructure", x: 520, y: 230, deps: [dep("grid", "degraded", "power"), dep("telecom", "degraded", "ordering"), dep("transport", "down", "deliveries")] },
  ...HOSPITALS.map((h): CascadeNodeDef => ({
    id: `gen-${h.key}`, label: `Generator ${h.key.toUpperCase()}`, kind: "generator", x: h.x + 50, y: 345, deps: [],
    fuelFactor: h.fuelFactor, serves: `hospital-${h.key}`,
  })),
  ...HOSPITALS.map((h): CascadeNodeDef => ({
    id: `hospital-${h.key}`, label: h.name, kind: "hospital", x: h.x, y: 440,
    deps: [
      dep(["grid", `gen-${h.key}`], "down", "electrical power (grid or generator)"),
      dep("water", "degraded", "water"),
      dep("telecom", "degraded", "communications"),
      ...(h.cloud ? [dep("cloud", "degraded", "hosted records")] : []),
      dep("depot", "degraded", "supplies"),
      dep("transport", "degraded", "patient and staff transport"),
    ],
  })),
];

/** A node with this many simultaneously unavailable dependencies goes Down even if each alone only degrades it. */
export const COMPOUND_FAILURE_THRESHOLD = 3;
/** Hour at which the interruption begins (a short baseline is shown first). */
export const OUTAGE_START_HOUR = 6;

export interface CascadeTimelinePoint {
  hour: number;
  /** Mean hospital operating capacity, percent (Operating = 100, Degraded = 50, Down = 0). */
  hospitalCapacityPct: number;
  /** Mean capacity of the six infrastructure services, percent. */
  infrastructureCapacityPct: number;
  /** Number of nodes not Operating. */
  nodesImpaired: number;
}
export interface CascadeNodeOutcome {
  id: string;
  label: string;
  kind: NodeKind;
  worstState: NodeState;
  firstImpairedHour: number | null;
  hoursImpaired: number;
}
export interface CascadeSummary {
  /** 100 - minimum mean hospital capacity, percent. */
  peakImpactPct: number;
  peakImpactHour: number | null;
  /** Hours from outage start until every node is Operating again; null if not reached within the horizon. */
  timeToFullRecoveryHours: number | null;
  /** Sum over hours of lost hospital capacity, in hospital-hours (area between 100% and the capacity curve). */
  areaUnderDegradedCurve: number;
  nodesAffected: number;
  hospitalsAffected: number;
  firstHospitalImpactHour: number | null;
  horizonHours: number;
}
export interface CascadeResult {
  params: CascadeParams;
  nodes: CascadeNodeDef[];
  /** states[t][i] is the state of nodes[i] at hour t. */
  states: NodeState[][];
  timeline: CascadeTimelinePoint[];
  outcomes: CascadeNodeOutcome[];
  summary: CascadeSummary;
}

/** Runs the model. Throws a ZodError on invalid parameters (NaN, out of range, non-integer, unknown target). */
export function run(input: Partial<CascadeParams> = {}): CascadeResult {
  const p = cascadeSchema.parse(input);
  const nodes = CASCADE_NODES;
  const n = nodes.length;
  const idx = new Map(nodes.map((nd, i) => [nd.id, i]));
  const at = (id: string) => idx.get(id) as number;
  const targetIdx = at(p.target);
  const t0 = OUTAGE_START_HOUR;
  const tEnd = t0 + p.outageHours; // exclusive
  // Bounded horizon: outage + worst-case chained restarts + slack. Max 6 + 168 + 6 * 25 + 24 = 348 hours.
  const horizon = Math.max(48, tEnd + 6 * (p.recoveryDelayHours + 1) + 24);

  const fullFuel = nodes.map((nd) => (nd.kind === "generator" ? Math.max(1, Math.round(p.fuelHours * (nd.fuelFactor ?? 1))) : 0));
  const fuel = [...fullFuel];
  const buffer = new Array<number>(n).fill(p.redundancyHours);
  const counter = new Array<number>(n).fill(0); // restart / refuel progress

  const states: NodeState[][] = [new Array<NodeState>(n).fill(0)];

  for (let t = 1; t < horizon; t += 1) {
    const prev = states[t - 1];
    const next = new Array<NodeState>(n).fill(0);
    for (let i = 0; i < n; i += 1) {
      const nd = nodes[i];

      if (i === targetIdx && t >= t0 && t < tEnd) { next[i] = 2; counter[i] = 0; continue; }

      if (nd.kind === "generator") {
        const gridUp = prev[at("grid")] === 0;
        const resupply = prev[at("depot")] === 0 && prev[at("transport")] === 0;
        if (!gridUp) {
          counter[i] = 0;
          if (!resupply) fuel[i] = Math.max(0, fuel[i] - 1); // burning; fuel deliveries keep the tank level
        } else if (fuel[i] < fullFuel[i] && resupply) {
          counter[i] += 1;
          if (counter[i] >= p.recoveryDelayHours) { fuel[i] = fullFuel[i]; counter[i] = 0; }
        }
        next[i] = fuel[i] > 0 ? 0 : 2;
        continue;
      }

      let unavailable = 0, partial = 0, critical = false;
      for (const d of nd.deps) {
        let best: NodeState = 2;
        for (const id of d.anyOf) best = Math.min(best, prev[at(id)]) as NodeState;
        if (best === 2) { unavailable += 1; if (d.severity === "down") critical = true; }
        else if (best === 1) partial += 1;
      }

      if (unavailable === 0 && partial === 0) {
        if (prev[i] === 0) { next[i] = 0; buffer[i] = p.redundancyHours; counter[i] = 0; }
        else {
          counter[i] += 1;
          if (counter[i] >= p.recoveryDelayHours) { next[i] = 0; buffer[i] = p.redundancyHours; counter[i] = 0; }
          else next[i] = prev[i];
        }
      } else {
        counter[i] = 0;
        if (buffer[i] > 0) { buffer[i] -= 1; next[i] = 0; } // local backup covers the gap
        else next[i] = critical || unavailable >= COMPOUND_FAILURE_THRESHOLD ? 2 : 1;
      }
    }
    states.push(next);
  }

  const hospitalIdx = nodes.map((nd, i) => (nd.kind === "hospital" ? i : -1)).filter((i) => i >= 0);
  const serviceIdx = SERVICES.map((s) => at(s));
  const mean = (row: NodeState[], ids: number[]) => (ids.reduce((a, i) => a + CAPACITY[row[i]], 0) / ids.length) * 100;

  const timeline: CascadeTimelinePoint[] = states.map((row, hour) => ({
    hour,
    hospitalCapacityPct: mean(row, hospitalIdx),
    infrastructureCapacityPct: mean(row, serviceIdx),
    nodesImpaired: row.filter((s) => s !== 0).length,
  }));

  const outcomes: CascadeNodeOutcome[] = nodes.map((nd, i) => {
    let worst: NodeState = 0, first: number | null = null, hours = 0;
    for (let t = 0; t < horizon; t += 1) {
      const s = states[t][i];
      if (s !== 0) { hours += 1; if (first === null) first = t; if (s > worst) worst = s; }
    }
    return { id: nd.id, label: nd.label, kind: nd.kind, worstState: worst, firstImpairedHour: first, hoursImpaired: hours };
  });

  let minCap = 100, peakHour: number | null = null, area = 0, lastImpaired = -1, firstHospital: number | null = null;
  for (const pt of timeline) {
    if (pt.hospitalCapacityPct < minCap) { minCap = pt.hospitalCapacityPct; peakHour = pt.hour; }
    area += ((100 - pt.hospitalCapacityPct) / 100) * hospitalIdx.length;
    if (pt.nodesImpaired > 0) lastImpaired = pt.hour;
    if (firstHospital === null && pt.hospitalCapacityPct < 100) firstHospital = pt.hour;
  }

  return {
    params: p, nodes, states, timeline, outcomes,
    summary: {
      peakImpactPct: 100 - minCap,
      peakImpactHour: peakHour,
      timeToFullRecoveryHours: lastImpaired < 0 ? 0 : lastImpaired >= horizon - 1 ? null : lastImpaired + 1 - t0,
      areaUnderDegradedCurve: area,
      nodesAffected: outcomes.filter((o) => o.worstState !== 0).length,
      hospitalsAffected: outcomes.filter((o) => o.kind === "hospital" && o.worstState !== 0).length,
      firstHospitalImpactHour: firstHospital,
      horizonHours: horizon,
    },
  };
}
