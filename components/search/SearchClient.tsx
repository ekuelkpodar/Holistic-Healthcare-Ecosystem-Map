"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type MiniSearch from "minisearch";
import type { SearchDoc } from "@/lib/search/docs";
import { createIndex, runSearch } from "@/lib/search/engine";

const SUGGESTIONS = ["FHIR", "prior authorization", "EHR", "drug discovery", "sepsis prediction", "knowledge graph", "PBM", "digital twin", "claims", "medical imaging"];

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  const t = terms.filter((x) => x.length > 1).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (t.length === 0) return <>{text}</>;
  const parts = text.split(new RegExp(`(${t.join("|")})`, "gi"));
  return <>{parts.map((p, i) => (i % 2 === 1 ? <mark key={i} className="rounded bg-accent-soft px-0.5 text-fg">{p}</mark> : <span key={i}>{p}</span>))}</>;
}

export default function SearchClient({ kinds, layers }: { kinds: string[]; layers: string[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("All");
  const [layer, setLayer] = useState("All");
  const [index, setIndex] = useState<MiniSearch<SearchDoc> | null>(null);
  /** none: nothing downloaded yet · lite: titles, tags and summaries · full: article text too */
  const [stage, setStage] = useState<"none" | "lite" | "full">("none");
  const [error, setError] = useState<string | null>(null);
  const [titles, setTitles] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setQ(p.get("q") ?? ""); if (p.get("type")) setKind(p.get("type")!); if (p.get("layer")) setLayer(p.get("layer")!);
    inputRef.current?.focus();
  }, []);
  // The corpus is not part of first paint. It is fetched the first time there is a query: the small
  // title-and-summary index first, so results appear quickly, then the full text in the background.
  const wanted = q.trim().length > 0;
  useEffect(() => {
    if (!wanted || started.current) return;
    started.current = true;
    const load = (url: string) => fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<{ docs: SearchDoc[] }>; });
    load("/api/search-index/lite")
      .then((j) => { setIndex(createIndex(j.docs)); setStage((s) => (s === "full" ? s : "lite")); setTitles(j.docs.filter((d) => d.kind !== "Glossary").map((d) => d.title)); return load("/api/search-index"); })
      .then((j) => { setIndex(createIndex(j.docs)); setStage("full"); })
      .catch(() => { started.current = false; setError("The search index could not be loaded. Reload the page to try again."); });
  }, [wanted]);
  useEffect(() => {
    const url = new URL(window.location.href);
    const set = (k: string, v: string, def: string) => { if (v && v !== def) url.searchParams.set(k, v); else url.searchParams.delete(k); };
    set("q", q, ""); set("type", kind, "All"); set("layer", layer, "All");
    window.history.replaceState(null, "", url);
  }, [q, kind, layer]);

  const { hits, applied } = useMemo(() => (index ? runSearch(index, q, (d) => (layer === "All" || d.layer === layer)) : { hits: [], applied: [] }), [index, q, layer]);
  const counts = useMemo(() => { const m = new Map<string, number>(); for (const h of hits) m.set(h.kind, (m.get(h.kind) ?? 0) + 1); return m; }, [hits]);
  const shown = hits.filter((h) => kind === "All" || h.kind === kind);
  const complete = useMemo(() => { const n = q.trim().toLowerCase(); return n.length < 2 ? [] : titles.filter((t) => t.toLowerCase().startsWith(n) && t.toLowerCase() !== n).slice(0, 6); }, [q, titles]);

  return (
    <div data-testid="search" data-stage={stage}>
      <form role="search" aria-label="Search the Atlas" onSubmit={(e) => e.preventDefault()} className="card !p-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1 text-sm"><span className="label">Search the Atlas</span>
            <input ref={inputRef} className="input w-full" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Domains, technologies, companies, standards, regulations, terms…" data-testid="search-input" autoComplete="off" /></label>
          <label className="flex min-w-0 max-w-full flex-col gap-1 text-sm"><span className="label">Taxonomy layer</span>
            <select className="input w-full max-w-full" value={layer} onChange={(e) => setLayer(e.target.value)} data-testid="search-layer"><option>All</option>{layers.map((l) => <option key={l}>{l}</option>)}</select></label>
        </div>
        {complete.length > 0 && <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm"><span className="label">Complete</span>{complete.map((s) => <button key={s} type="button" className="chip" onClick={() => setQ(s)}>{s}</button>)}</p>}
        {!q.trim() && <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm"><span className="label">Try</span>{SUGGESTIONS.map((s) => <button key={s} type="button" className="chip" onClick={() => setQ(s)} data-testid="search-suggestion">{s}</button>)}</p>}
      </form>
      {error && <p className="notice mt-3" role="alert">{error}</p>}
      {wanted && !index && !error && <p className="mt-3 text-sm text-muted" role="status">Loading search index…</p>}
      {index && wanted && stage === "lite" && <p className="mt-3 text-sm text-muted" role="status" data-testid="search-stage">Showing matches in titles and summaries; loading full article text…</p>}
      {index && q.trim() && (
        <>
          <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by content type">
            <button type="button" className="btn !py-1" aria-pressed={kind === "All"} onClick={() => setKind("All")}>All ({hits.length})</button>
            {kinds.filter((k) => counts.has(k)).map((k) => <button key={k} type="button" className="btn !py-1" aria-pressed={kind === k} onClick={() => setKind(k)} data-testid={`search-kind-${k.replace(/\s+/g, "-").toLowerCase()}`}>{k} ({counts.get(k)})</button>)}
          </div>
          <p className="mt-3 text-sm text-muted" aria-live="polite" data-testid="search-count">{shown.length} result{shown.length === 1 ? "" : "s"} for “{q.trim()}”{applied.length > 0 ? <> · also searched: {applied.slice(0, 4).join(", ")}</> : null}</p>
          <ol className="mt-3 space-y-2">
            {shown.slice(0, 60).map((h) => (
              <li key={h.id} className="card !p-3" data-testid="search-result">
                <div className="flex flex-wrap items-baseline gap-2"><span className="chip">{h.kind}</span>
                  <Link className="font-semibold hover:underline" href={h.href}><Highlight text={h.title} terms={h.terms} /></Link>
                  {h.domain && h.kind !== "Domain" && <span className="text-xs text-muted">{h.domain}</span>}</div>
                <p className="mt-1 text-sm text-muted"><Highlight text={h.summary.length > 240 ? `${h.summary.slice(0, 240)}…` : h.summary} terms={h.terms} /></p>
              </li>
            ))}
          </ol>
          {shown.length > 60 && <p className="mt-3 text-sm text-muted">Showing the top 60 results. Add a word or pick a content type to narrow the search.</p>}
          {shown.length === 0 && <p className="mt-3 text-sm">No results. Try a broader term, check spelling, or browse the <Link className="link" href="/domains">domain encyclopedia</Link> or <Link className="link" href="/glossary">glossary</Link>.</p>}
        </>
      )}
    </div>
  );
}
