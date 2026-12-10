import { z } from "zod";

/**
 * Infectious disease transmission — deterministic SIR / SEIR compartmental ODEs integrated with RK4.
 * SYNTHETIC AND EDUCATIONAL: not a validated epidemiological forecasting tool.
 */
export const epidemicSchema = z.object({
  model: z.enum(["SIR", "SEIR"]).default("SIR"),
  population: z.number().int().min(100).max(100_000_000).default(100_000),
  /** Initially infectious people (clamped to the population). */
  initialInfected: z.number().int().min(1).max(100_000_000).default(10),
  /** Transmission rate beta, per day. */
  beta: z.number().min(0).max(3).default(0.4),
  /** Recovery rate gamma, per day (mean infectious period = 1 / gamma). */
  gamma: z.number().min(0.01).max(1).default(0.1),
  /** Incubation rate sigma, per day (SEIR only; mean latent period = 1 / sigma). */
  sigma: z.number().min(0.01).max(2).default(0.2),
  /** Intervention intensity: fractional reduction of beta from the start day onward. */
  interventionIntensity: z.number().min(0).max(1).default(0),
  interventionStartDay: z.number().int().min(0).max(730).default(30),
  days: z.number().int().min(10).max(730).default(180),
});
export type EpidemicParams = z.infer<typeof epidemicSchema>;
export const epidemicDefaults: EpidemicParams = epidemicSchema.parse({});

export interface EpidemicPoint {
  day: number;
  S: number;
  E: number;
  I: number;
  R: number;
  /** Effective reproduction number R_t = beta(t) / gamma * S / N. */
  Rt: number;
}

export interface EpidemicSummary {
  r0: number;
  /** R0 after the intervention takes effect: beta * (1 - intensity) / gamma. */
  r0WithIntervention: number;
  peakInfections: number;
  peakDay: number;
  /** Cumulative infections by the end of the run: N - S(end). */
  finalSize: number;
  attackRatePct: number;
  /** Classical herd-immunity threshold 1 - 1/R0 in percent (0 when R0 <= 1). */
  herdImmunityThresholdPct: number;
  finalRt: number;
  /** True when infections are still above one person at the end of the horizon. */
  stillActive: boolean;
}

export interface EpidemicResult {
  params: EpidemicParams;
  series: EpidemicPoint[];
  summary: EpidemicSummary;
}

type State = [number, number, number, number]; // S, E, I, R

/** Integration sub-steps per day (dt = 0.05 d keeps RK4 stable for the allowed rate bounds). */
const STEPS_PER_DAY = 20;

export function run(input: Partial<EpidemicParams> = {}): EpidemicResult {
  const p = epidemicSchema.parse(input);
  const N = p.population;
  const i0 = Math.min(p.initialInfected, N);
  const seir = p.model === "SEIR";
  const dt = 1 / STEPS_PER_DAY;

  const betaAt = (day: number) => (day >= p.interventionStartDay ? p.beta * (1 - p.interventionIntensity) : p.beta);

  const deriv = (y: State, beta: number): State => {
    const [S, E, I] = y;
    const infection = (beta * S * I) / N;
    if (seir) return [-infection, infection - p.sigma * E, p.sigma * E - p.gamma * I, p.gamma * I];
    return [-infection, 0, infection - p.gamma * I, p.gamma * I];
  };
  const add = (y: State, k: State, h: number): State => [y[0] + k[0] * h, y[1] + k[1] * h, y[2] + k[2] * h, y[3] + k[3] * h];

  let y: State = [N - i0, 0, i0, 0];
  const point = (day: number, s: State): EpidemicPoint => ({
    day, S: s[0], E: s[1], I: s[2], R: s[3], Rt: (betaAt(day) / p.gamma) * (s[0] / N),
  });
  const series: EpidemicPoint[] = [point(0, y)];
  let peakInfections = y[2];
  let peakDay = 0;

  for (let day = 0; day < p.days; day += 1) {
    const beta = betaAt(day); // piecewise constant within a day
    for (let s = 0; s < STEPS_PER_DAY; s += 1) {
      const k1 = deriv(y, beta);
      const k2 = deriv(add(y, k1, dt / 2), beta);
      const k3 = deriv(add(y, k2, dt / 2), beta);
      const k4 = deriv(add(y, k3, dt), beta);
      y = [
        Math.max(0, y[0] + (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])),
        Math.max(0, y[1] + (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])),
        Math.max(0, y[2] + (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])),
        Math.max(0, y[3] + (dt / 6) * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3])),
      ];
    }
    series.push(point(day + 1, y));
    if (y[2] > peakInfections) { peakInfections = y[2]; peakDay = day + 1; }
  }

  const r0 = p.beta / p.gamma;
  const last = series[series.length - 1];
  const finalSize = N - last.S;
  return {
    params: { ...p, initialInfected: i0 },
    series,
    summary: {
      r0,
      r0WithIntervention: (p.beta * (1 - p.interventionIntensity)) / p.gamma,
      peakInfections, peakDay, finalSize,
      attackRatePct: (finalSize / N) * 100,
      herdImmunityThresholdPct: r0 > 1 ? (1 - 1 / r0) * 100 : 0,
      finalRt: last.Rt,
      stillActive: last.I + last.E > 1,
    },
  };
}
