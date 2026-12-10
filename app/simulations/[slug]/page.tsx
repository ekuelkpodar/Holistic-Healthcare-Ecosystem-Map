import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/encyclopedia/Markdown";
import { Bullets, PageHeader, Section, SyntheticNotice } from "@/components/ui/primitives";
import { SIMULATIONS, SIMULATION_SLUGS } from "@/components/simulations/registry";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SIMULATION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sim = Object.hasOwn(SIMULATIONS, slug) ? SIMULATIONS[slug] : undefined;
  if (!sim) return { title: "Simulation not found" };
  return { title: `${sim.title} simulation`, description: sim.summary };
}

export default async function SimulationPage({ params }: Props) {
  const { slug } = await params;
  const sim = Object.hasOwn(SIMULATIONS, slug) ? SIMULATIONS[slug] : undefined;
  if (!sim) notFound();
  const Sim = sim.component;

  return (
    <>
      <nav aria-label="Back to simulations" className="mb-3 text-sm">
        <Link href="/simulations" className="link">← All simulations</Link>
      </nav>
      <PageHeader eyebrow={`Simulation Lab · ${sim.kind}`} title={sim.title} lede={sim.summary} />
      <SyntheticNotice>
        This is a simplified teaching model with invented parameters. It is not a validated clinical, epidemiological, operational or financial forecasting tool and must not be used to make real decisions.
      </SyntheticNotice>

      <div className="mt-6">
        <Sim />
      </div>

      <Section title="How the model works" id="model">
        <Markdown body={sim.model} />
      </Section>
      <Section title="Assumptions" id="assumptions">
        <Bullets items={sim.assumptions} />
      </Section>
      <Section title="Interpreting results" id="interpreting">
        <Bullets items={sim.interpretation} />
      </Section>
      <Section title="Limitations" id="limitations">
        <Bullets items={sim.limitations} />
      </Section>
      <Section title="Related topics" id="related">
        <ul className="flex flex-wrap gap-1.5">
          {sim.relatedLinks.map((l) => (
            <li key={l.href}><Link className="chip" href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
