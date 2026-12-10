/** Small in-memory fixed-window rate limiter (per server instance). Use a shared store if you scale horizontally. */
const hits = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, limit = 10, windowMs = 60_000, now = Date.now()): { ok: boolean; retryAfter: number } {
  const e = hits.get(key);
  if (!e || e.reset <= now) { hits.set(key, { count: 1, reset: now + windowMs }); if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k); return { ok: true, retryAfter: 0 }; }
  if (e.count >= limit) return { ok: false, retryAfter: Math.ceil((e.reset - now) / 1000) };
  e.count++; return { ok: true, retryAfter: 0 };
}
