/**
 * Measures what a first visit to a page downloads, using Chromium over the DevTools protocol.
 *   node scripts/measure-page-weight.mjs [baseUrl] [path ...]
 * Defaults: http://localhost:3100 and the two heaviest pages, /search and /ecosystem.
 * "transferred" is bytes on the wire (compressed); "decoded" is the size after decompression.
 * Run against a production build (`npm run build && npx next start -p 3100`).
 */
import { chromium } from "@playwright/test";

const [base = "http://localhost:3100", ...rest] = process.argv.slice(2);
const paths = rest.length ? rest : ["/search", "/ecosystem"];
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

const browser = await chromium.launch();
const results = [];
for (const p of paths) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  const reqs = new Map();
  cdp.on("Network.responseReceived", (e) => reqs.set(e.requestId, { url: e.response.url, type: e.type, transferred: 0, decoded: 0 }));
  cdp.on("Network.dataReceived", (e) => { const r = reqs.get(e.requestId); if (r) r.decoded += e.dataLength; });
  cdp.on("Network.loadingFinished", (e) => { const r = reqs.get(e.requestId); if (r) r.transferred = e.encodedDataLength; });
  await page.goto(base + p, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const all = [...reqs.values()];
  const sum = (xs, k) => xs.reduce((n, x) => n + x[k], 0);
  const api = all.filter((r) => new URL(r.url).pathname.startsWith("/api/"));
  results.push({
    path: p, requests: all.length, transferred: sum(all, "transferred"), decoded: sum(all, "decoded"),
    apiTransferred: sum(api, "transferred"), apiDecoded: sum(api, "decoded"), api: api.map((r) => `${new URL(r.url).pathname} ${kb(r.transferred)} / ${kb(r.decoded)}`),
  });
  await context.close();
}
await browser.close();
console.log("| Page | Requests | Transferred | Decoded | of which /api data (transferred / decoded) |");
console.log("|---|---|---|---|---|");
for (const r of results) console.log(`| ${r.path} | ${r.requests} | ${kb(r.transferred)} | ${kb(r.decoded)} | ${r.api.join("; ") || "none"} |`);
console.log(JSON.stringify(results.map((r) => ({ ...r, api: undefined }))));
