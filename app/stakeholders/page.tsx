import Link from "next/link";
import type { Metadata } from "next";
import { getStakeholders, getRegistry } from "@/lib/data";
import { PageHeader, Section, Missing } from "@/components/ui/primitives";
import StaticGraph from "@/components/graphs/StaticGraph";

export const metadata: Metadata = { title: "Stakeholder Atlas" };

export default function StakeholdersPage() {
  const stk = getStakeholders();
  const reg = getRegistry().stakeholders;
  const cats = Array.from(new Set(reg.map((r) => r.category!)));
  const byId = new Map(stk.map((s) => [s.id, s]));
  const nodes = reg.map((r) => ({ id: r.id, label: r.name, group: r.category!, href: `/stakeholders/${r.id.replace(/^stk-/, "")}`, description: byId.get(r.id)?.purpose }));
  const edges = stk.flatMap((s) => s.relationships.map((r) => ({ source: s.id, target: r.targetId, label: r.type, description: r.description })));
  return (
    <>
      <PageHeader eyebrow="Industry" title="Healthcare Stakeholder Atlas"
        lede={`${reg.length} types of organizations and professionals: what each does, how it is paid, what it exchanges with others, and what it depends on.`} />
      {stk.length < reg.length && <Missing what={`${reg.length - stk.length} stakeholder entries`} />}
      <Section title="Stakeholder relationship map" id="map" description="Directed relationships of money, data, services, supply and regulation between stakeholder types. Typical relationships; details vary by jurisdiction.">
        <StaticGraph nodes={nodes} edges={edges} height={620} testId="stakeholder-map" />
      </Section>
      {cats.map((c) => (
        <Section key={c} title={c}>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {reg.filter((r) => r.category === c).map((r) => (
              <Link key={r.id} href={`/stakeholders/${r.id.replace(/^stk-/, "")}`} className="card-link" data-testid="stakeholder-card">
                <h3 className="h3">{r.name}</h3>
                <p className="mt-1 line-clamp-3 text-sm text-muted">{byId.get(r.id)?.purpose ?? "Entry pending."}</p>
              </Link>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}
