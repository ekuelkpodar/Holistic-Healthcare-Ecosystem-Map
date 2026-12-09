import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSystems, getSystem, domainsOfSystem, getDomainMeta, getLayer, readJson, resolveIds } from "@/lib/data";
import { PageHeader, Section, TextChips, Chips, LayerBadge } from "@/components/ui/primitives";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getSystems().map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getSystem((await params).slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function SystemPage({ params }: P) {
  const s = getSystem((await params).slug);
  if (!s) notFound();
  const domains = domainsOfSystem(s.id);
  const metas = domains.map((d) => getDomainMeta(d)).filter((m) => m !== null);
  const count = (lists: string[][]) => {
    const c = new Map<string, number>();
    for (const l of lists) for (const x of l) c.set(x, (c.get(x) ?? 0) + 1);
    return [...c.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);
  };
  const stakeholders = count(metas.map((m) => m.stakeholderIds)).slice(0, 14);
  const technologies = count(metas.map((m) => m.technologyIds)).slice(0, 14);
  const standards = count(metas.map((m) => m.standardIds)).slice(0, 12);
  const regulations = count(metas.map((m) => m.regulationIds)).slice(0, 12);
  const flows = readJson<{ flows: { from: string; to: string; kind: string; label: string }[] }>("data/system-flows.json", { flows: [] }).flows;
  const systems = getSystems();
  const name = (id: string) => systems.find((x) => x.id === id);
  const related = systems.filter((o) => o.id !== s.id).map((o) => ({ o, shared: domainsOfSystem(o.id).filter((d) => d.macroSystemIds.includes(s.id)) })).filter((x) => x.shared.length > 0).sort((a, b) => b.shared.length - a.shared.length);
  return (
    <>
      <PageHeader eyebrow={`Macro-system ${s.number} of ${systems.length}`} title={s.name} lede={s.summary}>
        <p className="mt-3 text-sm"><Link className="link" href={`/ecosystem?focus=${s.id}`}>Open on the ecosystem map</Link></p>
      </PageHeader>
      <Section title="What this system covers"><TextChips items={s.topics} /></Section>
      <Section title={`Domains viewed through this system (${domains.length})`} description="Domains can belong to several macro-systems; the systems are perspectives rather than exclusive categories.">
        <div className="grid gap-3 md:grid-cols-2">
          {domains.map((d) => (
            <Link key={d.id} href={`/domains/${d.slug}`} className={`card-link layer-${getLayer(d.layerId).color} layer-rule`}>
              <h3 className="h3"><span className="mr-2 font-mono text-xs text-muted">{String(d.number).padStart(2, "0")}</span>{d.name}</h3>
              <p className="mt-1 text-sm text-muted">{getDomainMeta(d)?.summary ?? d.scope.split(". ")[0] + "."}</p>
              <p className="mt-2"><LayerBadge layerId={d.layerId} short /></p>
            </Link>
          ))}
        </div>
      </Section>
      <div className="grid gap-x-8 md:grid-cols-2">
        <Section title="Important stakeholders"><Chips ids={stakeholders} empty="Derived from domain metadata once written." /></Section>
        <Section title="Core technologies"><Chips ids={technologies} empty="Derived from domain metadata once written." /></Section>
        <Section title="Standards"><Chips ids={standards} empty="None recorded for these domains." /></Section>
        <Section title="Regulation and governance"><Chips ids={regulations} empty="None recorded for these domains." /></Section>
      </div>
      <Section title="Dependencies and flows" description="Conceptual flows to and from the other macro-systems (editorial teaching model).">
        <div className="grid gap-4 md:grid-cols-2">
          {(["to", "from"] as const).map((dir) => (
            <div key={dir} className="card">
              <h3 className="h3">{dir === "to" ? "Receives from" : "Provides to"}</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {flows.filter((f) => f[dir] === s.id).map((f, i) => {
                  const other = name(dir === "to" ? f.from : f.to);
                  return <li key={i}><Link className="link" href={`/ecosystem/systems/${other?.slug}`}>{other?.name}</Link> <span className="chip ml-1">{f.kind}</span><br /><span className="text-muted">{f.label}</span></li>;
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Related systems" description="Systems that share domains with this one.">
        <ul className="space-y-2 text-sm">
          {related.map(({ o, shared }) => (<li key={o.id}><Link className="link font-medium" href={`/ecosystem/systems/${o.slug}`}>{o.name}</Link> — shares {shared.length} domain{shared.length === 1 ? "" : "s"}: {resolveIds(shared.map((d) => d.id)).map((r) => r.name).join(", ")}</li>))}
        </ul>
      </Section>
    </>
  );
}
