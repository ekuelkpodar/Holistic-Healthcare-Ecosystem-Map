import { test, expect } from "@playwright/test";

for (const route of ["/", "/domains", "/domains/medical-diagnostics", "/ecosystem", "/companies", "/economics", "/workflows/patient-care-journey", "/simulations/hospital-patient-flow", "/search?q=fhir"]) {
  test(`mobile: ${route} has no horizontal page overflow`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test("mobile: navigation drawer opens, navigates and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("menu-button").click();
  const drawer = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(drawer).toBeVisible();
  await drawer.getByRole("link", { name: "Glossary" }).click();
  await expect(page).toHaveURL(/\/glossary/);
  await expect(drawer).toBeHidden();
});
