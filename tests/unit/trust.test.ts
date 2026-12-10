import { describe, expect, it } from "vitest";
import { articleUnits, classify, hasCitation, splitSentences, uncitedClaims } from "@/lib/claims";
import { daysSince, freshness, STALE_AFTER_DAYS } from "@/lib/freshness";
import { getReviewCoverage } from "@/lib/review";
import { Regulation } from "@/lib/schemas";
import * as D from "@/lib/data";

describe("uncited-claim heuristics", () => {
  it("splits sentences without breaking on abbreviations or decimals, keeping citations attached", () => {
    expect(splitSentences("DICOM was published in 1993 [[ref-a]]. It is used widely, e.g. in radiology. Sensitivity was 0.92 in one study.")).toEqual([
      "DICOM was published in 1993 [[ref-a]].", "It is used widely, e.g. in radiology.", "Sensitivity was 0.92 in one study.",
    ]);
  });
  it("classifies numbers, dates and regulatory statements", () => {
    expect(classify("About 30% of claims were denied.")).toEqual(["number"]);
    expect(classify("The rule took effect in 2021.")).toContain("date");
    expect(classify("The final text was published on 14 March.")).toContain("date");
    expect(classify("The FDA cleared the device.")).toEqual(["regulatory"]);
    expect(classify("Covered entities are required to report breaches.")).toEqual(["regulatory"]);
    expect(classify("Clinicians review the result before acting.")).toEqual([]);
  });
  it("does not treat names that contain digits as quantities", () => {
    for (const s of ["HbA1c reflects average glucose.", "CYP2C19 variants alter response.", "Messages use HL7 v2 and X12 837.", "Software lifecycle follows IEC 62304.", "Trials move from Phase 2 to Phase 3.", "COVID-19 changed telehealth use.", "Type 2 diabetes is common."])
      expect(classify(s), s).not.toContain("number");
    expect(classify("Records are covered by 21 CFR Part 11.")).toEqual(["regulatory"]);
  });
  it("lists only uncited claim sentences and tags hypothetical examples", () => {
    const body = ["## Limitations", "", "Error rates near 5% were reported [[ref-x]]. Error rates near 7% were also reported. Nothing else is known.", "", "- The FDA regulates devices.", "", "| Test | Value |", "|---|---|", "| A | 42 |", "", "```", "x = 99", "```", "", "## Practical example", "", "Hypothetical example: a clinic sees 40 patients."].join("\n");
    const r = uncitedClaims(body);
    expect(r.citedClaims).toBe(1);
    expect(r.flagged.map((f) => f.text)).toEqual(["Error rates near 7% were also reported.", "The FDA regulates devices.", "A · 42", "Hypothetical example: a clinic sees 40 patients."]);
    expect(r.flagged.map((f) => f.hypothetical)).toEqual([false, false, false, true]);
    expect(r.flagged[0].section).toBe("Limitations");
    expect(articleUnits(body).some((u) => u.text.includes("99"))).toBe(false);
    expect(hasCitation("x [[ref-a-b]]")).toBe(true);
  });
  it("runs over every article without throwing", () => {
    let flagged = 0;
    for (const d of D.getDomains()) { flagged += uncitedClaims(D.getDomainArticle(d)!.body).flagged.length; for (const s of d.subdomains) flagged += uncitedClaims(D.getSubdomainArticle(d, s)!.body).flagged.length; }
    expect(flagged).toBeGreaterThan(0);
  });
});

describe("regulation freshness", () => {
  const now = new Date("2026-12-10T12:00:00Z");
  it("computes age in whole days and the 90-day threshold", () => {
    expect(STALE_AFTER_DAYS).toBe(90);
    expect(daysSince("2026-12-10", now)).toBe(0);
    expect(daysSince("2026-12-09", now)).toBe(1);
    expect(freshness("2026-09-11", now)).toEqual({ state: "fresh", days: 90 });
    expect(freshness("2026-09-10", now)).toEqual({ state: "stale", days: 91 });
    expect(freshness(null, now)).toEqual({ state: "never", days: null });
    expect(freshness("2026-12", now).state).toBe("never");
  });
  it("every regulation has an explicit lastChecked that is a real past date or null", () => {
    const today = new Date().toISOString().slice(0, 10);
    const regs = D.getRegulations();
    expect(regs.length).toBeGreaterThan(0);
    for (const r of regs) {
      expect(Object.prototype.hasOwnProperty.call(r, "lastChecked"), r.id).toBe(true);
      expect(Regulation.shape.lastChecked.safeParse(r.lastChecked).success, r.id).toBe(true);
      if (r.lastChecked) { expect(r.lastChecked <= today, r.id).toBe(true); expect(r.lastCheckedNote, `${r.id} needs a note saying what was checked`).toBeTruthy(); }
    }
    expect(Regulation.shape.lastChecked.safeParse("2026-12").success).toBe(false);
  });
});

describe("review coverage", () => {
  const rc = getReviewCoverage(new Date("2026-12-10T00:00:00Z"));
  it("counts every article exactly once", () => {
    expect(rc.articles[0].total).toBe(30); expect(rc.articles[1].total).toBe(150); expect(rc.totals.articles).toBe(180);
    expect(rc.byLayer.reduce((n, r) => n + r.total, 0)).toBe(180);
    for (const r of [...rc.articles, ...rc.byLayer]) expect(Object.values(r.counts).reduce((a, b) => a + b, 0)).toBe(r.total);
  });
  it("reports no human review while every article is an unreviewed AI draft", () => {
    const statuses = new Set<string>();
    for (const d of D.getDomains()) { statuses.add(D.getDomainMeta(d)!.reviewStatus); for (const s of d.subdomains) statuses.add(D.getSubdomainArticle(d, s)!.frontmatter.reviewStatus); }
    expect([...statuses]).toEqual(["ai-drafted-unreviewed"]);
    expect(rc.totals.reviewed).toBe(0);
  });
  it("classifies every regulation entry as fresh, stale or never checked", () => {
    const c = rc.regulationChecks; expect(c.fresh + c.stale + c.never).toBe(c.total);
  });
});

describe("diagrams", () => {
  it("every domain article includes at least one registered diagram", async () => {
    const { DIAGRAM_NAMES } = await import("@/lib/diagram-names");
    const { DIAGRAMS } = await import("@/components/diagrams/registry");
    expect(Object.keys(DIAGRAMS).sort()).toEqual([...DIAGRAM_NAMES].sort());
    for (const d of D.getDomains()) {
      const used = [...D.getDomainArticle(d)!.body.matchAll(/\{\{diagram:([a-z0-9-]+)\}\}/g)].map((m) => m[1]);
      expect(used.length, `${d.slug} has no diagram`).toBeGreaterThan(0);
      for (const u of used) expect(DIAGRAM_NAMES as readonly string[], `${d.slug}: ${u}`).toContain(u);
    }
  });
});
