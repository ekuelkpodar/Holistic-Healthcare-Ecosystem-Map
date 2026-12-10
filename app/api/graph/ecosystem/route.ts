import { buildGraph, ecosystemSkeleton } from "@/lib/graph";

export const dynamic = "force-static";

/** Taxonomy skeleton only: enough to paint the ecosystem map before anything else is requested. */
export function GET() {
  return Response.json(ecosystemSkeleton(buildGraph()));
}
