import type { Metadata } from "next";
import { getDomains, getTechnologies, getLayer } from "@/lib/data";
import { PageHeader } from "@/components/ui/primitives";
import MatrixTable from "@/components/charts/MatrixTable";

export const metadata: Metadata = { title: "AI-to-healthcare application matrix" };

export default function MatrixPage() {
  const techs = getTechnologies();
  const cells: Record<string, { description: string; maturity: string }> = {};
  for (const t of techs) for (const a of t.applications) cells[`${a.domainId}|${t.id}`] = { description: a.description, maturity: a.maturity };
  const rows = getDomains().map((d) => ({ id: d.id, name: `${String(d.number).padStart(2, "0")} ${d.name}`, href: `/domains/${d.slug}`, layer: d.layerId, color: getLayer(d.layerId).color }));
  const cols = techs.map((t) => ({ id: t.id, name: t.name, href: `/technologies/${t.id.replace(/^tech-/, "")}`, category: t.category }));
  return (
    <>
      <PageHeader eyebrow="AI & Technology" title="AI-to-healthcare application matrix"
        lede={`${rows.length} healthcare domains × ${cols.length} computational technologies, with ${Object.keys(cells).length} described applications. Cells carry a qualitative evidence-maturity label — never adoption rates or market-penetration scores.`} />
      <MatrixTable rows={rows} cols={cols} cells={cells} />
    </>
  );
}
