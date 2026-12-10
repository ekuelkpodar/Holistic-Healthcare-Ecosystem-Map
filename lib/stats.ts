import * as D from "@/lib/data";

/** Live content counts, computed from the canonical data so no page ever hard-codes a number. */
export function getStats() {
  const domains = D.getDomains();
  const refs = D.getReferences();
  const companies = D.getCompanies();
  const by = (s: string) => refs.filter((r) => r.verificationStatus === s).length;
  let domainArticles = 0, subArticles = 0, words = 0;
  for (const d of domains) {
    const a = D.getDomainArticle(d); if (a) { domainArticles++; words += a.wordCount; }
    for (const s of d.subdomains) { const sa = D.getSubdomainArticle(d, s); if (sa) { subArticles++; words += sa.wordCount; } }
  }
  const ms = D.getMultiscale();
  return {
    systems: D.getSystems().length, layers: D.getLayers().length, domains: domains.length, subdomains: domains.reduce((n, d) => n + d.subdomains.length, 0),
    domainArticles, subArticles, words,
    technologies: D.getTechnologies().length, standards: D.getStandards().length, regulations: D.getRegulations().length,
    stakeholders: D.getStakeholders().length, companies: companies.length, companiesVerified: companies.filter((c) => c.verificationStatus === "verified").length,
    dataSources: D.getDataSources().length, workflows: D.getWorkflows().length, disciplines: D.getDisciplines().disciplines.length,
    learningPaths: D.getLearningPaths().length, opportunities: D.getOpportunities().length, economicsTopics: D.getEconomics().topics.length,
    glossary: D.getGlossary().length, simulations: D.getRegistry().simulations.length, caseStudies: ms.caseStudies.length, infrastructure: D.getInfrastructure().length,
    references: refs.length, refVerified: by("verified"), refResolved: by("url-resolved"), refUnreachable: by("url-unreachable"), refUnverified: by("unverified"),
  };
}
