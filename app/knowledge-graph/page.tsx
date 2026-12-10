import Link from "next/link";
import type { Metadata } from "next";
import { buildGraph, evidenceCounts } from "@/lib/graph";
import { PageHeader, Section } from "@/components/ui/primitives";
import GraphFromUrl from "@/components/graphs/GraphFromUrl";

export const metadata: Metadata = { title: "Knowledge Graph", description: "Semantic graph connecting every entity in the Atlas." };

export default function KnowledgeGraphPage() {
  const g = buildGraph();
  const byType = new Map<string, number>(); for (const n of g.nodes) byType.set(n.type, (byType.get(n.type) ?? 0) + 1);
  const byRel = new Map<string, number>(); for (const e of g.edges) byRel.set(e.relationshipType, (byRel.get(e.relationshipType) ?? 0) + 1);
  const ev = evidenceCounts(g);
  const count = (t: string) => ev.find(([k]) => k === t)?.[1] ?? 0;
  const sorted = (m: Map<string, number>) => [...m.entries()].sort((a, b) => b[1] - a[1]);
  return (
    <>
      <PageHeader eyebrow="Level 4" title="Healthcare Knowledge Graph"
        lede={`${g.nodes.length.toLocaleString()} entities and ${g.edges.length.toLocaleString()} typed, directed relationships connecting biology, clinical care, technology, organizations, money and regulation. The view opens on the ${count("factual")} relationships that carry a source; search, expand or switch on further evidence tiers to go deeper.`} />
      <p className="notice mb-4" role="note">Every relationship carries an evidence tier and provenance. Only {count("factual").toLocaleString()} are cited to a source and {count("curated").toLocaleString()} more are hand-curated; {(count("inferred") + count("conceptual")).toLocaleString()} are generated from metadata or editorial and stay hidden until you opt in. Associations are not causal claims; confidence is left unquantified where no defensible measure exists. Patient-like entities are synthetic. See <Link className="link" href="/methodology#knowledge-graph">Methodology</Link>.</p>
      <GraphFromUrl mode="knowledge" totals={{ nodes: g.nodes.length, edges: g.edges.length }} />
      <Section title="Graph composition" description="Counts are computed from the canonical data at build time.">
        <div className="grid gap-4 md:grid-cols-3">
          {([["Entity types", sorted(byType)], ["Relationship types", sorted(byRel)], ["Evidence tiers (strongest first)", ev]] as const).map(([title, rows]) => (
            <div key={title} className="card !p-0 overflow-hidden">
              <table className="table-atlas"><caption className="px-3 py-2 text-left text-sm font-semibold">{title}</caption>
                <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row" className="!bg-transparent font-normal">{k}</th><td className="text-right font-mono">{v}</td></tr>)}</tbody>
              </table>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
