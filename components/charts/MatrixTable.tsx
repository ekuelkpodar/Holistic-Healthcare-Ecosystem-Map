"use client";
import Link from "next/link";
import { useState } from "react";

type Cell = { description: string; maturity: string };
type Row = { id: string; name: string; href: string; layer: string; color: string };
type Col = { id: string; name: string; href: string; category: string };
const MARK: Record<string, string> = { established: "E", emerging: "M", research: "R", conceptual: "C" };
const LABEL: Record<string, string> = { established: "Established", emerging: "Emerging", research: "Research", conceptual: "Conceptual" };

/** Domain × technology application matrix. Cells show a letter (not only colour) for evidence maturity. */
export default function MatrixTable({ rows, cols, cells }: { rows: Row[]; cols: Col[]; cells: Record<string, Cell> }) {
  const [sel, setSel] = useState<{ r: Row; c: Col; cell: Cell } | null>(null);
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(cols.map((c) => c.category)))];
  const shown = cols.filter((c) => cat === "All" || c.category === cat);
  return (
    <div data-testid="matrix">
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Technology category">
        {cats.map((c) => <button key={c} type="button" className="btn" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="mb-2 text-xs text-muted">Legend — {Object.entries(MARK).map(([k, v]) => `${v} = ${LABEL[k]}`).join(" · ")} · blank = no application recorded. Select a cell for the description.</p>
      <div className="max-h-[70vh] overflow-auto rounded-xl border border-border bg-surface">
        <table className="border-collapse text-xs">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 top-0 z-20 min-w-56 border-b border-r border-border bg-surface-2 p-2 text-left">Domain ↓ / Technology →</th>
              {shown.map((c) => (
                <th key={c.id} scope="col" className="sticky top-0 z-10 border-b border-border bg-surface-2 p-1 align-bottom">
                  <Link href={c.href} className="block max-h-40 whitespace-nowrap hover:text-accent" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>{c.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} id={r.id}>
                <th scope="row" className={`layer-${r.color} layer-rule sticky left-0 z-10 border-b border-r border-border bg-surface p-2 text-left font-medium`}><Link href={r.href} className="hover:text-accent">{r.name}</Link></th>
                {shown.map((c) => {
                  const cell = cells[`${r.id}|${c.id}`];
                  const active = sel?.r.id === r.id && sel?.c.id === c.id;
                  return (
                    <td key={c.id} className="border-b border-border p-0 text-center">
                      {cell ? (
                        <button type="button" className={`h-8 w-8 font-mono font-semibold ${active ? "bg-accent text-accent-fg" : "hover:bg-accent-soft"} ${cell.maturity === "established" ? "text-accent" : ""}`}
                          aria-label={`${r.name} × ${c.name}: ${LABEL[cell.maturity]}`} onClick={() => setSel({ r, c, cell })}>{MARK[cell.maturity]}</button>
                      ) : <span className="block h-8 w-8" aria-hidden />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card mt-3" aria-live="polite" data-testid="matrix-detail">
        {sel ? (
          <>
            <p className="label">{LABEL[sel.cell.maturity]} evidence maturity</p>
            <h3 className="h3 mt-1"><Link className="link" href={sel.c.href}>{sel.c.name}</Link> in <Link className="link" href={sel.r.href}>{sel.r.name}</Link></h3>
            <p className="mt-1 text-sm">{sel.cell.description}</p>
          </>
        ) : <p className="text-sm text-muted">Select a cell to read how the technology is applied in that domain.</p>}
      </div>
    </div>
  );
}
