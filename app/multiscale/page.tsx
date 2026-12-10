import Link from "next/link";
import type { Metadata } from "next";
import { getMultiscale, getIdIndex } from "@/lib/data";
import { PageHeader, Section, Missing } from "@/components/ui/primitives";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import ScaleExplorer from "@/components/encyclopedia/ScaleExplorer";

export const metadata: Metadata = { title: "Healthcare as a Multiscale Complex System" };

export default function MultiscalePage() {
  const { levels, concepts, caseStudies } = getMultiscale();
  const idx = getIdIndex();
  const ids = Array.from(new Set([...levels.flatMap((l) => [...l.domainIds, ...l.disciplineIds]), ...caseStudies.flatMap((c) => c.domainIds)]));
  const names = Object.fromEntries(ids.map((i) => [i, idx.get(i)]).filter(([, v]) => v).map(([k, v]) => [k, { id: k as string, name: (v as { name: string }).name, href: (v as { href: string }).href }]));
  return (
    <>
      <PageHeader eyebrow="Systems" title="Healthcare as a Multiscale Complex System"
        lede="From molecules to societies: seven levels of organization, the complex-systems ideas that explain how they interact, and case studies tracing how an event at one scale propagates to the others." />
      {levels.length === 0 ? <Missing what="Multiscale content" /> : <ScaleExplorer levels={levels} concepts={concepts} cases={caseStudies} names={names} />}
      <Section title="Complex-systems concepts" id="concepts" description="The vocabulary for reasoning about healthcare as a complex adaptive system.">
        <dl className="grid gap-3 md:grid-cols-2">
          {concepts.map((c) => (
            <div key={c.id} id={c.id} className="card" data-testid="concept-card">
              <dt className="h3">{c.name}</dt>
              <dd className="mt-1 text-sm">{c.definition}</dd>
              <dd className="mt-2 text-sm text-muted"><strong className="text-fg">In healthcare:</strong> {c.healthcareExample}</dd>
              <dd className="mt-2 text-xs text-muted">Most visible at level{c.levels.length > 1 ? "s" : ""} {c.levels.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Experiment with these ideas">
        <ul className="flex flex-wrap gap-2 text-sm">
          {[["/simulations/network-propagation", "Signal propagation in a biological network (levels 1–2)"], ["/simulations/hospital-patient-flow", "Queues and bottlenecks in a hospital (level 5)"], ["/simulations/supply-chain-disruption", "Shortage propagation (level 6)"], ["/simulations/infrastructure-cascade", "Cascading infrastructure failure (levels 5–7)"], ["/simulations/disease-transmission", "Epidemic dynamics (level 7)"], ["/infrastructure", "Infrastructure dependency atlas"], ["/ecosystem?view=flow", "System flows"]].map(([h, l]) => <li key={h}><Link className="chip" href={h}>{l}</Link></li>)}
        </ul>
      </Section>
      <Section title="References"><ReferenceList ids={Array.from(new Set(caseStudies.flatMap((c) => c.referenceIds)))} /></Section>
    </>
  );
}
