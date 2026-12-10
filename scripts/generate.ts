/**
 * Derived artefacts and reports, all generated from canonical /data and /content.
 *   npx tsx scripts/generate.ts search   -> generated/search-index.json
 *   npx tsx scripts/generate.ts graph    -> generated/graph-nodes.json, graph-edges.json, knowledge-graph.ttl
 *   npx tsx scripts/generate.ts report   -> reports/content-completeness.md, reports/source-verification.md,
 *                                           and the generated counts block in docs/IMPLEMENTATION_STATUS.md
 * (The running app derives the same data at build time; these files are for inspection and reuse.)
 */
import fs from "node:fs";
import path from "node:path";
import * as D from "../lib/data";
import { buildGraph, toTurtle, evidenceCounts } from "../lib/graph";
import { identifierCoverage } from "./status-block";
import { getReviewCoverage, REVIEW_STATUSES } from "../lib/review";
import { STALE_AFTER_DAYS, freshness } from "../lib/freshness";
import { buildSearchDocs } from "../lib/search/docs";
import { validate } from "./validate-content";
import { STATUS_DOC, writeStatusBlock } from "./status-block";

const out = (rel: string, body: string) => { const p = path.join(process.cwd(), rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); console.log(`wrote ${rel} (${(body.length / 1024).toFixed(0)} KB)`); };
const today = new Date().toISOString().slice(0, 10);

function search() { const docs = buildSearchDocs(); out("generated/search-index.json", JSON.stringify({ docs })); console.log(`${docs.length} search documents`); }

function graph() {
  const g = buildGraph();
  out("generated/graph-nodes.json", JSON.stringify(g.nodes, null, 1));
  out("generated/graph-edges.json", JSON.stringify(g.edges, null, 1));
  out("generated/knowledge-graph.ttl", toTurtle(g));
  console.log(`${g.nodes.length} nodes, ${g.edges.length} edges`);
}

function tally<T>(items: T[], key: (t: T) => string) { const m = new Map<string, number>(); for (const i of items) m.set(key(i), (m.get(key(i)) ?? 0) + 1); return m; }
const STATUSES = ["verified", "url-resolved", "url-unreachable", "unverified"];
const TIER_MEANING: Record<string, string> = {
  factual: "Carries at least one reference that supports the relationship",
  curated: "Hand-written, textbook-level statement; no source attached",
  structural: "Membership in the Atlas's own taxonomy",
  inferred: "Derived mechanically from AI-drafted entity metadata",
  conceptual: "Editorial related-to links and teaching-model flows",
  synthetic: "Involves an invented example entity",
};

function report() {
  const v = validate();
  const domains = D.getDomains();
  const rows: string[] = [];
  let dShort = 0, sShort = 0;
  for (const d of domains) {
    const a = D.getDomainArticle(d); const meta = D.getDomainMeta(d);
    const subs = d.subdomains.map((s) => D.getSubdomainArticle(d, s));
    const sw = subs.map((s) => s?.wordCount ?? 0);
    if ((a?.wordCount ?? 0) < 1000) dShort++;
    sShort += sw.filter((w) => w < 400).length;
    rows.push(`| ${d.id} | ${d.name} | ${a ? a.wordCount : "MISSING"} | ${subs.filter(Boolean).length}/5 | ${Math.min(...sw)}–${Math.max(...sw)} | ${meta?.knowledgeChecks.length ?? 0} | ${meta?.keyTerms.length ?? 0} | ${meta?.reviewStatus ?? "—"} |`);
  }
  const g = buildGraph();
  const ev = tally(g.edges, (e) => e.evidenceType);
  out("reports/content-completeness.md", `# Content completeness report

Generated ${today} by \`npm run report\`. Do not edit by hand.

## Validation

- Errors: **${v.errors.length}**
- Incomplete items: **${v.incomplete.length}**
${[...v.errors.map((e) => `- ERROR ${e}`), ...v.incomplete.map((e) => `- INCOMPLETE ${e}`)].join("\n")}

## Counts

| Item | Count |
|---|---|
${Object.entries(v.counts).map(([k, n]) => `| ${k} | ${n} |`).join("\n")}
| knowledgeGraphNodes (derived) | ${g.nodes.length} |
| knowledgeGraphEdges (derived) | ${g.edges.length} |

Knowledge-graph edges by evidence type: ${Array.from(ev).map(([k, n]) => `${k} ${n}`).join(", ")}.

## Articles per domain

Target lengths: domain article 1,000–2,000 words; subdomain article 400–800 words. Domain articles under 1,000 words: **${dShort}**. Subdomain articles under 400 words: **${sShort}**. Many articles exceed the upper target; none were trimmed.

| Id | Domain | Domain words | Subdomain articles | Subdomain words (min–max) | Knowledge checks | Key terms | Review status |
|---|---|---|---|---|---|---|---|
${rows.join("\n")}
`);

  const refs = D.getReferences();
  const dir = path.join(process.cwd(), "data/references");
  const perFile = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => {
    const list = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as { verificationStatus: string }[];
    const t = tally(list, (r) => r.verificationStatus);
    return `| ${f} | ${list.length} | ${STATUSES.map((s) => t.get(s) ?? 0).join(" | ")} |`;
  });
  const rt = tally(refs, (r) => r.verificationStatus);
  const ct = tally(D.getCompanies(), (c) => c.verificationStatus);
  const dt = tally(D.getDataSources(), (c) => c.verificationStatus);
  const line = (name: string, total: number, t: Map<string, number>) => `| ${name} | ${total} | ${STATUSES.map((s) => t.get(s) ?? 0).join(" | ")} |`;
  const reviewed = domains.filter((d) => (D.getDomainMeta(d)?.reviewStatus ?? "ai-drafted-unreviewed") !== "ai-drafted-unreviewed").length;
  out("reports/source-verification.md", `# Source verification report

Generated ${today} by \`npm run report\`. Do not edit by hand.

## What the statuses mean

- **verified** — bibliographic details confirmed against a primary record (PubMed, Crossref, arXiv, publisher or agency page) during drafting. Full texts were generally not re-read; claims attributed to a source still need human checking.
- **url-resolved** — the URL answered an automated request successfully. Content not reviewed.
- **url-unreachable** — an automated request failed, timed out or was blocked (many government sites block bots). The link may work in a browser.
- **unverified** — not checked.

## Summary

| Collection | Total | verified | url-resolved | url-unreachable | unverified |
|---|---|---|---|---|---|
${line("References", refs.length, rt)}
${line("Organizations", D.getCompanies().length, ct)}
${line("Data sources", D.getDataSources().length, dt)}

## References by file

| File | Total | verified | url-resolved | url-unreachable | unverified |
|---|---|---|---|---|---|
${perFile.join("\n")}

## Human review

- Domains with editor or expert review: **${reviewed} of ${domains.length}**. All other content is \`ai-drafted-unreviewed\`.
- No article, regulation entry or organization profile has been reviewed by a subject-matter expert.
`);
  const idx = D.getIdIndex();
  const label = (id: string) => g.nodes.find((n) => n.id === id)?.label ?? idx.get(id)?.name ?? id;
  const curatedEdges = D.getCuratedGraph().edges;
  const row = (e: (typeof curatedEdges)[number]) => `| ${label(e.sourceNodeId)} | ${e.relationshipType} | ${label(e.targetNodeId)} | ${(e.referenceIds ?? []).join(", ") || "—"} |`;
  out("reports/graph-evidence.md", `# Knowledge graph evidence report

Generated ${today} by \`npm run report\`. Do not edit by hand.

## Edges by evidence tier

| Tier | Edges | Shown by default | Meaning |
|---|---|---|---|
${evidenceCounts(g).map(([t, n]) => `| ${t} | ${n} | ${["factual", "curated", "structural"].includes(t) ? "yes" : "opt-in"} | ${TIER_MEANING[t]} |`).join("\n")}

The validator rejects any \`factual\` edge without a \`ref-\` source.

## External identifier coverage

An identifier is recorded only when the record was looked up in the registry and matched (method in \`docs/ONTOLOGY.md\`). Empty means "not confirmed", not "does not exist".

| Entity type | Identifier | With identifier | Total | Coverage |
|---|---|---|---|---|
${identifierCoverage().map((c) => `| ${c.type} | ${c.scheme} | ${c.have} | ${c.total} | ${c.total ? Math.round((100 * c.have) / c.total) : 0}% |`).join("\n")}

## Cited edges (factual)

| Source | Relationship | Target | References |
|---|---|---|---|
${curatedEdges.filter((e) => e.evidenceType === "factual").map(row).join("\n")}

## Curated edges with no source attached

These are hand-written, textbook-level statements. They were labelled \`factual\` in the first build and were downgraded because no source had been confirmed for them. Attaching a confirmed reference promotes an edge back to \`factual\`.

| Source | Relationship | Target | References |
|---|---|---|---|
${curatedEdges.filter((e) => e.evidenceType === "curated").map(row).join("\n")}
`);
  const rc = getReviewCoverage();
  const rrow = (r: { label: string; total: number; counts: Record<string, number> }) => `| ${r.label} | ${r.total} | ${REVIEW_STATUSES.map((st) => r.counts[st]).join(" | ")} |`;
  out("reports/review-coverage.md", `# Review coverage report

Generated ${today} by \`npm run report\`. Do not edit by hand.

**${rc.totals.reviewed} of ${rc.totals.articles} articles have been reviewed by a person.**

## Articles by review status

| Content | Total | ${REVIEW_STATUSES.join(" | ")} |
|---|---|---|---|---|
${[...rc.articles, ...rc.byLayer].map(rrow).join("\n")}

## Entries without a per-entry review field

None of these has been through human review.

| Collection | Entries |
|---|---|
${rc.untracked.map((u) => `| ${u.label} | ${u.total} |`).join("\n")}

## Regulation entries: last checked against the primary source

Checked within ${STALE_AFTER_DAYS} days of ${today}: **${rc.regulationChecks.fresh}** · older: **${rc.regulationChecks.stale}** · never: **${rc.regulationChecks.never}** (of ${rc.regulationChecks.total}).

| Entry | Last checked | State | What the check covered |
|---|---|---|---|
${D.getRegulations().map((r) => `| ${r.name} | ${r.lastChecked ?? "never"} | ${freshness(r.lastChecked).state} | ${r.lastCheckedNote ?? "—"} |`).join("\n")}
`);
  writeStatusBlock();
  console.log(`updated generated counts in ${STATUS_DOC}`);
}

const cmd = process.argv[2];
if (cmd === "search") search(); else if (cmd === "graph") graph(); else if (cmd === "report") report();
else if (cmd === "all") { search(); graph(); report(); }
else { console.error("usage: generate.ts search|graph|report|all"); process.exit(1); }
