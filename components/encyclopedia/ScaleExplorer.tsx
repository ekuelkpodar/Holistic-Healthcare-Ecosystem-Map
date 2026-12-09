"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { TScaleLevel, TComplexityConcept, TCaseStudy } from "@/lib/schemas";

type Named = { id: string; name: string; href: string };
const COLORS = ["--purple", "--purple", "--green", "--green", "--amber", "--blue", "--rose"];

/** Visual scale explorer: navigate from molecules to society; trace case studies across scales. */
export default function ScaleExplorer({ levels, concepts, cases, names }: { levels: TScaleLevel[]; concepts: TComplexityConcept[]; cases: TCaseStudy[]; names: Record<string, Named> }) {
  const [level, setLevel] = useState(1);
  const [caseId, setCaseId] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  useEffect(() => { const l = Number(new URLSearchParams(window.location.search).get("level")); if (l >= 1 && l <= 7) setLevel(l); }, []);
  const pick = (l: number) => { setLevel(l); const url = new URL(window.location.href); url.searchParams.set("level", String(l)); window.history.replaceState(null, "", url); };
  const cs = cases.find((c) => c.id === caseId) ?? null;
  const cur = levels.find((l) => l.level === level);
  const sorted = [...levels].sort((a, b) => b.level - a.level);
  const activeStepLevel = cs ? cs.steps[step]?.level : null;
  const onKey = (e: React.KeyboardEvent) => { if (e.key === "ArrowUp") { e.preventDefault(); pick(Math.min(7, level + 1)); } if (e.key === "ArrowDown") { e.preventDefault(); pick(Math.max(1, level - 1)); } };
  return (
    <div data-testid="scale-explorer">
      <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div role="tablist" aria-label="Levels of organization (use up and down arrows)" aria-orientation="vertical" onKeyDown={onKey} className="space-y-1.5">
          {sorted.map((l) => {
            const w = 52 + l.level * 6.8;
            const inCase = cs?.steps.some((s) => s.level === l.level);
            const isStep = activeStepLevel === l.level;
            return (
              <button key={l.id} role="tab" type="button" aria-selected={level === l.level} tabIndex={level === l.level ? 0 : -1} onClick={() => pick(l.level)} data-testid={`scale-${l.level}`}
                className={`mx-auto block rounded-lg border-2 px-3 py-2 text-left text-sm ${level === l.level ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-accent"} ${isStep ? "ring-4 ring-accent" : ""}`} style={{ width: `${w}%` }}>
                <span className="flex items-center gap-2"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white" style={{ background: `var(${COLORS[l.level - 1]})`, textShadow: "0 0 2px #000" }}>{l.level}</span>
                  <span className="font-semibold">{l.name}</span>{inCase && <span className="ml-auto text-xs" aria-label="involved in selected case study">●</span>}</span>
                <span className="mt-0.5 block text-xs text-muted">{l.characteristicScale}</span>
              </button>
            );
          })}
          <p className="pt-1 text-center text-xs text-muted">Level 7 (society) at the top, level 1 (molecules) at the bottom. Wider = larger scale.</p>
        </div>
        {cur && (
          <div role="tabpanel" className="card" aria-live="polite">
            <p className="label">Level {cur.level} of 7 · {cur.characteristicScale}</p>
            <h3 className="h2">{cur.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{cur.explanation}</p>
            <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
              <div><h4 className="label mb-1">Entities</h4><ul className="flex flex-wrap gap-1.5">{cur.entities.map((e) => <li key={e} className="chip">{e}</li>)}</ul></div>
              <div><h4 className="label mb-1">Characteristic dynamics</h4><ul className="list-disc space-y-0.5 pl-5">{cur.dynamics.map((e) => <li key={e}>{e}</li>)}</ul></div>
              <div><h4 className="label mb-1">↑ How it shapes larger scales</h4><p>{cur.upwardLinks}</p></div>
              <div><h4 className="label mb-1">↓ How larger scales shape it</h4><p>{cur.downwardLinks}</p></div>
            </div>
            <div className="mt-4"><h4 className="label mb-1">Explore at this scale</h4>
              <ul className="flex flex-wrap gap-1.5">{[...cur.domainIds, ...cur.disciplineIds].map((i) => names[i] && <li key={i}><Link className="chip" href={names[i].href}>{names[i].name}</Link></li>)}</ul></div>
            <div className="mt-4"><h4 className="label mb-1">Complexity concepts most visible here</h4>
              <ul className="flex flex-wrap gap-1.5">{concepts.filter((c) => c.levels.includes(cur.level)).map((c) => <li key={c.id}><a className="chip" href={`#${c.id}`}>{c.name}</a></li>)}</ul></div>
          </div>
        )}
      </div>

      <section className="mt-8" id="case-studies">
        <h2 className="h2">Cross-scale case studies</h2>
        <p className="mt-1 max-w-3xl text-sm text-muted">Select a case and step through it: each event is tagged with the scale at which it happens, and the pyramid above highlights that level.</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Case studies">
          {cases.map((c) => <button key={c.id} type="button" className="btn" aria-pressed={caseId === c.id} onClick={() => { setCaseId(caseId === c.id ? null : c.id); setStep(0); }} data-testid="case-button">{c.title}</button>)}
        </div>
        {cs && (
          <div className="card mt-3" data-testid="case-detail">
            <p className="label">{cs.kind === "historical" ? "Historical case" : "Illustrative scenario (generic, not a specific real event)"}</p>
            <h3 className="h3">{cs.title}</h3>
            <p className="mt-1 text-sm text-muted">{cs.summary}</p>
            <div className="mt-3 flex items-center gap-2">
              <button type="button" className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>← Previous</button>
              <button type="button" className="btn-primary" disabled={step >= cs.steps.length - 1} onClick={() => setStep(step + 1)} data-testid="case-next">Next event →</button>
              <span className="text-sm text-muted" aria-live="polite">Event {step + 1} of {cs.steps.length}</span>
            </div>
            <ol className="mt-3 space-y-2">
              {cs.steps.map((s, i) => (
                <li key={i} className={`rounded-lg border p-3 text-sm ${i === step ? "border-accent bg-accent-soft" : "border-border"} ${i > step ? "opacity-50" : ""}`}>
                  <button type="button" className="chip mr-2" onClick={() => { setStep(i); pick(s.level); }}>Level {s.level} · {levels.find((l) => l.level === s.level)?.name}</button>{s.event}
                </li>
              ))}
            </ol>
            <ul className="mt-3 flex flex-wrap gap-1.5">{cs.conceptIds.map((c) => { const k = concepts.find((x) => x.id === c); return k ? <li key={c}><a className="chip" href={`#${c}`}>{k.name}</a></li> : null; })}
              {cs.domainIds.map((i) => names[i] && <li key={i}><Link className="chip" href={names[i].href}>{names[i].name}</Link></li>)}</ul>
          </div>
        )}
      </section>
    </div>
  );
}
