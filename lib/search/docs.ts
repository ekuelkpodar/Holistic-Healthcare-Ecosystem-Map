import * as D from "@/lib/data";

export type SearchDoc = {
  id: string; title: string; kind: string; href: string;
  summary: string; body: string; tags: string;
  layer?: string; domain?: string;
};
export const SEARCH_KINDS = ["Domain", "Subdomain", "Technology", "Company", "Standard", "Regulation", "Stakeholder", "Workflow", "Data source", "Discipline", "Glossary", "Economics", "Opportunity", "Learning path", "Simulation", "System", "Infrastructure", "Multiscale"] as const;

const strip = (md: string) => md.replace(/\{\{diagram:[^}]+\}\}/g, " ").replace(/\[\[[^\]]+\]\]/g, " ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[#*`>|_]/g, " ").replace(/\s+/g, " ").trim();
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n) : s);

/** Flat search documents derived from canonical content. Used by /api/search-index and the tutor retriever. */
export function buildSearchDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  const layers = new Map(D.getLayers().map((l) => [l.id, l.name]));
  const domains = D.getDomains();
  const dn = new Map(domains.map((d) => [d.id, d.name]));
  for (const s of D.getSystems()) docs.push({ id: s.id, title: s.name, kind: "System", href: `/ecosystem/systems/${s.slug}`, summary: s.summary, body: "", tags: "macro-system" });
  for (const d of domains) {
    const meta = D.getDomainMeta(d); const art = D.getDomainArticle(d);
    docs.push({ id: d.id, title: d.name, kind: "Domain", href: `/domains/${d.slug}`, summary: meta?.summary ?? d.scope, body: cut(strip(art?.body ?? ""), 6000), tags: [d.scope, ...(meta?.keyTerms ?? []).map((k) => k.term)].join(" "), layer: layers.get(d.layerId), domain: d.name });
    for (const s of d.subdomains) {
      const a = D.getSubdomainArticle(d, s);
      docs.push({ id: s.id, title: s.name, kind: "Subdomain", href: `/domains/${d.slug}/${s.slug}`, summary: a?.frontmatter.summary ?? `${s.name} — part of ${d.name}.`, body: cut(strip(a?.body ?? ""), 4000), tags: (a?.frontmatter.keyTerms ?? []).map((k) => k.term).join(" "), layer: layers.get(d.layerId), domain: d.name });
    }
  }
  const dom = (ids: string[]) => (ids[0] ? dn.get(ids[0]) : undefined);
  const idx = D.getIdIndex();
  const href = (id: string) => idx.get(id)?.href ?? "/";
  for (const t of D.getTechnologies()) docs.push({ id: t.id, title: t.name, kind: "Technology", href: href(t.id), summary: t.definition, body: cut(strip(t.foundations), 2500), tags: [t.category, ...t.aliases, ...t.coreAlgorithms, ...t.libraries].join(" ") });
  for (const s of D.getStandards()) docs.push({ id: s.id, title: s.name, kind: "Standard", href: href(s.id), summary: cut(s.whatItIs, 260), body: `${s.whatItIs} ${s.whyItExists}`, tags: `${s.fullName} ${s.maintainers.join(" ")} ${s.category} ${s.primarySubject}`, domain: dom(s.domainIds) });
  for (const r of D.getRegulations()) docs.push({ id: r.id, title: r.name, kind: "Regulation", href: href(r.id), summary: r.scope, body: cut(strip(r.explanation), 2500), tags: `${r.region} ${r.jurisdiction} ${r.regulator} ${r.instrumentType}`, domain: dom(r.domainIds) });
  for (const s of D.getStakeholders()) docs.push({ id: s.id, title: s.name, kind: "Stakeholder", href: href(s.id), summary: s.purpose, body: `${s.businessModel} ${s.responsibilities.join(" ")}`, tags: s.category, domain: dom(s.domainIds) });
  for (const c of D.getCompanies()) docs.push({ id: c.id, title: c.name, kind: "Company", href: href(c.id), summary: c.description, body: "", tags: [...c.segments, c.headquarters ?? "", ...c.products, ...c.technologies].join(" "), domain: dom(c.domainIds) });
  for (const w of D.getWorkflows()) docs.push({ id: w.id, title: w.name, kind: "Workflow", href: href(w.id), summary: w.summary, body: cut(w.stages.map((s) => `${s.name}. ${s.description}`).join(" "), 5000), tags: w.stages.map((s) => s.name).join(" "), domain: dom(w.domainIds) });
  for (const d of D.getDataSources()) docs.push({ id: d.id, title: d.name, kind: "Data source", href: `/data-sources#${d.id}`, summary: d.description, body: "", tags: [d.group, d.maintainer, ...d.dataCategories].join(" "), domain: dom(d.domainIds) });
  for (const d of D.getDisciplines().disciplines) docs.push({ id: d.id, title: d.name, kind: "Discipline", href: `/disciplines#${d.id}`, summary: d.definition, body: d.contributionToHealthcare, tags: [d.group, ...d.coreConcepts].join(" ") });
  for (const g of D.getGlossary()) docs.push({ id: g.id, title: g.term, kind: "Glossary", href: `/glossary?q=${encodeURIComponent(g.term)}`, summary: g.definition, body: "", tags: [g.abbreviation ?? "", g.category].join(" "), domain: dom(g.domainIds) });
  for (const t of D.getEconomics().topics) docs.push({ id: t.id, title: t.name, kind: "Economics", href: `/economics#${t.id}`, summary: cut(strip(t.explanation), 260), body: cut(strip(t.explanation), 2500), tags: `${t.group} ${t.jurisdiction}`, domain: dom(t.domainIds) });
  for (const o of D.getOpportunities()) docs.push({ id: o.id, title: o.name, kind: "Opportunity", href: `/opportunities#${o.id}`, summary: cut(o.problem, 260), body: `${o.proposedTechnology} ${o.existingWorkflow}`, tags: o.potentialCustomers.join(" "), domain: dom(o.domainIds) });
  for (const p of D.getLearningPaths()) docs.push({ id: p.id, title: p.name, kind: "Learning path", href: `/learning/${p.slug}`, summary: p.audience, body: p.modules.map((m) => `${m.title}. ${m.objective}`).join(" "), tags: "learning path course curriculum" });
  for (const i of D.getInfrastructure()) docs.push({ id: i.id, title: i.name, kind: "Infrastructure", href: `/infrastructure#${i.id}`, summary: i.whatHealthcareNeeds, body: [...i.failureEffects, ...i.resilienceMeasures].join(" "), tags: "critical infrastructure dependency resilience" });
  const ms = D.getMultiscale();
  for (const l of ms.levels) docs.push({ id: l.id, title: `Scale ${l.level}: ${l.name}`, kind: "Multiscale", href: `/multiscale?level=${l.level}`, summary: cut(l.explanation, 260), body: l.explanation, tags: l.entities.join(" ") });
  for (const c of ms.concepts) docs.push({ id: c.id, title: c.name, kind: "Multiscale", href: `/multiscale#${c.id}`, summary: c.definition, body: c.healthcareExample, tags: "complex systems concept" });
  for (const c of ms.caseStudies) docs.push({ id: c.id, title: c.title, kind: "Multiscale", href: `/multiscale#case-studies`, summary: c.summary, body: c.steps.map((s) => s.event).join(" "), tags: "case study cross-scale" });
  const reg = D.getRegistry();
  for (const s of reg.simulations ?? []) docs.push({ id: s.id, title: s.name, kind: "Simulation", href: href(s.id), summary: `Interactive educational simulation: ${s.name}.`, body: "", tags: "simulation model interactive" });
  return docs;
}
