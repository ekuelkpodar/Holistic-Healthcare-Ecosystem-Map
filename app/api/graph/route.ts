import { buildGraph } from "@/lib/graph";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildGraph());
}
