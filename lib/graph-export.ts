/**
 * RDF/Turtle export of the knowledge graph.
 *
 * Predicates and classes reuse SKOS, schema.org, Dublin Core and the Biolink Model where an existing term
 * means the same thing; everything else stays in the Atlas namespace. The mapping tables below are the single
 * source for both the export and the documentation in docs/ONTOLOGY.md (a unit test keeps them in step).
 * Biolink terms were checked against biolink-model.yaml v4.4.6.
 */
import { getReferenceMap } from "./data";
import type { TExternalIds, TGraphEdge, TGraphNode } from "./schemas";
import { RELATIONSHIP_TYPES } from "./schemas";

type Graph = { nodes: TGraphNode[]; edges: TGraphEdge[] };
type Rel = (typeof RELATIONSHIP_TYPES)[number];

/** Placeholder until the Atlas is published at a stable address; override with ATLAS_NAMESPACE at build time. */
export const DEFAULT_NAMESPACE = "https://YOUR-DOMAIN/ns/";
export const atlasNamespace = () => {
  const ns = process.env.ATLAS_NAMESPACE?.trim();
  return ns && /^https?:\/\/\S+[/#]$/.test(ns) ? ns : DEFAULT_NAMESPACE;
};

export const PREFIXES: Record<string, string> = {
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  owl: "http://www.w3.org/2002/07/owl#",
  skos: "http://www.w3.org/2004/02/skos/core#",
  dcterms: "http://purl.org/dc/terms/",
  schema: "https://schema.org/",
  biolink: "https://w3id.org/biolink/vocab/",
};

/**
 * How each Atlas relationship type is written in RDF.
 *  - exact:   the external predicate is used directly in the triple
 *  - inverse: the external predicate is used with subject and object swapped
 *  - broader / close: the triple keeps the Atlas predicate, which is declared rdfs:subPropertyOf (broader) or
 *                     skos:closeMatch (close) the external term
 *  - none:    Atlas predicate only; no existing term means the same thing
 */
export type PredicateMapping = { match: "exact" | "inverse" | "broader" | "close" | "none"; term?: string; note: string };
export const PREDICATE_MAP: Record<Rel, PredicateMapping> = {
  PART_OF: { match: "exact", term: "biolink:part_of", note: "Structural (taxonomy) edges are also written as skos:broader." },
  CONTAINS: { match: "exact", term: "biolink:has_part", note: "" },
  TREATS: { match: "exact", term: "biolink:treats", note: "" },
  DIAGNOSES: { match: "exact", term: "biolink:diagnoses", note: "" },
  AFFECTS: { match: "exact", term: "biolink:affects", note: "" },
  ASSOCIATED_WITH: { match: "exact", term: "biolink:associated_with", note: "Association, not causation." },
  PARTICIPATES_IN: { match: "exact", term: "biolink:participates_in", note: "" },
  RELATED_TO: { match: "exact", term: "biolink:related_to", note: "Also used for gene-encodes-protein, with the verb in the description." },
  EMPLOYS: { match: "exact", term: "schema:employee", note: "" },
  MANUFACTURES: { match: "inverse", term: "schema:manufacturer", note: "schema:manufacturer points from product to maker." },
  MAINTAINS: { match: "inverse", term: "schema:maintainer", note: "schema:maintainer points from the maintained thing to its maintainer." },
  TARGETS: { match: "broader", term: "biolink:interacts_with", note: "Drug-to-molecular-target; Biolink expresses direction with qualifiers, so the Atlas keeps its own predicate." },
  USES_STANDARD: { match: "close", term: "dcterms:conformsTo", note: "Use of a standard is weaker than conformance to it." },
  CONSUMES_DATA: { match: "close", term: "biolink:has_input", note: "Biolink's term is defined for processes." },
  GENERATES_DATA: { match: "close", term: "biolink:has_output", note: "Biolink's term is defined for processes." },
  REGULATES: { match: "none", note: "Legal or regulatory oversight. Deliberately not biolink:regulates, which means biological regulation." },
  GOVERNS: { match: "none", note: "A rule, contract or policy that sets terms for something." },
  ENABLES: { match: "none", note: "A technology or device making an activity possible. Not biolink:enables, which is about molecular function." },
  DEPENDS_ON: { match: "none", note: "" },
  EXCHANGES_DATA_WITH: { match: "none", note: "" },
  PROVIDES_SERVICE_TO: { match: "none", note: "schema:provider points the other way and has a narrower domain." },
  REIMBURSES: { match: "none", note: "" },
  DISTRIBUTES: { match: "none", note: "" },
  INVESTIGATES: { match: "none", note: "" },
  OPERATES: { match: "none", note: "" },
  MITIGATES: { match: "none", note: "" },
  MONITORS: { match: "none", note: "" },
  ADJUDICATES: { match: "none", note: "" },
  APPLIED_IN: { match: "none", note: "" },
  SUPPORTS: { match: "none", note: "" },
};

/** External classes added alongside the Atlas class for each node type. */
export const CLASS_MAP: Record<string, string[]> = {
  "Macro-system": ["skos:Concept"], "Taxonomy layer": ["skos:Concept"], Domain: ["skos:Concept"], Subdomain: ["skos:Concept"],
  Company: ["schema:Organization"], "Synthetic organization": ["schema:Organization"], Dataset: ["schema:Dataset"],
  Regulation: ["schema:Legislation"], "Software system": ["schema:SoftwareApplication"],
  Disease: ["biolink:Disease"], Gene: ["biolink:Gene"], Protein: ["biolink:Protein"], Medication: ["biolink:Drug"],
  "Biological pathway": ["biolink:Pathway"], Cell: ["biolink:Cell"], Organ: ["biolink:GrossAnatomicalStructure"],
  Symptom: ["biolink:PhenotypicFeature"], Procedure: ["biolink:Procedure"], "Medical device": ["biolink:Device"],
  "Clinical trial": ["biolink:ClinicalTrial"],
};

/** IRI for each external identifier scheme (Biolink prefix map; Wikidata's canonical entity IRI). */
export const EXTERNAL_ID_IRI: Record<keyof TExternalIds, (v: string) => string> = {
  mondo: (v) => `http://purl.obolibrary.org/obo/${v.replace(":", "_")}`,
  chembl: (v) => `http://identifiers.org/chembl.compound/${v}`,
  rxnorm: (v) => `http://purl.bioontology.org/ontology/RXNORM/${v}`,
  hgnc: (v) => `http://identifiers.org/hgnc/${v.replace(/^HGNC:/, "")}`,
  ncbiGene: (v) => `http://identifiers.org/ncbigene/${v}`,
  uniprot: (v) => `http://purl.uniprot.org/uniprot/${v}`,
  wikidata: (v) => `http://www.wikidata.org/entity/${v}`,
  uri: (v) => v,
};
export const externalIris = (ids: TExternalIds | undefined): string[] =>
  Object.entries(ids ?? {}).filter(([, v]) => typeof v === "string" && v).map(([k, v]) => EXTERNAL_ID_IRI[k as keyof TExternalIds](v as string));

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r");
const lit = (s: string) => `"${esc(s)}"`;
const iriRef = (u: string) => `<${u.replace(/[<>"{}|^`\\\s]/g, (c) => encodeURIComponent(c))}>`;
const local = (id: string) => id.replace(/[^A-Za-z0-9_-]/g, "_");
export const classLocalName = (t: string) => t.replace(/[^A-Za-z0-9]+(.)?/g, (_m, c: string | undefined) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toUpperCase());
/** camelCase local name of the Atlas predicate for a relationship type, e.g. USES_STANDARD -> usesStandard. */
export const predicateLocalName = (r: string) => r.toLowerCase().replace(/_(.)/g, (_m, c: string) => c.toUpperCase());

/** The predicate (CURIE) written in the data triple for a relationship type. */
export function triplePredicate(r: Rel): { predicate: string; inverse: boolean } {
  const m = PREDICATE_MAP[r];
  if (m.match === "exact") return { predicate: m.term!, inverse: false };
  if (m.match === "inverse") return { predicate: m.term!, inverse: true };
  return { predicate: `atlas:${predicateLocalName(r)}`, inverse: false };
}

export function toTurtle(g: Graph, namespace = atlasNamespace()): string {
  const refs = getReferenceMap();
  const node = (id: string) => `atlas:${local(id)}`;
  const out: string[] = [
    `@prefix atlas: <${namespace}> .`,
    ...Object.entries(PREFIXES).map(([p, u]) => `@prefix ${p}: <${u}> .`),
    "",
    "# Healthcare Ecosystem Atlas knowledge graph. Educational model; AI-drafted and not expert-reviewed.",
    "# The taxonomy is a custom framework, not an official WHO, FDA or CMS classification.",
    ...(namespace === DEFAULT_NAMESPACE ? ["# The atlas: namespace is a placeholder. Set ATLAS_NAMESPACE when building to publish stable IRIs."] : []),
    "",
    `atlas:taxonomy a skos:ConceptScheme ; rdfs:label "Healthcare Ecosystem Atlas taxonomy" ; dcterms:description "Custom educational taxonomy of 8 macro-systems, 6 layers, 30 domains and 150 subdomains." .`,
    "",
    "# ---- Atlas predicates and how they relate to existing vocabularies ----",
  ];
  for (const r of RELATIONSHIP_TYPES) {
    const m = PREDICATE_MAP[r];
    const rel = m.match === "exact" ? ` ; skos:exactMatch ${m.term}` : m.match === "inverse" ? ` ; owl:inverseOf ${m.term}` : m.match === "broader" ? ` ; rdfs:subPropertyOf ${m.term}` : m.match === "close" ? ` ; skos:closeMatch ${m.term}` : "";
    out.push(`atlas:${predicateLocalName(r)} a rdf:Property ; rdfs:label ${lit(r.toLowerCase().replace(/_/g, " "))} ; skos:notation ${lit(r)}${rel}${m.note ? ` ; rdfs:comment ${lit(m.note)}` : ""} .`);
  }
  out.push("", "# ---- Nodes ----");
  for (const n of g.nodes) {
    const classes = [`atlas:${classLocalName(n.type)}`, ...(CLASS_MAP[n.type] ?? [])];
    const parts = [`a ${classes.join(", ")}`, `rdfs:label ${lit(n.label)}`];
    if (classes.includes("skos:Concept")) parts.push(`skos:prefLabel ${lit(n.label)}`, "skos:inScheme atlas:taxonomy");
    if (n.description) parts.push(`dcterms:description ${lit(n.description)}`);
    if (n.status !== "canonical") parts.push(`atlas:status ${lit(n.status)}`);
    const exact = externalIris(n.externalIds);
    if (exact.length) parts.push(`skos:exactMatch ${exact.map(iriRef).join(", ")}`);
    const makers = (n.properties?.maintainerOrganizations as { name: string; wikidata?: string }[] | undefined) ?? [];
    const makerIris = makers.filter((m) => m.wikidata).map((m) => iriRef(EXTERNAL_ID_IRI.wikidata(m.wikidata!)));
    if (makerIris.length) parts.push(`schema:maintainer ${makerIris.join(", ")}`);
    for (const s of n.sourceIds ?? []) { const r = refs.get(s); if (r) parts.push(`dcterms:source ${iriRef(r.url)}`); }
    out.push(`${node(n.id)} ${parts.join(" ;\n    ")} .`);
  }
  out.push("", "# ---- Relationships: one data triple each, plus an rdf:Statement carrying evidence tier, provenance and sources ----");
  g.edges.forEach((e, i) => {
    const { predicate, inverse } = triplePredicate(e.relationshipType);
    const [s, o] = inverse ? [node(e.targetNodeId), node(e.sourceNodeId)] : [node(e.sourceNodeId), node(e.targetNodeId)];
    out.push(`${s} ${predicate} ${o} .`);
    if (e.evidenceType === "structural" && e.relationshipType === "PART_OF") out.push(`${s} skos:broader ${o} .`);
    const parts = ["a rdf:Statement", `rdf:subject ${s}`, `rdf:predicate ${predicate}`, `rdf:object ${o}`, `atlas:relationshipType atlas:${predicateLocalName(e.relationshipType)}`, `atlas:evidenceType ${lit(e.evidenceType)}`, `dcterms:provenance ${lit(e.provenance)}`];
    if (e.description) parts.push(`dcterms:description ${lit(e.description)}`);
    if (e.confidence != null) parts.push(`atlas:confidence ${e.confidence}`);
    for (const rid of e.referenceIds ?? []) { const r = refs.get(rid); if (r) parts.push(`dcterms:source ${iriRef(r.url)}`); }
    out.push(`atlas:statement_${i} ${parts.join(" ; ")} .`);
  });
  return out.join("\n") + "\n";
}
