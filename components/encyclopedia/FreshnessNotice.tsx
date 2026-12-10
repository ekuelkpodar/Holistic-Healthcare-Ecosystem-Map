"use client";
import { useEffect, useState } from "react";
import { freshness, STALE_AFTER_DAYS, type Freshness } from "@/lib/freshness";

/**
 * Warns when a "last checked" date is missing or older than STALE_AFTER_DAYS.
 * The page is static, so the server renders the state as of the build and the browser re-evaluates it
 * against today's date after mount: the warning appears on its own once an entry ages past the limit.
 */
export default function FreshnessNotice({ date, initial, subject }: { date: string | null; initial: Freshness; subject: string }) {
  const [f, setF] = useState<Freshness>(initial);
  useEffect(() => { setF(freshness(date)); }, [date]);
  if (f.state === "fresh") return null;
  return (
    <p className="notice mb-4" role="note" data-testid="stale-notice" data-state={f.state}>
      <strong>{f.state === "never" ? "Not yet checked against the primary source." : `Last checked ${f.days} days ago.`}</strong>{" "}
      {f.state === "never"
        ? `${subject} was drafted by an AI model and its status and dates have not been compared with the primary source. Treat them as unconfirmed.`
        : `${subject} was last compared with its primary source on ${date}, more than ${STALE_AFTER_DAYS} days ago. Regulatory status changes; confirm it at the primary source before relying on it.`}
    </p>
  );
}
