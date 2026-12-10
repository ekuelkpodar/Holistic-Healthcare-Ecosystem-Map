"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { TLearningPath } from "@/lib/schemas";
import KnowledgeChecks from "@/components/encyclopedia/KnowledgeChecks";
import { useProgress } from "./progress";
import { ProgressBar } from "./PathProgress";

export default function PathModules({ path }: { path: TLearningPath }) {
  const { store, ready, toggle, reset } = useProgress();
  const done = new Set(store[path.id] ?? []);
  const firstOpen = path.modules.find((m) => !done.has(m.id))?.id ?? path.modules[0].id;
  const [open, setOpen] = useState<string | null>(null);
  // Open the first unfinished module once progress has loaded; afterwards only the learner changes what is open.
  useEffect(() => { if (ready) setOpen((o) => o ?? firstOpen); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  const current = open ?? path.modules[0].id;
  return (
    <div data-testid="path-modules">
      <div className="card mb-4 flex flex-wrap items-center gap-4">
        <div className="min-w-56 flex-1"><ProgressBar pathId={path.id} total={path.modules.length} /></div>
        <button type="button" className="btn" onClick={() => reset(path.id)} data-testid="progress-reset">Reset progress</button>
      </div>
      <ol className="space-y-3">
        {path.modules.map((m, i) => {
          const isOpen = current === m.id; const isDone = done.has(m.id);
          return (
            <li key={m.id} id={m.id} className="card !p-0" data-testid="module">
              <h3>
                <button type="button" className="flex w-full items-center gap-3 p-4 text-left" aria-expanded={isOpen} aria-controls={`${m.id}-body`} onClick={() => setOpen(isOpen ? "" : m.id)} data-testid="module-toggle">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${isDone ? "border-accent bg-accent text-white" : "border-border"}`} aria-hidden>{isDone ? "✓" : i + 1}</span>
                  <span className="font-semibold">{m.title}</span>
                  <span className="ml-auto text-xs text-muted">{isDone ? "Completed" : `Module ${i + 1}`}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={`${m.id}-body`} className="border-t border-border p-4">
                  <p className="text-sm"><strong>Objective:</strong> {m.objective}</p>
                  <p className="mt-2 text-sm leading-relaxed">{m.overview}</p>
                  <h4 className="label mt-4 mb-1">Read</h4>
                  <ul className="list-disc space-y-0.5 pl-5 text-sm">{m.readings.map((r) => <li key={r.href + r.label}><Link className="link" href={r.href}>{r.label}</Link></li>)}</ul>
                  {m.exercise && (<><h4 className="label mt-4 mb-1">Interactive exercise</h4>
                    <p className="text-sm"><Link className="link font-medium" href={m.exercise.href}>{m.exercise.label}</Link> — {m.exercise.task}</p></>)}
                  <h4 className="label mt-4 mb-2">Knowledge check</h4>
                  <KnowledgeChecks checks={m.knowledgeChecks} onAllCorrect={() => toggle(path.id, m.id, true)} />
                  <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={isDone} onChange={() => toggle(path.id, m.id)} data-testid="module-done" /> Mark module as completed</label>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
