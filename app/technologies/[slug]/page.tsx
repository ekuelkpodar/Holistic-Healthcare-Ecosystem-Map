import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTechnologies, getRegistry, getDomain, getDisciplines } from "@/lib/data";
import { PageHeader, Section, Chips, TextChips, Bullets, ReviewBadge, Missing } from "@/components/ui/primitives";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import { Markdown } from "@/components/encyclopedia/Markdown";
import { TwoCol, AsideBlock } from "@/components/encyclopedia/render";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getRegistry().technologies.map((t) => ({ slug: t.id.replace(/^tech-/, "") })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = `tech-${(await params).slug}`;
  const t = getTechnologies().find((x) => x.id === id);
  return { title: t?.name ?? getRegistry().technologies.find((x) => x.id === id)?.name, description: t?.definition };
}

export default async function TechnologyPage({ params }: P) {
  const id = `tech-${(await params).slug}`;
  const stub = getRegistry().technologies.find((x) => x.id === id);
  if (!stub) notFound();
  const t = getTechnologies().find((x) => x.id === id);
  if (!t) return (<><PageHeader eyebrow="Technology" title={stub.name} /><Missing what="This technology entry" /></>);
  const disciplines = getDisciplines().disciplines.filter((d) => d.technologyIds?.includes(t.id)).map((d) => d.id);
  return (
    <>
      <PageHeader eyebrow={`Technology · ${t.category}`} title={t.name} lede={t.definition}>
        <div className="mt-3 flex flex-wrap gap-2">{t.aliases.map((a) => <span key={a} className="chip">also: {a}</span>)}<ReviewBadge /></div>
      </PageHeader>
      <TwoCol aside={
        <>
          <AsideBlock title="Related technologies"><Chips ids={t.relatedTechnologyIds} empty="None recorded." /></AsideBlock>
          {disciplines.length > 0 && <AsideBlock title="Foundational disciplines"><Chips ids={disciplines} /></AsideBlock>}
          <AsideBlock title="Associated public datasets"><Chips ids={t.datasetIds} empty="None recorded." /></AsideBlock>
          {t.libraries.length > 0 && <AsideBlock title="Software libraries"><TextChips items={t.libraries} /></AsideBlock>}
          <AsideBlock title="Explore"><ul className="space-y-1 text-sm"><li><Link className="link" href={`/knowledge-graph?focus=${t.id}`}>Open in knowledge graph</Link></li><li><Link className="link" href="/technologies/matrix">Application matrix</Link></li></ul></AsideBlock>
        </>
      }>
        <Section title="Mathematical and scientific foundations"><Markdown body={t.foundations} /></Section>
        <Section title="Core algorithms"><TextChips items={t.coreAlgorithms} /></Section>
        <div className="grid gap-x-8 md:grid-cols-2">
          <Section title="Typical inputs"><Bullets items={t.inputs} /></Section>
          <Section title="Typical outputs"><Bullets items={t.outputs} /></Section>
          <Section title="Advantages"><Bullets items={t.advantages} /></Section>
          <Section title="Limitations"><Bullets items={t.limitations} /></Section>
        </div>
        <Section title="Healthcare applications" id="applications" description="Evidence maturity is a qualitative editorial label: established (routine real-world use), emerging (early deployment, limited evidence), research, or conceptual. No adoption statistics are implied.">
          <div className="overflow-x-auto">
            <table className="table-atlas">
              <thead><tr><th scope="col">Domain</th><th scope="col">Application</th><th scope="col">Evidence maturity</th></tr></thead>
              <tbody>{t.applications.map((a) => { const d = getDomain(a.domainId); return (
                <tr key={a.domainId}><th scope="row" className="!bg-transparent font-medium">{d ? <Link className="link" href={`/domains/${d.slug}`}>{d.name}</Link> : a.domainId}</th><td>{a.description}</td><td><span className="chip">{a.maturity}</span></td></tr>); })}</tbody>
            </table>
          </div>
        </Section>
        <Section title="Validation methods"><Bullets items={t.validationMethods} /></Section>
        <Section title="Research opportunities"><Bullets items={t.researchOpportunities} /></Section>
        <Section title="References" id="references"><ReferenceList ids={t.referenceIds} /></Section>
      </TwoCol>
    </>
  );
}
