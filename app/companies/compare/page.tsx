import type { Metadata } from "next";
import { getCompanies, getIdIndex } from "@/lib/data";
import { PageHeader } from "@/components/ui/primitives";
import CompanyCompare from "@/components/search/CompanyCompare";

export const metadata: Metadata = { title: "Compare organizations" };

export default function ComparePage() {
  const idx = getIdIndex();
  const rows = getCompanies().map((c) => ({
    id: c.id, slug: c.id.replace(/^co-/, ""), name: c.name, website: c.website, description: c.description, headquarters: c.headquarters, ownership: c.ownership, parentOrTicker: c.parentOrTicker,
    segments: c.segments, products: c.products, targetCustomers: c.targetCustomers, domains: c.domainIds.map((d) => idx.get(d)?.name ?? d), technologies: c.technologies,
    verification: c.verificationStatus === "verified" ? `Verified ${c.lastVerified}` : c.verificationStatus === "url-resolved" ? "Website URL resolved (automated)" : "Unverified (AI-drafted)", notes: c.notes,
  }));
  return (
    <>
      <PageHeader eyebrow="Company Directory" title="Compare organizations" lede="Side-by-side qualitative comparison of up to four organizations. The comparison is shareable via the URL." />
      <CompanyCompare companies={rows} />
    </>
  );
}
