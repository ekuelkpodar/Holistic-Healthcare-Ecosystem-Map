import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as D from "@/lib/data";
import { validate } from "../../scripts/validate-content";
import { STATIC_ROUTES } from "@/lib/routes";
import { NAV } from "@/lib/nav";

describe("taxonomy invariants", () => {
  const domains = D.getDomains();
  it("has 8 macro-systems and 6 layers", () => { expect(D.getSystems()).toHaveLength(8); expect(D.getLayers()).toHaveLength(6); });
  it("has exactly 30 domains with 5 subdomains each", () => {
    expect(domains).toHaveLength(30);
    for (const d of domains) expect(d.subdomains, d.id).toHaveLength(5);
  });
  it("has unique, stable ids and slugs", () => {
    const ids = [...domains.map((d) => d.id), ...domains.flatMap((d) => d.subdomains.map((s) => s.id))];
    expect(new Set(ids).size).toBe(180);
    expect(new Set(domains.map((d) => d.slug)).size).toBe(30);
    domains.forEach((d, i) => expect(d.id).toBe(`d${String(i + 1).padStart(2, "0")}`));
  });
  it("maps every domain to a layer and at least one macro-system, and every system to a domain", () => {
    const sys = new Set(D.getSystems().map((s) => s.id));
    for (const d of domains) { expect(D.getLayer(d.layerId), d.id).toBeTruthy(); expect(d.macroSystemIds.length).toBeGreaterThan(0); d.macroSystemIds.forEach((m) => expect(sys.has(m)).toBe(true)); }
    for (const s of D.getSystems()) expect(D.domainsOfSystem(s.id).length, s.id).toBeGreaterThan(0);
  });
});

describe("content validation", () => {
  const r = validate();
  it("has no schema or referential-integrity errors", () => { expect(r.errors).toEqual([]); });
  it("has no incomplete required content", () => { expect(r.incomplete).toEqual([]); });
  it("meets the minimum content counts", () => {
    expect(r.counts.domainArticles).toBe(30); expect(r.counts.subdomainArticles).toBe(150);
    expect(r.counts.technologies).toBe(40); expect(r.counts.standards).toBe(24); expect(r.counts.workflows).toBe(12);
    expect(r.counts.disciplines).toBe(32); expect(r.counts.learningPaths).toBe(8); expect(r.counts.opportunities).toBe(15);
    expect(r.counts.companies).toBeGreaterThanOrEqual(150); expect(r.counts.glossaryTerms).toBeGreaterThanOrEqual(300);
    expect(r.counts.fhirExamples).toBe(10); expect(r.counts.infrastructureDependencies).toBe(12); expect(r.counts.scaleLevels).toBe(7);
  });
});

describe("integrity rules", () => {
  it("never marks a reference verified without an access date", () => {
    for (const ref of D.getReferences()) if (ref.verificationStatus === "verified") expect(ref.accessDate, ref.id).toBeTruthy();
  });
  it("never marks an organization verified without a verification date", () => {
    for (const c of D.getCompanies()) if (c.verificationStatus === "verified") expect(c.lastVerified, c.id).toBeTruthy();
  });
  it("does not record financial metrics for organizations", () => {
    for (const c of D.getCompanies()) for (const k of Object.keys(c)) expect(k).not.toMatch(/revenue|funding|valuation|employee|marketShare|customerCount/i);
  });
  it("marks all content honestly as not yet human-reviewed unless a review date is given", () => {
    for (const d of D.getDomains()) { const m = D.getDomainMeta(d)!; if (m.reviewStatus !== "ai-drafted-unreviewed") expect(m.lastReviewedAt, d.id).toBeTruthy(); }
  });
  it("uses only reserved synthetic identifiers in FHIR examples", () => {
    const text = JSON.stringify(D.getFhirExamples());
    expect(text).toMatch(/example|synthetic/i);
    expect(text).not.toMatch(/\b\d{3}-\d{2}-\d{4}\b/); // nothing shaped like a US SSN
  });
});

describe("navigation and routes", () => {
  it("every sidebar link is a known static route with a page file", () => {
    for (const g of NAV) for (const item of g.items) {
      expect(STATIC_ROUTES, item.href).toContain(item.href);
      const file = path.join(process.cwd(), "app", item.href === "/" ? "" : item.href.slice(1), "page.tsx");
      expect(fs.existsSync(file), file).toBe(true);
    }
  });
  it("every static route has a page file", () => {
    for (const r of STATIC_ROUTES) expect(fs.existsSync(path.join(process.cwd(), "app", r === "/" ? "" : r.slice(1), "page.tsx")), r).toBe(true);
  });
  it("internal links in articles and learning paths resolve", () => {
    const idx = D.getIdIndex(); const known = new Set<string>(STATIC_ROUTES);
    for (const v of idx.values()) known.add(v.href.split("#")[0].split("?")[0]);
    for (const p of D.getLearningPaths()) known.add(`/learning/${p.slug}`);
    const bad: string[] = [];
    const check = (href: string, where: string) => { const clean = href.split("#")[0].split("?")[0].replace(/\/$/, "") || "/"; if (!known.has(clean)) bad.push(`${where}: ${href}`); };
    const scan = (md: string, where: string) => { for (const m of md.matchAll(/\]\((\/[^)\s]*)\)/g)) check(m[1], where); };
    for (const d of D.getDomains()) { scan(D.getDomainArticle(d)?.body ?? "", d.id); for (const s of d.subdomains) scan(D.getSubdomainArticle(d, s)?.body ?? "", s.id); }
    for (const p of D.getLearningPaths()) for (const m of p.modules) { m.readings.forEach((r) => check(r.href, m.id)); if (m.exercise) check(m.exercise.href, m.id); }
    expect(bad).toEqual([]);
  });
});
