import MiniSearch from "minisearch";
import type { SearchDoc } from "./docs";
import { expandQuery } from "./synonyms";

export type Hit = SearchDoc & { score: number; terms: string[] };

export function createIndex(docs: SearchDoc[]) {
  const ms = new MiniSearch<SearchDoc>({
    fields: ["title", "tags", "summary", "body"],
    storeFields: ["id", "title", "kind", "href", "summary", "layer", "domain"],
    searchOptions: { boost: { title: 5, tags: 2.5, summary: 2 }, prefix: (t) => t.length > 2, fuzzy: (t) => (t.length > 5 ? 0.2 : false), combineWith: "AND" },
  });
  ms.addAll(docs);
  return ms;
}

/** Search with acronym/synonym expansion. Exact-title matches are boosted; expanded matches are down-weighted. */
export function runSearch(ms: MiniSearch<SearchDoc>, q: string, filter?: (d: SearchDoc) => boolean): { hits: Hit[]; applied: string[] } {
  const query = q.trim();
  if (!query) return { hits: [], applied: [] };
  const { expanded, applied } = expandQuery(query);
  const merged = new Map<string, Hit>();
  const add = (text: string, weight: number, primary: boolean) => {
    let res = ms.search(text, { filter: filter as never });
    if (res.length === 0) res = ms.search(text, { combineWith: "OR", filter: filter as never });
    for (const r of res) {
      const d = r as unknown as Hit;
      let score = r.score * weight;
      if (d.title.toLowerCase() === text.toLowerCase()) score *= 4;
      else if (primary && d.title.toLowerCase().startsWith(text.toLowerCase())) score *= 1.6;
      else if (primary && hasPhrase(d.title, text)) score *= 2.2;
      if (d.kind === "Glossary") score *= 0.5;
      if (d.kind === "Domain") score *= 1.25;
      const prev = merged.get(d.id);
      if (!prev || prev.score < score) merged.set(d.id, { ...d, score, terms: Array.from(new Set([...(prev?.terms ?? []), ...r.terms])) });
    }
  };
  add(query, 1, true);
  for (const e of expanded) add(e, 0.3, false);
  return { hits: Array.from(merged.values()).sort((a, b) => b.score - a.score), applied };
}

/** True when `phrase` appears in `title` as whole words (so "FHIR" matches "HL7 FHIR" but not "FHIRPath"). */
function hasPhrase(title: string, phrase: string): boolean {
  const t = ` ${title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  const p = phrase.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return p.length > 0 && t.includes(` ${p} `);
}
