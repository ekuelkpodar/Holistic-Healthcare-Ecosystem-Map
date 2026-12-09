import { z } from "zod";
import { mulberry32 } from "./rng";

/**
 * Biological network propagation — random walk with restart (RWR) on a SYNTHETIC interaction network.
 * Node labels ("G01", "G02", …) are placeholders, NOT real genes or proteins.
 * Educational only; not a clinically validated disease model.
 */
export const MAX_NETWORK_NODES = 60;

export const networkSchema = z.object({
  /** Number of synthetic nodes. */
  nodes: z.number().int().min(8).max(MAX_NETWORK_NODES).default(30),
  /** Edges each new node attaches with (Barabási–Albert parameter m). */
  edgesPerNode: z.number().int().min(1).max(5).default(2),
  /** Restart probability r. */
  restartProbability: z.number().min(0.05).max(0.95).default(0.3),
  /** Indices of perturbed (seed) nodes; out-of-range indices are dropped, an empty set falls back to node 0. */
  seedNodes: z.array(z.number().int().min(0).max(MAX_NETWORK_NODES - 1)).max(MAX_NETWORK_NODES).default([5]),
  /** Random seed for the network generator. */
  seed: z.number().int().min(0).max(4294967295).default(3),
  /** Hard cap on iterations, so the loop is always bounded. */
  maxIterations: z.number().int().min(1).max(500).default(300),
  /** Convergence tolerance on the L1 change between iterations. */
  tolerance: z.number().min(1e-12).max(1e-2).default(1e-6),
});
export type NetworkParams = z.infer<typeof networkSchema>;
export const networkDefaults: NetworkParams = networkSchema.parse({});

export interface NetworkNode { index: number; label: string; degree: number; x: number; y: number }
export interface SyntheticNetwork { nodes: NetworkNode[]; edges: [number, number][]; adjacency: number[][] }
export interface RankedNode { rank: number; index: number; label: string; score: number; degree: number; isSeed: boolean }

export interface NetworkResult {
  params: NetworkParams;
  network: SyntheticNetwork;
  /** Effective seed set after validation. */
  seedNodes: number[];
  /** snapshots[t] is the probability vector p_t; snapshots[0] = p_0. */
  snapshots: number[][];
  /** deltas[t - 1] = || p_t - p_(t-1) ||_1 for t = 1..iterations. */
  deltas: number[];
  iterations: number;
  converged: boolean;
  /** Final scores (last snapshot). */
  scores: number[];
  ranking: RankedNode[];
}

export const nodeLabel = (index: number) => `G${String(index + 1).padStart(2, "0")}`;

/** Layout box used for node coordinates (SVG viewBox units). */
export const NETWORK_VIEW = { width: 640, height: 520 };

/**
 * Seeded Barabási–Albert-style generator: start from a complete graph on m + 1 nodes, then attach each
 * new node to m distinct existing nodes chosen with probability proportional to their degree.
 * The graph is connected by construction. Nodes are placed on a circle (deterministic layout).
 */
export function buildNetwork(nodeCount: number, m: number, seed: number): SyntheticNetwork {
  const n = Math.max(m + 1, Math.floor(nodeCount));
  const rng = mulberry32(seed);
  const adjacency: number[][] = Array.from({ length: n }, () => []);
  const edges: [number, number][] = [];
  const stubs: number[] = []; // each node appears once per incident edge -> degree-proportional sampling
  const link = (a: number, b: number) => {
    adjacency[a].push(b); adjacency[b].push(a); edges.push([a, b]); stubs.push(a, b);
  };
  for (let a = 0; a <= m; a += 1) for (let b = a + 1; b <= m; b += 1) link(a, b);
  for (let v = m + 1; v < n; v += 1) {
    const targets = new Set<number>();
    for (let attempt = 0; attempt < 20 * m && targets.size < m; attempt += 1) {
      targets.add(stubs[Math.floor(rng() * stubs.length)]);
    }
    for (let u = 0; u < v && targets.size < m; u += 1) targets.add(u); // deterministic fallback, bounded
    for (const u of [...targets].sort((a, b) => a - b)) link(v, u);
  }
  const cx = NETWORK_VIEW.width / 2, cy = NETWORK_VIEW.height / 2;
  const radius = Math.min(cx, cy) - 44;
  const nodes: NetworkNode[] = adjacency.map((nbrs, i) => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    return { index: i, label: nodeLabel(i), degree: nbrs.length, x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  });
  return { nodes, edges, adjacency };
}

/** One RWR update: p_next = (1 - r) * W * p + r * p0, with W the column-normalised adjacency matrix. */
export function rwrStep(adjacency: number[][], p: number[], p0: number[], r: number): number[] {
  const next = p0.map((v) => r * v);
  for (let j = 0; j < adjacency.length; j += 1) {
    const deg = adjacency[j].length;
    if (deg === 0 || p[j] === 0) continue;
    const share = ((1 - r) * p[j]) / deg; // column j of W spreads p_j equally over j's neighbours
    for (const i of adjacency[j]) next[i] += share;
  }
  return next;
}

/** Runs the model. Throws a ZodError on invalid parameters (NaN, out of range, non-integer). */
export function run(input: Partial<NetworkParams> = {}): NetworkResult {
  const p = networkSchema.parse(input);
  const network = buildNetwork(p.nodes, p.edgesPerNode, p.seed);
  const n = network.nodes.length;

  let seedNodes = [...new Set(p.seedNodes)].filter((i) => i < n).sort((a, b) => a - b);
  if (seedNodes.length === 0) seedNodes = [0];

  const p0 = new Array<number>(n).fill(0);
  for (const i of seedNodes) p0[i] = 1 / seedNodes.length;

  const snapshots: number[][] = [p0];
  const deltas: number[] = [];
  let converged = false;
  let current = p0;
  for (let t = 1; t <= p.maxIterations; t += 1) {
    const next = rwrStep(network.adjacency, current, p0, p.restartProbability);
    let delta = 0;
    for (let i = 0; i < n; i += 1) delta += Math.abs(next[i] - current[i]);
    snapshots.push(next);
    deltas.push(delta);
    current = next;
    if (delta < p.tolerance) { converged = true; break; }
  }

  return {
    params: { ...p, seedNodes },
    network, seedNodes, snapshots, deltas,
    iterations: deltas.length,
    converged,
    scores: current,
    ranking: rankNodes(network, current, seedNodes),
  };
}

/** Ranks nodes by score (descending; ties broken by index). */
export function rankNodes(network: SyntheticNetwork, scores: number[], seedNodes: number[]): RankedNode[] {
  const seeds = new Set(seedNodes);
  return network.nodes
    .map((nd) => ({ index: nd.index, label: nd.label, score: scores[nd.index] ?? 0, degree: nd.degree, isSeed: seeds.has(nd.index) }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((nd, i) => ({ rank: i + 1, ...nd }));
}
