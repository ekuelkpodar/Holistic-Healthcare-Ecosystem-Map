import type { Metadata } from "next";
import { getGlossary, getIdIndex } from "@/lib/data";
import { PageHeader } from "@/components/ui/primitives";
import GlossaryBrowser from "@/components/search/GlossaryBrowser";

export const metadata: Metadata = { title: "Glossary" };

export default function GlossaryPage() {
  const g = getGlossary();
  const idx = getIdIndex();
  const byId = new Map(g.map((t) => [t.id, t]));
  const terms = g.map((t) => ({
    id: t.id, term: t.term, abbreviation: t.abbreviation, definition: t.definition, category: t.category,
    domains: t.domainIds.map((d) => idx.get(d)).filter((x) => x !== undefined).map((x) => ({ name: x.name, href: x.href })),
    related: t.relatedTermIds.map((r) => byId.get(r)).filter((x) => x !== undefined).map((x) => ({ id: x.id, term: x.term })),
  }));
  return (
    <>
      <PageHeader eyebrow="Learn" title="Glossary"
        lede={`${g.length} healthcare and health-technology terms. Entries come from the key terms defined in domain and subdomain articles plus a curated set of cross-cutting vocabulary; each links back to the domains where it is used.`} />
      <GlossaryBrowser terms={terms} />
    </>
  );
}
