import type { Metadata } from "next";
import { getLayers } from "@/lib/data";
import { PageHeader } from "@/components/ui/primitives";
import SearchClient from "@/components/search/SearchClient";
import { SEARCH_KINDS } from "@/lib/search/docs";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <>
      <PageHeader eyebrow="Atlas" title="Search" lede="Full-text search across every domain, subdomain, technology, company, standard, regulation, stakeholder, workflow, data source and glossary term. Acronyms and common synonyms are expanded automatically; the search runs entirely in your browser." />
      <SearchClient kinds={[...SEARCH_KINDS]} layers={getLayers().map((l) => l.name)} />
    </>
  );
}
