import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDomains, getDomain, getDomainMeta, getDomainArticle, getSubdomainArticle, getLayer, resolveIds, getTechnologies } from "@/lib/data";
import { DOMAIN_SECTIONS } from "@/lib/sections";
import { PageHeader, Section, LayerBadge, Chips, ReviewBadge, Missing, Bullets } from "@/components/ui/primitives";
import ArticleView from "@/components/encyclopedia/ArticleView";
import KnowledgeChecks from "@/components/encyclopedia/KnowledgeChecks";
import { ReferenceList, refNumbers } from "@/components/encyclopedia/ReferenceList";
import { renderSections, TwoCol, AsideBlock } from "@/components/encyclopedia/render";

type P = { params: Promise<{ domainSlug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getDomains().map((d) => ({ domainSlug: d.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = getDomain((await params).domainSlug);
  return d ? { title: d.name, description: getDomainMeta(d)?.summary ?? d.scope } : {};
}

export default async function DomainPage({ params }: P) {
  const d = getDomain((await params).domainSlug);
  if (!d) notFound();
  const meta = getDomainMeta(d);
  const art = getDomainArticle(d);
  const layer = getLayer(d.layerId);
  const nums = refNumbers(art?.frontmatter.referenceIds);
  const all = getDomains();
  const prev = all[d.number - 2], next = all[d.number];
  const maturity = getTechnologies().flatMap((t) => (t.applications ?? []).filter((a) => a.domainId === d.id).map((a) => ({ t, a })));

  return (
    <div className={`layer-${layer.color}`}>
      <PageHeader eyebrow={`Domain ${String(d.number).padStart(2, "0")}`} title={d.name} lede={meta?.summary}>
        <div className="mt-3 flex flex-wrap gap-2">
          <LayerBadge layerId={d.layerId} />
          {resolveIds(d.macroSystemIds).map((s) => <Link key={s.id} href={s.href} className="chip">System: {s.name}</Link>)}
          <ReviewBadge status={meta?.reviewStatus} />
          {art && <span className="chip">{art.wordCount.toLocaleString()} words</span>}
        </div>
      </PageHeader>
      <TwoCol
        aside={
          <>
            <AsideBlock title="Subdomains">
              <ul className="space-y-1 text-sm">{d.subdomains.map((s) => <li key={s.id}><Link className="link" href={`/domains/${d.slug}/${s.slug}`}>{s.name}</Link></li>)}</ul>
            </AsideBlock>
            {meta && (
              <>
                <AsideBlock title="Related domains"><Chips ids={meta.relatedDomainIds} /></AsideBlock>
                <AsideBlock title="Technologies"><Chips ids={meta.technologyIds} /></AsideBlock>
                {meta.standardIds.length > 0 && <AsideBlock title="Standards"><Chips ids={meta.standardIds} /></AsideBlock>}
                <AsideBlock title="Stakeholders"><Chips ids={meta.stakeholderIds} /></AsideBlock>
                {meta.workflowIds.length > 0 && <AsideBlock title="Workflows"><Chips ids={meta.workflowIds} /></AsideBlock>}
                {meta.regulationIds.length > 0 && <AsideBlock title="Regulation and governance"><Chips ids={meta.regulationIds} /></AsideBlock>}
                {meta.datasetIds.length > 0 && <AsideBlock title="Public data sources"><Chips ids={meta.datasetIds} /></AsideBlock>}
                {meta.companyIds.length > 0 && <AsideBlock title="Representative organizations"><Chips ids={meta.companyIds} /><p className="mt-2 text-xs text-muted">Examples, not endorsements or rankings.</p></AsideBlock>}
              </>
            )}
            <AsideBlock title="Explore">
              <ul className="space-y-1 text-sm">
                <li><Link className="link" href={`/knowledge-graph?focus=${d.id}`}>Open in knowledge graph</Link></li>
                <li><Link className="link" href={`/technologies/matrix#${d.id}`}>AI application matrix row</Link></li>
              </ul>
            </AsideBlock>
          </>
        }
      >
        {meta && (
          <div className="card layer-rule mb-6">
            <h2 className="h3 mb-2">Key takeaways</h2>
            <Bullets items={meta.keyTakeaways} />
          </div>
        )}
        {art ? <ArticleView sections={renderSections(art.body, DOMAIN_SECTIONS, nums)} /> : <Missing what="The article for this domain" />}

        <Section title="Subdomains" id="subdomains">
          <div className="grid gap-3 md:grid-cols-2">
            {d.subdomains.map((s) => (
              <Link key={s.id} href={`/domains/${d.slug}/${s.slug}`} className="card-link layer-rule" data-testid="subdomain-card">
                <h3 className="h3">{d.number}.{s.number} {s.name}</h3>
                <p className="mt-1 text-sm text-muted">{getSubdomainArticle(d, s)?.frontmatter.summary ?? "Article pending."}</p>
              </Link>
            ))}
          </div>
        </Section>

        {maturity.length > 0 && (
          <Section title="AI and computational applications" id="ai-applications" description="How computational technologies are applied in this domain, with a qualitative evidence-maturity label (no adoption statistics).">
            <div className="overflow-x-auto">
              <table className="table-atlas">
                <thead><tr><th scope="col">Technology</th><th scope="col">Application</th><th scope="col">Evidence maturity</th></tr></thead>
                <tbody>{maturity.map(({ t, a }) => (
                  <tr key={t.id}><th scope="row" className="!bg-transparent font-medium"><Link className="link" href={`/technologies/${t.id.replace(/^tech-/, "")}`}>{t.name}</Link></th><td>{a.description}</td><td><span className="chip">{a.maturity}</span></td></tr>
                ))}</tbody>
              </table>
            </div>
          </Section>
        )}

        {meta && (
          <>
            <Section title="Key terminology" id="key-terminology">
              <dl className="grid gap-3 md:grid-cols-2">
                {meta.keyTerms.map((k) => (<div key={k.term} className="card !p-4"><dt className="font-semibold">{k.term}</dt><dd className="mt-1 text-sm text-muted">{k.definition}</dd></div>))}
              </dl>
              <p className="mt-2 text-sm"><Link className="link" href="/glossary">Browse the full glossary</Link></p>
            </Section>
            <Section title="Knowledge check" id="knowledge-check"><KnowledgeChecks checks={meta.knowledgeChecks} /></Section>
          </>
        )}
        <Section title="References and further reading" id="references"><ReferenceList ids={art?.frontmatter.referenceIds} /></Section>

        <nav aria-label="Adjacent domains" className="mt-10 flex justify-between gap-4 border-t border-border pt-4 text-sm">
          {prev ? <Link className="link" href={`/domains/${prev.slug}`}>← {prev.name}</Link> : <span />}
          {next ? <Link className="link text-right" href={`/domains/${next.slug}`}>{next.name} →</Link> : <span />}
        </nav>
      </TwoCol>
    </div>
  );
}
