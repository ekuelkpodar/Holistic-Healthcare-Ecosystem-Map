/**
 * Server-side content loaders. All canonical content lives in /data (JSON) and /content (Markdown).
 * Loaders are tolerant of missing files so the app stays runnable while content is extended;
 * `npm run validate` reports gaps and schema violations.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  TMacroSystem, TLayer, TDomainStub, TSubdomainStub, TDomainMeta, TSubdomainFrontmatter, TReference, TTechnology,
  TStandard, TFhirExample, TRegulation, TStakeholder, TCompany, TDataSource, TGlossaryTerm, TWorkflow, TDiscipline,
  TDisciplineCombination, TLearningPath, TOpportunity, TEconomicsTopic, TSourcedStatistic, TScaleLevel,
  TComplexityConcept, TCaseStudy, TInfraDependency, TGraphNode, TGraphEdge,
} from "./schemas";

export const ROOT = process.cwd();
const cache = new Map<string, unknown>();
function memo<T>(key: string, fn: () => T): T {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key) as T;
}

export function readJson<T>(rel: string, fallback: T): T {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) return fallback;
  return JSON.parse(fs.readFileSync(p, "utf8")) as T;
}
/** Concatenate every JSON array in a directory (lets content be authored in batches). */
export function readJsonDir<T>(rel: string): T[] {
  const dir = path.join(ROOT, rel);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
    .flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as T[]);
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---------- Taxonomy ----------
export const getSystems = () => memo("systems", () => readJson<TMacroSystem[]>("data/macro-systems.json", []));
export const getLayers = () => memo("layers", () => readJson<TLayer[]>("data/layers.json", []));
export const getDomains = () => memo("domains", () => readJson<TDomainStub[]>("data/taxonomy.json", []));
export const getDomain = (idOrSlug: string) => getDomains().find((d) => d.id === idOrSlug || d.slug === idOrSlug);
export const getLayer = (id: string) => getLayers().find((l) => l.id === id)!;
export const getSystem = (idOrSlug: string) => getSystems().find((s) => s.id === idOrSlug || s.slug === idOrSlug);
export const domainsOfSystem = (sysId: string) => getDomains().filter((d) => d.macroSystemIds.includes(sysId));
export const domainsOfLayer = (layerId: string) => getDomains().filter((d) => d.layerId === layerId);

export type SubRef = TSubdomainStub & { domain: TDomainStub };
export const getSubdomains = () =>
  memo("subs", () => getDomains().flatMap((d) => d.subdomains.map((s) => ({ ...s, domain: d }) as SubRef)));
export const getSubdomain = (id: string) => getSubdomains().find((s) => s.id === id);

export function getDomainMeta(d: TDomainStub): TDomainMeta | null {
  return memo(`meta:${d.id}`, () => readJson<TDomainMeta | null>(`data/domain-meta/${d.slug}.json`, null));
}

export type Article<F> = { frontmatter: F; body: string; wordCount: number } | null;
function readArticle<F>(rel: string): Article<F> {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) return null;
  const { data, content } = matter(fs.readFileSync(p, "utf8"));
  return { frontmatter: data as F, body: content.trim(), wordCount: content.split(/\s+/).filter(Boolean).length };
}
export const getDomainArticle = (d: TDomainStub) =>
  memo(`art:${d.id}`, () => readArticle<{ id: string; referenceIds: string[] }>(`content/domains/${d.slug}.md`));
export const getSubdomainArticle = (d: TDomainStub, s: TSubdomainStub) =>
  memo(`art:${s.id}`, () => readArticle<TSubdomainFrontmatter>(`content/subdomains/${d.slug}/${s.slug}.md`));

// ---------- Entities ----------
export const getReferences = () => memo("refs", () => readJsonDir<TReference>("data/references"));
export const getReferenceMap = () => memo("refmap", () => new Map(getReferences().map((r) => [r.id, r])));
export const getTechnologies = () => memo("tech", () => {
  const order = getRegistry().technologies.map((t) => t.id);
  return readJsonDir<TTechnology>("data/technologies").sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
});
export const getStandards = () => memo("std", () => readJson<TStandard[]>("data/standards.json", []));
export const getFhirExamples = () => memo("fhir", () => readJson<TFhirExample[]>("data/synthetic/fhir-examples.json", []));
export const getRegulations = () => memo("regs", () => readJson<TRegulation[]>("data/regulations.json", []));
export const getStakeholders = () => memo("stk", () => readJson<TStakeholder[]>("data/stakeholders.json", []));
export const getCompanies = () =>
  memo("co", () => readJsonDir<TCompany>("data/companies").sort((a, b) => a.name.localeCompare(b.name)));
export const getDataSources = () => memo("ds", () => readJson<TDataSource[]>("data/data-sources.json", []));
export const getWorkflows = () => memo("wf", () => {
  const order = getRegistry().workflows.map((t) => t.id);
  return readJson<TWorkflow[]>("data/workflows.json", []).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
});
export const getDisciplines = () =>
  memo("disc", () => readJson<{ disciplines: TDiscipline[]; combinations: TDisciplineCombination[] }>("data/disciplines.json", { disciplines: [], combinations: [] }));
export const getLearningPaths = () => memo("lp", () => readJson<TLearningPath[]>("data/learning-paths.json", []));
export const getOpportunities = () => memo("opp", () => readJson<TOpportunity[]>("data/opportunities.json", []));
export const getEconomics = () =>
  memo("econ", () => readJson<{ topics: TEconomicsTopic[]; statistics: TSourcedStatistic[] }>("data/economics.json", { topics: [], statistics: [] }));
export const getMultiscale = () =>
  memo("multi", () => readJson<{ levels: TScaleLevel[]; concepts: TComplexityConcept[]; caseStudies: TCaseStudy[] }>("data/multiscale.json", { levels: [], concepts: [], caseStudies: [] }));
export const getInfrastructure = () => memo("infra", () => readJson<TInfraDependency[]>("data/infrastructure.json", []));
export const getCuratedGraph = () =>
  memo("curated", () => readJson<{ nodes: TGraphNode[]; edges: (Omit<TGraphEdge, "id"> & { id?: string })[] }>("data/graph/curated.json", { nodes: [], edges: [] }));

type RegEntry = { id: string; name: string; category?: string; primarySegment?: string };
export type Registry = {
  technologies: RegEntry[]; standards: RegEntry[]; regulations: RegEntry[]; stakeholders: RegEntry[];
  dataSources: RegEntry[]; workflows: RegEntry[]; disciplines: RegEntry[]; simulations: RegEntry[];
  companies: RegEntry[]; companySegments: string[];
};
export const getRegistry = () => memo("registry", () => readJson<Registry>("data/registry.json", {
  technologies: [], standards: [], regulations: [], stakeholders: [], dataSources: [], workflows: [], disciplines: [], simulations: [], companies: [], companySegments: [],
}));

/**
 * Glossary = curated cross-cutting terms (data/glossary/*.json) + key terms defined inside
 * domain metadata and subdomain articles. Curated entries win on conflict.
 */
export function getGlossary(): TGlossaryTerm[] {
  return memo("glossary", () => {
    const map = new Map<string, TGlossaryTerm>();
    const add = (t: TGlossaryTerm) => {
      const ex = map.get(t.id);
      if (!ex) map.set(t.id, t);
      else ex.domainIds = Array.from(new Set([...ex.domainIds, ...t.domainIds]));
    };
    for (const t of readJsonDir<TGlossaryTerm>("data/glossary"))
      add({ ...t, abbreviation: t.abbreviation ?? null, relatedTermIds: t.relatedTermIds ?? [], category: t.category ?? "General", domainIds: t.domainIds ?? [] });
    for (const d of getDomains()) {
      const layer = getLayer(d.layerId);
      const mk = (term: string, definition: string): TGlossaryTerm => ({
        id: `term-${slugify(term)}`, term, abbreviation: null, definition, domainIds: [d.id], relatedTermIds: [], category: layer?.name ?? "General",
      });
      for (const k of getDomainMeta(d)?.keyTerms ?? []) add(mk(k.term, k.definition));
      for (const s of d.subdomains) for (const k of getSubdomainArticle(d, s)?.frontmatter.keyTerms ?? []) add(mk(k.term, k.definition));
    }
    return Array.from(map.values()).sort((a, b) => a.term.localeCompare(b.term));
  });
}

/** Resolve any canonical id to a display name + route. Used for cross-linking everywhere. */
export type Resolved = { id: string; name: string; href: string; kind: string };
export function getIdIndex(): Map<string, Resolved> {
  return memo("idindex", () => {
    const m = new Map<string, Resolved>();
    const put = (id: string, name: string, href: string, kind: string) => m.set(id, { id, name, href, kind });
    for (const s of getSystems()) put(s.id, s.name, `/ecosystem/systems/${s.slug}`, "Macro-system");
    for (const l of getLayers()) put(l.id, `Layer ${l.roman} — ${l.name}`, `/domains#${l.slug}`, "Layer");
    for (const d of getDomains()) {
      put(d.id, d.name, `/domains/${d.slug}`, "Domain");
      for (const s of d.subdomains) put(s.id, s.name, `/domains/${d.slug}/${s.slug}`, "Subdomain");
    }
    const r = getRegistry();
    const strip = (id: string, p: string) => id.replace(new RegExp(`^${p}-`), "");
    for (const t of r.technologies) put(t.id, t.name, `/technologies/${strip(t.id, "tech")}`, "Technology");
    for (const t of r.standards) put(t.id, t.name, `/standards/${strip(t.id, "std")}`, "Standard");
    for (const t of r.regulations) put(t.id, t.name, `/regulations/${strip(t.id, "reg")}`, "Regulation");
    for (const t of r.stakeholders) put(t.id, t.name, `/stakeholders/${strip(t.id, "stk")}`, "Stakeholder");
    for (const t of r.companies) put(t.id, t.name, `/companies/${strip(t.id, "co")}`, "Company");
    for (const t of r.dataSources) put(t.id, t.name, `/data-sources#${t.id}`, "Data source");
    for (const t of r.workflows) put(t.id, t.name, `/workflows/${strip(t.id, "wf")}`, "Workflow");
    for (const t of r.disciplines) put(t.id, t.name, `/disciplines#${t.id}`, "Discipline");
    for (const t of r.simulations) put(t.id, t.name, `/simulations/${strip(t.id, "sim")}`, "Simulation");
    return m;
  });
}
export const resolveIds = (list: string[] | undefined) =>
  (list ?? []).map((i) => getIdIndex().get(i)).filter((x): x is Resolved => Boolean(x));
export const stripPrefix = (id: string) => id.replace(/^[a-z]+-/, "");
