/**
 * Seeded pseudo-random number generation for the Simulation Lab.
 * mulberry32 is a small, fast 32-bit PRNG: the same seed always yields the same stream,
 * which makes every stochastic simulation reproducible. Not cryptographically secure.
 */
export type Rng = () => number;

/** Returns a generator of uniform floats in [0, 1). */
export function mulberry32(seed: number): Rng {
  let a = (Number.isFinite(seed) ? Math.trunc(seed) : 0) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Bernoulli trial: true with probability p (p is clamped to [0, 1]). */
export function bernoulli(rng: Rng, p: number): boolean {
  if (!(p > 0)) return false;
  if (p >= 1) return true;
  return rng() < p;
}

/** Exponential variate with the given rate (mean 1/rate). Returns Infinity when rate <= 0. */
export function exponential(rng: Rng, rate: number): number {
  if (!(rate > 0)) return Infinity;
  return -Math.log(1 - rng()) / rate;
}

/** Standard normal variate (Box–Muller). */
export function normal(rng: Rng): number {
  const u = 1 - rng(); // (0, 1]
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Poisson variate with mean lambda.
 * Knuth's multiplication method for lambda < 30 (loop bounded by a hard cap);
 * rounded normal approximation for larger means.
 */
export function poisson(rng: Rng, lambda: number): number {
  if (!(lambda > 0) || !Number.isFinite(lambda)) return 0;
  if (lambda >= 30) return Math.max(0, Math.round(lambda + Math.sqrt(lambda) * normal(rng)));
  const limit = Math.exp(-lambda);
  let k = 0;
  let p = rng();
  while (p > limit && k < 1000) {
    k += 1;
    p *= rng();
  }
  return k;
}

/**
 * Binomial variate: number of successes in n trials with success probability p.
 * Exact (n Bernoulli draws) up to 5,000 trials; rounded, clipped normal approximation beyond that.
 */
export function binomial(rng: Rng, n: number, p: number): number {
  const trials = Math.max(0, Math.floor(Number.isFinite(n) ? n : 0));
  if (trials === 0 || !(p > 0)) return 0;
  if (p >= 1) return trials;
  if (trials > 5000) {
    const mean = trials * p;
    const sd = Math.sqrt(trials * p * (1 - p));
    return Math.min(trials, Math.max(0, Math.round(mean + sd * normal(rng))));
  }
  let k = 0;
  for (let i = 0; i < trials; i += 1) if (rng() < p) k += 1;
  return k;
}

/** Clamp a finite number into [min, max]. */
export function clamp(x: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, x));
}
