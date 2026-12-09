import { buildGraph, toTurtle } from "@/lib/graph";

export const dynamic = "force-static";

export function GET() {
  return new Response(toTurtle(buildGraph()), { headers: { "Content-Type": "text/turtle; charset=utf-8" } });
}
