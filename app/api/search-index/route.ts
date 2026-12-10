import { buildSearchDocs } from "@/lib/search/docs";

export const dynamic = "force-static";

/** Static search corpus, generated at build time from canonical content. Indexed in the browser with MiniSearch. */
export function GET() {
  return Response.json({ generatedFrom: "canonical /data and /content", docs: buildSearchDocs() }, { headers: { "Cache-Control": "public, max-age=3600" } });
}
