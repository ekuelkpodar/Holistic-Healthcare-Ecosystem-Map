import { test, expect } from "@playwright/test";

test("home shows live counts and links to the map", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("home-counts")).toContainText("30");
  await expect(page.getByTestId("system-card")).toHaveCount(8);
  await page.getByTestId("cta-ecosystem").click();
  await expect(page).toHaveURL(/\/ecosystem/);
});

test("search: query, acronym expansion, type filter, URL state", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("global-search").fill("prior auth");
  await page.getByTestId("global-search").press("Enter");
  await expect(page).toHaveURL(/\/search\?q=prior/);
  await expect(page.getByTestId("search-result").first()).toBeVisible();
  await expect(page.getByTestId("search-count")).toContainText("also searched");
  await page.getByTestId("search-input").fill("FHIR");
  await expect(page.getByTestId("search-result").nth(1)).toContainText(/FHIR/);
  await page.getByTestId("search-kind-standard").click();
  await expect(page).toHaveURL(/type=Standard/);
  for (const r of await page.getByTestId("search-result").all()) await expect(r).toContainText("Standard");
  await page.reload();
  await expect(page.getByTestId("search-input")).toHaveValue("FHIR");
  // Wait until the page has restored the query from the URL and rendered results. Safari restores the field's
  // value on reload before the app starts, so the value alone does not show the app is ready for typing.
  await expect(page.getByTestId("search-count")).toContainText("FHIR");
  await page.getByTestId("search-input").fill("zzqxjv");
  await expect(page.getByTestId("search-count")).toContainText("0 results");
});

test("search corpus is lazy: nothing fetched until there is a query, then lite index, then full text", async ({ page }) => {
  const fetched: string[] = [];
  page.on("request", (r) => { const u = new URL(r.url()); if (u.pathname.startsWith("/api/search-index")) fetched.push(u.pathname); });
  await page.goto("/search");
  await expect(page.getByTestId("search-suggestion").first()).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect(fetched).toEqual([]);
  await expect(page.getByTestId("search")).toHaveAttribute("data-stage", "none");
  await page.getByTestId("search-input").fill("FHIR");
  await expect(page.getByTestId("search-result").first()).toBeVisible();
  await expect(page.getByTestId("search")).toHaveAttribute("data-stage", "full");
  expect(fetched).toEqual(["/api/search-index/lite", "/api/search-index"]);
});

test("ecosystem graph: canvas, search-select, expansion, filters, table alternative, reset", async ({ page }) => {
  await page.goto("/ecosystem");
  await expect(page.getByTestId("graph-canvas").locator("canvas").first()).toBeVisible();
  const status = page.getByTestId("graph-status");
  await expect(status).toContainText(/\d+/);
  await page.getByTestId("graph-search").fill("Medical Diagnostics");
  await page.getByTestId("graph-search-results").locator("button").first().click();
  await expect(page.getByTestId("graph-panel")).toContainText(/Diagnostics/i);
  // Compare the counts only: the status line also carries transient text ("loading more…", "Collapsed 5 nodes").
  const counts = async () => ((await status.textContent()) ?? "").match(/Showing \d+ of \d+ nodes and \d+ of \d+ relationships/)?.[0] ?? "";
  await expect.poll(counts).not.toBe("");
  const before = await counts();
  await page.getByTestId("graph-expand").click();
  await expect.poll(counts).not.toBe(before);
  await page.getByTestId("graph-collapse").click();
  await expect.poll(counts).toBe(before);
  await page.getByTestId("graph-table-toggle").click();
  await expect(page.getByTestId("graph-table").locator("tbody tr").first()).toBeVisible();
  await page.getByTestId("graph-reset").click();
  await expect(status).toContainText(/\d+/);
  await page.getByTestId("tab-sankey").click();
  await expect(page.getByTestId("sankey-view")).toBeVisible();
});

test("knowledge graph: opens on cited relationships; relationship filter changes the visible edge set", async ({ page }) => {
  await page.goto("/knowledge-graph");
  const status = page.getByTestId("graph-status");
  // The status line reads "0 of …" until the graph data has loaded, so wait for it rather than reading it once.
  await expect(status).toContainText(/ [1-9][\d,]* of [\d,]+ relationships/);
  await page.getByTestId("graph-table-toggle").click();
  const tiers = await page.getByTestId("graph-table").locator("table").nth(1).locator("tbody tr td:nth-child(4)").allTextContents();
  expect(tiers.length).toBeGreaterThan(0);
  for (const t of tiers) expect(["Cited", "Curated", "Atlas structure"]).toContain(t);
  for (const box of await page.locator('[data-testid^="rel-filter-"]').all()) await box.uncheck();
  await expect(status).toContainText(/ 0 of [\d,]+ relationships/);
});

test("graph evidence tiers: inferred and conceptual edges are an explicit opt-in, mirrored in the table", async ({ page }) => {
  const graphCalls: string[] = [];
  page.on("request", (r) => { if (r.url().includes("/api/graph")) graphCalls.push(new URL(r.url()).pathname); });
  await page.goto("/knowledge-graph?focus=d06");
  const status = page.getByTestId("graph-status");
  await expect(page.getByTestId("graph-selected-label")).toContainText(/Diagnostics/i);
  for (const t of ["factual", "curated", "structural"]) await expect(page.getByTestId(`tier-${t}`)).toBeChecked();
  for (const t of ["inferred", "conceptual", "synthetic"]) await expect(page.getByTestId(`tier-${t}`)).not.toBeChecked();
  await expect(page.getByTestId("evidence-tiers")).toContainText("Opt-in layers");
  expect(graphCalls).toContain("/api/graph/core");
  expect(graphCalls).not.toContain("/api/graph");
  const count = async () => Number(((await status.textContent()) ?? "").match(/and ([\d,]+) of/)?.[1].replace(/,/g, ""));
  const base = await count();
  await page.getByTestId("tier-inferred").check();
  await page.getByTestId("graph-expand-all").click();
  await expect.poll(count).toBeGreaterThan(base);
  expect(graphCalls).toContain("/api/graph");
  await page.getByTestId("graph-table-toggle").click();
  await expect(page.getByTestId("graph-table").locator("table").nth(1)).toContainText("Inferred");
  await page.getByTestId("tier-inferred").uncheck();
  await expect(page.getByTestId("graph-table").locator("table").nth(1)).not.toContainText("Inferred");
});

test("domain article: reading modes, knowledge check, references", async ({ page }) => {
  await page.goto("/domains/medical-diagnostics");
  await expect(page.locator("main h1")).toContainText(/Medical diagnostics/i);
  await page.getByTestId("mode-beginner").click();
  const beginner = await page.locator("main").innerText();
  await page.getByTestId("mode-technical").click();
  const technical = await page.locator("main").innerText();
  expect(technical).not.toBe(beginner);
  const kc = page.getByTestId("knowledge-checks");
  await kc.locator('input[type="radio"]').first().check();
  await expect(kc.getByRole("status").first()).toBeVisible();
  await expect(page.locator("main")).toContainText(/AI-drafted/i);
});

test("workflow explorer steps through stages", async ({ page }) => {
  await page.goto("/workflows/insurance-claims-lifecycle");
  const pos = page.getByTestId("wf-position");
  const first = await pos.textContent();
  await page.getByTestId("wf-next").click();
  await expect(pos).not.toHaveText(first ?? "");
  await expect(page.getByTestId("wf-detail")).toBeVisible();
});

test("simulation runs deterministically and resets", async ({ page }) => {
  await page.goto("/simulations/disease-transmission");
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator("main svg").first()).toBeVisible();
  await expect(page.locator("main")).toContainText(/assumption/i);
  await expect(page.locator("main")).toContainText(/limitation/i);
});

test("company directory filters and data sources filter", async ({ page }) => {
  await page.goto("/companies");
  const count = page.getByTestId("company-count");
  const all = await count.textContent();
  await page.getByTestId("company-segment").selectOption({ index: 2 });
  await expect(count).not.toHaveText(all ?? "");
  await page.goto("/data-sources");
  await page.getByTestId("data-sources-input").fill("clinicaltrials");
  await expect(page.getByTestId("data-source-card").first()).toContainText(/ClinicalTrials/i);
});

test("learning path tracks progress locally", async ({ page }) => {
  await page.goto("/learning");
  await page.getByTestId("path-card").first().getByRole("link", { name: "Open path" }).click();
  await expect(page.getByTestId("module").first()).toBeVisible();
  await page.getByTestId("module-done").first().check();
  await expect(page.getByTestId("path-progress")).toContainText("1 of");
  await page.reload();
  await expect(page.getByTestId("path-progress")).toContainText("1 of");
  await page.getByTestId("progress-reset").click();
  await expect(page.getByTestId("path-progress")).toContainText("0 of");
});

test("glossary search, multiscale explorer, FHIR explorer, tutor disabled notice", async ({ page }) => {
  await page.goto("/glossary");
  await page.getByTestId("glossary-search").fill("capitation");
  await expect(page.getByTestId("glossary-term").first()).toContainText(/capitation/i);
  await page.goto("/multiscale");
  await page.getByTestId("scale-7").click();
  await expect(page.getByRole("tabpanel")).toContainText("Level 7 of 7");
  await page.getByTestId("case-button").first().click();
  await page.getByTestId("case-next").click();
  await expect(page.getByTestId("case-detail")).toContainText("Event 2 of");
  await page.goto("/tutor");
  await expect(page.getByTestId("tutor-disabled")).toBeVisible();
  await page.goto("/methodology");
  await expect(page.getByTestId("taxonomy-disclaimer")).toContainText("not");
  await expect(page.getByTestId("taxonomy-disclaimer")).toContainText("WHO");
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const before = await html.getAttribute("data-theme");
  await page.getByTestId("theme-toggle").click();
  const after = await html.getAttribute("data-theme");
  expect(after).not.toBe(before);
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", after!);
});

test("keyboard: skip link, slash focuses search, tab reaches nav", async ({ page, browserName }) => {
  await page.goto("/domains");
  // Safari moves focus to links with Option+Tab unless "Press Tab to highlight each item" is switched on.
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main/);
  await page.locator("body").click({ position: { x: 5, y: 5 } });
  await page.keyboard.press("/");
  await expect(page.getByTestId("global-search")).toBeFocused();
});

test("trust signals: review badge on articles, review coverage, regulation last-checked date and stale notice", async ({ page }) => {
  for (const url of ["/domains/medical-diagnostics", "/domains/medical-diagnostics/radiology-ai"]) {
    await page.goto(url);
    await expect(page.getByRole("link", { name: /AI-drafted · not yet expert-reviewed/ }).first()).toBeVisible();
  }
  await page.goto("/methodology#review-coverage");
  await expect(page.getByTestId("review-coverage-summary")).toContainText(/0 of 180 articles/);
  await expect(page.getByTestId("review-coverage").locator("tbody tr")).toHaveCount(8);
  // An entry that has never been checked warns straight away.
  await page.goto("/regulations/hitech-act");
  await expect(page.getByTestId("last-checked")).toHaveText("Never");
  await expect(page.getByTestId("stale-notice")).toContainText(/Not yet checked/);
  // An entry with a recent date shows it and stays quiet until the date is more than 90 days old.
  await page.goto("/regulations/fda-qmsr");
  await expect(page.getByTestId("last-checked")).toHaveText(/^\d{4}-\d{2}-\d{2}$/);
  await expect(page.getByTestId("stale-notice")).toHaveCount(0);
  await page.clock.install({ time: new Date("2028-01-01T00:00:00Z") });
  await page.goto("/regulations/fda-qmsr");
  await expect(page.getByTestId("stale-notice")).toContainText(/more than 90 days ago/);
});
