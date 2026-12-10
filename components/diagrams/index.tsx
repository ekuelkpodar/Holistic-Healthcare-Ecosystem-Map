import type { DiagramName } from "@/lib/diagram-names";
import { DIAGRAMS } from "./registry";

export function Diagram({ name }: { name: DiagramName }) {
  const d = DIAGRAMS[name];
  if (!d) return null;
  const C = d.component;
  return (
    <figure className="diagram my-5 rounded-xl border border-border bg-surface p-4">
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={`${d.title} diagram (scrolls horizontally on narrow screens)`}><div style={{ minWidth: 620 }}><C /></div></div>
      <figcaption className="mt-2 text-sm text-muted"><strong className="text-fg">{d.title}.</strong> {d.caption}</figcaption>
    </figure>
  );
}
