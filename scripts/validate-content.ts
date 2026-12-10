/**
 * Validates taxonomy invariants, schemas and referential integrity for all Atlas content.
 *   npx tsx scripts/validate-content.ts            # errors fail (exit 1); incomplete content is reported
 *   npx tsx scripts/validate-content.ts --strict   # incomplete content also fails
 *   npx tsx scripts/validate-content.ts --filter d01   # only print messages whose location contains "d01"
 */
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import * as S from "../lib/schemas";
import * as D from "../lib/data";
import { DOMAIN_SECTIONS, SUBDOMAIN_SECTIONS, splitSections } from "../lib/sections";
import { DIAGRAM_NAMES } from "../lib/diagram-names";
import { STATIC_ROUTES } from "../lib/routes";
import { buildGraph, checkEdgeEvidence } from "../lib/graph";

export type Report = { errors: string[]; incomplete: string[]; counts: Record<string, number> };

export function validate(): Report {
  const errors: string[] = [];
  const incomplete: string[] = [];
  const err = (loc: string, msg: string) => errors.push(`${loc}: ${msg}`);
  const inc = (loc: string, msg: string) => incomplete.push(`${loc}: ${msg}`);
  const check = <T>(schema: z.ZodType<T>, value: unknown, loc: string) => {
    const r = schema.safeParse(value);
    if (!r.success) for (const i of r.error.issues) err(loc, `${i.path.join(".") || "(root)"} — ${i.message}`);
    return r.success;
  };

  // ---- Taxonomy invariants ----
  const systems = D.getSystems(), layers = D.getLayers(), domains = D.getDomains(), subs = D.getSubdomains();
  systems.forEach((s) => check(S.MacroSystem, s, `macro-systems.json/${s.id}`));
  layers.forEach((l) => check(S.Layer, l, `layers.json/${l.id}`));
  domains.forEach((d) => check(S.DomainStub, d, `taxonomy.json/${d.id}`));
  if (systems.length !== 8) err("taxonomy", `expected 8 macro-systems, found ${systems.length}`);
  if (layers.length !== 6) err("taxonomy", `expected 6 layers, found ${layers.length}`);
  if (domains.length !== 30) err("taxonomy", `expected 30 domains, found ${domains.length}`);
  if (subs.length !== 150) err("taxonomy", `expected 150 subdomains, found ${subs.length}`);
  for (const d of domains) {
    if (d.subdomains.length !== 5) err(d.id, `expected 5 subdomains, found ${d.subdomains.length}`);
    if (!layers.some((l) => l.id === d.layerId)) err(d.id, `unknown layer ${d.layerId}`);
    for (const s of d.macroSystemIds) if (!systems.some((x) => x.id === s)) err(d.id, `unknown macro-system ${s}`);
    const slugs = d.subdomains.map((s) => s.slug);
    if (new Set(slugs).size !== slugs.length) err(d.id, "duplicate subdomain slug within domain");
  }
  for (const l of layers) if (D.domainsOfLayer(l.id).length !== 5) err(l.id, "each layer must hold 5 domains");
  for (const s of systems) if (D.domainsOfSystem(s.id).length === 0) err(s.id, "macro-system has no domains");
  const uniq = (xs: string[], what: string) => { const seen = new Set<string>(); for (const x of xs) { if (seen.has(x)) err("taxonomy", `duplicate ${what}: ${x}`); seen.add(x); } };
  uniq([...domains.map((d) => d.id), ...subs.map((s) => s.id)], "id");
  uniq(domains.map((d) => d.slug), "domain slug");

  // ---- ID universe ----
  const idx = D.getIdIndex();
  const reg = D.getRegistry();
  const refs = D.getReferences();
  const refIds = new Set(refs.map((r) => r.id));
  uniq(refs.map((r) => r.id), "reference id");
  refs.forEach((r) => check(S.Reference, r, `references/${r.id}`));
  const curated = D.getCuratedGraph();
  const known = (id: string) => idx.has(id);
  const need = (loc: string, list: string[] | undefined, prefix?: string) => {
    for (const i of list ?? []) {
      if (!known(i)) err(loc, `unknown id "${i}"`);
      else if (prefix && !i.startsWith(prefix)) err(loc, `id "${i}" should start with "${prefix}"`);
    }
  };
  const needRefs = (loc: string, list: string[] | undefined) => { for (const i of list ?? []) if (!refIds.has(i)) err(loc, `unknown reference id "${i}"`); };

  // ---- Markdown checks ----
  const routeOk = (href: string) => {
    const clean = href.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";
    if (STATIC_ROUTES.includes(clean)) return true;
    for (const r of idx.values()) if (r.href.split("#")[0] === clean) return true;
    return false;
  };
  const checkMarkdown = (loc: string, body: string, map: Record<string, unknown>, fmRefs: string[]) => {
    for (const s of splitSections(body, map as never)) if (s.heading && !(s.heading in map)) err(loc, `non-canonical section heading "## ${s.heading}"`);
    for (const m of body.matchAll(/\]\((\/[^)\s]*)\)/g)) if (!routeOk(m[1])) err(loc, `internal link to nonexistent route ${m[1]}`);
    for (const m of body.matchAll(/\[\[(ref-[a-z0-9-]+)\]\]/g)) {
      if (!refIds.has(m[1])) err(loc, `inline citation of unknown reference ${m[1]}`);
      else if (!fmRefs.includes(m[1])) err(loc, `inline citation ${m[1]} missing from front matter referenceIds`);
    }
    for (const m of body.matchAll(/\{\{diagram:([a-z0-9-]+)\}\}/g)) if (!(DIAGRAM_NAMES as readonly string[]).includes(m[1])) err(loc, `unknown diagram "${m[1]}"`);
    if (/^# /m.test(body)) err(loc, "do not use level-1 headings inside articles");
  };

  // ---- Domains and subdomains ----
  let domainArticles = 0, subArticles = 0, domainWords = 0, subWords = 0, metas = 0;
  for (const d of domains) {
    const meta = D.getDomainMeta(d);
    if (!meta) inc(d.id, `missing data/domain-meta/${d.slug}.json`);
    else {
      metas++;
      const loc = `domain-meta/${d.slug}.json`;
      check(S.DomainMeta, meta, loc);
      if (meta.id !== d.id) err(loc, `id should be ${d.id}`);
      need(loc, meta.relatedDomainIds, "d"); need(loc, meta.technologyIds, "tech-"); need(loc, meta.stakeholderIds, "stk-");
      need(loc, meta.companyIds, "co-"); need(loc, meta.standardIds, "std-"); need(loc, meta.datasetIds, "ds-");
      need(loc, meta.regulationIds, "reg-"); need(loc, meta.workflowIds, "wf-");
      for (const k of meta.knowledgeChecks ?? []) if (k.answerIndex >= k.options.length) err(loc, "knowledgeCheck answerIndex out of range");
    }
    const art = D.getDomainArticle(d);
    if (!art) inc(d.id, `missing content/domains/${d.slug}.md`);
    else {
      domainArticles++; domainWords += art.wordCount;
      const loc = `content/domains/${d.slug}.md`;
      check(S.DomainArticleFrontmatter, art.frontmatter, loc);
      if (art.frontmatter.id !== d.id) err(loc, `front matter id should be ${d.id}`);
      needRefs(loc, art.frontmatter.referenceIds);
      checkMarkdown(loc, art.body, DOMAIN_SECTIONS, art.frontmatter.referenceIds ?? []);
      if (art.wordCount < 900) inc(loc, `only ${art.wordCount} words (target 1,000–2,000)`);
    }
    for (const s of d.subdomains) {
      const a = D.getSubdomainArticle(d, s);
      const loc = `content/subdomains/${d.slug}/${s.slug}.md`;
      if (!a) { inc(s.id, `missing ${loc}`); continue; }
      subArticles++; subWords += a.wordCount;
      check(S.SubdomainFrontmatter, a.frontmatter, loc);
      if (a.frontmatter.id !== s.id) err(loc, `front matter id should be ${s.id}`);
      need(loc, a.frontmatter.technologyIds, "tech-"); need(loc, a.frontmatter.relatedSubdomainIds, "d");
      needRefs(loc, a.frontmatter.referenceIds);
      checkMarkdown(loc, a.body, SUBDOMAIN_SECTIONS, a.frontmatter.referenceIds ?? []);
      if (a.wordCount < 380) inc(loc, `only ${a.wordCount} words (target 400–800)`);
    }
  }

  // ---- Registry-backed entity collections ----
  const coverage = (name: string, expected: { id: string }[], actual: { id: string }[]) => {
    const have = new Set(actual.map((a) => a.id));
    uniq(actual.map((a) => a.id), `${name} id`);
    for (const e of expected) if (!have.has(e.id)) inc(name, `missing entry for ${e.id}`);
    const exp = new Set(expected.map((e) => e.id));
    for (const a of actual) if (!exp.has(a.id)) err(name, `entry "${a.id}" is not in data/registry.json`);
  };
  const tech = D.getTechnologies(); coverage("technologies", reg.technologies, tech);
  for (const t of tech) { const loc = `technologies/${t.id}`; check(S.Technology, t, loc); need(loc, t.applications?.map((a) => a.domainId), "d"); need(loc, t.datasetIds, "ds-"); need(loc, t.relatedTechnologyIds, "tech-"); needRefs(loc, t.referenceIds); }
  const stds = D.getStandards(); coverage("standards", reg.standards, stds);
  for (const t of stds) { const loc = `standards/${t.id}`; check(S.Standard, t, loc); need(loc, t.relatedStandardIds, "std-"); need(loc, t.domainIds, "d"); needRefs(loc, t.referenceIds); }
  const fhir = D.getFhirExamples(); fhir.forEach((f) => check(S.FhirExample, f, `fhir-examples/${f.resourceType}`));
  for (const rt of ["Patient", "Practitioner", "Organization", "Encounter", "Observation", "Condition", "MedicationRequest", "Procedure", "Claim", "DiagnosticReport"]) if (!fhir.some((f) => f.resourceType === rt)) inc("fhir-examples", `missing ${rt}`);
  const regs = D.getRegulations(); coverage("regulations", reg.regulations, regs);
  for (const t of regs) { const loc = `regulations/${t.id}`; check(S.Regulation, t, loc); need(loc, t.domainIds, "d"); need(loc, t.relatedRegulationIds, "reg-"); needRefs(loc, t.referenceIds); if (t.lastChecked && (Number.isNaN(Date.parse(t.lastChecked)) || t.lastChecked > new Date().toISOString().slice(0, 10))) err(loc, `lastChecked "${t.lastChecked}" is not a real past date`); if (t.lastCheckedNote && !t.lastChecked) err(loc, "lastCheckedNote without lastChecked"); }
  const stk = D.getStakeholders(); coverage("stakeholders", reg.stakeholders, stk);
  for (const t of stk) { const loc = `stakeholders/${t.id}`; check(S.Stakeholder, t, loc); need(loc, t.domainIds, "d"); need(loc, t.exampleCompanyIds, "co-"); need(loc, t.regulationIds, "reg-"); need(loc, t.relationships?.map((r) => r.targetId), "stk-"); }
  const cos = D.getCompanies(); coverage("companies", reg.companies, cos);
  for (const t of cos) { const loc = `companies/${t.id}`; check(S.Company, t, loc); need(loc, t.domainIds, "d"); need(loc, t.relatedCompanyIds, "co-"); for (const s of t.segments ?? []) if (!reg.companySegments.includes(s)) err(loc, `unknown segment "${s}"`); }
  const dss = D.getDataSources(); coverage("data-sources", reg.dataSources, dss);
  for (const t of dss) { const loc = `data-sources/${t.id}`; check(S.DataSource, t, loc); need(loc, t.domainIds, "d"); }
  const wfs = D.getWorkflows(); coverage("workflows", reg.workflows, wfs);
  for (const t of wfs) {
    const loc = `workflows/${t.id}`; check(S.Workflow, t, loc); need(loc, t.domainIds, "d"); needRefs(loc, t.referenceIds);
    const sid = new Set((t.stages ?? []).map((s) => s.id));
    for (const s of t.stages ?? []) { need(`${loc}/${s.id}`, s.stakeholderIds, "stk-"); need(`${loc}/${s.id}`, s.standardIds, "std-"); }
    for (const tr of t.transitions ?? []) if (!sid.has(tr.from) || !sid.has(tr.to)) err(loc, `transition ${tr.from}→${tr.to} references unknown stage`);
  }
  const disc = D.getDisciplines(); coverage("disciplines", reg.disciplines, disc.disciplines);
  for (const t of disc.disciplines) { const loc = `disciplines/${t.id}`; check(S.Discipline, t, loc); need(loc, t.domainIds, "d"); need(loc, t.relatedDisciplineIds, "disc-"); need(loc, t.technologyIds, "tech-"); }
  for (const t of disc.combinations) { const loc = `disciplines/combinations/${t.id}`; check(S.DisciplineCombination, t, loc); need(loc, t.disciplineIds, "disc-"); need(loc, t.domainIds, "d"); }
  const lps = D.getLearningPaths(); if (lps.length < 8) inc("learning-paths", `expected 8 paths, found ${lps.length}`);
  for (const t of lps) {
    const loc = `learning-paths/${t.id}`; check(S.LearningPath, t, loc); need(loc, t.relatedDomainIds, "d");
    for (const m of t.modules ?? []) { for (const r of m.readings ?? []) if (!routeOk(r.href)) err(loc, `module ${m.id} reading links to nonexistent route ${r.href}`); if (m.exercise && !routeOk(m.exercise.href)) err(loc, `module ${m.id} exercise links to nonexistent route ${m.exercise.href}`); for (const k of m.knowledgeChecks ?? []) if (k.answerIndex >= k.options.length) err(loc, "answerIndex out of range"); }
  }
  const opps = D.getOpportunities(); if (opps.length < 15) inc("opportunities", `expected ≥15, found ${opps.length}`);
  for (const t of opps) { const loc = `opportunities/${t.id}`; check(S.Opportunity, t, loc); need(loc, t.domainIds, "d"); need(loc, t.existingCompanyIds, "co-"); need(loc, t.regulationIds, "reg-"); need(loc, t.standardIds, "std-"); }
  const econ = D.getEconomics(); if (econ.topics.length < 25) inc("economics", `expected ≥25 topics, found ${econ.topics.length}`);
  const econIds = new Set(econ.topics.map((t) => t.id));
  for (const t of econ.topics) { const loc = `economics/${t.id}`; check(S.EconomicsTopic, t, loc); need(loc, t.domainIds, "d"); needRefs(loc, t.referenceIds); for (const r of t.relatedTopicIds ?? []) if (!econIds.has(r)) err(loc, `unknown related topic ${r}`); }
  econ.statistics.forEach((s) => check(S.SourcedStatistic, s, `economics/statistics/${s.id}`));
  const ms = D.getMultiscale(); if (ms.levels.length !== 7) inc("multiscale", `expected 7 levels, found ${ms.levels.length}`);
  ms.levels.forEach((l) => { check(S.ScaleLevel, l, `multiscale/${l.id}`); need(`multiscale/${l.id}`, l.domainIds, "d"); need(`multiscale/${l.id}`, l.disciplineIds, "disc-"); });
  ms.concepts.forEach((c) => check(S.ComplexityConcept, c, `multiscale/concepts/${c.id}`));
  const conceptIds = new Set(ms.concepts.map((c) => c.id));
  ms.caseStudies.forEach((c) => { check(S.CaseStudy, c, `multiscale/cases/${c.id}`); need(`multiscale/cases/${c.id}`, c.domainIds, "d"); needRefs(`multiscale/cases/${c.id}`, c.referenceIds); for (const x of c.conceptIds ?? []) if (!conceptIds.has(x)) err(`multiscale/cases/${c.id}`, `unknown concept ${x}`); });
  const infra = D.getInfrastructure(); if (infra.length < 12) inc("infrastructure", `expected 12 dependencies, found ${infra.length}`);
  const infraIds = new Set(infra.map((i) => i.id));
  infra.forEach((i) => { check(S.InfraDependency, i, `infrastructure/${i.id}`); need(`infrastructure/${i.id}`, i.domainIds, "d"); needRefs(`infrastructure/${i.id}`, i.referenceIds); for (const x of i.dependsOnIds ?? []) if (!infraIds.has(x)) err(`infrastructure/${i.id}`, `unknown dependsOn ${x}`); });

  // ---- Curated graph ----
  const cn = new Set(curated.nodes.map((n) => n.id));
  uniq(curated.nodes.map((n) => n.id), "curated node id");
  curated.nodes.forEach((n) => { check(S.GraphNode, n, `graph/curated/${n.id}`); if (known(n.id)) err(`graph/curated/${n.id}`, "collides with a canonical id"); need(`graph/curated/${n.id}`, n.domainIds, "d"); needRefs(`graph/curated/${n.id}`, n.sourceIds); });
  curated.edges.forEach((e, i) => {
    const loc = `graph/curated/edge[${i}]`;
    for (const end of [e.sourceNodeId, e.targetNodeId]) if (!cn.has(end) && !known(end)) err(loc, `edge references nonexistent node ${end}`);
    if (!(S.RELATIONSHIP_TYPES as readonly string[]).includes(e.relationshipType)) err(loc, `unknown relationship type ${e.relationshipType}`);
    if (!(S.EVIDENCE_TYPES as readonly string[]).includes(e.evidenceType)) err(loc, `unknown evidence type ${e.evidenceType}`);
    needRefs(loc, e.referenceIds);
    for (const problem of checkEdgeEvidence(e)) err(loc, `${e.sourceNodeId} ${e.relationshipType} ${e.targetNodeId}: ${problem}`);
    if (e.evidenceType === "structural") err(loc, "structural is reserved for the Atlas taxonomy and cannot be used in the curated layer");
  });
  // Every edge of the derived graph, whatever produced it, obeys the same evidence rule.
  for (const e of buildGraph().edges) for (const problem of checkEdgeEvidence(e)) err(`graph/${e.id}`, problem);

  // ---- Glossary ----
  for (const f of fs.existsSync(path.join(D.ROOT, "data/glossary")) ? fs.readdirSync(path.join(D.ROOT, "data/glossary")) : [])
    for (const t of JSON.parse(fs.readFileSync(path.join(D.ROOT, "data/glossary", f), "utf8"))) { check(S.GlossaryTerm, t, `glossary/${f}/${t.id}`); need(`glossary/${f}/${t.id}`, t.domainIds, "d"); }
  const glossary = D.getGlossary();
  if (glossary.length < 300) inc("glossary", `expected ≥300 terms, found ${glossary.length}`);

  const counts = {
    macroSystems: systems.length, layers: layers.length, domains: domains.length, subdomains: subs.length,
    domainMeta: metas, domainArticles, domainWords, subdomainArticles: subArticles, subdomainWords: subWords,
    technologies: tech.length, standards: stds.length, fhirExamples: fhir.length, regulations: regs.length,
    stakeholders: stk.length, companies: cos.length, dataSources: dss.length, workflows: wfs.length,
    disciplines: disc.disciplines.length, learningPaths: lps.length, opportunities: opps.length,
    economicsTopics: econ.topics.length, scaleLevels: ms.levels.length, caseStudies: ms.caseStudies.length,
    infrastructureDependencies: infra.length, glossaryTerms: glossary.length, references: refs.length,
    curatedGraphNodes: curated.nodes.length, curatedGraphEdges: curated.edges.length,
  };
  return { errors, incomplete, counts };
}

if (process.argv[1]?.endsWith("validate-content.ts")) {
  const r = validate();
  const fi = process.argv.indexOf("--filter");
  const f = fi > -1 ? process.argv[fi + 1] : null;
  const show = (xs: string[]) => xs.filter((x) => !f || x.includes(f));
  console.log("Counts:", r.counts);
  const e = show(r.errors), i = show(r.incomplete);
  console.log(`\n${e.length} error(s)`); e.forEach((x) => console.log("  ✗ " + x));
  console.log(`\n${i.length} incomplete item(s)`); i.slice(0, f ? 500 : 60).forEach((x) => console.log("  … " + x));
  if (i.length > 60 && !f) console.log(`  (+${i.length - 60} more)`);
  if (r.errors.length || (process.argv.includes("--strict") && r.incomplete.length)) process.exit(1);
}
