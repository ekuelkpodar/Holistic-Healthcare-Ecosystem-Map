"use client";
import { useProgress } from "./progress";

export function ProgressBar({ pathId, total }: { pathId: string; total: number }) {
  const { store, ready } = useProgress();
  const done = (store[pathId] ?? []).length;
  const pct = total ? Math.round((Math.min(done, total) / total) * 100) : 0;
  return (
    <div data-testid="path-progress">
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(done, total)} aria-label="Modules completed">
        <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-muted">{ready ? `${Math.min(done, total)} of ${total} modules completed` : `${total} modules`} · saved in this browser only</p>
    </div>
  );
}
