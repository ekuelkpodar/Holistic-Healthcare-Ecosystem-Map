import { buildSearchDocs } from "@/lib/search/docs";

export const dynamic = "force-static";

/**
 * First-stage search corpus: every document's title, tags and summary, without article body text.
 * The search page loads this when the reader starts a search and answers from it at once; the full-text
 * corpus (/api/search-index) follows in the background.
 */
export function GET() {
  return Response.json({ generatedFrom: "canonical /data and /content", stage: "lite", docs: buildSearchDocs().map((d) => ({ ...d, body: "" })) }, { headers: { "Cache-Control": "public, max-age=3600" } });
}
