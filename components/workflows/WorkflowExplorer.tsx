"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import type { TWorkflow } from "@/lib/schemas";

type Named = { id: string; name: string; href: string };
const KIND: Record<string, { color: string; dash: string; label: string }> = {
  normal: { color: "var(--muted)", dash: "", label: "Normal sequence (solid)" },
  branch: { color: "var(--amber)", dash: "7 4", label: "Branch / exception (dashed)" },
  feedback: { color: "var(--purple)", dash: "2 4", label: "Feedback loop (dotted)" },
};

/** Step-by-step workflow explorer: animated stage sequence, branch and feedback edges, per-stage inspector. */
export default function WorkflowExplorer({ wf, stakeholders, standards }: { wf: TWorkflow; stakeholders: Record<string, Named>; standards: Record<string, Named> }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const n = wf.stages.length;
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("stage");
    const i = wf.stages.findIndex((x) => x.id === s);
    if (i >= 0) setIdx(i);
  }, [wf]);
  useEffect(() => {
    if (!playing) { if (timer.current) clearInterval(timer.current); return; }
    timer.current = setInterval(() => setIdx((i) => { if (i >= n - 1) { setPlaying(false); return i; } return i + 1; }), 2200);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [playing, n]);
  const go = (i: number) => {
    const j = Math.max(0, Math.min(n - 1, i)); setIdx(j);
    const url = new URL(window.location.href); url.searchParams.set("stage", wf.stages[j].id); window.history.replaceState(null, "", url);
  };
  const stage = wf.stages[idx];

  // Serpentine layout
  const cols = 4, bw = 196, bh = 62, gx = 34, gy = 64, pad = 24;
  const rows = Math.ceil(n / cols);
  const W = pad * 2 + cols * bw + (cols - 1) * gx, H = pad * 2 + rows * bh + (rows - 1) * gy;
  const pos = wf.stages.map((_, i) => { const r = Math.floor(i / cols); const c = r % 2 === 0 ? i % cols : cols - 1 - (i % cols); return { x: pad + c * (bw + gx), y: pad + r * (bh + gy) }; });
  const at = new Map(wf.stages.map((s, i) => [s.id, i]));
  const center = (i: number) => ({ x: pos[i].x + bw / 2, y: pos[i].y + bh / 2 });
  const edgePath = (a: number, b: number, kind: string) => {
    const A = center(a), B = center(b);
    if (kind === "normal" && Math.abs(a - b) === 1) {
      if (pos[a].y === pos[b].y) { const dir = B.x > A.x ? 1 : -1; return `M${A.x + dir * bw / 2} ${A.y} L${B.x - dir * bw / 2 - dir * 2} ${B.y}`; }
      return `M${A.x} ${A.y + bh / 2} L${B.x} ${B.y - bh / 2 - 2}`;
    }
    // curved arc that bows away from the row line so it is visually distinct from the main sequence
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1;
    const bow = kind === "feedback" ? 46 : -46;
    const sy = pos[a].y === pos[b].y ? (kind === "feedback" ? bh / 2 : -bh / 2) : 0;
    return `M${A.x} ${A.y + sy} Q${mx - (dy / len) * bow} ${my + sy + (dx / len) * bow + (sy ? Math.sign(sy) * 30 : 0)} ${B.x} ${B.y + sy}`;
  };
  const wrap = (s: string) => { const w = s.split(" "); const lines: string[] = []; let cur = ""; for (const x of w) { if ((cur + " " + x).trim().length > 24) { lines.push(cur); cur = x; } else cur = (cur + " " + x).trim(); } if (cur) lines.push(cur); return lines.slice(0, 3); };
  const extra = wf.transitions.filter((t) => t.kind !== "normal");

  return (
    <div data-testid="workflow-explorer">
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Playback">
        <button type="button" className="btn" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous stage" data-testid="wf-prev"><SkipBack className="h-4 w-4" aria-hidden />Previous</button>
        <button type="button" className="btn-primary" onClick={() => { if (idx >= n - 1) setIdx(0); setPlaying((p) => !p); }} data-testid="wf-play">{playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}{playing ? "Pause" : "Play through"}</button>
        <button type="button" className="btn" onClick={() => go(idx + 1)} disabled={idx === n - 1} aria-label="Next stage" data-testid="wf-next">Next<SkipForward className="h-4 w-4" aria-hidden /></button>
        <button type="button" className="btn" onClick={() => { setPlaying(false); go(0); }}><RotateCcw className="h-4 w-4" aria-hidden />Restart</button>
        <p className="text-sm text-muted" aria-live="polite" data-testid="wf-position">Stage {idx + 1} of {n}: <strong className="text-fg">{stage.name}</strong></p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface p-2">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 640 }} role="group" aria-label={`${wf.name} stage diagram`} className="diagram">
          <defs>{Object.entries(KIND).map(([k, v]) => (<marker key={k} id={`wf-arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={v.color} /></marker>))}</defs>
          {wf.transitions.map((t, i) => {
            const a = at.get(t.from), b = at.get(t.to);
            if (a === undefined || b === undefined) return null;
            const k = KIND[t.kind];
            return <path key={i} d={edgePath(a, b, t.kind)} fill="none" stroke={k.color} strokeWidth={t.kind === "normal" ? 1.6 : 2} strokeDasharray={k.dash} markerEnd={`url(#wf-arrow-${t.kind})`}><title>{`${wf.stages[a].name} → ${wf.stages[b].name}${t.label ? `: ${t.label}` : ""}`}</title></path>;
          })}
          {wf.stages.map((s, i) => {
            const active = i === idx, done = i < idx;
            const lines = wrap(s.name);
            return (
              <g key={s.id} role="button" tabIndex={0} aria-pressed={active} aria-label={`Stage ${i + 1}: ${s.name}`} style={{ cursor: "pointer" }} onClick={() => { setPlaying(false); go(i); }}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPlaying(false); go(i); } }} data-testid="wf-stage">
                <rect x={pos[i].x} y={pos[i].y} width={bw} height={bh} rx={10} fill={active ? "var(--accent-soft)" : "var(--surface-2)"} stroke={active ? "var(--accent)" : "var(--border)"} strokeWidth={active ? 3 : 1.5} />
                <text x={pos[i].x + 12} y={pos[i].y + 17} fontSize={10} fontWeight={700} style={{ fill: active ? "var(--accent)" : "var(--muted)" }}>{done ? "✓ " : ""}{i + 1}</text>
                {lines.map((l, li) => <text key={li} x={pos[i].x + bw / 2} y={pos[i].y + bh / 2 + 4 + (li - (lines.length - 1) / 2) * 13} textAnchor="middle" fontSize={11.5} fontWeight={active ? 700 : 500}>{l}</text>)}
              </g>
            );
          })}
        </svg>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 px-2 pb-1 text-xs text-muted">
          {Object.entries(KIND).map(([k, v]) => <li key={k} className="flex items-center gap-1.5"><svg width="26" height="8" aria-hidden><line x1="0" y1="4" x2="26" y2="4" stroke={v.color} strokeWidth="2.5" strokeDasharray={v.dash} /></svg>{v.label}</li>)}
        </ul>
      </div>

      {extra.length > 0 && (
        <details className="card mt-3 !p-3" open>
          <summary className="cursor-pointer text-sm font-semibold">Branches and feedback loops ({extra.length}) — this workflow is not strictly linear</summary>
          <ul className="mt-2 grid gap-2 text-sm md:grid-cols-2">
            {extra.map((t, i) => (<li key={i} className="rounded-lg border border-border p-2"><span className="chip mr-1">{t.kind}</span>
              <button type="button" className="link" onClick={() => go(at.get(t.from) ?? 0)}>{wf.stages[at.get(t.from) ?? 0]?.name}</button> → <button type="button" className="link" onClick={() => go(at.get(t.to) ?? 0)}>{wf.stages[at.get(t.to) ?? 0]?.name}</button>
              {t.label && <span className="text-muted"> — {t.label}</span>}</li>))}
          </ul>
        </details>
      )}

      <section className="card mt-4" aria-live="polite" data-testid="wf-detail">
        <p className="label">Stage {idx + 1} of {n}</p>
        <h2 className="h2">{stage.name}</h2>
        <p className="mt-2 max-w-4xl text-sm">{stage.description}</p>
        <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Block title="Participants">
            <ul className="list-disc space-y-0.5 pl-5">{stage.actors.map((a) => <li key={a}>{a}</li>)}</ul>
            {stage.stakeholderIds.length > 0 && <ul className="mt-2 flex flex-wrap gap-1.5">{stage.stakeholderIds.map((i) => stakeholders[i] && <li key={i}><Link className="chip" href={stakeholders[i].href}>{stakeholders[i].name}</Link></li>)}</ul>}
          </Block>
          <Block title="Data inputs"><List items={stage.dataInputs} /></Block>
          <Block title="Data outputs"><List items={stage.dataOutputs} /></Block>
          <Block title="Standards">
            {stage.standardIds.length > 0 ? <ul className="flex flex-wrap gap-1.5">{stage.standardIds.map((i) => standards[i] && <li key={i}><Link className="chip" href={standards[i].href}>{standards[i].name}</Link></li>)}</ul> : <p className="text-muted">No registry standard is specific to this stage.</p>}
            {stage.standardsNote && <p className="mt-2 text-muted">{stage.standardsNote}</p>}
          </Block>
          <Block title="Technologies and systems"><List items={stage.technologies} /></Block>
          <Block title="AI opportunities"><List items={stage.aiOpportunities} /></Block>
          <Block title="Failure modes"><List items={stage.failureModes} /></Block>
          <Block title="Security and privacy considerations"><List items={stage.securityConsiderations} /></Block>
        </div>
      </section>
    </div>
  );
}
function Block({ title, children }: { title: string; children: React.ReactNode }) { return <div className="text-sm"><h3 className="label mb-1.5">{title}</h3>{children}</div>; }
function List({ items }: { items: string[] }) { return <ul className="list-disc space-y-0.5 pl-5">{items.map((a) => <li key={a}>{a}</li>)}</ul>; }
