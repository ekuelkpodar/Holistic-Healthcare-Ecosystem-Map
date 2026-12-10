"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export type CompareRow = { id: string; slug: string; name: string; website: string; description: string; headquarters: string | null; ownership: string | null; parentOrTicker: string | null; segments: string[]; products: string[]; targetCustomers: string[]; domains: string[]; technologies: string[]; verification: string; notes?: string };

export default function CompanyCompare({ companies }: { companies: CompareRow[] }) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => { const p = new URLSearchParams(window.location.search).get("ids"); if (p) setIds(p.split(",").filter((x) => companies.some((c) => c.id === x)).slice(0, 4)); }, [companies]);
  const update = (next: string[]) => { setIds(next); const url = new URL(window.location.href); url.searchParams.set("ids", next.join(",")); window.history.replaceState(null, "", url); };
  const sel = ids.map((i) => companies.find((c) => c.id === i)!).filter(Boolean);
  const list = (xs: string[]) => (xs.length ? <ul className="list-disc space-y-0.5 pl-4">{xs.map((x) => <li key={x}>{x}</li>)}</ul> : <span className="text-muted">Not recorded</span>);
  const rows: [string, (c: CompareRow) => React.ReactNode][] = [
    ["Description", (c) => c.description],
    ["Headquarters", (c) => c.headquarters ?? <span className="text-muted">Not verified</span>],
    ["Ownership", (c) => [c.ownership, c.parentOrTicker].filter(Boolean).join(" · ") || <span className="text-muted">Not verified</span>],
    ["Industry segments", (c) => list(c.segments)],
    ["Products and services", (c) => list(c.products)],
    ["Target customers", (c) => list(c.targetCustomers)],
    ["Healthcare domains", (c) => list(c.domains)],
    ["Documented technologies", (c) => list(c.technologies)],
    ["Verification", (c) => c.verification],
    ["Notes", (c) => c.notes ?? "—"],
  ];
  return (
    <div data-testid="company-compare">
      <div className="card mb-4 flex flex-wrap items-end gap-3 !p-3">
        <label className="flex flex-col gap-1 text-sm"><span className="label">Add an organization (up to 4)</span>
          <select className="input" value="" onChange={(e) => { if (e.target.value && !ids.includes(e.target.value) && ids.length < 4) update([...ids, e.target.value]); }} data-testid="compare-add">
            <option value="">Choose…</option>{companies.filter((c) => !ids.includes(c.id)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select></label>
        {sel.map((c) => <button key={c.id} type="button" className="btn" onClick={() => update(ids.filter((x) => x !== c.id))}>Remove {c.name} ✕</button>)}
      </div>
      {sel.length < 2 ? <p className="notice">Choose at least two organizations to compare. No revenue, funding, valuation or market-share figures are recorded or compared.</p> : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="table-atlas">
            <thead><tr><th scope="col" className="min-w-36">Attribute</th>{sel.map((c) => <th key={c.id} scope="col" className="min-w-64"><Link className="link" href={`/companies/${c.slug}`}>{c.name}</Link></th>)}</tr></thead>
            <tbody>{rows.map(([label, fn]) => (<tr key={label}><th scope="row" className="!bg-transparent">{label}</th>{sel.map((c) => <td key={c.id}>{fn(c)}</td>)}</tr>))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
