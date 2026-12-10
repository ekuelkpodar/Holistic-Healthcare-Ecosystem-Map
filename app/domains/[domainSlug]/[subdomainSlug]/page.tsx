import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDomains, getDomain, getDomainMeta, getSubdomainArticle, getLayer } from "@/lib/data";
import { SUBDOMAIN_SECTIONS } from "@/lib/sections";
import { PageHeader, Section, LayerBadge, Chips, ReviewBadge, Missing } from "@/components/ui/primitives";
import ArticleView from "@/components/encyclopedia/ArticleView";
import { ReferenceList, refNumbers } from "@/components/encyclopedia/ReferenceList";
import { renderSections, TwoCol, AsideBlock } from "@/components/encyclopedia/render";

type P = { params: Promise<{ domainSlug: string; subdomainSlug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return getDomains().flatMap((d) => d.subdomains.map((s) => ({ domainSlug: d.slug, subdomainSlug: s.slug })));
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await params;
  const d = getDomain(p.domainSlug);
  const s = d?.subdomains.find((x) => x.slug === p.subdomainSlug);
  return d && s ? { title: `${s.name} — ${d.name}`, description: getSubdomainArticle(d, s)?.frontmatter.summary } : {};
}

export default async function SubdomainPage({ params }: P) {
  const p = await params;
  const d = getDomain(p.domainSlug);
  const s = d?.subdomains.find((x) => x.slug === p.subdomainSlug);
  if (!d || !s) notFound();
  const art = getSubdomainArticle(d, s);
  const fm = art?.frontmatter;
  const layer = getLayer(d.layerId);
  const meta = getDomainMeta(d);
  const nums = refNumbers(fm?.referenceIds);
  const prev = d.subdomains[s.number - 2], next = d.subdomains[s.number];
  return (
    <div className={`layer-${layer.color}`}>
      <PageHeader eyebrow={`Subdomain ${d.number}.${s.number}`} title={s.name} lede={fm?.summary}>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link className="chip" href={`/domains/${d.slug}`}>Domain: {d.name}</Link>
          <LayerBadge layerId={d.layerId} short />
          <ReviewBadge status={fm?.reviewStatus} />
          {art && <span className="chip">{art.wordCount.toLocaleString()} words</span>}
        </div>
      </PageHeader>
      <TwoCol
        aside={
          <>
            <AsideBlock title={`In ${d.name}`}>
              <ul className="space-y-1 text-sm">
                {d.subdomains.map((x) => <li key={x.id}>{x.id === s.id ? <strong aria-current="page">{x.name}</strong> : <Link className="link" href={`/domains/${d.slug}/${x.slug}`}>{x.name}</Link>}</li>)}
              </ul>
            </AsideBlock>
            {fm && <AsideBlock title="Technologies"><Chips ids={fm.technologyIds} /></AsideBlock>}
            {fm && <AsideBlock title="Related subdomains"><Chips ids={fm.relatedSubdomainIds} /></AsideBlock>}
            {meta && meta.standardIds.length > 0 && <AsideBlock title="Domain standards"><Chips ids={meta.standardIds} /></AsideBlock>}
            {meta && meta.workflowIds.length > 0 && <AsideBlock title="Domain workflows"><Chips ids={meta.workflowIds} /></AsideBlock>}
            <AsideBlock title="Explore"><Link className="link text-sm" href={`/knowledge-graph?focus=${s.id}`}>Open in knowledge graph</Link></AsideBlock>
          </>
        }
      >
        {art ? <ArticleView sections={renderSections(art.body, SUBDOMAIN_SECTIONS, nums)} /> : <Missing what="The article for this subdomain" />}
        {fm && (
          <Section title="Key terminology" id="key-terminology">
            <dl className="grid gap-3 md:grid-cols-2">
              {fm.keyTerms.map((k) => (<div key={k.term} className="card !p-4"><dt className="font-semibold">{k.term}</dt><dd className="mt-1 text-sm text-muted">{k.definition}</dd></div>))}
            </dl>
          </Section>
        )}
        <Section title="References and further reading" id="references"><ReferenceList ids={fm?.referenceIds} /></Section>
        <nav aria-label="Adjacent subdomains" className="mt-10 flex justify-between gap-4 border-t border-border pt-4 text-sm">
          {prev ? <Link className="link" href={`/domains/${d.slug}/${prev.slug}`}>← {prev.name}</Link> : <Link className="link" href={`/domains/${d.slug}`}>← {d.name}</Link>}
          {next ? <Link className="link text-right" href={`/domains/${d.slug}/${next.slug}`}>{next.name} →</Link> : <span />}
        </nav>
      </TwoCol>
    </div>
  );
}
