import { describe, expect, it } from "vitest";
import { buildGraph, shortestPath, toTurtle, ATLAS_ROOT } from "@/lib/graph";
import { RELATIONSHIP_TYPES, EVIDENCE_TYPES } from "@/lib/schemas";

describe("knowledge graph", () => {
  const g = buildGraph();
  const ids = new Set(g.nodes.map((n) => n.id));
  it("has unique node and edge ids", () => { expect(ids.size).toBe(g.nodes.length); expect(new Set(g.edges.map((e) => e.id)).size).toBe(g.edges.length); });
  it("has no dangling edges", () => { for (const e of g.edges) { expect(ids.has(e.sourceNodeId), `${e.id} source`).toBe(true); expect(ids.has(e.targetNodeId), `${e.id} target`).toBe(true); } });
  it("uses only the controlled relationship and evidence vocabularies", () => {
    for (const e of g.edges) { expect(RELATIONSHIP_TYPES as readonly string[]).toContain(e.relationshipType); expect(EVIDENCE_TYPES as readonly string[]).toContain(e.evidenceType); expect(e.provenance.length).toBeGreaterThan(3); }
  });
  it("contains the full taxonomy", () => {
    expect(g.nodes.filter((n) => n.type === "Domain")).toHaveLength(30);
    expect(g.nodes.filter((n) => n.type === "Subdomain")).toHaveLength(150);
    expect(ids.has(ATLAS_ROOT)).toBe(true);
  });
  it("finds a shortest path between connected entities and returns null for unknown ones", () => {
    const p = shortestPath(g, "d01", "d23"); expect(p).not.toBeNull(); expect(p![0]).toBe("d01"); expect(p![p!.length - 1]).toBe("d23");
    expect(shortestPath(g, "d01", "d01")).toEqual(["d01"]);
    expect(shortestPath(g, "d01", "does-not-exist")).toBeNull();
  });
  it("labels synthetic nodes and serializes to Turtle", () => {
    for (const n of g.nodes) if (n.status === "synthetic") expect(`${n.label} ${n.description}`).toMatch(/synthetic|illustrative|hypothetical|example/i);
    const ttl = toTurtle(g); expect(ttl).toContain("@prefix"); expect(ttl.length).toBeGreaterThan(10000);
  });
});
