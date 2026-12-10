/** How long a "last checked" date stays current before the page warns the reader. */
export const STALE_AFTER_DAYS = 90;

export type Freshness = { state: "never" | "fresh" | "stale"; days: number | null };

/** Whole days between an ISO date (YYYY-MM-DD) and `now`; null if the date is missing or unparseable. */
export function daysSince(date: string | null | undefined, now: Date = new Date()): number | null {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const t = Date.parse(`${date}T00:00:00Z`);
  if (Number.isNaN(t)) return null;
  return Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - t) / 86_400_000);
}

export function freshness(date: string | null | undefined, now: Date = new Date()): Freshness {
  const days = daysSince(date, now);
  if (days === null) return { state: "never", days: null };
  return { state: days > STALE_AFTER_DAYS ? "stale" : "fresh", days };
}
