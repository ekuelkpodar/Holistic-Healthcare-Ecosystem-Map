import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRegulations, getRegistry } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets, Ext, ReviewBadge, Missing, Field } from "@/components/ui/primitives";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import { Markdown } from "@/components/encyclopedia/Markdown";
import { TwoCol, AsideBlock } from "@/components/encyclopedia/render";
import FreshnessNotice from "@/components/encyclopedia/FreshnessNotice";
import { freshness } from "@/lib/freshness";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getRegistry().regulations.map((t) => ({ slug: t.id.replace(/^reg-/, "") })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = `reg-${(await params).slug}`;
  return { title: getRegistry().regulations.find((x) => x.id === id)?.name, description: getRegulations().find((x) => x.id === id)?.purpose };
}

export default async function RegulationPage({ params }: P) {
  const id = `reg-${(await params).slug}`;
  const stub = getRegistry().regulations.find((x) => x.id === id);
  if (!stub) notFound();
  const r = getRegulations().find((x) => x.id === id);
  if (!r) return (<><PageHeader eyebrow="Regulatory atlas" title={stub.name} /><Missing what="This regulatory entry" /></>);
  return (
    <>
      <PageHeader eyebrow={`${r.region} · ${r.instrumentType.replace(/-/g, " ")}`} title={r.name} lede={r.purpose}>
        <div className="mt-3 flex flex-wrap items-center gap-2"><Ext href={r.primarySourceUrl}>Primary source</Ext><ReviewBadge /></div>
      </PageHeader>
      <p className="notice mb-4" role="note">Educational summary, not legal advice. Status and dates reflect AI-drafted knowledge with a cutoff; confirm against the primary source.</p>
      <FreshnessNotice date={r.lastChecked} initial={freshness(r.lastChecked)} subject="This entry" />
      <TwoCol aside={
        <>
          <AsideBlock title="At a glance"><dl className="space-y-3">
            <Field label="Jurisdiction">{r.jurisdiction}</Field>
            <Field label="Instrument type">{r.instrumentType.replace(/-/g, " ")}</Field>
            <Field label="Regulating organization">{r.regulator}</Field>
            <Field label="Status">{r.status}</Field>
            <Field label="Last checked against primary source"><span data-testid="last-checked">{r.lastChecked ?? "Never"}</span>{r.lastCheckedNote && <span className="mt-1 block text-xs text-muted">{r.lastCheckedNote}</span>}</Field>
          </dl></AsideBlock>
          <AsideBlock title="Related healthcare domains"><Chips ids={r.domainIds} /></AsideBlock>
          <AsideBlock title="Related instruments"><Chips ids={r.relatedRegulationIds} empty="None recorded." /></AsideBlock>
          <AsideBlock title="Explore"><Link className="link text-sm" href={`/knowledge-graph?focus=${r.id}`}>Open in knowledge graph</Link></AsideBlock>
        </>
      }>
        <Section title="Scope"><p className="max-w-3xl text-sm">{r.scope}</p></Section>
        <Section title="Explanation"><Markdown body={r.explanation} /></Section>
        <Section title="Applicable entities"><Bullets items={r.applicableEntities} /></Section>
        {r.keyDates.length > 0 && (
          <Section title="Relevant dates">
            <table className="table-atlas max-w-3xl"><thead><tr><th scope="col">Date</th><th scope="col">Event</th></tr></thead>
              <tbody>{r.keyDates.map((d, i) => <tr key={i}><td className="whitespace-nowrap font-mono text-xs">{d.date}</td><td>{d.event}</td></tr>)}</tbody></table>
          </Section>
        )}
        <Section title="Limitations and common misconceptions"><p className="max-w-3xl text-sm">{r.limitations}</p></Section>
        <Section title="References" id="references"><ReferenceList ids={r.referenceIds} /></Section>
      </TwoCol>
    </>
  );
}
