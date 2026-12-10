import { test, expect } from "@playwright/test";
import taxonomy from "../../data/taxonomy.json";
import registry from "../../data/registry.json";
import { STATIC_ROUTES } from "../../lib/routes";

type Dom = { slug: string; name: string; subdomains: { slug: string; name: string }[] };
const domains = taxonomy as Dom[];

test.describe("every navigation route renders", () => {
  for (const route of STATIC_ROUTES) {
    test(`route ${route}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => { if (!/Content-Security-Policy.*blocked a JavaScript eval/.test(e.message)) errors.push(e.message); });
      // Firefox reports a blocked eval as an error. The schema library (Zod) tests whether eval is allowed with
      // `Function("")` inside try/catch and uses its non-compiled path when the Content-Security-Policy refuses it.
      // The policy is doing its job and nothing breaks, so this one message is not treated as a failure.
      const benign = (t: string) => /Content-Security-Policy.*blocked a JavaScript eval/.test(t);
      page.on("console", (m) => { if (m.type() === "error" && !benign(m.text())) errors.push(m.text()); });
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("main h1").first()).toBeVisible();
      await expect(page.locator("main")).not.toContainText("has not been written yet");
      await page.waitForLoadState("networkidle");
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }
});

test("all 30 domain pages render with their article", async ({ request }) => {
  expect(domains).toHaveLength(30);
  for (const d of domains) {
    const r = await request.get(`/domains/${d.slug}`); expect(r.status(), d.slug).toBe(200);
    const html = await r.text();
    expect(html, d.slug).toContain("<h1"); expect(html, d.slug).toContain("Key takeaways"); expect(html.length, d.slug).toBeGreaterThan(20000);
  }
});

test("all 150 subdomain pages render with their article", async ({ request }) => {
  const subs = domains.flatMap((d) => d.subdomains.map((s) => `/domains/${d.slug}/${s.slug}`));
  expect(subs).toHaveLength(150);
  for (const url of subs) { const r = await request.get(url); expect(r.status(), url).toBe(200); const html = await r.text(); expect(html, url).toContain("<h1"); expect(html.length, url).toBeGreaterThan(12000); }
});

test("every registry entity page renders", async ({ request }) => {
  const reg = registry as unknown as Record<string, { id: string }[]>;
  const urls = [
    ...reg.technologies.map((t) => `/technologies/${t.id.replace(/^tech-/, "")}`), ...reg.standards.map((t) => `/standards/${t.id.replace(/^std-/, "")}`),
    ...reg.regulations.map((t) => `/regulations/${t.id.replace(/^reg-/, "")}`), ...reg.stakeholders.map((t) => `/stakeholders/${t.id.replace(/^stk-/, "")}`),
    ...reg.workflows.map((t) => `/workflows/${t.id.replace(/^wf-/, "")}`), ...reg.simulations.map((t) => `/simulations/${t.id.replace(/^sim-/, "")}`),
    ...reg.companies.map((t) => `/companies/${t.id.replace(/^co-/, "")}`),
  ];
  for (const url of urls) { const r = await request.get(url); expect(r.status(), url).toBe(200); }
});

test("unknown routes return the 404 page", async ({ page }) => {
  const res = await page.goto("/domains/not-a-real-domain");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /not in the Atlas/i })).toBeVisible();
});

test("security headers are set", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("graph and search APIs serve JSON; tutor is disabled by default", async ({ request }) => {
  const g = await (await request.get("/api/graph")).json(); expect(g.nodes.length).toBeGreaterThan(500); expect(g.edges.length).toBeGreaterThan(1000);
  expect(await (await request.get("/api/graph/turtle")).text()).toContain("@prefix");
  const core = await (await request.get("/api/graph/core")).json(); expect(core.nodes.length).toBe(g.nodes.length); expect(core.edges.length).toBeLessThan(g.edges.length / 5);
  expect(core.edges.every((e: { evidenceType: string }) => ["factual", "curated", "structural"].includes(e.evidenceType))).toBe(true);
  const eco = await (await request.get("/api/graph/ecosystem")).json(); expect(eco.nodes.length).toBe(195);
  const s = await (await request.get("/api/search-index")).json(); expect(s.docs.length).toBeGreaterThan(1000);
  const lite = await (await request.get("/api/search-index/lite")).json(); expect(lite.docs.length).toBe(s.docs.length); expect(lite.docs.every((d: { body: string }) => d.body === "")).toBe(true);
  const t = await request.get("/api/tutor"); expect((await t.json()).enabled).toBe(false);
  const p = await request.post("/api/tutor", { data: { question: "What is FHIR?" } }); expect(p.status()).toBe(503);
});
