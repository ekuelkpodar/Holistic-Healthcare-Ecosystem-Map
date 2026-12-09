"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { sankey, sankeyLinkHorizontal, sankeyJustify } from "d3-sankey";

type N = { id: string; name: string; href?: string; color: string; column: number };
type L = { source: string; target: string; value: number };

/** Structural Sankey: macro-systems → domains → taxonomy layers. Link width = membership, not money or volume. */
export default function SankeyView({ nodes, links, title = "Macro-systems, domains and taxonomy layers", desc = "Sankey diagram linking each of the eight macro-systems to the domains it contains, and each domain to its taxonomy layer. Link width shows structural membership only.", height = 900, footnote, showValues = false, testId = "sankey-view" }: { nodes: N[]; links: L[]; title?: string; desc?: string; height?: number; footnote?: string; showValues?: boolean; testId?: string }) {
  const [hover, setHover] = useState<string | null>(null);
  const W = 1100, H = height;
  const lastCol = Math.max(...nodes.map((n) => n.column));
  const layout = useMemo(() => {
    const gen = sankey<N, L>().nodeId((d) => d.id).nodeWidth(14).nodePadding(9).nodeAlign(sankeyJustify).extent([[150, 10], [W - 190, H - 10]]);
    return gen({ nodes: nodes.map((n) => ({ ...n })), links: links.map((l) => ({ ...l })) });
  }, [nodes, links, H]);
  const path = sankeyLinkHorizontal();
  const related = (l: { source: unknown; target: unknown }) => {
    const s = (l.source as N).id, t = (l.target as N).id;
    return hover === null || s === hover || t === hover;
  };
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface p-3" data-testid={testId}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 760 }} role="img" aria-labelledby="sankey-title sankey-desc" className="diagram">
        <title id="sankey-title">{title}</title>
        <desc id="sankey-desc">{desc}</desc>
        <g fill="none">
          {layout.links.map((l, i) => (
            <path key={i} d={path(l as never) ?? ""} stroke={(l.source as unknown as N).column === 0 ? "var(--accent)" : (l.target as unknown as N).color} strokeWidth={Math.max(1, l.width ?? 1)} strokeOpacity={related(l) ? 0.45 : 0.06}><title>{`${(l.source as unknown as N).name} → ${(l.target as unknown as N).name}${showValues ? `: ${l.value}` : ""}`}</title></path>
          ))}
        </g>
        {layout.nodes.map((n) => (
          <g key={n.id} onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(null)}>
            <Wrap href={n.href} onFocus={() => setHover(n.id)} onBlur={() => setHover(null)}>
              <rect x={n.x0} y={n.y0} width={(n.x1 ?? 0) - (n.x0 ?? 0)} height={Math.max(2, (n.y1 ?? 0) - (n.y0 ?? 0))} fill={n.color} rx={2} />
              <text x={n.column === 0 ? (n.x0 ?? 0) - 6 : (n.x1 ?? 0) + 6} y={((n.y0 ?? 0) + (n.y1 ?? 0)) / 2} dy="0.35em" textAnchor={n.column === 0 ? "end" : "start"} fontSize={n.column !== 0 && n.column !== lastCol && nodes.length > 30 ? 10.5 : 12} fontWeight={n.column !== 0 && n.column !== lastCol ? 400 : 600}>{n.name}{showValues ? ` (${Math.round(n.value ?? 0)})` : ""}</text>
            </Wrap>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-xs text-muted">{footnote ?? <>Left: macro-systems. Middle: the 30 domains. Right: taxonomy layers. Widths show structural membership (each link = one domain), not money, patients or data volume. Hover or focus a node to highlight its links; every label is a link.</>}</p>
    </div>
  );
}

function Wrap({ href, children, onFocus, onBlur }: { href?: string; children: React.ReactNode; onFocus: () => void; onBlur: () => void }) {
  return href ? <Link href={href} onFocus={onFocus} onBlur={onBlur}>{children}</Link> : <g tabIndex={0} onFocus={onFocus} onBlur={onBlur}>{children}</g>;
}
