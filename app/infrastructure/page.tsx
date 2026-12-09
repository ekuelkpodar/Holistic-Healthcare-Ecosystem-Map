import Link from "next/link";
import type { Metadata } from "next";
import { getInfrastructure } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets, Missing } from "@/components/ui/primitives";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import StaticGraph from "@/components/graphs/StaticGraph";

export const metadata: Metadata = { title: "Critical Infrastructure & Dependency Atlas" };

// Conceptual healthcare assets and the infrastructure sectors each depends on (editorial teaching model).
const ASSETS: { id: string; label: string; group: string; description: string; needs: string[] }[] = [
  { id: "asset-hospital", label: "Hospital", group: "Healthcare facility", description: "Acute-care facility: wards, operating rooms, emergency department, intensive care.", needs: ["infra-electricity", "infra-water-and-wastewater", "infra-telecommunications", "infra-transportation", "infra-food-supply", "infra-emergency-services", "infra-financial-services", "infra-government-services"] },
  { id: "asset-clinic", label: "Clinics and long-term care", group: "Healthcare facility", description: "Ambulatory clinics, dialysis centres, nursing facilities and home care.", needs: ["infra-electricity", "infra-water-and-wastewater", "infra-telecommunications", "infra-transportation"] },
  { id: "asset-datacenter", label: "Data centres and EHR hosting", group: "Digital asset", description: "On-premises and cloud-hosted clinical systems: EHR, PACS, laboratory and pharmacy systems.", needs: ["infra-electricity", "infra-telecommunications", "infra-cloud-computing", "infra-water-and-wastewater"] },
  { id: "asset-clinical-network", label: "Clinical networks and connected devices", group: "Digital asset", description: "Hospital networks linking monitors, pumps, imaging and nurse-call systems.", needs: ["infra-electricity", "infra-telecommunications", "infra-cloud-computing"] },
  { id: "asset-equipment", label: "Medical equipment", group: "Physical asset", description: "Ventilators, dialysis machines, imaging systems, sterilizers and laboratory analysers.", needs: ["infra-electricity", "infra-water-and-wastewater", "infra-medical-equipment-manufacturing", "infra-chemical-manufacturing"] },
  { id: "asset-pharmacy", label: "Pharmacy and medication supply", group: "Supply", description: "Inpatient and community pharmacies and the medicines they hold.", needs: ["infra-pharmaceutical-manufacturing", "infra-transportation", "infra-electricity", "infra-telecommunications", "infra-financial-services"] },
  { id: "asset-supplier", label: "Distributors and supplier depots", group: "Supply", description: "Wholesalers and distributors of medicines, devices, consumables, blood products and gases.", needs: ["infra-transportation", "infra-pharmaceutical-manufacturing", "infra-medical-equipment-manufacturing", "infra-chemical-manufacturing", "infra-telecommunications", "infra-financial-services"] },
  { id: "asset-ems", label: "Ambulance and patient transport", group: "Public service", description: "Emergency medical services and inter-facility transfer.", needs: ["infra-emergency-services", "infra-transportation", "infra-telecommunications"] },
  { id: "asset-public-health", label: "Public health agencies", group: "Public service", description: "Surveillance, laboratories, emergency coordination and regulation.", needs: ["infra-government-services", "infra-telecommunications", "infra-cloud-computing"] },
];
const SCENARIOS: [string, string, string, string][] = [
  ["Hospital power interruption", "Grid outage with limited backup-generator fuel.", "/simulations/infrastructure-cascade", "Infrastructure cascade"],
  ["EHR downtime", "Loss of cloud or network connectivity to clinical systems; downtime procedures.", "/simulations/infrastructure-cascade", "Infrastructure cascade"],
  ["Synthetic ransomware-related disruption", "Defensive view: containment, clinical continuity and restoration.", "/workflows/hospital-cybersecurity-incident", "Cybersecurity incident workflow"],
  ["Pharmaceutical shortage", "Upstream manufacturing interruption propagating to the bedside.", "/simulations/supply-chain-disruption", "Supply chain disruption"],
  ["Medical supply delivery disruption", "Longer lead times or lost transport capacity.", "/simulations/supply-chain-disruption", "Supply chain disruption"],
  ["Patient demand surge", "Outbreak-driven arrivals exceeding bed capacity.", "/simulations/disease-transmission", "Disease transmission"],
  ["Capacity under surge", "What happens to queues and occupancy as arrivals rise.", "/simulations/hospital-patient-flow", "Hospital patient flow"],
  ["Workforce shortage", "Fewer clinicians limiting throughput even when beds are free.", "/simulations/hospital-patient-flow", "Hospital patient flow"],
];

export default function InfrastructurePage() {
  const infra = getInfrastructure();
  const nodes = [
    ...infra.map((i) => ({ id: i.id, label: i.name, group: "Infrastructure sector", href: `#${i.id}`, description: i.whatHealthcareNeeds })),
    ...ASSETS.map((a) => ({ id: a.id, label: a.label, group: a.group, description: a.description })),
  ];
  const ids = new Set(infra.map((i) => i.id));
  const edges = [
    ...ASSETS.flatMap((a) => a.needs.filter((n) => ids.has(n)).map((n) => ({ source: a.id, target: n, label: "DEPENDS_ON", description: `${a.label} depends on ${infra.find((i) => i.id === n)?.name.toLowerCase()}.` }))),
    ...infra.flatMap((i) => i.dependsOnIds.map((d) => ({ source: i.id, target: d, label: "DEPENDS_ON", description: `${i.name} itself depends on ${infra.find((x) => x.id === d)?.name.toLowerCase()}.` }))),
    { source: "asset-hospital", target: "asset-datacenter", label: "OPERATES", description: "Hospitals run or contract for clinical system hosting." },
    { source: "asset-hospital", target: "asset-equipment", label: "OPERATES", description: "Hospitals operate and maintain medical equipment." },
    { source: "asset-hospital", target: "asset-pharmacy", label: "DEPENDS_ON", description: "Care depends on medication availability." },
    { source: "asset-pharmacy", target: "asset-supplier", label: "DEPENDS_ON", description: "Pharmacies are replenished by distributors." },
    { source: "asset-equipment", target: "asset-clinical-network", label: "EXCHANGES_DATA_WITH", description: "Connected devices send data over clinical networks." },
    { source: "asset-clinical-network", target: "asset-datacenter", label: "DEPENDS_ON", description: "Clinical networks connect to hosted clinical systems." },
    { source: "asset-ems", target: "asset-hospital", label: "PROVIDES_SERVICE_TO", description: "Ambulance services bring patients to and between hospitals." },
    { source: "asset-public-health", target: "asset-hospital", label: "EXCHANGES_DATA_WITH", description: "Reporting, alerts and coordination." },
  ];
  return (
    <>
      <PageHeader eyebrow="Systems" title="Healthcare Critical Infrastructure & Dependency Atlas"
        lede="Healthcare cannot function on its own. It depends on power, water, networks, transport, manufacturing, finance and public services — and those systems depend on each other. This atlas explains the dependencies and how resilience is built." />
      <p className="notice mb-4" role="note">Generic and educational. Nothing here describes vulnerabilities of any real facility; all scenarios are synthetic, and the emphasis is on resilience, continuity of care, redundancy and recovery.</p>
      {infra.length === 0 && <Missing what="Infrastructure dependency entries" />}
      <Section title="Dependency graph" id="graph" description="Healthcare assets (facilities, digital assets, equipment, supply, public services) and the infrastructure sectors they depend on. Infrastructure sectors also depend on one another, which is how failures cascade.">
        <StaticGraph nodes={nodes} edges={edges} layout="circle" height={680} testId="infra-graph" />
      </Section>
      <Section title="Explore disruption scenarios" id="scenarios" description="Each scenario opens an educational simulation or workflow with adjustable, synthetic assumptions.">
        <div className="overflow-x-auto rounded-xl border border-border bg-surface"><table className="table-atlas">
          <thead><tr><th scope="col">Scenario</th><th scope="col">What it explores</th><th scope="col">Open</th></tr></thead>
          <tbody>{SCENARIOS.map(([s, d, href, label]) => (<tr key={s}><th scope="row" className="!bg-transparent">{s}</th><td>{d}</td><td><Link className="link" href={href}>{label}</Link></td></tr>))}</tbody>
        </table></div>
      </Section>
      <Section title="Infrastructure sectors healthcare depends on" id="sectors">
        <div className="space-y-4">
          {infra.map((i) => (
            <article key={i.id} id={i.id} className="card" data-testid="infra-card">
              <h3 className="h2 text-lg">{i.name}</h3>
              <p className="mt-1 max-w-4xl text-sm">{i.whatHealthcareNeeds}</p>
              <div className="mt-3 grid gap-5 text-sm md:grid-cols-3">
                <div><h4 className="label mb-1">Dependent functions</h4><Bullets items={i.dependentFunctions} /></div>
                <div><h4 className="label mb-1">Effects of failure</h4><Bullets items={i.failureEffects} /></div>
                <div><h4 className="label mb-1">Resilience measures</h4><Bullets items={i.resilienceMeasures} /></div>
              </div>
              {i.dependsOnIds.length > 0 && <p className="mt-3 text-sm"><span className="label mr-2">Itself depends on</span>{i.dependsOnIds.map((d, k) => <span key={d}>{k > 0 ? ", " : ""}<a className="link" href={`#${d}`}>{infra.find((x) => x.id === d)?.name}</a></span>)}</p>}
              <div className="mt-3"><Chips ids={i.domainIds} /></div>
            </article>
          ))}
        </div>
      </Section>
      <Section title="References"><ReferenceList ids={Array.from(new Set(infra.flatMap((i) => i.referenceIds)))} /></Section>
    </>
  );
}
