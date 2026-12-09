"use client";

import { useMemo, useState } from "react";
import { NETWORK_VIEW, networkDefaults, rankNodes, run, type NetworkParams } from "@/lib/simulations/network-propagation";
import {
  ChartFigure, Interpretation, NumberControl, SeriesTable, SimLayout, SimLineChart, Stat, StatGrid, fmt, useModel,
} from "./shared";

const pct = (v: number, digits = 1) => `${fmt(v * 100, digits)}%`;

export default function NetworkPropagationSim() {
  const [params, setParams] = useState<NetworkParams>(networkDefaults);
  // "end" = show the converged state; a number = show iteration t while stepping.
  const [step, setStep] = useState<number | "end">("end");
  const { result, error } = useModel(run, params, networkDefaults);
  const { network, seedNodes, snapshots, deltas, iterations, converged } = result;

  const update = (patch: Partial<NetworkParams>) => {
    setParams((prev) => {
      const next = { ...prev, ...patch };
      // Keep the seed set valid when the network shrinks.
      const seeds = next.seedNodes.filter((i) => i < next.nodes);
      return { ...next, seedNodes: seeds.length > 0 ? seeds : [0] };
    });
  };
  const reset = () => { setParams(networkDefaults); setStep("end"); };
  const toggleSeed = (index: number) => {
    const has = params.seedNodes.includes(index);
    if (has && params.seedNodes.length === 1) return; // at least one seed is required
    update({ seedNodes: has ? params.seedNodes.filter((i) => i !== index) : [...params.seedNodes, index].sort((a, b) => a - b) });
  };

  const t = step === "end" ? iterations : Math.min(step, iterations);
  const scores = snapshots[t];
  const ranking = useMemo(() => rankNodes(network, scores, seedNodes), [network, scores, seedNodes]);
  const maxScore = Math.max(...scores, 1e-12);
  const seedSet = new Set(seedNodes);
  const topNonSeed = ranking.filter((r) => !r.isSeed).slice(0, 3);
  const seedMass = seedNodes.reduce((a, i) => a + scores[i], 0);
  const labelled = new Set(ranking.slice(0, network.nodes.length > 36 ? 8 : 12).map((r) => r.index));
  const convergence = deltas.map((delta, i) => ({ iteration: i + 1, delta: Math.max(delta, 1e-16) }));
  const cx = NETWORK_VIEW.width / 2, cy = NETWORK_VIEW.height / 2;

  return (
    <SimLayout title="Biological network propagation" onReset={reset} error={error}
      controls={
        <>
          <NumberControl label="Nodes" min={8} max={60} step={1} unit="nodes" value={params.nodes} onChange={(v) => update({ nodes: v })} help="Synthetic nodes G01, G02, … (not real genes)." />
          <NumberControl label="Network connectivity" min={1} max={5} step={1} unit="edges/node" value={params.edgesPerNode} onChange={(v) => update({ edgesPerNode: v })} help="Edges each new node attaches with." />
          <NumberControl label="Restart probability r" min={0.05} max={0.95} step={0.05} unit="0–1" value={params.restartProbability} onChange={(v) => update({ restartProbability: v })} help="Higher r keeps the signal closer to the seeds." />
          <NumberControl label="Random seed" min={0} max={999999} step={1} value={params.seed} onChange={(v) => update({ seed: v })} help="Controls the generated network wiring." />
          <fieldset>
            <legend className="text-sm font-medium text-fg">Perturbed (seed) nodes</legend>
            <p className="text-xs text-muted">Pick one or more. You can also select nodes in the diagram.</p>
            <div className="mt-2 grid max-h-44 grid-cols-4 gap-x-2 gap-y-1 overflow-auto rounded-lg border border-border p-2">
              {network.nodes.map((nd) => (
                <label key={nd.index} className="flex items-center gap-1 font-mono text-xs">
                  <input type="checkbox" className="accent-[var(--accent)]" checked={seedSet.has(nd.index)} onChange={() => toggleSeed(nd.index)} />
                  {nd.label}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      }>
      <StatGrid>
        <Stat label="Iteration shown" value={`${t} of ${iterations}`} hint={step === "end" ? (converged ? "Converged" : "Iteration cap reached") : "Stepping"} />
        <Stat label="Top non-seed node" value={topNonSeed[0] ? topNonSeed[0].label : "–"} hint={topNonSeed[0] ? `Score ${pct(topNonSeed[0].score)}` : undefined} />
        <Stat label="Score kept on seeds" value={pct(seedMass)} hint={`${seedNodes.length} seed node${seedNodes.length === 1 ? "" : "s"}`} />
        <Stat label="Network" value={`${network.nodes.length} / ${network.edges.length}`} hint="Nodes / edges" />
      </StatGrid>

      <section className="card" aria-label="Network diagram">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="h3">Synthetic interaction network</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Random walk playback">
            <button type="button" className="btn" onClick={() => setStep(0)}>Restart at t = 0</button>
            <button type="button" className="btn" disabled={t >= iterations} onClick={() => setStep(Math.min(t + 1, iterations))}>Step</button>
            <button type="button" className="btn-primary" disabled={step === "end"} onClick={() => setStep("end")}>Run to convergence</button>
          </div>
        </div>
        <p className="mt-1 text-sm text-muted" aria-live="polite">
          Iteration {t} of {iterations}. Node size and shading grow with score; the percentage under a label is that node&apos;s score. Seed nodes have a double ring and an “S” marker.
        </p>
        <svg viewBox={`0 0 ${NETWORK_VIEW.width} ${NETWORK_VIEW.height}`} className="diagram mt-2 h-auto w-full" role="group" aria-label={`Synthetic network of ${network.nodes.length} nodes and ${network.edges.length} edges. Select a node to toggle it as a seed.`}>
          <g aria-hidden>
            {network.edges.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={network.nodes[a].x} y1={network.nodes[a].y} x2={network.nodes[b].x} y2={network.nodes[b].y} stroke="var(--muted)" strokeOpacity={0.35} strokeWidth={1} />
            ))}
          </g>
          {network.nodes.map((nd) => {
            const score = scores[nd.index];
            const rel = Math.sqrt(score / maxScore);
            const r = 6 + 12 * rel;
            const isSeed = seedSet.has(nd.index);
            // Label sits outside the circle along the node's radius.
            const dx = nd.x - cx, dy = nd.y - cy;
            const len = Math.hypot(dx, dy) || 1;
            const lx = nd.x + (dx / len) * (r + 16), ly = nd.y + (dy / len) * (r + 14);
            return (
              <g key={nd.index} role="button" tabIndex={0} aria-pressed={isSeed} className="cursor-pointer"
                aria-label={`${nd.label}, score ${pct(score, 2)}, degree ${nd.degree}${isSeed ? ", seed node" : ""}`}
                onClick={() => toggleSeed(nd.index)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleSeed(nd.index); } }}>
                {isSeed && <circle cx={nd.x} cy={nd.y} r={r + 4} fill="none" stroke="var(--fg)" strokeWidth={1.5} />}
                <circle cx={nd.x} cy={nd.y} r={r} fill={`color-mix(in srgb, var(--accent) ${Math.round(12 + 88 * rel)}%, var(--surface))`} stroke="var(--accent)" strokeWidth={1.5} />
                {isSeed && <text x={nd.x} y={nd.y + 3.5} textAnchor="middle" fontSize={10} fontWeight={700} style={{ fill: "var(--accent-fg)" }}>S</text>}
                <text x={lx} y={ly} textAnchor="middle" fontSize={10} fontWeight={600}>{nd.label}</text>
                {labelled.has(nd.index) && <text x={lx} y={ly + 11} textAnchor="middle" fontSize={9} style={{ fill: "var(--muted)" }}>{pct(score)}</text>}
              </g>
            );
          })}
        </svg>
        <p className="text-xs text-muted">Synthetic network for teaching — nodes are placeholders, not real genes or proteins, and scores are not disease associations.</p>
      </section>

      <Interpretation>
        <p>
          Starting from {seedNodes.length === 1 ? "seed" : "seeds"} {seedNodes.map((i) => network.nodes[i].label).join(", ")}, the walk {converged ? `converged after ${iterations} iterations` : `did not converge within ${iterations} iterations`}.
          With restart probability r = {fmt(params.restartProbability, 2)}, {pct(seedMass, 0)} of the score stays on the seed set{step === "end" ? "" : ` at iteration ${t}`}.
        </p>
        {topNonSeed.length > 0 && (
          <p>
            The highest-scoring non-seed nodes are {topNonSeed.map((r) => `${r.label} (${pct(r.score)}, degree ${r.degree})`).join(", ")}.
            High scores go to nodes that are close to the seeds through many short paths — but well-connected hubs also score highly simply because they are hubs, a known bias of propagation methods.
          </p>
        )}
        <p>Lower r lets the signal diffuse further (scores flatten towards a degree-weighted distribution); higher r concentrates it near the seeds.</p>
      </Interpretation>

      <section className="card" aria-label="Top-scoring nodes">
        <h2 className="h3">Top-scoring nodes (iteration {t})</h2>
        <div className="mt-2 overflow-x-auto">
          <table className="table-atlas">
            <caption className="sr-only">Nodes ranked by random-walk-with-restart score</caption>
            <thead><tr><th scope="col">Rank</th><th scope="col">Node</th><th scope="col">Score</th><th scope="col">Degree</th><th scope="col">Role</th></tr></thead>
            <tbody>
              {ranking.slice(0, 10).map((r) => (
                <tr key={r.index}>
                  <td className="font-mono">{r.rank}</td><td className="font-mono">{r.label}</td>
                  <td className="font-mono">{pct(r.score, 2)}</td><td className="font-mono">{r.degree}</td>
                  <td>{r.isSeed ? "Seed" : "Reached by propagation"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SeriesTable caption="All nodes ranked by score" rows={ranking} maxRows={60}
          columns={[
            { key: "r", label: "Rank", value: (r) => String(r.rank) },
            { key: "n", label: "Node", value: (r) => r.label },
            { key: "s", label: "Score", value: (r) => pct(r.score, 3) },
            { key: "d", label: "Degree", value: (r) => String(r.degree) },
            { key: "role", label: "Seed", value: (r) => (r.isSeed ? "yes" : "no") },
          ]} />
      </section>

      <ChartFigure title="Convergence"
        summary={`The change between successive score vectors (L1 norm) shrinks geometrically, by roughly a factor of ${fmt(1 - params.restartProbability, 2)} per iteration, reaching ${deltas.length ? deltas[deltas.length - 1].toExponential(1) : "0"} after ${iterations} iterations. Log scale.`}>
        <SimLineChart data={convergence} xKey="iteration" xLabel="Iteration" yLabel="L1 change (log)" height={220} yScale="log" yDomain={["auto", "auto"]}
          yTickFormatter={(v) => v.toExponential(0)} valueFormatter={(v) => v.toExponential(2)}
          series={[{ key: "delta", name: "L1 change", style: 0 }]}
          referenceLinesX={step === "end" ? undefined : [{ x: Math.max(1, t), label: `Shown: t = ${t}` }]} />
        <SeriesTable caption="Convergence by iteration" rows={convergence} maxRows={60}
          columns={[
            { key: "i", label: "Iteration", value: (r) => String(r.iteration) },
            { key: "d", label: "L1 change", value: (r) => r.delta.toExponential(3) },
          ]} />
      </ChartFigure>
    </SimLayout>
  );
}
