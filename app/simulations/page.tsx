import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SyntheticNotice } from "@/components/ui/primitives";
import { SIMULATIONS, SIMULATION_SLUGS } from "@/components/simulations/registry";

export const metadata: Metadata = {
  title: "Simulation Lab",
  description: "Six small, transparent, synthetic models for building intuition about healthcare systems: patient flow, disease transmission, supply chains, claims cash flow, network propagation and infrastructure cascades.",
};

export default function SimulationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Simulation Lab"
        title="Simulations"
        lede="Six small, transparent models you can run in the browser. Each one exposes its equations, assumptions and limitations so you can see why the outputs behave as they do."
      />
      <SyntheticNotice>
        These simulations use invented parameters and simplified textbook models. They are teaching aids for building intuition — not validated clinical, epidemiological, operational or financial forecasting tools — and must not be used to make real decisions.
      </SyntheticNotice>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {SIMULATION_SLUGS.map((slug, i) => {
          const sim = SIMULATIONS[slug];
          return (
            <li key={slug}>
              <Link href={`/simulations/${slug}`} className="card-link h-full">
                <p className="label">Model {String.fromCharCode(65 + i)} · {sim.kind}</p>
                <h2 className="h3 mt-1">{sim.title}</h2>
                <p className="mt-2 text-sm text-muted">{sim.summary}</p>
                <p className="mt-3 text-sm font-medium text-accent">Open simulation →</p>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 max-w-3xl text-sm text-muted">
        Stochastic models use a seeded random number generator, so the same inputs and seed always reproduce the same run.
        Full equations are documented on each page and in <code>docs/SIMULATION_MODELS.md</code>.
      </p>
    </>
  );
}
