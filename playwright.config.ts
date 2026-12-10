import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  timeout: 60_000,
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testIgnore: /mobile\.spec\.ts/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec\.ts/ },
    // Functional suite in the other two engines. The axe checks run once, in Chromium: axe-core's results do not
    // depend on the engine for the rules used here, and running them three times only adds time.
    { name: "firefox", use: { ...devices["Desktop Firefox"] }, testIgnore: /(mobile|a11y)\.spec\.ts/ },
    { name: "webkit", use: { ...devices["Desktop Safari"] }, testIgnore: /(mobile|a11y)\.spec\.ts/ },
    { name: "mobile-safari", use: { ...devices["iPhone 14"] }, testMatch: /mobile\.spec\.ts/ },
  ],
  // Tests run against the production build: `npm run build` first.
  webServer: { command: `npx next start -p ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: true, timeout: 120_000 },
});
