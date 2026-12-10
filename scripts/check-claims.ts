/**
 * Lists every sentence in the domain and subdomain articles that contains a number, a date or a regulatory
 * statement and has no [[ref-id]] citation. Report only: it never edits an article.
 *   npm run check:claims            -> reports/uncited-claims.md
 *   npm run check:claims -- --json  -> also prints machine-readable totals
 */
import fs from "node:fs";
import path from "node:path";
import * as D from "../lib/data";
import { uncitedClaims, type Flagged } from "../lib/claims";

type Row = { id: string; title: string; file: string; units: number; cited: number; flagged: Flagged[] };
const rows: Row[] = [];
for (const d of D.getDomains()) {
  const a = D.getDomainArticle(d);
  if (a) { const r = uncitedClaims(a.body); rows.push({ id: d.id, title: d.name, file: `content/domains/${d.slug}.md`, units: r.units, cited: r.citedClaims, flagged: r.flagged }); }
  for (const s of d.subdomains) {
    const sa = D.getSubdomainArticle(d, s);
    if (sa) { const r = uncitedClaims(sa.body); rows.push({ id: s.id, title: `${d.name} › ${s.name}`, file: `content/subdomains/${d.slug}/${s.slug}.md`, units: r.units, cited: r.citedClaims, flagged: r.flagged }); }
  }
}

const sum = (f: (r: Row) => number) => rows.reduce((n, r) => n + f(r), 0);
const real = (r: Row) => r.flagged.filter((f) => !f.hypothetical);
const kind = (k: string) => sum((r) => real(r).filter((f) => f.kinds.includes(k as never)).length);
const totals = {
  articles: rows.length, sentences: sum((r) => r.units), citedClaims: sum((r) => r.cited),
  uncited: sum((r) => real(r).length), uncitedInHypotheticalExamples: sum((r) => r.flagged.length - real(r).length),
  number: kind("number"), date: kind("date"), regulatory: kind("regulatory"),
};
const today = new Date().toISOString().slice(0, 10);
const clip = (s: string) => (s.length > 320 ? `${s.slice(0, 317)}…` : s).replace(/\|/g, "\\|");
const n = (x: number) => x.toLocaleString("en-US");

const lines: string[] = [
  "# Uncited claims report", "",
  `Generated ${today} by \`npm run check:claims\`. Do not edit by hand, and do not edit articles just to shorten this list.`, "",
  "## What this is", "",
  "A worklist for human reviewers. It lists every sentence (or table row) in the domain and subdomain articles that contains a **number**, a **date** or a **regulatory statement** and has no `[[ref-id]]` citation in the same sentence.", "",
  "It is a set of text heuristics (`lib/claims.ts`), not a fact checker:", "",
  "- A listed sentence is not known to be wrong. It is a sentence whose claim cannot be traced to a source from the text alone.",
  "- Citations are matched per sentence. A sentence supported by a citation in a neighbouring sentence is still listed.",
  "- *Number* ignores digits inside names (HbA1c, ICD-10, 21 CFR Part 11, ISO 13485, Phase 3). *Date* means a year or a month with a day or year. *Regulatory* means the sentence names a regulator or law, or uses words of legal effect (approved, cleared, required to, final rule, guidance…). Common words such as \"approved\" produce false positives.",
  "- Sentences in a `Practical example` section are hypothetical by design and are counted separately; they are listed with the tag *hypothetical*.", "",
  "## Totals", "",
  "| Measure | Count |", "|---|---|",
  `| Articles scanned | ${n(totals.articles)} |`,
  `| Sentences and table rows scanned | ${n(totals.sentences)} |`,
  `| Claim sentences that carry a citation | ${n(totals.citedClaims)} |`,
  `| **Claim sentences with no citation** (outside hypothetical examples) | **${n(totals.uncited)}** |`,
  `| … containing a number | ${n(totals.number)} |`,
  `| … containing a date | ${n(totals.date)} |`,
  `| … containing a regulatory statement | ${n(totals.regulatory)} |`,
  `| Uncited sentences inside hypothetical examples | ${n(totals.uncitedInHypotheticalExamples)} |`, "",
  "A sentence can fall into more than one kind, so the three kinds add up to more than the total.", "",
  "## By article", "",
  "| Id | Article | Uncited claims | Cited claims | Sentences |", "|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.title} | ${real(r).length} | ${r.cited} | ${r.units} |`), "",
  "## Sentences", "",
];
for (const r of rows) {
  if (!r.flagged.length) continue;
  lines.push(`### ${r.id} · ${r.title}`, "", `\`${r.file}\` · ${real(r).length} uncited claim${real(r).length === 1 ? "" : "s"}${r.flagged.length > real(r).length ? ` (+${r.flagged.length - real(r).length} in the hypothetical example)` : ""}`, "");
  let section = "";
  for (const f of r.flagged) {
    if (f.section !== section) { if (section) lines.push(""); section = f.section; lines.push(`**${section}**`, ""); }
    lines.push(`- [${f.kinds.join(", ")}${f.hypothetical ? ", *hypothetical*" : ""}] ${clip(f.text)}`);
  }
  lines.push("");
}
const outPath = path.join(process.cwd(), "reports/uncited-claims.md");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\n"));
console.log(`wrote reports/uncited-claims.md (${(fs.statSync(outPath).size / 1024).toFixed(0)} KB)`);
console.log(process.argv.includes("--json") ? JSON.stringify(totals) : totals);
