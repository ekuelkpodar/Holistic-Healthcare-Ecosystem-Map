"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export type GTerm = { id: string; term: string; abbreviation: string | null; definition: string; category: string; domains: { name: string; href: string }[]; related: { id: string; term: string }[] };

export default function GlossaryBrowser({ terms }: { terms: GTerm[] }) {
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState("All");
  const [cat, setCat] = useState("All");
  useEffect(() => { const p = new URLSearchParams(window.location.search); if (p.get("q")) setQ(p.get("q")!); }, []);
  const cats = useMemo(() => ["All", ...Array.from(new Set(terms.map((t) => t.category))).sort()], [terms]);
  const first = (t: GTerm) => { const c = t.term[0].toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; };
  const letters = useMemo(() => ["All", ...Array.from(new Set(terms.map(first))).sort()], [terms]);
  const needle = q.trim().toLowerCase();
  const shown = terms.filter((t) => (letter === "All" || first(t) === letter) && (cat === "All" || t.category === cat)
    && (!needle || t.term.toLowerCase().includes(needle) || (t.abbreviation ?? "").toLowerCase().includes(needle) || t.definition.toLowerCase().includes(needle)));
  const limited = shown.slice(0, 250);
  return (
    <div data-testid="glossary">
      <div className="card mb-4 !p-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1 text-sm"><span className="label">Search terms and definitions</span><input className="input w-72" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. prior authorization, FHIR, biomarker" data-testid="glossary-search" /></label>
          <label className="flex flex-col gap-1 text-sm"><span className="label">Category</span><select className="input max-w-xs" value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
          <p className="text-sm text-muted" aria-live="polite" data-testid="glossary-count">{shown.length} of {terms.length} terms</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1" role="group" aria-label="Filter by first letter">
          {letters.map((l) => <button key={l} type="button" className="btn !px-2 !py-0.5" aria-pressed={letter === l} onClick={() => setLetter(l)}>{l}</button>)}
        </div>
      </div>
      <dl className="grid gap-3 md:grid-cols-2">
        {limited.map((t) => (
          <div key={t.id} id={t.id} className="card !p-4" data-testid="glossary-term">
            <dt className="font-semibold">{t.term}{t.abbreviation ? <span className="ml-2 font-mono text-xs text-muted">{t.abbreviation}</span> : null}</dt>
            <dd className="mt-1 text-sm">{t.definition}</dd>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {t.domains.slice(0, 4).map((d) => <Link key={d.href} href={d.href} className="chip">{d.name}</Link>)}
              {t.related.slice(0, 4).map((r) => <button key={r.id} type="button" className="chip" onClick={() => { setQ(r.term); setLetter("All"); setCat("All"); }}>see: {r.term}</button>)}
            </dd>
          </div>
        ))}
      </dl>
      {shown.length > limited.length && <p className="mt-3 text-sm text-muted">Showing the first {limited.length} matches — narrow the search or pick a letter to see the rest.</p>}
    </div>
  );
}
