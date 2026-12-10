import Link from "next/link";
import { getSystems, getLayers, domainsOfLayer, domainsOfSystem } from "@/lib/data";
import { getStats } from "@/lib/stats";
import { Section } from "@/components/ui/primitives";

const HUBS: Record<string, string> = { "layer-1": "/life-sciences", "layer-2": "/clinical-healthcare", "layer-3": "/medical-devices", "layer-4": "/healthcare-it" };
const START: [string, string, string][] = [
  ["/ecosystem", "Explore the ecosystem map", "An interactive graph of the eight macro-systems, thirty domains and 150 subdomains, with search, filters, layouts and path finding."],
  ["/domains", "Read the encyclopedia", "A structured article for every domain and subdomain, in beginner, professional and technical reading modes."],
  ["/workflows", "Follow a workflow", "Step through twelve end-to-end processes — a patient journey, a claim, a drug, a device — stage by stage."],
  ["/simulations", "Run a simulation", "Experiment with patient flow, epidemics, supply chains, claims and cascading infrastructure failures."],
  ["/learning", "Take a learning path", "Guided routes for beginners, engineers, clinicians, life-science researchers and founders."],
  ["/search", "Search everything", "Full-text search with acronym expansion across every entity in the Atlas."],
];

export default function Home() {
  const s = getStats();
  const systems = getSystems(); const layers = getLayers();
  const counts: [string, number, string][] = [
    ["Macro-systems", s.systems, "/ecosystem"], ["Domains", s.domains, "/domains"], ["Subdomains", s.subdomains, "/domains"], ["Technologies", s.technologies, "/technologies"],
    ["Organizations", s.companies, "/companies"], ["Stakeholder types", s.stakeholders, "/stakeholders"], ["Standards", s.standards, "/standards"], ["Regulatory entries", s.regulations, "/regulations"],
    ["Workflows", s.workflows, "/workflows"], ["Data sources", s.dataSources, "/data-sources"], ["Glossary terms", s.glossary, "/glossary"], ["Simulations", s.simulations, "/simulations"],
  ];
  return (
    <>
      <header className="rounded-2xl border border-border bg-surface p-6 md:p-10">
        <p className="label">An interactive encyclopedia and systems map</p>
        <h1 className="h1 mt-1 !text-3xl md:!text-4xl">Healthcare Ecosystem Atlas</h1>
        <p className="lede mt-3 max-w-3xl">Understanding the interconnected systems of human health, medicine, biotechnology, artificial intelligence, economics and healthcare infrastructure.</p>
        <p className="mt-3 max-w-3xl text-sm text-muted">Healthcare is not one industry but many interlocking systems: science that discovers, companies that manufacture, clinicians who deliver, payers who finance, regulators who oversee, and the data and infrastructure underneath them all. The Atlas maps how they depend on one another.</p>
        <div className="mt-5 flex flex-wrap gap-2"><Link className="btn-primary" href="/ecosystem" data-testid="cta-ecosystem">Open the ecosystem map</Link><Link className="btn" href="/domains">Browse 30 domains</Link><Link className="btn" href="/learning">Start learning</Link></div>
      </header>

      <section aria-label="Atlas contents" className="mt-6">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" data-testid="home-counts">
          {counts.map(([label, n, href]) => (<div key={label} className="card !p-3"><dt className="text-xs text-muted">{label}</dt><dd className="text-2xl font-semibold"><Link href={href} className="hover:underline">{n.toLocaleString("en-US")}</Link></dd></div>))}
        </dl>
        <p className="mt-2 text-xs text-muted">Counts are computed from the Atlas’s own content at build time. The taxonomy is a custom educational framework, not an official classification — see the <Link className="link" href="/methodology">methodology</Link>.</p>
      </section>

      <Section title="Where to start" id="start">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {START.map(([href, title, text]) => (<Link key={href} href={href} className="card card-link block"><h3 className="h3">{title}</h3><p className="mt-1 text-sm text-muted">{text}</p></Link>))}
        </div>
      </Section>

      <Section title="The eight macro-systems" id="systems" description="A high-level organizing view. Domains can belong to more than one macro-system.">
        <ol className="grid gap-3 md:grid-cols-2">
          {systems.map((m) => (
            <li key={m.id}><Link href={`/ecosystem/systems/${m.slug}`} className="card card-link flex h-full gap-3" data-testid="system-card">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-sm font-bold text-accent" aria-hidden>{m.number}</span>
              <span><span className="h3 block">{m.name}</span><span className="mt-1 block text-sm text-muted">{m.summary}</span><span className="mt-2 block text-xs text-muted">{domainsOfSystem(m.id).length} domains</span></span>
            </Link></li>
          ))}
        </ol>
      </Section>

      <Section title="Six taxonomy layers" id="layers" description="The detailed encyclopedia is organized into six layers, from molecular biology to cybersecurity.">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {layers.map((l) => { const ds = domainsOfLayer(l.id); return (
            <div key={l.id} className={`card layer-${l.color} layer-rule`}>
              <p className="layer-text text-xs font-semibold uppercase tracking-wide">Layer {l.roman}</p>
              <h3 className="h3"><Link className="hover:underline" href={HUBS[l.id] ?? `/domains#${l.slug}`}>{l.name}</Link></h3>
              <ul className="mt-2 text-sm">{ds.map((d) => <li key={d.id}><Link className="link inline-block py-[3px]" href={`/domains/${d.slug}`}>{d.name}</Link></li>)}</ul>
            </div>); })}
        </div>
      </Section>

      <Section title="More to explore" id="more">
        <ul className="flex flex-wrap gap-2 text-sm">
          {[["/knowledge-graph", "Knowledge graph"], ["/stakeholders", "Stakeholder atlas"], ["/companies", "Company directory"], ["/standards/fhir-explorer", "FHIR resource explorer"], ["/technologies/matrix", "AI-to-healthcare matrix"], ["/economics", "Economics explorer"], ["/multiscale", "Molecules to society"], ["/infrastructure", "Critical infrastructure"], ["/regulations", "Regulatory atlas"], ["/data-sources", "Data source registry"], ["/disciplines", "Scientific disciplines"], ["/opportunities", "Business opportunities"], ["/glossary", "Glossary"]].map(([h, l]) => <li key={h}><Link className="chip" href={h}>{l}</Link></li>)}
        </ul>
      </Section>

      <p className="notice mt-8" role="note"><strong>Editorial status.</strong> Articles were drafted with AI assistance and have not yet been reviewed by subject-matter experts. Of {s.references} references, {s.refVerified} had their bibliographic details checked against a primary record and {s.refResolved} had a URL that resolved; the rest are unverified. Nothing here is medical, legal or investment advice. <Link className="link" href="/methodology">How the Atlas is made</Link>.</p>
    </>
  );
}
