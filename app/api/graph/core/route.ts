import { buildGraph } from "@/lib/graph";
import { DEFAULT_EVIDENCE_TIERS } from "@/lib/schemas";

export const dynamic = "force-static";

/** Every node plus the edges in the default evidence tiers (cited, curated, Atlas structure). */
export function GET() {
  const g = buildGraph();
  return Response.json({ nodes: g.nodes, edges: g.edges.filter((e) => DEFAULT_EVIDENCE_TIERS.includes(e.evidenceType)) });
}
