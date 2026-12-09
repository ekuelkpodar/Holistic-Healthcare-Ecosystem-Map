import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getStakeholders, getRegistry, getIdIndex } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets, ReviewBadge, Missing } from "@/components/ui/primitives";
import { TwoCol, AsideBlock } from "@/components/encyclopedia/render";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getRegistry().stakeholders.map((t) => ({ slug: t.id.replace(/^stk-/, "") })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = `stk-${(await params).slug}`;
  return { title: getRegistry().stakeholders.find((x) => x.id === id)?.name, description: getStakeholders().find((x) => x.id === id)?.purpose };
}

export default async function StakeholderPage({ params }: P) {
  const id = `stk-${(await params).slug}`;
  const stub = getRegistry().stakeholders.find((x) => x.id === id);
  if (!stub) notFound();
  const all = getStakeholders();
  const s = all.find((x) => x.id === id);
  if (!s) return (<><PageHeader eyebrow="Stakeholder" title={stub.name} /><Missing what="This stakeholder entry" /></>);
  const idx = getIdIndex();
  const incoming = all.flatMap((o) => o.relationships.filter((r) => r.targetId === id).map((r) => ({ o, r })));
  return (
    <>
      <PageHeader eyebrow={`Stakeholder · ${s.category}`} title={s.name} lede={s.purpose}>
        <div className="mt-3 flex flex-wrap gap-2"><ReviewBadge />{s.jurisdictionNote && <span className="chip">Jurisdiction: {s.jurisdictionNote}</span>}</div>
      </PageHeader>
      <TwoCol aside={
        <>
          <AsideBlock title="Active in domains"><Chips ids={s.domainIds} /></AsideBlock>
          {s.regulationIds.length > 0 && <AsideBlock title="Regulation and governance"><Chips ids={s.regulationIds} /></AsideBlock>}
          {s.exampleCompanyIds.length > 0 && <AsideBlock title="Representative organizations"><Chips ids={s.exampleCompanyIds} /><p className="mt-2 text-xs text-muted">Examples, not endorsements.</p></AsideBlock>}
          <AsideBlock title="Explore"><ul className="space-y-1 text-sm"><li><Link className="link" href="/stakeholders#map">Stakeholder relationship map</Link></li><li><Link className="link" href={`/knowledge-graph?focus=${s.id}`}>Open in knowledge graph</Link></li></ul></AsideBlock>
        </>
      }>
        <Section title="Responsibilities"><Bullets items={s.responsibilities} /></Section>
        <Section title="Business and funding model"><p className="max-w-3xl text-sm">{s.businessModel}</p></Section>
        <div className="grid gap-x-8 md:grid-cols-2">
          <Section title="Customers"><Bullets items={s.customers} /></Section>
          <Section title="Suppliers"><Bullets items={s.suppliers} /></Section>
          <Section title="Information exchanged"><Bullets items={s.informationExchanged} /></Section>
          <Section title="Financial relationships"><Bullets items={s.financialRelationships} /></Section>
          <Section title="Technologies used"><Bullets items={s.technologiesUsed} /></Section>
          <Section title="Regulatory obligations"><Bullets items={s.regulatoryObligations} /></Section>
          <Section title="Dependencies"><Bullets items={s.dependencies} /></Section>
          <Section title="Operational risks"><Bullets items={s.operationalRisks} /></Section>
        </div>
        <Section title="Relationships with other stakeholders" id="relationships">
          <div className="overflow-x-auto"><table className="table-atlas">
            <thead><tr><th scope="col">Direction</th><th scope="col">Relationship</th><th scope="col">Stakeholder</th><th scope="col">Description</th></tr></thead>
            <tbody>
              {s.relationships.map((r, i) => (<tr key={`o${i}`}><td>outgoing →</td><td className="font-mono text-xs">{r.type}</td><td><Link className="link" href={idx.get(r.targetId)?.href ?? "#"}>{idx.get(r.targetId)?.name ?? r.targetId}</Link></td><td>{r.description}</td></tr>))}
              {incoming.map(({ o, r }, i) => (<tr key={`i${i}`}><td>← incoming</td><td className="font-mono text-xs">{r.type}</td><td><Link className="link" href={idx.get(o.id)?.href ?? "#"}>{o.name}</Link></td><td>{r.description}</td></tr>))}
            </tbody>
          </table></div>
        </Section>
      </TwoCol>
    </>
  );
}
