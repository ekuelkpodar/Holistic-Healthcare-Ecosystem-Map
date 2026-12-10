import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getStandards, getRegistry, getWorkflows } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets, TextChips, Ext, ReviewBadge, Missing, Field } from "@/components/ui/primitives";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import { Markdown } from "@/components/encyclopedia/Markdown";
import { TwoCol, AsideBlock } from "@/components/encyclopedia/render";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...getRegistry().standards.map((t) => ({ slug: t.id.replace(/^std-/, "") }))]; }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = `std-${(await params).slug}`;
  return { title: getRegistry().standards.find((x) => x.id === id)?.name, description: getStandards().find((x) => x.id === id)?.primarySubject };
}

export default async function StandardPage({ params }: P) {
  const id = `std-${(await params).slug}`;
  const stub = getRegistry().standards.find((x) => x.id === id);
  if (!stub) notFound();
  const s = getStandards().find((x) => x.id === id);
  if (!s) return (<><PageHeader eyebrow="Standard" title={stub.name} /><Missing what="This standard entry" /></>);
  const wfs = getWorkflows().filter((w) => w.stages.some((st) => st.standardIds.includes(id))).map((w) => w.id);
  return (
    <>
      <PageHeader eyebrow={`Standard · ${s.category}`} title={s.name} lede={`${s.fullName} — ${s.primarySubject}`}>
        <div className="mt-3 flex flex-wrap items-center gap-2"><Ext href={s.officialUrl}>Official documentation</Ext><ReviewBadge /></div>
      </PageHeader>
      <TwoCol aside={
        <>
          <AsideBlock title="Maintained by"><TextChips items={s.maintainers} /></AsideBlock>
          {(s.externalIds?.uri || (s.maintainerOrganizations ?? []).some((m) => m.wikidata)) && (
            <AsideBlock title="Identifiers"><dl className="space-y-3">
              {s.externalIds?.uri && <Field label="Official URI"><code className="break-all text-xs">{s.externalIds.uri}</code></Field>}
              {(s.maintainerOrganizations ?? []).filter((m) => m.wikidata).map((m) => <Field key={m.name} label={m.name}><Ext href={`https://www.wikidata.org/wiki/${m.wikidata}`}>Wikidata {m.wikidata}</Ext></Field>)}
            </dl></AsideBlock>
          )}
          <AsideBlock title="Related standards"><Chips ids={s.relatedStandardIds} empty="None recorded." /></AsideBlock>
          <AsideBlock title="Used in domains"><Chips ids={s.domainIds} /></AsideBlock>
          {wfs.length > 0 && <AsideBlock title="Appears in workflows"><Chips ids={wfs} /></AsideBlock>}
          {id === "std-hl7-fhir" && <AsideBlock title="Try it"><Link className="link text-sm" href="/standards/fhir-explorer">FHIR resource explorer</Link></AsideBlock>}
          <AsideBlock title="Explore"><Link className="link text-sm" href={`/knowledge-graph?focus=${s.id}`}>Open in knowledge graph</Link></AsideBlock>
        </>
      }>
        <Section title="What it is"><Markdown body={s.whatItIs} /></Section>
        <Section title="Why it exists"><Markdown body={s.whyItExists} /></Section>
        <div className="grid gap-x-8 md:grid-cols-2">
          <Section title="Problems it addresses"><Bullets items={s.problemsAddressed} /></Section>
          <Section title="Where it is used"><Bullets items={s.whereUsed} /></Section>
        </div>
        <Section title="Relationship to other standards"><Markdown body={s.relationshipNotes} /></Section>
        <Section title="Example implementation" id="example">
          {s.example ? (
            <figure>
              <figcaption className="mb-2 text-sm font-medium">{s.example.title} <span className="chip ml-1">synthetic example</span></figcaption>
              <pre className="overflow-x-auto rounded-lg border border-border bg-surface-2 p-4 text-xs leading-relaxed" tabIndex={0}><code>{s.example.code}</code></pre>
              <p className="mt-2 text-sm text-muted">{s.example.note}</p>
            </figure>
          ) : <p className="text-sm text-muted">No example payload is reproduced for this standard for licensing reasons; see “Licensing considerations”.</p>}
        </Section>
        <Section title="Version considerations"><Markdown body={s.versionConsiderations} /></Section>
        <Section title="Jurisdiction-specific requirements"><Markdown body={s.jurisdiction} /></Section>
        <Section title="Licensing considerations"><Markdown body={s.licensing} /></Section>
        <Section title="References" id="references"><ReferenceList ids={s.referenceIds} /></Section>
      </TwoCol>
    </>
  );
}
