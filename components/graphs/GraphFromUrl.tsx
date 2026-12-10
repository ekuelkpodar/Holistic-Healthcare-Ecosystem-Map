"use client";
import { useEffect, useState } from "react";
import GraphExplorer from "./GraphExplorer";

/** Reads ?focus=<node id> on the client so the page itself stays statically generated and deep-linkable. */
export default function GraphFromUrl({ mode, totals }: { mode: "ecosystem" | "knowledge"; totals?: { nodes: number; edges: number } }) {
  const [focus, setFocus] = useState<string | null | undefined>(undefined);
  useEffect(() => { setFocus(new URLSearchParams(window.location.search).get("focus")); }, []);
  if (focus === undefined) return <p className="text-sm text-muted" role="status">Loading graph…</p>;
  return <GraphExplorer mode={mode} initialFocus={focus ?? undefined} totals={totals} />;
}
