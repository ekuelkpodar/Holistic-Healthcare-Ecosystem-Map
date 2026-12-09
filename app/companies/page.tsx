import type { Metadata } from "next";
import { getCompanies, getRegistry, getIdIndex } from "@/lib/data";
import { PageHeader, Section } from "@/components/ui/primitives";
import CompanyDirectory from "@/components/search/CompanyDirectory";
import StaticGraph from "@/components/graphs/StaticGraph";

export const metadata: Metadata = { title: "Company & Organization Directory" };

export default function CompaniesPage() {
  const cos = getCompanies();
  const idx = getIdIndex();
  const segments = getRegistry().companySegments;
  const rows = cos.map((c) => ({ id: c.id, slug: c.id.replace(/^co-/, ""), name: c.name, description: c.description, segments: c.segments, headquarters: c.headquarters, ownership: c.ownership, verificationStatus: c.verificationStatus, domainNames: c.domainIds.map((d) => idx.get(d)?.name ?? d) }));
  const verified = cos.filter((c) => c.verificationStatus === "verified").length;
  const resolved = cos.filter((c) => c.verificationStatus === "url-resolved").length;
  // Segment relationship diagram: two segments are linked when at least one organization operates in both.
  const pair = new Map<string, string[]>();
  for (const c of cos) for (let i = 0; i < c.segments.length; i++) for (let j = i + 1; j < c.segments.length; j++) {
    const k = [c.segments[i], c.segments[j]].sort().join("|"); pair.set(k, [...(pair.get(k) ?? []), c.name]);
  }
  const segNodes = segments.map((s) => ({ id: s, label: `${s} (${cos.filter((c) => c.segments.includes(s)).length})`, group: "Industry segment", href: `/companies?segment=${encodeURIComponent(s)}` }));
  const segEdges = [...pair.entries()].map(([k, names]) => { const [a, b] = k.split("|"); return { source: a, target: b, label: "SHARES_ORGANIZATIONS", description: names.slice(0, 8).join(", ") + (names.length > 8 ? ` and ${names.length - 8} more` : "") }; });
  return (
    <>
      <PageHeader eyebrow="Industry" title="Company & Organization Directory"
        lede={`${cos.length} representative organizations across ${segments.length} industry segments. Entries describe what an organization does — never revenue, funding, valuation, customer counts or market share.`} />
      <p className="notice mb-4" role="note">Representative examples, not endorsements or rankings. Corporate facts change quickly: {verified} entries were checked against web sources on their “last verified” date, {resolved} have an automatically resolved website URL, and the rest are AI-drafted and unverified. Always confirm against the organization’s own site.</p>
      <CompanyDirectory companies={rows} segments={segments} />
      <Section title="How industry segments relate" id="segments" description="Segments are linked when at least one listed organization operates in both — a view of how healthcare businesses span categories.">
        <StaticGraph nodes={segNodes} edges={segEdges} layout="circle" height={600} testId="segment-graph" />
      </Section>
    </>
  );
}
