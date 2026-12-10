"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Core, ElementDefinition, LayoutOptions } from "cytoscape";
import { Maximize2, RotateCcw, Download, Search, Table2, Network, Focus, Route, Plus, Minus, Image as ImageIcon } from "lucide-react";
import type { TGraphEdge, TGraphNode } from "@/lib/schemas";
import { DEFAULT_EVIDENCE_TIERS, EVIDENCE_TYPES } from "@/lib/schemas";

type Graph = { nodes: TGraphNode[]; edges: TGraphEdge[] };
type LayoutName = "radial" | "force" | "hierarchical" | "dependency";

/** Shape + colour per entity type, so type is never conveyed by colour alone. */
const TYPE_STYLE: Record<string, { shape: string; color: string; rank: number }> = {
  Ecosystem: { shape: "star", color: "--accent", rank: 0 },
  "Macro-system": { shape: "hexagon", color: "--accent", rank: 1 },
  "Taxonomy layer": { shape: "round-rectangle", color: "--muted", rank: 2 },
  Domain: { shape: "round-rectangle", color: "layer", rank: 3 },
  Subdomain: { shape: "ellipse", color: "layer", rank: 4 },
  Technology: { shape: "diamond", color: "--blue", rank: 5 },
  "Data standard": { shape: "tag", color: "--cyan", rank: 5 },
  Regulation: { shape: "octagon", color: "--rose", rank: 5 },
  Stakeholder: { shape: "triangle", color: "--amber", rank: 5 },
  Company: { shape: "rectangle", color: "--amber", rank: 6 },
  Dataset: { shape: "barrel", color: "--green", rank: 6 },
  Workflow: { shape: "rhomboid", color: "--green", rank: 5 },
  "Scientific discipline": { shape: "pentagon", color: "--purple", rank: 5 },
};
const DEFAULT_STYLE = { shape: "ellipse", color: "--purple", rank: 7 };
const LAYER_VAR: Record<string, string> = { "layer-1": "--purple", "layer-2": "--green", "layer-3": "--cyan", "layer-4": "--blue", "layer-5": "--amber", "layer-6": "--rose" };
const LAYER_NAMES: Record<string, string> = { "layer-1": "I · Life sciences", "layer-2": "II · Clinical delivery", "layer-3": "III · Devices & robotics", "layer-4": "IV · Health IT & data", "layer-5": "V · Operations & economics", "layer-6": "VI · Population, governance" };
type Tier = (typeof EVIDENCE_TYPES)[number];
/** Evidence tiers, strongest first. `optIn` tiers are hidden until the reader asks for them. */
const EVIDENCE_STYLE: Record<Tier, { line: string; width: number; name: string; meaning: string; optIn: boolean }> = {
  factual: { line: "solid", width: 2.2, name: "Cited", meaning: "Carries at least one source that supports the relationship. Thick solid line.", optIn: false },
  curated: { line: "solid", width: 1.2, name: "Curated", meaning: "Hand-written, textbook-level statement with no source attached yet. Thin solid line.", optIn: false },
  structural: { line: "solid", width: 1.2, name: "Atlas structure", meaning: "Membership in the Atlas's own taxonomy (system, layer, domain, subdomain). True by definition of this custom framework, not an external fact. Thin solid line.", optIn: false },
  inferred: { line: "dashed", width: 1.2, name: "Inferred", meaning: "Generated mechanically from AI-drafted entity metadata, for example “this technology is listed under this domain”. Not individually checked. Dashed line.", optIn: true },
  conceptual: { line: "dotted", width: 1.2, name: "Conceptual", meaning: "Editorial “related to” links and teaching-model flows. A reading aid, not a claim about the world. Dotted line.", optIn: true },
  synthetic: { line: "dashed", width: 1.2, name: "Synthetic", meaning: "Involves an invented example entity such as a synthetic patient or claim. Dashed line; the node has a dashed border.", optIn: true },
};
const DEFAULT_TIERS = new Set<string>(DEFAULT_EVIDENCE_TIERS);
type Level = "ecosystem" | "core" | "full";
const LEVEL_URL: Record<Level, string> = { ecosystem: "/api/graph/ecosystem", core: "/api/graph/core", full: "/api/graph" };
const LEVEL_RANK: Record<Level, number> = { ecosystem: 0, core: 1, full: 2 };
const DEPENDENCY_RELS = new Set(["DEPENDS_ON", "ENABLES", "USES_STANDARD", "REGULATES", "CONSUMES_DATA", "GENERATES_DATA", "SUPPORTS", "MITIGATES", "AFFECTS"]);
const HIERARCHY_TYPES = new Set(["Macro-system", "Domain", "Subdomain"]);
const MAX_EXPAND = 60;

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888";
}

export default function GraphExplorer({ mode, initialFocus, totals }: { mode: "ecosystem" | "knowledge"; initialFocus?: string; totals?: { nodes: number; edges: number } }) {
  const [graph, setGraph] = useState<Graph | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [loading, setLoading] = useState(false);
  const [tiers, setTiers] = useState<Set<string>>(DEFAULT_TIERS);
  const levelRef = useRef<Level | null>(null);
  const initialised = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [visible, setVisible] = useState<Set<string>>(new Set());
  const [parentOf, setParentOf] = useState<Map<string, string>>(new Map());
  const [selected, setSelected] = useState<string | null>(null);
  const [layout, setLayout] = useState<LayoutName>(mode === "ecosystem" ? "radial" : "force");
  const [hiddenRels, setHiddenRels] = useState<Set<string>>(new Set());
  const [hiddenTypes, setHiddenTypes] = useState<Set<string>>(new Set());
  const [hiddenLayers, setHiddenLayers] = useState<Set<string>>(new Set());
  const [focusMode, setFocusMode] = useState(false);
  const [view, setView] = useState<"graph" | "table">("graph");
  const [query, setQuery] = useState("");
  const [pathStart, setPathStart] = useState<string | null>(null);
  const [pathNodes, setPathNodes] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [pendingExpand, setPendingExpand] = useState<string | null>(null);
  const [themeTick, setThemeTick] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);

  // ---- Load the graph in stages (static JSON) ----
  // ecosystem: taxonomy skeleton for first paint · core: every node + default-tier edges · full: adds the opt-in tiers.
  // Each stage is a superset of the one before, so selection and expansion state carry over.
  const ensure = useCallback(async (want: Level): Promise<boolean> => {
    if (levelRef.current && LEVEL_RANK[levelRef.current] >= LEVEL_RANK[want]) return true;
    levelRef.current = want;
    setLoading(true);
    try {
      const r = await fetch(LEVEL_URL[want]);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const g = (await r.json()) as Graph;
      if (levelRef.current === want) { setGraph(g); setLevel(want); }
      return true;
    } catch (e) { setError(String(e)); return false; } finally { setLoading(false); }
  }, []);
  useEffect(() => { void ensure(mode === "ecosystem" && !initialFocus ? "ecosystem" : "core"); }, [ensure, mode, initialFocus]);

  const byId = useMemo(() => new Map((graph?.nodes ?? []).map((n) => [n.id, n])), [graph]);
  const adj = useMemo(() => {
    const m = new Map<string, TGraphEdge[]>();
    for (const e of graph?.edges ?? []) {
      if (!tiers.has(e.evidenceType)) continue;
      (m.get(e.sourceNodeId) ?? m.set(e.sourceNodeId, []).get(e.sourceNodeId)!).push(e);
      (m.get(e.targetNodeId) ?? m.set(e.targetNodeId, []).get(e.targetNodeId)!).push(e);
    }
    return m;
  }, [graph, tiers]);
  /** Relationships of each node that exist in the loaded data but sit in a tier that is switched off. */
  const hiddenByTier = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of graph?.edges ?? []) if (!tiers.has(e.evidenceType)) { m.set(e.sourceNodeId, (m.get(e.sourceNodeId) ?? 0) + 1); m.set(e.targetNodeId, (m.get(e.targetNodeId) ?? 0) + 1); }
    return m;
  }, [graph, tiers]);
  const layerOf = useCallback((n: TGraphNode | undefined): string | null => {
    if (!n) return null;
    const own = n.properties?.layerId as string | undefined;
    if (own) return own;
    const d = n.domainIds?.[0];
    return d ? ((byId.get(d)?.properties?.layerId as string | undefined) ?? null) : null;
  }, [byId]);

  const initial = useCallback((g: Graph): Set<string> => {
    const has = (id: string) => g.nodes.some((n) => n.id === id);
    if (initialFocus && has(initialFocus)) {
      const s = new Set<string>([initialFocus]);
      const nb = g.edges.filter((e) => DEFAULT_TIERS.has(e.evidenceType) && (e.sourceNodeId === initialFocus || e.targetNodeId === initialFocus));
      for (const e of nb.slice(0, MAX_EXPAND)) { s.add(e.sourceNodeId); s.add(e.targetNodeId); }
      return s;
    }
    if (mode === "ecosystem") return new Set(g.nodes.filter((n) => n.type === "Ecosystem" || n.type === "Macro-system").map((n) => n.id));
    // Knowledge mode opens on the strongest tier: every entity that takes part in a cited relationship.
    const cited = new Set<string>();
    for (const e of g.edges) if (e.evidenceType === "factual") { cited.add(e.sourceNodeId); cited.add(e.targetNodeId); }
    return cited.size ? cited : new Set(g.nodes.filter((n) => n.type === "Domain").map((n) => n.id));
  }, [initialFocus, mode]);

  useEffect(() => {
    if (!graph || initialised.current) return;
    initialised.current = true;
    setVisible(initial(graph));
    if (initialFocus && graph.nodes.some((n) => n.id === initialFocus)) setSelected(initialFocus);
  }, [graph, initial, initialFocus]);

  // ---- Derived visible subgraph ----
  const nodePasses = useCallback((n: TGraphNode) => {
    if (hiddenTypes.has(n.type)) return false;
    const l = layerOf(n);
    if (l && hiddenLayers.has(l)) return false;
    return true;
  }, [hiddenTypes, hiddenLayers, layerOf]);

  const shown = useMemo(() => {
    if (!graph) return { nodes: [] as TGraphNode[], edges: [] as TGraphEdge[] };
    const nodes = graph.nodes.filter((n) => visible.has(n.id) && nodePasses(n));
    const ids = new Set(nodes.map((n) => n.id));
    const edges = graph.edges.filter((e) => tiers.has(e.evidenceType) && ids.has(e.sourceNodeId) && ids.has(e.targetNodeId) && !hiddenRels.has(e.relationshipType)
      && (layout !== "dependency" || DEPENDENCY_RELS.has(e.relationshipType) || e.relationshipType === "PART_OF"));
    return { nodes, edges };
  }, [graph, visible, nodePasses, hiddenRels, layout, tiers]);

  const allRelTypes = useMemo(() => Array.from(new Set((graph?.edges ?? []).map((e) => e.relationshipType))).sort(), [graph]);
  const allTypes = useMemo(() => Array.from(new Set((graph?.nodes ?? []).map((n) => n.type))).sort((a, b) => (TYPE_STYLE[a]?.rank ?? 9) - (TYPE_STYLE[b]?.rank ?? 9) || a.localeCompare(b)), [graph]);

  /** The data stage the current tier selection needs: opt-in tiers live only in the full graph. */
  const needed: Level = [...tiers].some((t) => !DEFAULT_TIERS.has(t)) ? "full" : "core";

  // ---- Actions ----
  const expand = useCallback((id: string, kind: "children" | "all") => {
    if (!graph) return;
    if (kind === "all" && (!level || LEVEL_RANK[level] < LEVEL_RANK[needed])) { setPendingExpand(id); void ensure(needed); return; }
    const es = adj.get(id) ?? [];
    let candidates: string[];
    const children = es.filter((e) => e.relationshipType === "PART_OF" && e.targetNodeId === id && HIERARCHY_TYPES.has(byId.get(e.sourceNodeId)?.type ?? "")).map((e) => e.sourceNodeId);
    if (kind === "children" && children.length) candidates = children;
    else candidates = es.filter((e) => !hiddenRels.has(e.relationshipType)).map((e) => (e.sourceNodeId === id ? e.targetNodeId : e.sourceNodeId));
    const fresh = Array.from(new Set(candidates)).filter((c) => !visible.has(c) && byId.get(c) && nodePasses(byId.get(c)!));
    fresh.sort((a, b) => (TYPE_STYLE[byId.get(a)!.type]?.rank ?? 9) - (TYPE_STYLE[byId.get(b)!.type]?.rank ?? 9));
    const add = fresh.slice(0, MAX_EXPAND);
    if (add.length === 0) {
      const more = hiddenByTier.get(id) ?? 0;
      const optIn = level !== "full" ? " Inferred and conceptual relationships are an opt-in layer: tick them under “Evidence tiers”." : more ? ` ${more} more relationship${more === 1 ? " is" : "s are"} in tiers that are switched off.` : "";
      setMessage(`No further ${kind === "children" ? "children or " : ""}neighbours to add for “${byId.get(id)?.label}” in the selected evidence tiers.${optIn}`);
      return;
    }
    setVisible((v) => new Set([...v, ...add]));
    setParentOf((p) => { const m = new Map(p); for (const a of add) if (!m.has(a)) m.set(a, id); return m; });
    setMessage(`Added ${add.length} node${add.length === 1 ? "" : "s"} connected to “${byId.get(id)?.label}”${fresh.length > add.length ? ` (${fresh.length - add.length} more available — expand again)` : ""}.`);
  }, [graph, adj, byId, visible, hiddenRels, nodePasses, level, needed, ensure, hiddenByTier]);

  // An "expand neighbours" request made while only the skeleton was loaded runs once the core graph arrives.
  useEffect(() => {
    if (pendingExpand && level && LEVEL_RANK[level] >= LEVEL_RANK[needed]) { const id = pendingExpand; setPendingExpand(null); expand(id, "all"); }
  }, [pendingExpand, level, needed, expand]);

  const toggleTier = useCallback((t: Tier) => {
    const next = new Set(tiers);
    if (next.has(t)) next.delete(t); else next.add(t);
    setTiers(next);
    if ([...next].some((x) => !DEFAULT_TIERS.has(x))) void ensure("full");
    else void ensure("core");
    setMessage(`${EVIDENCE_STYLE[t].name} relationships ${next.has(t) ? "shown" : "hidden"}.`);
  }, [tiers, ensure]);

  const collapse = useCallback((id: string) => {
    const remove = new Set<string>();
    let frontier = [id];
    while (frontier.length) {
      const next: string[] = [];
      for (const [child, parent] of parentOf) if (frontier.includes(parent) && !remove.has(child)) { remove.add(child); next.push(child); }
      frontier = next;
    }
    if (remove.size === 0) { setMessage("Nothing to collapse: no nodes were expanded from this node."); return; }
    setVisible((v) => new Set([...v].filter((x) => !remove.has(x))));
    setParentOf((p) => new Map([...p].filter(([c]) => !remove.has(c))));
    setMessage(`Collapsed ${remove.size} node${remove.size === 1 ? "" : "s"}.`);
  }, [parentOf]);

  const reset = useCallback(() => {
    if (!graph) return;
    setVisible(initial(graph)); setParentOf(new Map()); setSelected(null); setPathNodes([]); setPathStart(null);
    setHiddenRels(new Set()); setHiddenTypes(new Set()); setHiddenLayers(new Set()); setFocusMode(false); setQuery(""); setTiers(DEFAULT_TIERS);
    setMessage("View reset.");
  }, [graph, initial]);

  const reveal = useCallback((id: string) => {
    setVisible((v) => (v.has(id) ? v : new Set([...v, id])));
    setSelected(id);
    const cy = cyRef.current;
    setTimeout(() => { const el = cy?.getElementById(id); if (el && el.nonempty()) cy!.animate({ center: { eles: el }, duration: 250 }); }, 350);
  }, []);

  const findPath = useCallback((from: string, to: string) => {
    if (!graph) return;
    const prev = new Map<string, string>(); const seen = new Set([from]); const q = [from];
    let found = from === to;
    while (q.length && !found) {
      const cur = q.shift()!;
      for (const e of adj.get(cur) ?? []) {
        const o = e.sourceNodeId === cur ? e.targetNodeId : e.sourceNodeId;
        if (seen.has(o)) continue;
        seen.add(o); prev.set(o, cur);
        if (o === to) { found = true; break; }
        q.push(o);
      }
    }
    if (!found) { setMessage("No path found between the two nodes."); setPathNodes([]); return; }
    const path = [to]; let p = to;
    while (prev.has(p)) { p = prev.get(p)!; path.unshift(p); }
    setPathNodes(path);
    setVisible((v) => new Set([...v, ...path]));
    setMessage(`Shortest path (${path.length - 1} hop${path.length === 2 ? "" : "s"}): ${path.map((x) => byId.get(x)?.label).join(" → ")}`);
  }, [graph, adj, byId]);

  const download = (name: string, text: string, type: string) => {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a"); a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  };

  // ---- Cytoscape lifecycle ----
  useEffect(() => {
    const obs = new MutationObserver(() => setThemeTick((t) => t + 1));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (view !== "graph" || !containerRef.current || !graph) return;
    let cancelled = false;
    (async () => {
      const cytoscape = (await import("cytoscape")).default;
      if (cancelled || !containerRef.current) return;
      const fg = cssVar("--fg"), border = cssVar("--border"), surface = cssVar("--surface"), muted = cssVar("--muted"), accent = cssVar("--accent");
      const pathSet = new Set(pathNodes);
      const elements: ElementDefinition[] = [
        ...shown.nodes.map((n) => {
          const st = TYPE_STYLE[n.type] ?? DEFAULT_STYLE;
          const l = layerOf(n);
          const color = st.color === "layer" ? cssVar(LAYER_VAR[l ?? ""] ?? "--muted") : cssVar(st.color);
          const big = n.type === "Ecosystem" ? 54 : n.type === "Macro-system" ? 44 : n.type === "Domain" ? 34 : 24;
          return { data: { id: n.id, label: n.label, color, shape: st.shape, size: big, rank: st.rank, synthetic: n.status === "synthetic" ? 1 : 0, inPath: pathSet.has(n.id) ? 1 : 0 } };
        }),
        ...shown.edges.map((e) => ({ data: { id: e.id, source: e.sourceNodeId, target: e.targetNodeId, label: e.relationshipType.replace(/_/g, " "), line: EVIDENCE_STYLE[e.evidenceType]?.line ?? "solid", w: EVIDENCE_STYLE[e.evidenceType]?.width ?? 1.2, inPath: pathSet.has(e.sourceNodeId) && pathSet.has(e.targetNodeId) ? 1 : 0 } })),
      ];
      cyRef.current?.destroy();
      const showEdgeLabels = shown.edges.length <= 45;
      const cy = cytoscape({
        container: containerRef.current, elements, minZoom: 0.15, maxZoom: 3, wheelSensitivity: 0.25,
        style: [
          { selector: "node", style: { "background-color": "data(color)", shape: "data(shape)" as never, width: "data(size)", height: "data(size)", label: "data(label)", color: fg, "font-size": 10, "text-wrap": "wrap", "text-max-width": "110px", "text-valign": "bottom", "text-margin-y": 4, "border-width": 1.5, "border-color": surface, "text-background-color": surface, "text-background-opacity": 0.75, "text-background-padding": "2px" } },
          { selector: "node[synthetic = 1]", style: { "border-style": "dashed", "border-color": fg, "border-width": 2 } },
          { selector: "node[inPath = 1]", style: { "border-color": accent, "border-width": 4 } },
          { selector: "node:selected", style: { "border-color": fg, "border-width": 4 } },
          { selector: "edge", style: { width: "data(w)", "line-color": border, "target-arrow-color": muted, "target-arrow-shape": "triangle", "arrow-scale": 0.9, "curve-style": "bezier", "line-style": "data(line)" as never, label: showEdgeLabels ? "data(label)" : "", "font-size": 7, color: muted, "text-rotation": "autorotate", "text-background-color": surface, "text-background-opacity": 0.8, "text-background-padding": "1px" } },
          { selector: "edge[inPath = 1]", style: { "line-color": accent, "target-arrow-color": accent, width: 3, label: "data(label)" } },
          { selector: ".faded", style: { opacity: 0.12 } },
          { selector: "edge.hl", style: { "line-color": accent, "target-arrow-color": accent, width: 2.2, label: "data(label)" } },
        ],
      });
      const root = selected && shown.nodes.some((n) => n.id === selected) ? selected : shown.nodes.find((n) => n.type === "Ecosystem")?.id ?? shown.nodes[0]?.id;
      const opts: Record<LayoutName, LayoutOptions> = {
        radial: { name: "concentric", concentric: (n: { data: (k: string) => number }) => 10 - n.data("rank"), levelWidth: () => 1, minNodeSpacing: 28, animate: false, padding: 30 } as never,
        force: { name: "cose", animate: false, nodeRepulsion: () => 9000, idealEdgeLength: () => 90, padding: 30, randomize: false } as never,
        hierarchical: { name: "breadthfirst", directed: false, roots: root ? [root] : undefined, spacingFactor: 1.1, padding: 30, animate: false } as never,
        dependency: { name: "breadthfirst", directed: true, spacingFactor: 1.15, padding: 30, animate: false, transform: (_n: unknown, p: { x: number; y: number }) => ({ x: p.y * 1.6, y: p.x * 0.7 }) } as never,
      };
      cy.layout(opts[layout]).run();
      cy.fit(undefined, 30);
      cy.on("tap", "node", (ev) => setSelected(ev.target.id()));
      cy.on("dbltap", "node", (ev) => expand(ev.target.id(), "children"));
      cy.on("tap", (ev) => { if (ev.target === cy) setSelected(null); });
      cyRef.current = cy;
      if (selected) { const el = cy.getElementById(selected); if (el.nonempty()) el.select(); }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, layout, view, themeTick, pathNodes, graph]);

  // Highlight / focus mode without rebuilding the graph
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;
    cy.elements().removeClass("faded hl");
    cy.nodes().unselect();
    if (!selected) return;
    const el = cy.getElementById(selected);
    if (el.empty()) return;
    el.select();
    const hood = el.closedNeighborhood();
    hood.edges().addClass("hl");
    if (focusMode) cy.elements().not(hood).addClass("faded");
  }, [selected, focusMode, shown]);

  useEffect(() => () => { cyRef.current?.destroy(); cyRef.current = null; }, []);

  // ---- Render ----
  const sel = selected ? byId.get(selected) : undefined;
  const selEdges = selected ? (adj.get(selected) ?? []).filter((e) => !hiddenRels.has(e.relationshipType)) : [];
  const matches = query.trim().length >= 2 ? (graph?.nodes ?? []).filter((n) => n.label.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 10) : [];
  const toggle = (set: Set<string>, setter: (s: Set<string>) => void, v: string) => { const n = new Set(set); if (n.has(v)) n.delete(v); else n.add(v); setter(n); };

  if (error) return <p className="notice">The graph data could not be loaded ({error}).</p>;
  if (!graph) return <p className="text-sm text-muted" role="status">Loading graph…</p>;

  return (
    <div ref={wrapRef} className="bg-bg" data-testid="graph-explorer">
      {/* Toolbar */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-4 w-4 text-muted" aria-hidden />
          <input className="input w-64 pl-8" type="search" placeholder="Find a node…" aria-label="Search graph nodes" value={query} onFocus={() => { if (level === "ecosystem") void ensure("core"); }} onChange={(e) => setQuery(e.target.value)} data-testid="graph-search" />
          {matches.length > 0 && (
            <ul className="absolute z-20 mt-1 max-h-72 w-80 overflow-y-auto rounded-lg border border-border bg-surface p-1 shadow-lg" data-testid="graph-search-results">
              {matches.map((n) => (
                <li key={n.id}><button type="button" className="w-full rounded px-2 py-1.5 text-left text-sm hover:bg-surface-2" onClick={() => { reveal(n.id); setQuery(""); }}>{n.label} <span className="text-xs text-muted">· {n.type}</span></button></li>
              ))}
            </ul>
          )}
        </div>
        <div role="group" aria-label="Layout" className="flex flex-wrap gap-1">
          {(["radial", "force", "hierarchical", "dependency"] as LayoutName[]).map((l) => (
            <button key={l} type="button" className="btn capitalize" aria-pressed={layout === l} onClick={() => setLayout(l)} data-testid={`layout-${l}`}>{l === "force" ? "Force-directed" : l}</button>
          ))}
        </div>
        <button type="button" className="btn" aria-pressed={focusMode} onClick={() => setFocusMode((f) => !f)} title="Dim everything except the selected node's neighbourhood"><Focus className="h-4 w-4" aria-hidden />Focus</button>
        <button type="button" className="btn" onClick={reset} data-testid="graph-reset"><RotateCcw className="h-4 w-4" aria-hidden />Reset</button>
        <button type="button" className="btn" onClick={() => { const el = wrapRef.current; if (!el) return; if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen?.(); }}><Maximize2 className="h-4 w-4" aria-hidden />Full screen</button>
        <button type="button" className="btn" aria-pressed={view === "table"} onClick={() => setView((v) => (v === "graph" ? "table" : "graph"))} data-testid="graph-table-toggle">{view === "graph" ? <Table2 className="h-4 w-4" aria-hidden /> : <Network className="h-4 w-4" aria-hidden />}{view === "graph" ? "Table view" : "Graph view"}</button>
        <button type="button" className="btn" onClick={() => download("atlas-graph-view.json", JSON.stringify({ nodes: shown.nodes, edges: shown.edges }, null, 2), "application/json")} data-testid="graph-export"><Download className="h-4 w-4" aria-hidden />Export view (JSON)</button>
        <button type="button" className="btn" onClick={() => { const png = cyRef.current?.png({ full: true, scale: 2, bg: cssVar("--surface") }); if (png) { const a = document.createElement("a"); a.href = png; a.download = "atlas-graph.png"; a.click(); } }} disabled={view !== "graph"}><ImageIcon className="h-4 w-4" aria-hidden />PNG</button>
        <a className="btn" href="/api/graph/core" download="atlas-knowledge-graph-core.json" title="Every node, with cited, curated and structural relationships only">Core graph (JSON)</a>
        <a className="btn" href="/api/graph" download="atlas-knowledge-graph.json" title="Adds the inferred, conceptual and synthetic tiers">Full graph (JSON)</a>
        <a className="btn" href="/api/graph/turtle" download="atlas-knowledge-graph.ttl">RDF/Turtle</a>
      </div>
      <p className="mb-2 text-sm text-muted" role="status" aria-live="polite" data-testid="graph-status">
        Showing {shown.nodes.length} of {totals?.nodes ?? graph.nodes.length} nodes and {shown.edges.length} of {totals?.edges ?? graph.edges.length} relationships{loading ? " (loading more…)" : ""}. {message || "Select a node to inspect it; double-click (or use Expand) to reveal more."}
      </p>

      {/* Evidence tiers: always visible, because they decide how far the picture can be trusted */}
      <fieldset className="card mb-3 !p-3" data-testid="evidence-tiers">
        <legend className="label px-1">Evidence tiers</legend>
        <p className="text-sm text-muted">The map opens on relationships that are cited, hand-curated or part of the Atlas&apos;s own structure. The other tiers are generated or editorial and are off until you switch them on.</p>
        <div className="mt-2 grid gap-x-6 gap-y-2 md:grid-cols-2">
          {([false, true] as const).map((optIn) => (
            <div key={String(optIn)}>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{optIn ? "Opt-in layers" : "Shown by default"}</p>
              <ul className="mt-1 space-y-1.5 text-sm">
                {EVIDENCE_TYPES.filter((t) => EVIDENCE_STYLE[t].optIn === optIn).map((t) => (
                  <li key={t}>
                    <label className="flex items-start gap-2">
                      <input type="checkbox" className="mt-1" checked={tiers.has(t)} onChange={() => toggleTier(t)} data-testid={`tier-${t}`} />
                      <span><span className="font-medium">{EVIDENCE_STYLE[t].name}</span> <span className="font-mono text-xs text-muted">({t})</span><span className="block text-xs text-muted">{EVIDENCE_STYLE[t].meaning}</span></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          {view === "graph" ? (
            <div ref={containerRef} className="h-[62vh] min-h-[420px] w-full rounded-xl border border-border bg-surface" role="application" aria-label="Interactive network graph. A keyboard-accessible table alternative is available via the Table view button." data-testid="graph-canvas" />
          ) : (
            <div className="max-h-[70vh] overflow-auto rounded-xl border border-border bg-surface" data-testid="graph-table">
              <table className="table-atlas">
                <caption className="sr-only">Visible graph nodes</caption>
                <thead><tr><th scope="col">Node</th><th scope="col">Type</th><th scope="col">Relationships (visible)</th><th scope="col">Actions</th></tr></thead>
                <tbody>
                  {shown.nodes.map((n) => (
                    <tr key={n.id} className={selected === n.id ? "bg-accent-soft" : ""}>
                      <th scope="row" className="!bg-transparent font-medium"><button type="button" className="link text-left" onClick={() => setSelected(n.id)}>{n.label}</button></th>
                      <td>{n.type}</td>
                      <td>{shown.edges.filter((e) => e.sourceNodeId === n.id || e.targetNodeId === n.id).length}</td>
                      <td className="whitespace-nowrap">
                        <button type="button" className="btn mr-1" onClick={() => expand(n.id, "children")}>Expand</button>
                        <button type="button" className="btn" onClick={() => collapse(n.id)}>Collapse</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table className="table-atlas mt-4">
                <caption className="px-3 py-2 text-left text-sm font-semibold">Visible relationships{shown.edges.length > 400 ? ` (first 400 of ${shown.edges.length})` : ""}. Only the evidence tiers ticked above are listed.</caption>
                <thead><tr><th scope="col">Source</th><th scope="col">Relationship</th><th scope="col">Target</th><th scope="col">Evidence tier</th><th scope="col">Sources</th></tr></thead>
                <tbody>{shown.edges.slice(0, 400).map((e) => (<tr key={e.id}><td>{byId.get(e.sourceNodeId)?.label}</td><td className="font-mono text-xs">{e.relationshipType}</td><td>{byId.get(e.targetNodeId)?.label}</td><td>{EVIDENCE_STYLE[e.evidenceType]?.name ?? e.evidenceType}</td><td>{e.referenceIds.length || "—"}</td></tr>))}</tbody>
              </table>
            </div>
          )}

          {/* Filters */}
          <details className="card mt-3 !p-3" open={mode === "knowledge"}>
            <summary className="cursor-pointer text-sm font-semibold">Filters and legend</summary>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              <fieldset>
                <legend className="label mb-1">Entity types (shape + colour)</legend>
                <ul className="max-h-56 space-y-1 overflow-y-auto text-sm">
                  {allTypes.map((t) => (
                    <li key={t}><label className="flex items-center gap-2"><input type="checkbox" checked={!hiddenTypes.has(t)} onChange={() => toggle(hiddenTypes, setHiddenTypes, t)} />
                      <span className="inline-block h-3 w-3 rounded-sm border border-border" style={{ background: (TYPE_STYLE[t] ?? DEFAULT_STYLE).color === "layer" ? "var(--muted)" : `var(${(TYPE_STYLE[t] ?? DEFAULT_STYLE).color})` }} aria-hidden />
                      {t} <span className="text-xs text-muted">({(TYPE_STYLE[t] ?? DEFAULT_STYLE).shape})</span></label></li>
                  ))}
                </ul>
              </fieldset>
              <fieldset>
                <legend className="label mb-1">Relationship types</legend>
                <ul className="max-h-56 space-y-1 overflow-y-auto text-sm">
                  {allRelTypes.map((t) => (<li key={t}><label className="flex min-h-7 items-center gap-2"><input type="checkbox" checked={!hiddenRels.has(t)} onChange={() => toggle(hiddenRels, setHiddenRels, t)} data-testid={`rel-filter-${t}`} /><span className="font-mono text-xs">{t}</span></label></li>))}
                </ul>
              </fieldset>
              <div>
                <fieldset>
                  <legend className="label mb-1">Taxonomy layers (domain colour)</legend>
                  <ul className="space-y-1 text-sm">
                    {Object.entries(LAYER_NAMES).map(([id, name]) => (<li key={id}><label className="flex items-center gap-2"><input type="checkbox" checked={!hiddenLayers.has(id)} onChange={() => toggle(hiddenLayers, setHiddenLayers, id)} /><span className="inline-block h-3 w-3 rounded-sm" style={{ background: `var(${LAYER_VAR[id]})` }} aria-hidden />{name}</label></li>))}
                  </ul>
                </fieldset>
                <p className="label mb-1 mt-3">Lines</p>
                <ul className="space-y-0.5 text-xs text-muted"><li>Line style shows the evidence tier (see “Evidence tiers” above).</li><li>Arrows point from source to target.</li></ul>
              </div>
            </div>
          </details>
        </div>

        {/* Side panel */}
        <aside aria-label="Selected node" className="card !p-4 lg:max-h-[80vh] lg:overflow-y-auto" data-testid="graph-panel">
          {!sel ? (
            <div className="text-sm text-muted">
              <p className="font-semibold text-fg">Nothing selected</p>
              <p className="mt-1">Click a node (or pick one in Table view) to see its description, relationships, evidence and provenance.</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Double-click a system to reveal its domains, and a domain to reveal its subdomains.</li>
                <li>“Expand neighbours” adds technologies, standards, organizations, regulations and other related entities.</li>
                <li>Use “Path from here” on one node and “Path to here” on another to find the shortest connection.</li>
              </ul>
            </div>
          ) : (
            <div>
              <p className="label">{sel.type}{sel.status === "synthetic" ? " · synthetic" : sel.status === "curated" ? " · curated" : ""}</p>
              <h3 className="h3 mt-0.5" data-testid="graph-selected-label">{sel.label}</h3>
              {sel.description && <p className="mt-1 text-sm text-muted">{sel.description}</p>}
              {sel.href && <p className="mt-2"><Link className="link text-sm" href={sel.href}>Open page →</Link></p>}
              <div className="mt-3 flex flex-wrap gap-1.5">
                <button type="button" className="btn" onClick={() => expand(sel.id, "children")} data-testid="graph-expand"><Plus className="h-4 w-4" aria-hidden />Expand</button>
                <button type="button" className="btn" onClick={() => expand(sel.id, "all")} data-testid="graph-expand-all"><Plus className="h-4 w-4" aria-hidden />Expand neighbours</button>
                <button type="button" className="btn" onClick={() => collapse(sel.id)} data-testid="graph-collapse"><Minus className="h-4 w-4" aria-hidden />Collapse</button>
                <button type="button" className="btn" aria-pressed={pathStart === sel.id} onClick={() => { setPathStart(sel.id); setMessage(`Path start set to “${sel.label}”. Select another node and choose “Path to here”.`); }}><Route className="h-4 w-4" aria-hidden />Path from here</button>
                <button type="button" className="btn" disabled={!pathStart || pathStart === sel.id} onClick={() => pathStart && findPath(pathStart, sel.id)} data-testid="graph-path-to"><Route className="h-4 w-4" aria-hidden />Path to here</button>
              </div>
              {pathStart && <p className="mt-2 text-xs text-muted">Path start: {byId.get(pathStart)?.label}</p>}
              <h4 className="label mt-4">Relationships ({selEdges.length})</h4>
              <ul className="mt-1 space-y-2 text-sm">
                {selEdges.slice(0, 80).map((e) => {
                  const out = e.sourceNodeId === sel.id;
                  const other = byId.get(out ? e.targetNodeId : e.sourceNodeId);
                  if (!other) return null;
                  return (
                    <li key={e.id} className="rounded-lg border border-border p-2">
                      <p><span className="font-mono text-xs text-muted">{out ? "→" : "←"} {e.relationshipType}</span>{" "}
                        <button type="button" className="link text-left" onClick={() => reveal(other.id)}>{other.label}</button> <span className="text-xs text-muted">({other.type})</span></p>
                      {e.description && <p className="mt-0.5 text-xs text-muted">{e.description}</p>}
                      <p className="mt-0.5 text-[11px] text-muted">Evidence: {EVIDENCE_STYLE[e.evidenceType]?.name ?? e.evidenceType}{e.referenceIds.length ? ` (${e.referenceIds.length} source${e.referenceIds.length === 1 ? "" : "s"})` : ""} · Confidence: {e.confidence ?? "not quantified"} · {e.provenance}</p>
                    </li>
                  );
                })}
                {selEdges.length > 80 && <li className="text-xs text-muted">+{selEdges.length - 80} more — narrow with relationship filters.</li>}
                {(level !== "full" || (hiddenByTier.get(sel.id) ?? 0) > 0) && <li className="text-xs text-muted" data-testid="graph-hidden-tiers">{level === "full" ? `${hiddenByTier.get(sel.id)} more in evidence tiers that are switched off.` : "Inferred, conceptual and synthetic relationships are not loaded until you tick them under “Evidence tiers”."}</li>}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
