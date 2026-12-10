/**
 * Builds the Atlas knowledge graph from canonical data. Nothing is stored twice: nodes and edges are
 * derived from taxonomy, registries and entity files, then merged with the hand-curated semantic layer
 * (data/graph/curated.json). Runs server-side / at build time; no external graph database is required.
 */
import * as D from "./data";
import { EVIDENCE_TYPES } from "./schemas";
import type { TGraphEdge, TGraphNode } from "./schemas";

export type Graph = { nodes: TGraphNode[]; edges: TGraphEdge[] };

export const ATLAS_ROOT = "atlas";
export const TAXONOMY_PROVENANCE = "custom educational taxonomy of the Healthcare Ecosystem Atlas (not an official WHO/FDA/CMS classification)";
const DERIVED = "derived from AI-drafted canonical metadata (unreviewed)";

let cached: Graph | null = null;

export function buildGraph(): Graph {
  if (cached) return cached;
  const nodes = new Map<string, TGraphNode>();
  const edges: TGraphEdge[] = [];
  const seen = new Set<string>();
  const idx = D.getIdIndex();

  const node = (id: string, type: string, label: string, description = "", extra: Partial<TGraphNode> = {}) => {
    if (nodes.has(id)) return;
    const n: TGraphNode = { id, type, label, description, properties: {}, domainIds: [], sourceIds: [], status: "canonical", href: idx.get(id)?.href, ...extra };
    if (!n.externalIds || Object.keys(n.externalIds).length === 0) delete n.externalIds;
    nodes.set(id, n);
  };
  const edge = (s: string, t: string, rel: TGraphEdge["relationshipType"], evidenceType: TGraphEdge["evidenceType"], description = "", extra: Partial<TGraphEdge> = {}) => {
    if (!nodes.has(s) || !nodes.has(t) || s === t) return;
    const id = `${s}|${rel}|${t}`;
    if (seen.has(id)) return;
    seen.add(id);
    edges.push({ id, sourceNodeId: s, targetNodeId: t, relationshipType: rel, description, evidenceType, referenceIds: [], confidence: null, provenance: DERIVED, validFrom: null, validTo: null, ...extra });
  };
  const short = (s: string, n = 220) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

  // ---- Nodes ----
  node(ATLAS_ROOT, "Ecosystem", "Healthcare ecosystem", "Healthcare as a complex adaptive system of eight interconnected macro-systems.", { href: "/ecosystem" });
  for (const s of D.getSystems()) node(s.id, "Macro-system", s.name, s.summary, { properties: { topics: s.topics } });
  for (const l of D.getLayers()) node(l.id, "Taxonomy layer", `Layer ${l.roman}: ${l.name}`, "", { properties: { color: l.color } });
  for (const d of D.getDomains()) {
    const meta = D.getDomainMeta(d);
    node(d.id, "Domain", d.name, meta?.summary ?? short(d.scope), { domainIds: [d.id], properties: { layerId: d.layerId, number: d.number } });
    for (const s of d.subdomains) {
      const a = D.getSubdomainArticle(d, s);
      node(s.id, "Subdomain", s.name, a?.frontmatter.summary ?? "", { domainIds: [d.id], properties: { layerId: d.layerId } });
    }
  }
  const reg = D.getRegistry();
  const techs = new Map(D.getTechnologies().map((t) => [t.id, t]));
  for (const r of reg.technologies) node(r.id, "Technology", r.name, short(techs.get(r.id)?.definition ?? ""), { properties: { category: techs.get(r.id)?.category } });
  const stds = new Map(D.getStandards().map((t) => [t.id, t]));
  for (const r of reg.standards) node(r.id, "Data standard", r.name, stds.get(r.id)?.primarySubject ?? "", { properties: { category: stds.get(r.id)?.category, maintainerOrganizations: (stds.get(r.id)?.maintainerOrganizations ?? []).filter((m) => m.wikidata) }, externalIds: stds.get(r.id)?.externalIds });
  const regs = new Map(D.getRegulations().map((t) => [t.id, t]));
  for (const r of reg.regulations) node(r.id, "Regulation", r.name, short(regs.get(r.id)?.purpose ?? ""), { properties: { instrumentType: regs.get(r.id)?.instrumentType, jurisdiction: regs.get(r.id)?.jurisdiction } });
  const stks = new Map(D.getStakeholders().map((t) => [t.id, t]));
  for (const r of reg.stakeholders) node(r.id, "Stakeholder", r.name, short(stks.get(r.id)?.purpose ?? ""), { properties: { category: r.category } });
  const cos = new Map(D.getCompanies().map((t) => [t.id, t]));
  for (const r of reg.companies) node(r.id, "Company", r.name, short(cos.get(r.id)?.description ?? ""), { properties: { segment: r.primarySegment }, externalIds: cos.get(r.id)?.externalIds });
  const dss = new Map(D.getDataSources().map((t) => [t.id, t]));
  for (const r of reg.dataSources) node(r.id, "Dataset", r.name, short(dss.get(r.id)?.description ?? ""));
  const wfs = new Map(D.getWorkflows().map((t) => [t.id, t]));
  for (const r of reg.workflows) node(r.id, "Workflow", r.name, short(wfs.get(r.id)?.summary ?? ""));
  const disc = D.getDisciplines();
  const discMap = new Map(disc.disciplines.map((t) => [t.id, t]));
  for (const r of reg.disciplines) node(r.id, "Scientific discipline", r.name, short(discMap.get(r.id)?.definition ?? ""));
  const curated = D.getCuratedGraph();
  for (const n of curated.nodes) node(n.id, n.type, n.label, n.description ?? "", { properties: n.properties ?? {}, domainIds: n.domainIds ?? [], sourceIds: n.sourceIds ?? [], status: n.status ?? "curated", href: undefined, externalIds: n.externalIds });

  // ---- Taxonomy edges ----
  const tax = { provenance: TAXONOMY_PROVENANCE };
  for (const s of D.getSystems()) edge(s.id, ATLAS_ROOT, "PART_OF", "structural", "One of the eight macro-system perspectives on healthcare.", tax);
  for (const d of D.getDomains()) {
    edge(d.id, d.layerId, "PART_OF", "structural", "Domain belongs to this taxonomy layer.", tax);
    for (const s of d.macroSystemIds) edge(d.id, s, "PART_OF", "structural", "Domain is viewed through this macro-system (many-to-many).", tax);
    for (const s of d.subdomains) edge(s.id, d.id, "PART_OF", "structural", "Canonical subdomain of this domain.", tax);
  }

  // ---- Domain metadata edges ----
  for (const d of D.getDomains()) {
    const m = D.getDomainMeta(d);
    if (m) {
      for (const x of m.relatedDomainIds) edge(d.id, x, "RELATED_TO", "conceptual", "Editorially identified related domain.");
      for (const x of m.technologyIds) edge(x, d.id, "ENABLES", "inferred", "Technology identified as important to this domain.");
      for (const x of m.standardIds) edge(d.id, x, "USES_STANDARD", "inferred", "Standard commonly used in this domain.");
      for (const x of m.regulationIds) edge(x, d.id, "REGULATES", "inferred", "Regulatory instrument relevant to activities in this domain.");
      for (const x of m.stakeholderIds) edge(x, d.id, "PARTICIPATES_IN", "inferred", "Stakeholder type active in this domain.");
      for (const x of m.companyIds) edge(x, d.id, "PARTICIPATES_IN", "inferred", "Representative organization active in this domain.");
      for (const x of m.datasetIds) edge(d.id, x, "CONSUMES_DATA", "inferred", "Public data source relevant to this domain.");
      for (const x of m.workflowIds) edge(x, d.id, "RELATED_TO", "conceptual", "Workflow that illustrates this domain.");
    }
    for (const s of d.subdomains) {
      const a = D.getSubdomainArticle(d, s);
      for (const x of a?.frontmatter.technologyIds ?? []) edge(x, s.id, "ENABLES", "inferred", "Technology applied in this subdomain.");
      for (const x of a?.frontmatter.relatedSubdomainIds ?? []) edge(s.id, x, "RELATED_TO", "conceptual", "Editorially identified related subdomain.");
    }
  }

  // ---- Entity edges ----
  for (const t of techs.values()) {
    for (const a of t.applications ?? []) edge(t.id, a.domainId, "APPLIED_IN", "inferred", a.description, { provenance: `${DERIVED}; evidence maturity: ${a.maturity}` });
    for (const x of t.relatedTechnologyIds ?? []) edge(t.id, x, "RELATED_TO", "conceptual", "Related computational technology.");
    for (const x of t.datasetIds ?? []) edge(t.id, x, "CONSUMES_DATA", "inferred", "Dataset commonly used with this technology.");
  }
  for (const t of stds.values()) {
    for (const x of t.relatedStandardIds ?? []) edge(t.id, x, "RELATED_TO", "conceptual", short(t.relationshipNotes ?? "", 160));
    for (const x of t.domainIds ?? []) edge(x, t.id, "USES_STANDARD", "inferred", "Standard used in this domain.");
  }
  for (const t of regs.values()) {
    for (const x of t.domainIds ?? []) edge(t.id, x, "REGULATES", "inferred", "Regulatory instrument relevant to this domain.");
    for (const x of t.relatedRegulationIds ?? []) edge(t.id, x, "RELATED_TO", "conceptual", "Related regulatory instrument.");
  }
  for (const t of stks.values()) {
    for (const r of t.relationships ?? []) edge(t.id, r.targetId, r.type, "inferred", r.description, { provenance: "AI-drafted stakeholder relationship model (unreviewed); typical relationship, varies by jurisdiction" });
    for (const x of t.domainIds ?? []) edge(t.id, x, "PARTICIPATES_IN", "inferred", "Stakeholder type active in this domain.");
    for (const x of t.exampleCompanyIds ?? []) edge(x, t.id, "PART_OF", "inferred", "Representative example of this stakeholder type.");
    for (const x of t.regulationIds ?? []) edge(x, t.id, "REGULATES", "inferred", "Regulatory instrument applicable to this stakeholder type.");
  }
  for (const t of cos.values()) {
    for (const x of t.domainIds ?? []) edge(t.id, x, "PARTICIPATES_IN", "inferred", "Organization active in this domain.");
    for (const x of t.relatedCompanyIds ?? []) edge(t.id, x, "RELATED_TO", "inferred", "Related organization (parent, subsidiary or same-segment peer).");
  }
  for (const t of dss.values()) for (const x of t.domainIds ?? []) edge(t.id, x, "SUPPORTS", "inferred", "Data source relevant to this domain.");
  for (const t of wfs.values()) {
    for (const x of t.domainIds ?? []) edge(t.id, x, "RELATED_TO", "conceptual", "Workflow that illustrates this domain.");
    for (const st of t.stages ?? []) {
      for (const x of st.standardIds ?? []) edge(t.id, x, "USES_STANDARD", "inferred", `Used at stage “${st.name}”.`);
      for (const x of st.stakeholderIds ?? []) edge(x, t.id, "PARTICIPATES_IN", "inferred", `Participates at stage “${st.name}”.`);
    }
  }
  for (const t of discMap.values()) {
    for (const x of t.domainIds ?? []) edge(t.id, x, "SUPPORTS", "conceptual", "Discipline that underpins this domain.");
    for (const x of t.relatedDisciplineIds ?? []) edge(t.id, x, "RELATED_TO", "conceptual", "Related discipline.");
    for (const x of t.technologyIds ?? []) edge(t.id, x, "SUPPORTS", "conceptual", "Discipline providing foundations for this technology.");
  }
  for (const e of curated.edges) {
    edge(e.sourceNodeId, e.targetNodeId, e.relationshipType, e.evidenceType, e.description ?? "", {
      referenceIds: e.referenceIds ?? [], confidence: e.confidence ?? null, provenance: e.provenance ?? "curated (AI-drafted, unreviewed)", validFrom: e.validFrom ?? null, validTo: e.validTo ?? null,
    });
  }

  cached = { nodes: Array.from(nodes.values()), edges };
  return cached;
}

/** Undirected breadth-first shortest path; returns node ids (inclusive) or null. */
export function shortestPath(g: Graph, from: string, to: string): string[] | null {
  if (from === to) return [from];
  const adj = new Map<string, string[]>();
  for (const e of g.edges) {
    (adj.get(e.sourceNodeId) ?? adj.set(e.sourceNodeId, []).get(e.sourceNodeId)!).push(e.targetNodeId);
    (adj.get(e.targetNodeId) ?? adj.set(e.targetNodeId, []).get(e.targetNodeId)!).push(e.sourceNodeId);
  }
  const prev = new Map<string, string>();
  const queue = [from];
  const visited = new Set([from]);
  while (queue.length) {
    const cur = queue.shift()!;
    for (const n of adj.get(cur) ?? []) {
      if (visited.has(n)) continue;
      visited.add(n); prev.set(n, cur);
      if (n === to) {
        const path = [to];
        let p = to;
        while (prev.has(p)) { p = prev.get(p)!; path.unshift(p); }
        return path;
      }
      queue.push(n);
    }
  }
  return null;
}

export { toTurtle } from "./graph-export";

/** Integrity rules for a single edge; shared by the validator and the unit tests. Returns problems found. */
export function checkEdgeEvidence(e: Pick<TGraphEdge, "evidenceType" | "referenceIds">): string[] {
  const problems: string[] = [];
  if (e.evidenceType === "factual" && !(e.referenceIds ?? []).some((r) => r.startsWith("ref-")))
    problems.push("a factual edge must carry at least one ref- source (attach a confirmed reference or downgrade it to curated)");
  return problems;
}

/** Edge counts per evidence tier, in the canonical tier order. */
export function evidenceCounts(g: Graph): [TGraphEdge["evidenceType"], number][] {
  const m = new Map<string, number>();
  for (const e of g.edges) m.set(e.evidenceType, (m.get(e.evidenceType) ?? 0) + 1);
  return EVIDENCE_TYPES.map((t) => [t, m.get(t) ?? 0]);
}

/**
 * The part of the graph needed to paint the ecosystem map before anything is expanded: the taxonomy skeleton
 * (ecosystem, macro-systems, layers, domains, subdomains) and the structural edges between them.
 */
export function ecosystemSkeleton(g: Graph): Graph {
  const types = new Set(["Ecosystem", "Macro-system", "Taxonomy layer", "Domain", "Subdomain"]);
  const nodes = g.nodes.filter((n) => types.has(n.type));
  const ids = new Set(nodes.map((n) => n.id));
  return { nodes, edges: g.edges.filter((e) => e.evidenceType === "structural" && ids.has(e.sourceNodeId) && ids.has(e.targetNodeId)) };
}
