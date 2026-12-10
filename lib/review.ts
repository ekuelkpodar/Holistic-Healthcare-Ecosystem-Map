/** Review coverage, computed from the data so no page or report restates it by hand. */
import * as D from "./data";
import { freshness } from "./freshness";

export const REVIEW_STATUSES = ["ai-drafted-unreviewed", "editor-reviewed", "expert-reviewed"] as const;
export type ReviewStatusName = (typeof REVIEW_STATUSES)[number];
export type ReviewRow = { label: string; total: number; counts: Record<ReviewStatusName, number>; lastReviewedAt?: string | null };

const empty = (): Record<ReviewStatusName, number> => ({ "ai-drafted-unreviewed": 0, "editor-reviewed": 0, "expert-reviewed": 0 });
const norm = (s: string | undefined): ReviewStatusName => ((REVIEW_STATUSES as readonly string[]).includes(s ?? "") ? (s as ReviewStatusName) : "ai-drafted-unreviewed");

export function getReviewCoverage(now: Date = new Date()) {
  const domains = D.getDomains();
  const domainRow: ReviewRow = { label: "Domain articles", total: 0, counts: empty() };
  const subRow: ReviewRow = { label: "Subdomain articles", total: 0, counts: empty() };
  const byLayer: ReviewRow[] = D.getLayers().map((l) => ({ label: `Layer ${l.roman} · ${l.name}`, total: 0, counts: empty() }));
  const layerIndex = new Map(D.getLayers().map((l, i) => [l.id, i]));
  for (const d of domains) {
    const layer = byLayer[layerIndex.get(d.layerId)!];
    const meta = D.getDomainMeta(d);
    if (D.getDomainArticle(d)) { const s = norm(meta?.reviewStatus); domainRow.total++; domainRow.counts[s]++; layer.total++; layer.counts[s]++; }
    for (const sub of d.subdomains) {
      const a = D.getSubdomainArticle(d, sub);
      if (!a) continue;
      const s = norm(a.frontmatter.reviewStatus);
      subRow.total++; subRow.counts[s]++; layer.total++; layer.counts[s]++;
    }
  }
  // Collections whose schema has no per-entry review field: nothing here has been through human review.
  const untracked: { label: string; total: number }[] = [
    { label: "Technology entries", total: D.getTechnologies().length },
    { label: "Standard entries", total: D.getStandards().length },
    { label: "Regulation entries", total: D.getRegulations().length },
    { label: "Stakeholder entries", total: D.getStakeholders().length },
    { label: "Organization profiles", total: D.getCompanies().length },
    { label: "Workflows", total: D.getWorkflows().length },
    { label: "Economics topics", total: D.getEconomics().topics.length },
    { label: "Learning paths", total: D.getLearningPaths().length },
    { label: "Glossary terms", total: D.getGlossary().length },
  ];
  const regs = D.getRegulations();
  const regulationChecks = { total: regs.length, fresh: 0, stale: 0, never: 0 };
  for (const r of regs) regulationChecks[freshness(r.lastChecked, now).state]++;
  const articles = domainRow.total + subRow.total;
  const reviewed = articles - domainRow.counts["ai-drafted-unreviewed"] - subRow.counts["ai-drafted-unreviewed"];
  return { articles: [domainRow, subRow], byLayer, untracked, regulationChecks, totals: { articles, reviewed } };
}
