/**
 * Link checker. Sends one HEAD (falling back to GET) request per unique URL and records the honest outcome:
 *   unverified      -> url-resolved     (HTTP 2xx/3xx)
 *   unverified      -> url-unreachable  (error, timeout, 4xx/5xx — including bot blocks)
 *   url-unreachable -> url-resolved     (if it now resolves)
 * It never sets or removes "verified": that status means a human or tool confirmed the content.
 *
 *   npx tsx scripts/check-links.ts            # dry run, prints summary
 *   npx tsx scripts/check-links.ts --write    # update JSON files in place
 * Sends only the URL and a generic User-Agent. Be considerate: concurrency is limited per run.
 */
import fs from "node:fs";
import path from "node:path";

const WRITE = process.argv.includes("--write");
const ROOT = process.cwd();
const today = new Date().toISOString().slice(0, 10);
const files = [
  ...fs.readdirSync(path.join(ROOT, "data/references")).filter((f) => f.endsWith(".json")).map((f) => ({ file: `data/references/${f}`, urlKey: "url", dateKey: "accessDate" })),
  ...fs.readdirSync(path.join(ROOT, "data/companies")).filter((f) => f.endsWith(".json")).map((f) => ({ file: `data/companies/${f}`, urlKey: "website", dateKey: null })),
  { file: "data/data-sources.json", urlKey: "url", dateKey: null },
];
type Rec = Record<string, unknown> & { verificationStatus: string; verificationNote?: string };

async function probe(url: string): Promise<{ ok: boolean; detail: string }> {
  const headers = { "User-Agent": "Mozilla/5.0 (compatible; link-checker/1.0)", Accept: "text/html,application/xhtml+xml,*/*;q=0.8" };
  for (const method of ["HEAD", "GET"] as const) {
    try {
      const r = await fetch(url, { method, headers, redirect: "follow", signal: AbortSignal.timeout(15000) });
      if (r.status < 400) return { ok: true, detail: `HTTP ${r.status}` };
      if (method === "GET") return { ok: false, detail: `HTTP ${r.status}` };
    } catch (e) { if (method === "GET") return { ok: false, detail: (e as Error).name === "TimeoutError" ? "timeout" : "network error" }; }
  }
  return { ok: false, detail: "unknown" };
}

async function main() {
  const loaded = files.map((f) => ({ ...f, list: JSON.parse(fs.readFileSync(path.join(ROOT, f.file), "utf8")) as Rec[] }));
  const targets = new Map<string, null | { ok: boolean; detail: string }>();
  for (const f of loaded) for (const r of f.list) if (r.verificationStatus === "unverified" || r.verificationStatus === "url-unreachable") targets.set(String(r[f.urlKey]), null);
  const urls = Array.from(targets.keys());
  console.log(`checking ${urls.length} unique URLs…`);
  let i = 0;
  const hostBusy = new Map<string, Promise<unknown>>();
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (i < urls.length) {
      const u = urls[i++]; const host = new URL(u).host;
      const prev = hostBusy.get(host) ?? Promise.resolve();
      const p = prev.then(() => probe(u)); hostBusy.set(host, p.then(() => new Promise((r) => setTimeout(r, 300))));
      targets.set(u, await p);
    }
  }));
  let resolved = 0, unreachable = 0;
  for (const f of loaded) {
    let changed = false;
    for (const r of f.list) {
      const res = targets.get(String(r[f.urlKey])); if (!res) continue;
      const next = res.ok ? "url-resolved" : "url-unreachable";
      if (res.ok) resolved++; else unreachable++;
      if (r.verificationStatus !== next) changed = true;
      r.verificationStatus = next;
      if (f.dateKey) r.verificationNote = `Automated link check ${today}: ${res.detail}. ${res.ok ? "URL resolved; page content was not reviewed." : "Request failed or was blocked; the link may still work in a browser."}`;
      if (f.dateKey && res.ok) r[f.dateKey] = today;
      changed = true;
    }
    if (WRITE && changed) fs.writeFileSync(path.join(ROOT, f.file), JSON.stringify(f.list, null, 2) + "\n");
  }
  console.log(`url-resolved: ${resolved}, url-unreachable: ${unreachable}${WRITE ? " (files updated)" : " (dry run; pass --write to save)"}`);
}
main();
