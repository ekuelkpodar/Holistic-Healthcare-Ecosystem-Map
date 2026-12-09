import Link from "next/link";
import type { Metadata } from "next";
import { getEconomics, readJson } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets, Ext, VerificationBadge, SyntheticNotice, Missing } from "@/components/ui/primitives";
import { Markdown } from "@/components/encyclopedia/Markdown";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import SankeyView from "@/components/graphs/SankeyView";
import CostBar from "@/components/charts/CostBar";
import { Diagram } from "@/components/diagrams";

export const metadata: Metadata = { title: "Healthcare Economics & Business Models" };

type Ill = {
  moneyFlow: { nodes: { id: string; name: string; column: number }[]; links: { source: string; target: string; value: number }[] };
  hospitalCostStructure: { name: string; share: number }[];
  claimExample: { title: string; steps: { label: string; amount: number; note: string; subtotal?: boolean }[] };
};
const PAYMENT_MODELS = ["econ-fee-for-service", "econ-capitation", "econ-bundled-payments", "econ-value-based-care", "econ-diagnosis-related-groups"];

export default function EconomicsPage() {
  const { topics, statistics } = getEconomics();
  const ill = readJson<Ill | null>("data/synthetic/economics-illustrations.json", null);
  const groups = Array.from(new Set(topics.map((t) => t.group)));
  const colColor = ["var(--amber)", "var(--blue)", "var(--green)"];
  const compare = PAYMENT_MODELS.map((id) => topics.find((t) => t.id === id)).filter((t) => t !== undefined);
  const refIds = Array.from(new Set(topics.flatMap((t) => t.referenceIds)));
  return (
    <>
      <PageHeader eyebrow="Sector" title="Healthcare Economics & Business Models"
        lede="How money moves through healthcare: who pays, who is paid, who bears risk, and how each payment model shapes behaviour. Most mechanics described here are specific to the United States and are labelled as such." />
      <nav aria-label="On this page" className="mb-6 flex flex-wrap gap-2 text-sm">
        {[["#money-flow", "Money flow"], ["#statistics", "Published statistics"], ["#payment-models", "Payment model comparison"], ["#cost-structure", "Cost structure"], ["#claim-example", "Worked claim example"], ["#topics", "All topics"]].map(([h, l]) => <a key={h} className="chip" href={h}>{l}</a>)}
        <Link className="chip" href="/simulations/claims-cash-flow">Claims cash-flow simulation</Link>
        <Link className="chip" href="/workflows/insurance-claims-lifecycle">Claims lifecycle workflow</Link>
      </nav>
      {topics.length === 0 && <Missing what="Economics topics" />}

      {ill && (
        <Section title="How money flows" id="money-flow" description="Funds originate with households, employers and taxpayers, pool in insurance programmes, and are paid out to providers and suppliers.">
          <SyntheticNotice>Link widths are invented, illustrative units (“per 100 units of spending”). They show the <em>shape</em> of a mixed public–private system, not measurements of any real country or year.</SyntheticNotice>
          <div className="mt-3">
            <SankeyView testId="money-sankey" height={520} showValues title="Illustrative healthcare money flow (synthetic)" desc="Synthetic Sankey diagram: households, employers and government fund public programmes, private insurers and out-of-pocket payments, which pay hospitals, clinicians, drugs, long-term care, administration and other services."
              nodes={ill.moneyFlow.nodes.map((n) => ({ ...n, color: colColor[n.column] }))} links={ill.moneyFlow.links}
              footnote="Synthetic values. Left: who ultimately funds care. Middle: financing intermediaries. Right: what the money buys. Hover or focus a node to highlight its flows." />
          </div>
        </Section>
      )}

      <Section title="Published statistics" id="statistics" description="Only sourced, dated figures appear here. Everything else on this page that looks like a number is labelled synthetic.">
        {statistics.length === 0 ? <p className="text-sm text-muted">No published statistics have been recorded with sufficient confidence.</p> : (
          <div className="overflow-x-auto rounded-xl border border-border bg-surface"><table className="table-atlas" data-testid="statistics-table">
            <thead><tr><th scope="col">Statistic</th><th scope="col">Value</th><th scope="col">Year</th><th scope="col">Source</th><th scope="col">Verification</th></tr></thead>
            <tbody>{statistics.map((s) => (<tr key={s.id}><td>{s.statement}</td><td className="whitespace-nowrap font-mono">{s.value}</td><td>{s.year}</td><td><Ext href={s.sourceUrl}>{s.sourceName}</Ext></td><td><VerificationBadge status={s.verificationStatus} /></td></tr>))}</tbody>
          </table></div>
        )}
      </Section>

      {compare.length > 0 && (
        <Section title="Payment model comparison" id="payment-models" description="The same care can be paid for in very different ways; each shifts financial risk and changes incentives.">
          <div className="overflow-x-auto rounded-xl border border-border bg-surface"><table className="table-atlas">
            <thead><tr><th scope="col">Model</th><th scope="col">Who pays</th><th scope="col">Who receives</th><th scope="col">Incentives created</th></tr></thead>
            <tbody>{compare.map((t) => (<tr key={t.id}><th scope="row" className="!bg-transparent"><a className="link" href={`#${t.id}`}>{t.name}</a></th><td>{t.whoPays}</td><td>{t.whoReceives}</td><td><Bullets items={t.incentives} /></td></tr>))}</tbody>
          </table></div>
        </Section>
      )}

      {ill && (
        <div className="grid gap-x-8 lg:grid-cols-2">
          <Section title="Hospital cost structure (illustrative)" id="cost-structure">
            <SyntheticNotice>Illustrative shares for a generic acute-care hospital; real cost structures vary widely.</SyntheticNotice>
            <div className="card mt-3"><CostBar items={ill.hospitalCostStructure} /></div>
          </Section>
          <Section title="Worked example: one synthetic claim" id="claim-example">
            <SyntheticNotice>{ill.claimExample.title}. Amounts are invented, in generic currency units (US-style cost sharing).</SyntheticNotice>
            <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface"><table className="table-atlas">
              <thead><tr><th scope="col">Step</th><th scope="col" className="text-right">Amount</th><th scope="col">What it means</th></tr></thead>
              <tbody>{ill.claimExample.steps.map((s) => (<tr key={s.label} className={s.subtotal ? "font-semibold" : ""}><td>{s.label}</td><td className="whitespace-nowrap text-right font-mono">{s.amount < 0 ? "−" : ""}{Math.abs(s.amount).toFixed(2)}</td><td className="font-normal text-muted">{s.note}</td></tr>))}</tbody>
            </table></div>
          </Section>
        </div>
      )}
      <Diagram name="revenue-cycle" />

      <Section title="Topics" id="topics">
        {groups.map((g) => (
          <div key={g} className="mb-8">
            <h3 className="h2 mb-3 border-b border-border pb-1 text-lg">{g}</h3>
            <div className="space-y-4">
              {topics.filter((t) => t.group === g).map((t) => (
                <article key={t.id} id={t.id} className="card" data-testid="economics-topic">
                  <div className="flex flex-wrap items-baseline justify-between gap-2"><h4 className="h3">{t.name}</h4><span className="chip">{t.jurisdiction}</span></div>
                  <Markdown body={t.explanation} />
                  <dl className="mt-3 grid gap-3 text-sm md:grid-cols-2">
                    <div><dt className="label">Who pays</dt><dd>{t.whoPays}</dd></div>
                    <div><dt className="label">Who receives</dt><dd>{t.whoReceives}</dd></div>
                  </dl>
                  <div className="mt-3"><p className="label mb-1">Incentives created</p><Bullets items={t.incentives} /></div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {t.relatedTopicIds.map((r) => { const o = topics.find((x) => x.id === r); return o ? <a key={r} className="chip" href={`#${r}`}>{o.name}</a> : null; })}
                  </div>
                  <div className="mt-2"><Chips ids={t.domainIds} /></div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </Section>
      <Section title="References" id="references"><ReferenceList ids={refIds} /></Section>
    </>
  );
}
