import type { Metadata } from "next";
import { getOpportunities } from "@/lib/data";
import { PageHeader, Chips, Bullets, Missing } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Business Opportunity Explorer" };

export default function OpportunitiesPage() {
  const opps = getOpportunities();
  return (
    <>
      <PageHeader eyebrow="Industry" title="Healthcare Business Opportunity Explorer"
        lede={`${opps.length} opportunity areas analysed the way an operator would: the problem, the buyer, today’s workflow, the data and integrations required, regulation, clinical risk and adoption barriers.`} />
      <p className="notice mb-4" role="note">Qualitative analysis for education — not investment advice. No market-size estimates are given because none could be supported with verified evidence. Listed organizations are examples of existing activity, not a competitive ranking.</p>
      {opps.length === 0 && <Missing what="Opportunity analyses" />}
      <div className="mb-6 overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="table-atlas" data-testid="opportunity-table">
          <caption className="px-3 py-2 text-left text-sm font-semibold">Comparison (qualitative)</caption>
          <thead><tr><th scope="col">Opportunity</th><th scope="col">Clinical risk</th><th scope="col">Integration complexity</th><th scope="col">Primary customers</th></tr></thead>
          <tbody>{opps.map((o) => (<tr key={o.id}><th scope="row" className="!bg-transparent"><a className="link" href={`#${o.id}`}>{o.name}</a></th><td>{o.clinicalRisk}</td><td>{o.integrationComplexity}</td><td>{o.potentialCustomers.slice(0, 3).join("; ")}</td></tr>))}</tbody>
        </table>
      </div>
      <div className="space-y-5">
        {opps.map((o) => (
          <article key={o.id} id={o.id} className="card" data-testid="opportunity-card">
            <h2 className="h2">{o.name}</h2>
            <div className="mt-2 flex flex-wrap gap-1.5"><span className="chip">Clinical risk: {o.clinicalRisk}</span><span className="chip">Integration complexity: {o.integrationComplexity}</span></div>
            <div className="mt-4 grid gap-5 text-sm lg:grid-cols-2">
              <div><h3 className="label mb-1">Problem</h3><p>{o.problem}</p></div>
              <div><h3 className="label mb-1">Existing workflow</h3><p>{o.existingWorkflow}</p></div>
              <div><h3 className="label mb-1">Proposed technology</h3><p>{o.proposedTechnology}</p></div>
              <div><h3 className="label mb-1">Regulatory considerations</h3><p>{o.regulatoryConsiderations}</p><div className="mt-2"><Chips ids={[...o.regulationIds, ...o.standardIds]} /></div></div>
              <div><h3 className="label mb-1">Clinical risk</h3><p>{o.clinicalRiskNote}</p></div>
              <div><h3 className="label mb-1">Potential customers</h3><Bullets items={o.potentialCustomers} /></div>
              <div><h3 className="label mb-1">Required data</h3><Bullets items={o.requiredData} /></div>
              <div><h3 className="label mb-1">Technical dependencies</h3><Bullets items={o.technicalDependencies} /></div>
              <div><h3 className="label mb-1">Integration requirements</h3><Bullets items={o.integrationRequirements} /></div>
              <div><h3 className="label mb-1">Potential business models</h3><Bullets items={o.businessModels} /></div>
              <div><h3 className="label mb-1">Adoption barriers</h3><Bullets items={o.adoptionBarriers} /></div>
              <div><h3 className="label mb-1">Evaluation metrics</h3><Bullets items={o.evaluationMetrics} /></div>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div><h3 className="label mb-1">Related domains</h3><Chips ids={o.domainIds} /></div>
              <div><h3 className="label mb-1">Organizations already active (examples)</h3><Chips ids={o.existingCompanyIds} empty="None listed with sufficient confidence." /></div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
