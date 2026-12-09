"use client";
import { useEffect, useMemo, useState } from "react";

export type FilterItem = { id: string; title: string; text: string; group: string; node: React.ReactNode };

/** Generic client-side filter (text + group) over server-rendered cards. State is mirrored to the URL. */
export default function FilterList({ items, groupLabel = "Group", placeholder = "Filter…", columns = 1, testId = "filter-list" }: { items: FilterItem[]; groupLabel?: string; placeholder?: string; columns?: 1 | 2 | 3; testId?: string }) {
  const [q, setQ] = useState("");
  const [g, setG] = useState("All");
  const groups = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.group)))], [items]);
  useEffect(() => { const p = new URLSearchParams(window.location.search); if (p.get("q")) setQ(p.get("q")!); const gg = p.get("group"); if (gg) setG(gg); }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
    if (g !== "All") url.searchParams.set("group", g); else url.searchParams.delete("group");
    window.history.replaceState(null, "", url);
  }, [q, g]);
  const needle = q.trim().toLowerCase();
  const shown = items.filter((i) => (g === "All" || i.group === g) && (!needle || i.title.toLowerCase().includes(needle) || i.text.toLowerCase().includes(needle)));
  const grid = columns === 3 ? "grid gap-3 md:grid-cols-2 xl:grid-cols-3" : columns === 2 ? "grid gap-3 md:grid-cols-2" : "space-y-4";
  return (
    <div data-testid={testId}>
      <div className="card mb-4 flex flex-wrap items-end gap-3 !p-3">
        <label className="flex flex-col gap-1 text-sm"><span className="label">Filter</span><input className="input w-64" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} data-testid={`${testId}-input`} /></label>
        <label className="flex flex-col gap-1 text-sm"><span className="label">{groupLabel}</span><select className="input max-w-xs" value={groups.includes(g) ? g : "All"} onChange={(e) => setG(e.target.value)}>{groups.map((x) => <option key={x}>{x}</option>)}</select></label>
        <p className="text-sm text-muted" aria-live="polite" data-testid={`${testId}-count`}>{shown.length} of {items.length}</p>
      </div>
      <div className={grid}>{shown.map((i) => <div key={i.id}>{i.node}</div>)}</div>
      {shown.length === 0 && <p className="text-sm text-muted">Nothing matches the current filter.</p>}
    </div>
  );
}
