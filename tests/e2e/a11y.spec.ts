import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { STATIC_ROUTES } from "../../lib/routes";

/**
 * Automated accessibility checks (axe-core, WCAG 2.0/2.1/2.2 A and AA rules plus axe best practices)
 * on every top-level route and one page of each detail template, in light and dark themes.
 * Automated checks find only part of what a manual audit would; passing here is not a conformance claim.
 * Known, accepted exceptions are listed in KNOWN with the reason; anything else fails the test.
 */
const DETAIL_ROUTES = [
  "/domains/medical-diagnostics", "/domains/medical-diagnostics/radiology-ai", "/technologies/machine-learning", "/standards/hl7-fhir",
  "/regulations/hipaa-privacy-rule", "/stakeholders/fda", "/workflows/patient-care-journey", "/learning/healthcare-industry-fundamentals",
  "/ecosystem/systems/biology", "/simulations/hospital-patient-flow", "/search?q=fhir",
];
/** rule id -> routes (or "*") where the violation is accepted, with the reason recorded in docs/IMPLEMENTATION_STATUS.md. */
const KNOWN: Record<string, string[]> = {};

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];
const routes = [...new Set([...STATIC_ROUTES, ...DETAIL_ROUTES])];

for (const route of routes) {
  test(`axe: ${route}`, async ({ page }) => {
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("main h1").first()).toBeVisible();
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    const unexpected = results.violations.filter((v) => !(KNOWN[v.id]?.includes("*") || KNOWN[v.id]?.includes(route)));
    const report = unexpected.map((v) => `${v.id} [${v.impact}] ${v.help}\n${v.nodes.slice(0, 4).map((n) => `    ${n.target.join(" ")}  ${(n.failureSummary ?? "").split("\n").slice(1, 2).join(" ").trim()}`).join("\n")}${v.nodes.length > 4 ? `\n    …and ${v.nodes.length - 4} more` : ""}`).join("\n");
    expect(unexpected.map((v) => v.id), `\n${route}\n${report}\n`).toEqual([]);
  });
}

for (const route of ["/", "/domains/medical-diagnostics", "/ecosystem", "/regulations", "/search?q=fhir"]) {
  test(`axe (dark theme): ${route}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.addInitScript(() => { try { window.localStorage.setItem("atlas-theme", "dark"); } catch { /* storage unavailable */ } });
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    const unexpected = results.violations.filter((v) => !(KNOWN[v.id]?.includes("*") || KNOWN[v.id]?.includes(route)));
    expect(unexpected.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`), route).toEqual([]);
  });
}
