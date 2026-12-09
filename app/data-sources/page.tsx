import type { Metadata } from "next";
import { getDataSources } from "@/lib/data";
import { PageHeader, Chips, Ext, VerificationBadge, Missing } from "@/components/ui/primitives";
import FilterList from "@/components/search/FilterList";

export const metadata: Metadata = { title: "Public Data & Research Source Registry" };
const REDIS: Record<string, string> = { yes: "Redistributable", "with-conditions": "Redistributable with conditions", no: "Not redistributable", "check-terms": "Check provider terms" };

export default function DataSourcesPage() {
  const ds = getDataSources();
  const items = ds.map((d) => ({
    id: d.id, title: d.name, group: d.group, text: `${d.description} ${d.maintainer} ${d.dataCategories.join(" ")}`,
    node: (
      <article id={d.id} className="card" data-testid="data-source-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="h3"><Ext href={d.url}>{d.name}</Ext></h2><span className="text-xs text-muted">{d.maintainer}</span></div>
        <p className="mt-1 max-w-4xl text-sm">{d.description}</p>
        <dl className="mt-3 grid gap-3 text-sm md:grid-cols-2 xl:grid-cols-4">
          <div><dt className="label">Access</dt><dd>{d.accessRequirements}</dd></div>
          <div><dt className="label">API</dt><dd>{d.apiAvailable}{d.apiNote ? ` — ${d.apiNote}` : ""}</dd></div>
          <div><dt className="label">License / terms</dt><dd>{d.licenseOrTerms} <span className="chip mt-1">{REDIS[d.redistributable]}</span></dd></div>
          <div><dt className="label">Coverage · formats · updates</dt><dd>{d.geographicCoverage}{d.dataFormats.length ? ` · ${d.dataFormats.join(", ")}` : ""}{d.updateFrequency ? ` · ${d.updateFrequency}` : " · update frequency not verified"}</dd></div>
        </dl>
        <ul className="mt-3 flex flex-wrap gap-1.5">{d.dataCategories.map((c) => <li key={c} className="chip">{c}</li>)}<li className="chip">Privacy: {d.privacyClassification.replace(/-/g, " ")}</li><li><VerificationBadge status={d.verificationStatus} date={d.lastVerified} /></li></ul>
        <div className="mt-2"><Chips ids={d.domainIds} /></div>
      </article>
    ),
  }));
  return (
    <>
      <PageHeader eyebrow="Knowledge" title="Public Data & Research Source Registry"
        lede={`${ds.length} authoritative public datasets, databases and documentation sources, organized by area, with access requirements, API availability and licensing for each.`} />
      <p className="notice mb-4" role="note">Not every dataset is freely redistributable. Respect each provider’s access controls, API rate limits, authentication, licences and data use agreements. The Atlas does not bundle or mirror these datasets; it works offline from its own curated content.</p>
      {ds.length === 0 ? <Missing what="The data source registry" /> : <FilterList items={items} groupLabel="Area" placeholder="Name, maintainer or data category" testId="data-sources" />}
    </>
  );
}
