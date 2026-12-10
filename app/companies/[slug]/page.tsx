import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCompanies, getRegistry, getStakeholders, getOpportunities } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets, TextChips, Ext, VerificationBadge, Missing, Field } from "@/components/ui/primitives";
import { TwoCol, AsideBlock } from "@/components/encyclopedia/render";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getRegistry().companies.map((t) => ({ slug: t.id.replace(/^co-/, "") })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = `co-${(await params).slug}`;
  return { title: getRegistry().companies.find((x) => x.id === id)?.name, description: getCompanies().find((x) => x.id === id)?.description };
}

export default async function CompanyPage({ params }: P) {
  const id = `co-${(await params).slug}`;
  const stub = getRegistry().companies.find((x) => x.id === id);
  if (!stub) notFound();
  const c = getCompanies().find((x) => x.id === id);
  if (!c) return (<><PageHeader eyebrow="Organization" title={stub.name} /><Missing what="This organization entry" /></>);
  const types = getStakeholders().filter((s) => s.exampleCompanyIds.includes(id)).map((s) => s.id);
  const opps = getOpportunities().filter((o) => o.existingCompanyIds.includes(id));
  return (
    <>
      <PageHeader eyebrow={`Organization · ${c.segments[0]}`} title={c.name} lede={c.description}>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Ext href={c.website}>Official website</Ext>
          <VerificationBadge status={c.verificationStatus} date={c.lastVerified} />
          <Link className="chip" href={`/companies/compare?ids=${c.id}`}>Compare…</Link>
        </div>
      </PageHeader>
      <TwoCol aside={
        <>
          <AsideBlock title="Facts"><dl className="space-y-3">
            <Field label="Headquarters">{c.headquarters ?? "Not verified"}</Field>
            <Field label="Ownership">{c.ownership ?? "Not verified"}{c.parentOrTicker ? ` · ${c.parentOrTicker}` : ""}</Field>
            <Field label="Last verified">{c.lastVerified ?? "Never (AI-drafted from model knowledge)"}</Field>
            {c.externalIds?.wikidata && <Field label="Wikidata"><Ext href={`https://www.wikidata.org/wiki/${c.externalIds.wikidata}`}>{c.externalIds.wikidata}</Ext><span className="block text-xs text-muted">Matched on official website and name</span></Field>}
          </dl></AsideBlock>
          <AsideBlock title="Healthcare domains"><Chips ids={c.domainIds} /></AsideBlock>
          {types.length > 0 && <AsideBlock title="Stakeholder type"><Chips ids={types} /></AsideBlock>}
          {c.relatedCompanyIds.length > 0 && <AsideBlock title="Related organizations"><Chips ids={c.relatedCompanyIds} /></AsideBlock>}
          <AsideBlock title="Explore"><Link className="link text-sm" href={`/knowledge-graph?focus=${c.id}`}>Open in knowledge graph</Link></AsideBlock>
        </>
      }>
        {c.notes && <p className="notice" role="note"><strong>Status note.</strong> {c.notes}</p>}
        <Section title="Industry segments"><ul className="flex flex-wrap gap-1.5">{c.segments.map((s) => <li key={s}><Link className="chip" href={`/companies?segment=${encodeURIComponent(s)}`}>{s}</Link></li>)}</ul></Section>
        <Section title="Products and services"><Bullets items={c.products} /></Section>
        <Section title="Target customers"><Bullets items={c.targetCustomers} /></Section>
        {c.technologies.length > 0 && <Section title="Documented technologies"><TextChips items={c.technologies} /></Section>}
        {opps.length > 0 && <Section title="Related business opportunity areas"><ul className="list-disc pl-5 text-sm">{opps.map((o) => <li key={o.id}><Link className="link" href={`/opportunities#${o.id}`}>{o.name}</Link></li>)}</ul></Section>}
        <Section title="Sources"><ul className="list-disc space-y-1 pl-5 text-sm">{c.sourceUrls.map((u) => <li key={u}><Ext href={u}>{u}</Ext></li>)}</ul>
          <p className="mt-2 text-xs text-muted">This directory intentionally records no revenue, funding, valuation, customer-count, employee-count or market-share figures.</p></Section>
      </TwoCol>
    </>
  );
}
