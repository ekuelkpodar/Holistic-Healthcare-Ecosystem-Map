import Link from "next/link";
import type { Metadata } from "next";
import { getRegulations, getRegistry } from "@/lib/data";
import { PageHeader, Section, Missing } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Regulatory & Governance Atlas" };
const TYPE_LABEL: Record<string, string> = { statute: "Statute (enacted law)", regulation: "Regulation (enforceable rule)", guidance: "Guidance (non-binding)", "voluntary-standard": "Voluntary consensus standard", "voluntary-framework": "Voluntary framework", "international-forum": "International forum", "policy-framework": "Policy framework" };
const TYPE_EXPLAIN: [string, string][] = [
  ["Statute", "A law enacted by a legislature (e.g. an Act of Congress or an EU Regulation adopted by Parliament and Council). It creates binding obligations and delegates authority."],
  ["Regulation", "A binding rule issued by an agency under statutory authority, usually after public notice and comment. Proposed rules are not yet enforceable."],
  ["Guidance", "An agency’s current thinking on how to comply. Generally non-binding, but highly influential in practice."],
  ["Voluntary standard", "A consensus standard from bodies such as ISO or IEC. Voluntary unless a regulator recognizes, harmonizes or references it, or a contract requires it."],
  ["Voluntary framework", "A structured set of practices (e.g. from NIST) that organizations adopt by choice."],
  ["Institutional policy", "Rules an organization sets for itself — often stricter than the law, but binding only internally."],
];

export default function RegulationsPage() {
  const regs = getRegulations();
  const order = getRegistry().regulations.map((s) => s.id);
  const sorted = [...regs].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const regions = ["United States", "European Union", "International"];
  return (
    <>
      <PageHeader eyebrow="Knowledge" title="Healthcare Regulation & Governance Atlas"
        lede={`${regs.length} laws, regulations, guidance documents, standards and frameworks that govern healthcare technology — with jurisdiction, instrument type, status and primary source for each.`} />
      <p className="notice mb-4" role="note"><strong>Not legal advice.</strong> This atlas is educational. It does not provide legal advice, compliance certification or regulatory approval, and regulatory status changes — always consult the primary source and qualified counsel. Each entry shows the date its status was last compared with the primary source; entries older than 90 days, or never checked, carry a warning.</p>
      {regs.length < order.length && <Missing what={`${order.length - regs.length} regulatory entries`} />}
      <Section title="Kinds of instrument" description="The difference between these categories is one of the most important ideas in healthcare governance.">
        <dl className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{TYPE_EXPLAIN.map(([t, d]) => (<div key={t} className="card !p-4"><dt className="font-semibold">{t}</dt><dd className="mt-1 text-sm text-muted">{d}</dd></div>))}</dl>
      </Section>
      {regions.map((r) => (
        <Section key={r} title={r}>
          <div className="overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="table-atlas">
              <thead><tr><th scope="col">Instrument</th><th scope="col">Type</th><th scope="col">Regulating / maintaining body</th><th scope="col">Status</th><th scope="col">Last checked</th></tr></thead>
              <tbody>{sorted.filter((x) => x.region === r).map((x) => (
                <tr key={x.id} data-testid="regulation-row"><th scope="row" className="!bg-transparent"><Link className="link" href={`/regulations/${x.id.replace(/^reg-/, "")}`}>{x.name}</Link></th><td>{TYPE_LABEL[x.instrumentType] ?? x.instrumentType}</td><td>{x.regulator}</td><td className="max-w-md">{x.status}</td><td className="whitespace-nowrap font-mono text-xs">{x.lastChecked ?? "never"}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </Section>
      ))}
    </>
  );
}
