import Link from "next/link";
import type { Metadata } from "next";
import { getWorkflows, getRegistry } from "@/lib/data";
import { PageHeader, Missing } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Industry Workflows & Transaction Explorer" };

export default function WorkflowsPage() {
  const wfs = getWorkflows();
  const reg = getRegistry().workflows;
  return (
    <>
      <PageHeader eyebrow="Industry" title="Industry Workflows & Transaction Explorer"
        lede={`${reg.length} step-by-step workflows showing how patients, information, money, medicines and equipment actually move through healthcare — with the participants, data, standards, AI opportunities, failure modes and security considerations at every stage.`} />
      {wfs.length < reg.length && <Missing what={`${reg.length - wfs.length} workflows`} />}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reg.map((r, i) => {
          const w = wfs.find((x) => x.id === r.id);
          return (
            <Link key={r.id} href={`/workflows/${r.id.replace(/^wf-/, "")}`} className="card-link" data-testid="workflow-card">
              <p className="label">Workflow {i + 1}</p>
              <h2 className="h3 mt-1">{r.name}</h2>
              <p className="mt-1 line-clamp-4 text-sm text-muted">{w?.summary ?? "Workflow pending."}</p>
              {w && <p className="mt-3 text-xs text-muted">{w.stages.length} stages · {w.transitions.filter((t) => t.kind !== "normal").length} branches and feedback loops</p>}
              {w && <p className="mt-2 text-xs text-muted">{w.stages.slice(0, 5).map((s) => s.name).join(" → ")} → …</p>}
            </Link>
          );
        })}
      </div>
    </>
  );
}
