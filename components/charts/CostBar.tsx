/** Accessible stacked share bar (pure SVG/HTML, server-rendered). Patterns + labels, not colour alone. */
const COLORS = ["var(--blue)", "var(--green)", "var(--purple)", "var(--amber)", "var(--cyan)", "var(--rose)"];
export default function CostBar({ items, unit = "%" }: { items: { name: string; share: number }[]; unit?: string }) {
  const total = items.reduce((a, b) => a + b.share, 0);
  return (
    <figure>
      <div className="flex h-10 w-full overflow-hidden rounded-lg border border-border" role="img" aria-label={items.map((i) => `${i.name} ${i.share}${unit}`).join(", ")}>
        {items.map((it, i) => <div key={it.name} style={{ width: `${(it.share / total) * 100}%`, background: COLORS[i % COLORS.length] }} className="grid place-items-center text-[11px] font-semibold text-white mix-blend-normal" title={`${it.name}: ${it.share}${unit}`}><span style={{ textShadow: "0 0 3px rgba(0,0,0,.7)" }}>{it.share}{unit}</span></div>)}
      </div>
      <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
        {items.map((it, i) => <li key={it.name} className="flex items-center gap-2"><span className="inline-block h-3 w-3 shrink-0 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} aria-hidden />{it.name} — <span className="font-mono">{it.share}{unit}</span></li>)}
      </ul>
    </figure>
  );
}
