import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getWorkflows, getRegistry, getIdIndex } from "@/lib/data";
import { PageHeader, Section, Chips, ReviewBadge, Missing, SyntheticNotice } from "@/components/ui/primitives";
import { ReferenceList } from "@/components/encyclopedia/ReferenceList";
import WorkflowExplorer from "@/components/workflows/WorkflowExplorer";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getRegistry().workflows.map((t) => ({ slug: t.id.replace(/^wf-/, "") })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = `wf-${(await params).slug}`;
  return { title: getRegistry().workflows.find((x) => x.id === id)?.name, description: getWorkflows().find((x) => x.id === id)?.summary };
}

export default async function WorkflowPage({ params }: P) {
  const id = `wf-${(await params).slug}`;
  const stub = getRegistry().workflows.find((x) => x.id === id);
  if (!stub) notFound();
  const w = getWorkflows().find((x) => x.id === id);
  if (!w) return (<><PageHeader eyebrow="Workflow" title={stub.name} /><Missing what="This workflow" /></>);
  const idx = getIdIndex();
  const pick = (ids: string[]) => Object.fromEntries(ids.map((i) => [i, idx.get(i)]).filter(([, v]) => v).map(([k, v]) => [k, { id: k, name: (v as { name: string }).name, href: (v as { href: string }).href }]));
  const stakeholders = pick(Array.from(new Set(w.stages.flatMap((s) => s.stakeholderIds))));
  const standards = pick(Array.from(new Set(w.stages.flatMap((s) => s.standardIds))));
  return (
    <>
      <PageHeader eyebrow="Workflow" title={w.name} lede={w.summary}>
        <div className="mt-3 flex flex-wrap gap-2"><ReviewBadge />{w.jurisdictionNote && <span className="chip">Jurisdiction: {w.jurisdictionNote}</span>}</div>
      </PageHeader>
      {w.syntheticNote && <div className="mb-4"><SyntheticNotice>{w.syntheticNote}</SyntheticNotice></div>}
      <WorkflowExplorer wf={w} stakeholders={stakeholders} standards={standards} />
      <div className="grid gap-x-8 md:grid-cols-2">
        <Section title="Related domains"><Chips ids={w.domainIds} /></Section>
        <Section title="Standards used across this workflow"><Chips ids={Object.keys(standards)} empty="No registry standards recorded." /></Section>
      </div>
      <Section title="All stages (text outline)" description="A linear, screen-reader-friendly outline of the workflow.">
        <ol className="list-decimal space-y-2 pl-6 text-sm">{w.stages.map((s) => <li key={s.id}><strong>{s.name}.</strong> {s.description}</li>)}</ol>
      </Section>
      <Section title="References" id="references"><ReferenceList ids={w.referenceIds} /></Section>
    </>
  );
}
