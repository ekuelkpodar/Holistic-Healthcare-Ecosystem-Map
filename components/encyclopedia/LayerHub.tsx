import Link from "next/link";
import { getLayers, domainsOfLayer, getDomainMeta, getSubdomainArticle, getSystems } from "@/lib/data";
import { PageHeader, Section, Chips } from "@/components/ui/primitives";

/** Sector hub: one taxonomy layer with its domains, subdomains and most-connected related entities. */
export default function LayerHub({ layerNumber, title, intro, extraLinks }: { layerNumber: number; title: string; intro: string; extraLinks?: { label: string; href: string }[] }) {
  const layer = getLayers().find((l) => l.number === layerNumber)!;
  const domains = domainsOfLayer(layer.id);
  const metas = domains.map((d) => getDomainMeta(d)).filter((m) => m !== null);
  const top = (lists: string[][], n: number) => { const c = new Map<string, number>(); for (const l of lists) for (const x of l) c.set(x, (c.get(x) ?? 0) + 1); return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([id]) => id); };
  const systems = getSystems().filter((s) => domains.some((d) => d.macroSystemIds.includes(s.id)));
  return (
    <div className={`layer-${layer.color}`}>
      <PageHeader eyebrow={`Layer ${layer.roman} · ${layer.name}`} title={title} lede={intro}>
        <ul className="mt-3 flex flex-wrap gap-2">
          {systems.map((s) => <li key={s.id}><Link className="chip" href={`/ecosystem/systems/${s.slug}`}>System: {s.name}</Link></li>)}
          {extraLinks?.map((l) => <li key={l.href}><Link className="chip" href={l.href}>{l.label}</Link></li>)}
        </ul>
      </PageHeader>
      <div className="space-y-5">
        {domains.map((d) => (
          <article key={d.id} className="card layer-rule">
            <h2 className="h2"><span className="mr-2 font-mono text-sm text-muted">{String(d.number).padStart(2, "0")}</span><Link className="hover:text-accent" href={`/domains/${d.slug}`}>{d.name}</Link></h2>
            <p className="mt-1 max-w-4xl text-sm text-muted">{getDomainMeta(d)?.summary ?? d.scope}</p>
            <ul className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-5">
              {d.subdomains.map((s) => (
                <li key={s.id}><Link href={`/domains/${d.slug}/${s.slug}`} className="block h-full rounded-lg border border-border p-3 text-sm hover:border-accent">
                  <span className="font-medium">{s.name}</span>
                  <span className="mt-1 line-clamp-3 block text-xs text-muted">{getSubdomainArticle(d, s)?.frontmatter.summary}</span></Link></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="grid gap-x-8 md:grid-cols-2">
        <Section title="Most-used technologies"><Chips ids={top(metas.map((m) => m.technologyIds), 14)} empty="Pending domain metadata." /></Section>
        <Section title="Key stakeholders"><Chips ids={top(metas.map((m) => m.stakeholderIds), 14)} empty="Pending domain metadata." /></Section>
        <Section title="Standards"><Chips ids={top(metas.map((m) => m.standardIds), 12)} empty="None recorded." /></Section>
        <Section title="Regulation and governance"><Chips ids={top(metas.map((m) => m.regulationIds), 12)} empty="None recorded." /></Section>
        <Section title="Workflows"><Chips ids={top(metas.map((m) => m.workflowIds), 12)} empty="None recorded." /></Section>
        <Section title="Public data sources"><Chips ids={top(metas.map((m) => m.datasetIds), 14)} empty="None recorded." /></Section>
      </div>
    </div>
  );
}
