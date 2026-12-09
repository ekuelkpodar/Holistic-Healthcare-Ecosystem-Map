"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Core } from "cytoscape";

export type SGNode = { id: string; label: string; group: string; href?: string; description?: string };
export type SGEdge = { source: string; target: string; label: string; description?: string };
const SHAPES = ["round-rectangle", "ellipse", "diamond", "hexagon", "triangle", "octagon", "pentagon", "tag", "barrel", "rhomboid"];
const COLORS = ["--green", "--amber", "--purple", "--blue", "--rose", "--cyan", "--accent", "--muted"];

/** Small fixed graph (stakeholder map, dependency graph, segment diagram) with a text alternative and group filter. */
export default function StaticGraph({ nodes, edges, height = 560, layout = "cose", testId }: { nodes: SGNode[]; edges: SGEdge[]; height?: number; layout?: "cose" | "breadthfirst" | "circle" | "concentric"; testId?: string }) {
  const groups = useMemo(() => Array.from(new Set(nodes.map((n) => n.group))), [nodes]);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [rel, setRel] = useState("All");
  const [sel, setSel] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);
  const rels = useMemo(() => ["All", ...Array.from(new Set(edges.map((e) => e.label))).sort()], [edges]);
  const vNodes = useMemo(() => nodes.filter((n) => !hidden.has(n.group)), [nodes, hidden]);
  const vEdges = useMemo(() => { const ids = new Set(vNodes.map((n) => n.id)); return edges.filter((e) => ids.has(e.source) && ids.has(e.target) && (rel === "All" || e.label === rel)); }, [edges, vNodes, rel]);

  useEffect(() => {
    const obs = new MutationObserver(() => setTick((t) => t + 1));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cytoscape = (await import("cytoscape")).default;
      if (cancelled || !ref.current) return;
      const css = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "#888";
      cyRef.current?.destroy();
      const cy = cytoscape({
        container: ref.current, minZoom: 0.2, maxZoom: 3, wheelSensitivity: 0.25,
        elements: [
          ...vNodes.map((n) => { const gi = groups.indexOf(n.group); return { data: { id: n.id, label: n.label, color: css(COLORS[gi % COLORS.length]), shape: SHAPES[gi % SHAPES.length] } }; }),
          ...vEdges.map((e, i) => ({ data: { id: `e${i}`, source: e.source, target: e.target, label: e.label.replace(/_/g, " ") } })),
        ],
        style: [
          { selector: "node", style: { "background-color": "data(color)", shape: "data(shape)" as never, width: 26, height: 26, label: "data(label)", color: css("--fg"), "font-size": 9, "text-wrap": "wrap", "text-max-width": "95px", "text-valign": "bottom", "text-margin-y": 3, "text-background-color": css("--surface"), "text-background-opacity": 0.75, "text-background-padding": "2px", "border-width": 1.5, "border-color": css("--surface") } },
          { selector: "node:selected", style: { "border-color": css("--fg"), "border-width": 4 } },
          { selector: "edge", style: { width: 1.2, "line-color": css("--border"), "target-arrow-color": css("--muted"), "target-arrow-shape": "triangle", "arrow-scale": 0.8, "curve-style": "bezier", label: vEdges.length <= 40 ? "data(label)" : "", "font-size": 6.5, color: css("--muted"), "text-rotation": "autorotate", "text-background-color": css("--surface"), "text-background-opacity": 0.8 } },
          { selector: "edge.hl", style: { "line-color": css("--accent"), "target-arrow-color": css("--accent"), width: 2.4, label: "data(label)" } },
          { selector: ".faded", style: { opacity: 0.15 } },
        ],
      });
      const opts = layout === "cose" ? { name: "cose", animate: false, nodeRepulsion: () => 12000, idealEdgeLength: () => 95, padding: 25 }
        : layout === "breadthfirst" ? { name: "breadthfirst", directed: true, padding: 25, spacingFactor: 1.2, animate: false }
        : layout === "concentric" ? { name: "concentric", padding: 25, minNodeSpacing: 30, animate: false, concentric: (n: { degree: () => number }) => n.degree(), levelWidth: () => 2 }
        : { name: "circle", padding: 25, animate: false };
      cy.layout(opts as never).run();
      cy.on("tap", "node", (ev) => setSel(ev.target.id()));
      cy.on("tap", (ev) => { if (ev.target === cy) setSel(null); });
      cyRef.current = cy;
    })();
    return () => { cancelled = true; };
  }, [vNodes, vEdges, groups, layout, tick]);
  useEffect(() => {
    const cy = cyRef.current; if (!cy) return;
    cy.elements().removeClass("faded hl"); cy.nodes().unselect();
    if (!sel) return;
    const el = cy.getElementById(sel); if (el.empty()) return;
    el.select(); const hood = el.closedNeighborhood(); hood.edges().addClass("hl"); cy.elements().not(hood).addClass("faded");
  }, [sel, vNodes, vEdges]);
  useEffect(() => () => { cyRef.current?.destroy(); }, []);

  const s = sel ? nodes.find((n) => n.id === sel) : null;
  const name = (id: string) => nodes.find((n) => n.id === id)?.label ?? id;
  const sEdges = sel ? vEdges.filter((e) => e.source === sel || e.target === sel) : [];
  return (
    <div data-testid={testId ?? "static-graph"}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <fieldset className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <legend className="sr-only">Groups</legend>
          {groups.map((g, gi) => (
            <label key={g} className="flex items-center gap-1.5">
              <input type="checkbox" checked={!hidden.has(g)} onChange={() => { const n = new Set(hidden); if (n.has(g)) n.delete(g); else n.add(g); setHidden(n); }} />
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: `var(${COLORS[gi % COLORS.length]})` }} aria-hidden />{g} <span className="text-xs text-muted">({SHAPES[gi % SHAPES.length]})</span>
            </label>
          ))}
        </fieldset>
        {rels.length > 2 && (
          <label className="ml-auto flex items-center gap-2 text-sm">Relationship
            <select className="input" value={rel} onChange={(e) => setRel(e.target.value)}>{rels.map((r) => <option key={r}>{r}</option>)}</select>
          </label>
        )}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div ref={ref} style={{ height }} className="w-full rounded-xl border border-border bg-surface" role="application" aria-label="Interactive relationship graph; a text list of relationships follows." />
        <div className="card !p-4 lg:overflow-y-auto" style={{ maxHeight: height }} aria-live="polite">
          {s ? (
            <>
              <p className="label">{s.group}</p>
              <h3 className="h3">{s.href ? <Link className="link" href={s.href}>{s.label}</Link> : s.label}</h3>
              {s.description && <p className="mt-1 text-sm text-muted">{s.description}</p>}
              <ul className="mt-3 space-y-2 text-sm">
                {sEdges.map((e, i) => (
                  <li key={i} className="rounded-lg border border-border p-2">
                    <span className="font-mono text-xs text-muted">{e.source === sel ? "→" : "←"} {e.label}</span>{" "}
                    <button type="button" className="link" onClick={() => setSel(e.source === sel ? e.target : e.source)}>{name(e.source === sel ? e.target : e.source)}</button>
                    {e.description && <p className="text-xs text-muted">{e.description}</p>}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted">Select a node to see its relationships. Showing {vNodes.length} nodes and {vEdges.length} directed relationships.</p>
          )}
        </div>
      </div>
      <details className="mt-3">
        <summary className="cursor-pointer text-sm font-semibold">Text alternative: all {vEdges.length} relationships</summary>
        <div className="mt-2 max-h-96 overflow-auto rounded-xl border border-border bg-surface">
          <table className="table-atlas"><thead><tr><th scope="col">Source</th><th scope="col">Relationship</th><th scope="col">Target</th><th scope="col">Description</th></tr></thead>
            <tbody>{vEdges.map((e, i) => <tr key={i}><td>{name(e.source)}</td><td className="font-mono text-xs">{e.label}</td><td>{name(e.target)}</td><td>{e.description}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
