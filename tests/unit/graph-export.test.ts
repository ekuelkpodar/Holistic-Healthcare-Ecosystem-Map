import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { Parser } from "n3";
import { buildGraph, checkEdgeEvidence, ecosystemSkeleton, evidenceCounts } from "@/lib/graph";
import { toTurtle, DEFAULT_NAMESPACE, PREDICATE_MAP, PREFIXES, CLASS_MAP, triplePredicate, externalIris, predicateLocalName } from "@/lib/graph-export";
import { RELATIONSHIP_TYPES, EVIDENCE_TYPES, DEFAULT_EVIDENCE_TIERS, ExternalIds, GraphNode, Company, Standard } from "@/lib/schemas";
import * as D from "@/lib/data";
import { validate } from "../../scripts/validate-content";

const g = buildGraph();

describe("edge evidence rules", () => {
  it("rejects a factual edge without a ref- source and accepts one with a source", () => {
    expect(checkEdgeEvidence({ evidenceType: "factual", referenceIds: [] })).toHaveLength(1);
    expect(checkEdgeEvidence({ evidenceType: "factual", referenceIds: ["not-a-reference"] })).toHaveLength(1);
    expect(checkEdgeEvidence({ evidenceType: "factual", referenceIds: ["ref-sys-uniprot"] })).toEqual([]);
  });
  it("does not require sources on the weaker tiers", () => {
    for (const t of EVIDENCE_TYPES) if (t !== "factual") expect(checkEdgeEvidence({ evidenceType: t, referenceIds: [] })).toEqual([]);
  });
  it("every factual edge in the built graph cites a reference that exists", () => {
    const refs = D.getReferenceMap();
    const factual = g.edges.filter((e) => e.evidenceType === "factual");
    expect(factual.length).toBeGreaterThan(0);
    for (const e of factual) { expect(e.referenceIds.length, e.id).toBeGreaterThan(0); for (const r of e.referenceIds) expect(refs.has(r), `${e.id} -> ${r}`).toBe(true); }
  });
  it("the validator reports a factual edge that has lost its source", () => {
    const curated = D.getCuratedGraph();
    const edge = curated.edges.find((e) => e.evidenceType === "factual")!;
    const saved = edge.referenceIds;
    edge.referenceIds = [];
    try { expect(validate().errors.some((x) => x.includes("factual edge must carry"))).toBe(true); } finally { edge.referenceIds = saved; }
    expect(validate().errors).toEqual([]);
  });
  it("keeps structural edges for the taxonomy only and puts them in the default view", () => {
    for (const e of g.edges.filter((x) => x.evidenceType === "structural")) expect(e.relationshipType).toBe("PART_OF");
    expect(D.getCuratedGraph().edges.some((e) => e.evidenceType === "structural")).toBe(false);
    expect(DEFAULT_EVIDENCE_TIERS).toEqual(["factual", "curated", "structural"]);
    expect(evidenceCounts(g).map(([t]) => t)).toEqual([...EVIDENCE_TYPES]);
  });
  it("ecosystem skeleton holds the whole taxonomy and only structural edges", () => {
    const sk = ecosystemSkeleton(g);
    expect(sk.nodes.filter((n) => n.type === "Domain")).toHaveLength(30);
    expect(sk.nodes.filter((n) => n.type === "Subdomain")).toHaveLength(150);
    expect(sk.edges.every((e) => e.evidenceType === "structural")).toBe(true);
    const ids = new Set(sk.nodes.map((n) => n.id));
    for (const e of sk.edges) { expect(ids.has(e.sourceNodeId)).toBe(true); expect(ids.has(e.targetNodeId)).toBe(true); }
  });
});

describe("external identifiers", () => {
  it("accepts well-formed identifiers and rejects malformed or unknown ones", () => {
    expect(ExternalIds.safeParse({ mondo: "MONDO:0009061", chembl: "CHEMBL941", rxnorm: "282388", hgnc: "HGNC:3236", ncbiGene: "1956", uniprot: "P00533", wikidata: "Q5382468", uri: "http://loinc.org" }).success).toBe(true);
    for (const bad of [{ mondo: "0009061" }, { mondo: "MONDO_0009061" }, { chembl: "941" }, { rxnorm: "RX282388" }, { wikidata: "5382468" }, { hgnc: "3236" }, { uniprot: "EGFR" }, { uri: "loinc.org" }, { doid: "DOID:1485" }])
      expect(ExternalIds.safeParse(bad).success, JSON.stringify(bad)).toBe(false);
  });
  it("every stored identifier passes the schema on its entity", () => {
    for (const n of D.getCuratedGraph().nodes) expect(GraphNode.safeParse(n).success, n.id).toBe(true);
    for (const c of D.getCompanies()) expect(Company.shape.externalIds.safeParse(c.externalIds).success, c.id).toBe(true);
    for (const s of D.getStandards()) expect(Standard.shape.externalIds.safeParse(s.externalIds).success, s.id).toBe(true);
  });
  it("no identifier is shared by two entities of the same kind", () => {
    const seen = new Map<string, string>();
    const check = (owner: string, ids?: Record<string, string | undefined>) => { for (const [k, v] of Object.entries(ids ?? {})) { if (!v) continue; const key = `${k}:${v}`; expect(seen.get(key), `${key} used by ${seen.get(key)} and ${owner}`).toBeUndefined(); seen.set(key, owner); } };
    for (const n of D.getCuratedGraph().nodes) check(n.id, n.externalIds);
    for (const c of D.getCompanies()) check(c.id, c.externalIds);
    for (const s of D.getStandards()) check(s.id, s.externalIds);
  });
  it("maps identifiers to IRIs", () => {
    expect(externalIris({ mondo: "MONDO:0009061", hgnc: "HGNC:3236", wikidata: "Q312" })).toEqual(["http://purl.obolibrary.org/obo/MONDO_0009061", "http://identifiers.org/hgnc/3236", "http://www.wikidata.org/entity/Q312"]);
  });
});

describe("Turtle export", () => {
  const ttl = toTurtle(g);
  const quads = new Parser({ format: "text/turtle" }).parse(ttl);
  const NS = DEFAULT_NAMESPACE;
  const has = (s: string, p: string, o: string) => quads.some((q) => q.subject.value === s && q.predicate.value === p && q.object.value === o);
  const expand = (curie: string) => { const [p, l] = curie.split(":"); return (p === "atlas" ? NS : PREFIXES[p]) + l; };

  it("is valid Turtle that a standard parser accepts", () => { expect(quads.length).toBeGreaterThan(g.edges.length); });
  it("uses the configured namespace and no example.org placeholder", () => {
    expect(ttl).toContain(`@prefix atlas: <${NS}> .`);
    expect(NS).toBe("https://YOUR-DOMAIN/ns/");
    expect(ttl).not.toContain("example.org");
    expect(toTurtle({ nodes: g.nodes.slice(0, 3), edges: [] }, "https://atlas.test/ns/")).toContain("@prefix atlas: <https://atlas.test/ns/> .");
  });
  it("maps every relationship type, and only to declared vocabularies", () => {
    for (const r of RELATIONSHIP_TYPES) {
      const m = PREDICATE_MAP[r];
      expect(m, r).toBeDefined();
      if (m.match === "none") expect(m.term).toBeUndefined();
      else { expect(m.term, r).toMatch(/^(skos|schema|biolink|dcterms):[A-Za-z_]+$/); expect(PREFIXES[m.term!.split(":")[0]]).toBeDefined(); }
      expect(has(NS + predicateLocalName(r), PREFIXES.rdf + "type", PREFIXES.rdf + "Property"), r).toBe(true);
    }
    for (const classes of Object.values(CLASS_MAP)) for (const c of classes) expect(PREFIXES[c.split(":")[0]]).toBeDefined();
  });
  it("writes one data triple per edge with the mapped predicate, swapping ends for inverse mappings", () => {
    for (const e of g.edges.filter((_e, i) => i % 97 === 0 || _e.relationshipType === "MANUFACTURES" || _e.relationshipType === "MAINTAINS")) {
      const { predicate, inverse } = triplePredicate(e.relationshipType);
      const [s, o] = inverse ? [e.targetNodeId, e.sourceNodeId] : [e.sourceNodeId, e.targetNodeId];
      expect(has(NS + s, expand(predicate), NS + o), e.id).toBe(true);
    }
    expect(has(NS + "drug-imatinib", PREFIXES.biolink + "treats", NS + "disease-chronic-myeloid-leukemia")).toBe(true);
    expect(has(NS + "drug-atorvastatin", PREFIXES.schema + "manufacturer", NS + "stk-pharmaceutical-manufacturers")).toBe(true);
    expect(has(NS + "d01-s1", PREFIXES.skos + "broader", NS + "d01")).toBe(true);
  });
  it("emits external identifiers as skos:exactMatch", () => {
    const exact = PREFIXES.skos + "exactMatch";
    expect(has(NS + "disease-cystic-fibrosis", exact, "http://purl.obolibrary.org/obo/MONDO_0009061")).toBe(true);
    expect(has(NS + "drug-imatinib", exact, "http://identifiers.org/chembl.compound/CHEMBL941")).toBe(true);
    expect(has(NS + "drug-imatinib", exact, "http://purl.bioontology.org/ontology/RXNORM/282388")).toBe(true);
    expect(has(NS + "co-epic-systems", exact, "http://www.wikidata.org/entity/Q5382468")).toBe(true);
    expect(has(NS + "std-loinc", exact, "http://loinc.org")).toBe(true);
    const withIds = g.nodes.filter((n) => n.externalIds && Object.keys(n.externalIds).length);
    expect(withIds.length).toBeGreaterThan(100);
    for (const n of withIds) for (const iri of externalIris(n.externalIds)) expect(has(NS + n.id, exact, iri), `${n.id} ${iri}`).toBe(true);
  });
  it("annotates every edge with its evidence tier and cites sources for factual edges", () => {
    const statements = quads.filter((q) => q.predicate.value === PREFIXES.rdf + "type" && q.object.value === PREFIXES.rdf + "Statement");
    expect(statements).toHaveLength(g.edges.length);
    const tiers = quads.filter((q) => q.predicate.value === NS + "evidenceType").map((q) => q.object.value);
    expect(tiers).toHaveLength(g.edges.length);
    expect(new Set(tiers)).toEqual(new Set(EVIDENCE_TYPES));
    const i = g.edges.findIndex((e) => e.evidenceType === "factual");
    expect(quads.some((q) => q.subject.value === `${NS}statement_${i}` && q.predicate.value === PREFIXES.dcterms + "source")).toBe(true);
  });
  it("documents the mapping in docs/ONTOLOGY.md", () => {
    const doc = fs.readFileSync("docs/ONTOLOGY.md", "utf8");
    for (const r of RELATIONSHIP_TYPES) { expect(doc, r).toContain(`| ${r} |`); const t = PREDICATE_MAP[r].term; if (t) expect(doc, `${r} -> ${t}`).toContain(t); }
    expect(doc).toContain(DEFAULT_NAMESPACE);
  });
});
