"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export type CompanyRow = { id: string; slug: string; name: string; description: string; segments: string[]; headquarters: string | null; ownership: string | null; verificationStatus: string; domainNames: string[] };

export default function CompanyDirectory({ companies, segments }: { companies: CompanyRow[]; segments: string[] }) {
  const [q, setQ] = useState("");
  const [seg, setSeg] = useState("All");
  const [own, setOwn] = useState("All");
  const [picked, setPicked] = useState<string[]>([]);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("segment")) setSeg(p.get("segment")!);
    if (p.get("q")) setQ(p.get("q")!);
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (seg === "All") url.searchParams.delete("segment"); else url.searchParams.set("segment", seg);
    if (!q) url.searchParams.delete("q"); else url.searchParams.set("q", q);
    window.history.replaceState(null, "", url);
  }, [seg, q]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return companies.filter((c) => (seg === "All" || c.segments.includes(seg)) && (own === "All" || c.ownership === own)
      && (!needle || c.name.toLowerCase().includes(needle) || c.description.toLowerCase().includes(needle) || c.domainNames.some((d) => d.toLowerCase().includes(needle))));
  }, [companies, q, seg, own]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 4 ? [...p, id] : p));
  return (
    <div data-testid="company-directory">
      <div className="card mb-4 flex flex-wrap items-end gap-3 !p-3">
        <label className="flex flex-col gap-1 text-sm"><span className="label">Search</span><input className="input w-64" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, description or domain" data-testid="company-search" /></label>
        <label className="flex flex-col gap-1 text-sm"><span className="label">Segment</span>
          <select className="input" value={seg} onChange={(e) => setSeg(e.target.value)} data-testid="company-segment"><option>All</option>{segments.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="flex flex-col gap-1 text-sm"><span className="label">Ownership</span>
          <select className="input" value={own} onChange={(e) => setOwn(e.target.value)}><option>All</option>{["public", "private", "subsidiary", "nonprofit", "cooperative"].map((s) => <option key={s}>{s}</option>)}</select></label>
        <p className="text-sm text-muted" aria-live="polite" data-testid="company-count">{shown.length} of {companies.length} organizations</p>
        <Link className={`btn-primary ml-auto ${picked.length < 2 ? "pointer-events-none opacity-50" : ""}`} aria-disabled={picked.length < 2} href={`/companies/compare?ids=${picked.join(",")}`} data-testid="compare-link">Compare selected ({picked.length}/4)</Link>
      </div>
      <ul className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {shown.map((c) => (
          <li key={c.id} className="card" data-testid="company-card">
            <div className="flex items-start justify-between gap-2">
              <h2 className="h3"><Link className="hover:text-accent" href={`/companies/${c.slug}`}>{c.name}</Link></h2>
              <label className="flex shrink-0 items-center gap-1 text-xs text-muted"><input type="checkbox" checked={picked.includes(c.id)} onChange={() => toggle(c.id)} aria-label={`Select ${c.name} for comparison`} />Compare</label>
            </div>
            <p className="mt-1 line-clamp-3 text-sm text-muted">{c.description}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">{c.segments.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            <p className="mt-2 text-xs text-muted">{[c.headquarters, c.ownership].filter(Boolean).join(" · ") || "Headquarters/ownership not recorded"} · {c.verificationStatus === "verified" ? "verified" : c.verificationStatus === "url-resolved" ? "URL resolved" : "unverified"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
