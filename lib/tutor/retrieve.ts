import { buildSearchDocs, type SearchDoc } from "@/lib/search/docs";
import { createIndex, runSearch } from "@/lib/search/engine";
import { escapeExcerpt } from "./policy";

export type Source = { n: number; title: string; kind: string; href: string; excerpt: string };
let cache: { index: ReturnType<typeof createIndex>; byId: Map<string, SearchDoc> } | null = null;

/** Retrieve the top Atlas passages for a question. Local only: no network, no external database. */
export function retrieve(question: string, k = 6): Source[] {
  if (!cache) { const docs = buildSearchDocs(); cache = { index: createIndex(docs), byId: new Map(docs.map((d) => [d.id, d])) }; }
  const { hits } = runSearch(cache.index, question);
  return hits.slice(0, k).map((h, i) => {
    const d = cache!.byId.get(h.id)!;
    return { n: i + 1, title: d.title, kind: d.kind, href: d.href, excerpt: `${d.summary} ${d.body}`.slice(0, 1800) };
  });
}

export function formatContext(sources: Source[]): string {
  return sources.map((s) => `<atlas_excerpt n="${s.n}" kind="${escapeExcerpt(s.kind)}" title="${escapeExcerpt(s.title).replace(/"/g, "'")}">\n${escapeExcerpt(s.excerpt)}\n</atlas_excerpt>`).join("\n\n");
}
