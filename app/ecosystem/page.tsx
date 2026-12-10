import Link from "next/link";
import type { Metadata } from "next";
import { getSystems, getLayers, getDomains, domainsOfSystem, readJson } from "@/lib/data";
import { PageHeader, Section } from "@/components/ui/primitives";
import EcosystemTabs from "@/components/graphs/EcosystemTabs";
import GraphFromUrl from "@/components/graphs/GraphFromUrl";
import SankeyView from "@/components/graphs/SankeyView";
import SystemFlow from "@/components/graphs/SystemFlow";
import { buildGraph } from "@/lib/graph";

export const metadata: Metadata = { title: "Ecosystem Map", description: "Interactive map of the eight healthcare macro-systems, six layers, thirty domains and 150 subdomains." };

export default function EcosystemPage() {
  const systems = getSystems(), layers = getLayers(), domains = getDomains();
  const g = buildGraph();
  const totals = { nodes: g.nodes.length, edges: g.edges.length };
  const flows = readJson<{ flows: { from: string; to: string; kind: string; label: string }[] }>("data/system-flows.json", { flows: [] }).flows;
  const layerVar: Record<string, string> = { purple: "var(--purple)", green: "var(--green)", cyan: "var(--cyan)", blue: "var(--blue)", amber: "var(--amber)", rose: "var(--rose)" };
  const colorOfLayer = (id: string) => layerVar[layers.find((l) => l.id === id)?.color ?? "blue"];
  const sankeyNodes = [
    ...systems.map((s) => ({ id: s.id, name: s.name, href: `/ecosystem/systems/${s.slug}`, color: "var(--accent)", column: 0 })),
    ...domains.map((d) => ({ id: d.id, name: `${String(d.number).padStart(2, "0")} ${d.name}`, href: `/domains/${d.slug}`, color: colorOfLayer(d.layerId), column: 1 })),
    ...layers.map((l) => ({ id: l.id, name: `Layer ${l.roman}`, href: `/domains#${l.slug}`, color: layerVar[l.color], column: 2 })),
  ];
  const sankeyLinks = [
    ...domains.flatMap((d) => d.macroSystemIds.map((s) => ({ source: s, target: d.id, value: 1 / d.macroSystemIds.length }))),
    ...domains.map((d) => ({ source: d.id, target: d.layerId, value: 1 })),
  ];
  return (
    <>
      <PageHeader eyebrow="Centerpiece" title="Healthcare Ecosystem Map"
        lede="Healthcare as one interconnected system. Start from the eight macro-systems, expand into domains and subdomains, then follow relationships to technologies, standards, organizations, regulations and data." />
      <EcosystemTabs tabs={[
        { id: "network", label: "Network map", content: <GraphFromUrl mode="ecosystem" totals={totals} /> },
        { id: "flow", label: "System flows", content: <SystemFlow systems={systems} flows={flows} /> },
        { id: "sankey", label: "Sankey (structure)", content: <SankeyView nodes={sankeyNodes} links={sankeyLinks} /> },
      ]} />

      <Section title="How to read the map" id="levels">
        <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Level 1 · Macro-systems", "Eight perspectives arranged around the central ecosystem node. Select one to see its description; double-click to expand it."],
            ["Level 2 · Domains", "Each system expands into its domains (many-to-many: a domain can belong to several systems). Domain colour and label show its taxonomy layer."],
            ["Level 3 · Subdomains", "Each domain expands into its five canonical subdomains."],
            ["Level 4 · Knowledge graph", "“Expand neighbours” reveals cited and curated relationships. Links generated from metadata (technologies, standards, organizations, regulations, datasets) are an opt-in layer under “Evidence tiers”."],
          ].map(([t, d]) => (<li key={t} className="card"><h3 className="h3">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></li>))}
        </ol>
      </Section>

      <Section title="The eight macro-systems" id="systems" description="A text alternative to the map. The systems are overlapping perspectives, not mutually exclusive categories.">
        <div className="grid gap-4 md:grid-cols-2">
          {systems.map((s) => (
            <article key={s.id} className="card" data-testid="system-card">
              <h3 className="h3"><Link className="hover:text-accent" href={`/ecosystem/systems/${s.slug}`}>{s.number}. {s.name}</Link></h3>
              <p className="mt-1 text-sm text-muted">{s.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">{domainsOfSystem(s.id).map((d) => <li key={d.id}><Link className="chip" href={`/domains/${d.slug}`}>{d.name}</Link></li>)}</ul>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
