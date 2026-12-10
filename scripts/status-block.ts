/**
 * The block of numbers embedded in docs/IMPLEMENTATION_STATUS.md. It is generated from the same data as
 * reports/content-completeness.md so the status document never restates a count by hand.
 * `npm run report` rewrites it; tests/unit/docs.test.ts fails if it is stale.
 */
import fs from "node:fs";
import path from "node:path";
import * as D from "../lib/data";
import { buildGraph } from "../lib/graph";
import { validate } from "./validate-content";
import { getReviewCoverage } from "../lib/review";

export const STATUS_DOC = "docs/IMPLEMENTATION_STATUS.md";
const START = "<!-- generated:counts:start (npm run report) -->";
const END = "<!-- generated:counts:end -->";
const n = (x: number) => x.toLocaleString("en-US");

export function buildStatusBlock(): string {
  const v = validate();
  const c = v.counts;
  const g = buildGraph();
  const ev = new Map<string, number>();
  for (const e of g.edges) ev.set(e.evidenceType, (ev.get(e.evidenceType) ?? 0) + 1);
  const tally = (xs: { verificationStatus: string }[]) => {
    const t = (s: string) => xs.filter((x) => x.verificationStatus === s).length;
    return `${n(t("verified"))} verified, ${n(t("url-resolved"))} URL-resolved, ${n(t("url-unreachable"))} unreachable, ${n(t("unverified"))} unverified`;
  };
  const rows: [string, string][] = [
    ["Validation", `${v.errors.length} errors, ${v.incomplete.length} incomplete`],
    ["Domain articles", `${c.domainArticles} articles, ${n(c.domainWords)} words (article body, front matter excluded)`],
    ["Subdomain articles", `${c.subdomainArticles} articles, ${n(c.subdomainWords)} words (article body, front matter excluded)`],
    ["Entities", `${c.technologies} technologies, ${c.standards} standards, ${c.regulations} regulations, ${c.stakeholders} stakeholder types, ${c.companies} organizations, ${c.dataSources} data sources, ${c.workflows} workflows, ${c.disciplines} disciplines`],
    ["Glossary", `${n(c.glossaryTerms)} terms`],
    ["Knowledge graph", `${n(g.nodes.length)} nodes, ${n(g.edges.length)} edges (${Array.from(ev).sort((a, b) => b[1] - a[1]).map(([k, x]) => `${k} ${n(x)}`).join(", ")})`],
    ["Human review", `${getReviewCoverage().totals.reviewed} of ${getReviewCoverage().totals.articles} articles reviewed by a person`],
    ["External identifiers", identifierCoverage().map((x) => `${x.type} ${x.scheme} ${x.have}/${x.total}`).join(", ")],
    ["References", `${n(c.references)}: ${tally(D.getReferences())}`],
    ["Organizations", `${n(c.companies)}: ${tally(D.getCompanies())}`],
    ["Data sources", `${n(c.dataSources)}: ${tally(D.getDataSources())}`],
  ];
  return [START, "| Measure | Value |", "|---|---|", ...rows.map(([k, x]) => `| ${k} | ${x} |`), END].join("\n");
}

export function readStatusBlock(): string | null {
  const text = fs.readFileSync(path.join(process.cwd(), STATUS_DOC), "utf8");
  const a = text.indexOf(START), b = text.indexOf(END);
  return a > -1 && b > a ? text.slice(a, b + END.length) : null;
}

export function writeStatusBlock(): void {
  const p = path.join(process.cwd(), STATUS_DOC);
  const text = fs.readFileSync(p, "utf8");
  const a = text.indexOf(START), b = text.indexOf(END);
  if (a < 0 || b < a) throw new Error(`${STATUS_DOC} has no generated counts block`);
  fs.writeFileSync(p, text.slice(0, a) + buildStatusBlock() + text.slice(b + END.length));
}

export type Coverage = { type: string; scheme: string; have: number; total: number };
/** How many entities of each type carry a confirmed external identifier. */
export function identifierCoverage(): Coverage[] {
  const rows: Coverage[] = [];
  const nodes = D.getCuratedGraph().nodes;
  const ofType = (t: string) => nodes.filter((x) => x.type === t);
  const add = (type: string, scheme: string, items: { externalIds?: Record<string, string | undefined> }[], key: string) =>
    rows.push({ type, scheme, have: items.filter((i) => i.externalIds?.[key]).length, total: items.length });
  add("Disease", "MONDO", ofType("Disease"), "mondo");
  add("Medication", "ChEMBL", ofType("Medication"), "chembl");
  add("Medication", "RxNorm", ofType("Medication"), "rxnorm");
  add("Gene", "HGNC", ofType("Gene"), "hgnc");
  add("Gene", "NCBI Gene", ofType("Gene"), "ncbiGene");
  add("Protein", "UniProtKB", ofType("Protein"), "uniprot");
  add("Organization", "Wikidata", D.getCompanies(), "wikidata");
  const stds = D.getStandards();
  add("Standard", "Official URI", stds, "uri");
  const bodies = new Map<string, boolean>();
  for (const s of stds) for (const m of s.maintainerOrganizations ?? []) bodies.set(m.name, bodies.get(m.name) || Boolean(m.wikidata));
  rows.push({ type: "Standards body", scheme: "Wikidata", have: [...bodies.values()].filter(Boolean).length, total: bodies.size });
  return rows;
}
