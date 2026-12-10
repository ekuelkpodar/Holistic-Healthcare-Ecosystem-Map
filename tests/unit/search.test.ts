import { describe, expect, it } from "vitest";
import { buildSearchDocs } from "@/lib/search/docs";
import { createIndex, runSearch } from "@/lib/search/engine";
import { expandQuery } from "@/lib/search/synonyms";

describe("search", () => {
  const docs = buildSearchDocs(); const index = createIndex(docs);
  const top = (q: string, n = 5) => runSearch(index, q).hits.slice(0, n);
  it("indexes every entity type with unique ids and working hrefs", () => {
    expect(new Set(docs.map((d) => d.id)).size).toBe(docs.length);
    expect(docs.filter((d) => d.kind === "Domain")).toHaveLength(30);
    expect(docs.filter((d) => d.kind === "Subdomain")).toHaveLength(150);
    for (const d of docs) expect(d.href.startsWith("/"), d.id).toBe(true);
    for (const k of ["Technology", "Company", "Standard", "Regulation", "Stakeholder", "Workflow", "Glossary", "Simulation"]) expect(docs.some((d) => d.kind === k), k).toBe(true);
  });
  it("ranks exact title matches first", () => {
    for (const d of docs.filter((x) => x.kind === "Domain")) expect(top(d.title, 1)[0].title, d.title).toBe(d.title);
    expect(top("Revenue Cycle Management", 1)[0].kind).toBe("Domain");
  });
  it("finds standards and regulations by acronym", () => {
    expect(top("FHIR").some((h) => h.kind === "Standard" && /FHIR/.test(h.title))).toBe(true);
    expect(top("HIPAA").some((h) => h.kind === "Regulation")).toBe(true);
  });
  it("expands acronyms and synonyms", () => {
    expect(expandQuery("ehr").expanded).toContain("electronic health record");
    expect(expandQuery("prior auth").expanded).toContain("prior authorization");
    expect(runSearch(index, "rcm").hits.slice(0, 8).some((h) => /Revenue Cycle/i.test(h.title))).toBe(true);
    expect(runSearch(index, "pbm").hits.slice(0, 8).some((h) => /pharmacy benefit/i.test(h.title))).toBe(true);
  });
  it("tolerates typos and supports prefix search", () => {
    expect(top("genomcs", 8).some((h) => /genomic/i.test(h.title))).toBe(true);
    expect(top("telemed", 8).some((h) => /tele/i.test(h.title))).toBe(true);
  });
  it("supports filters and returns nothing for empty or nonsense queries", () => {
    const f = runSearch(index, "imaging", (d) => d.kind === "Company").hits; expect(f.length).toBeGreaterThan(0); expect(f.every((h) => h.kind === "Company")).toBe(true);
    expect(runSearch(index, "   ").hits).toEqual([]);
    expect(runSearch(index, "zzqxjv").hits).toEqual([]);
  });
});
