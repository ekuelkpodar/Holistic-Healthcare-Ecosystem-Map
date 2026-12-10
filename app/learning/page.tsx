import Link from "next/link";
import type { Metadata } from "next";
import { getLearningPaths } from "@/lib/data";
import { PageHeader, Missing } from "@/components/ui/primitives";
import { ProgressBar } from "@/components/learning/PathProgress";

export const metadata: Metadata = { title: "Learning Paths" };

export default function LearningPage() {
  const paths = getLearningPaths();
  return (
    <>
      <PageHeader eyebrow="Learn" title="Learning Paths"
        lede={`${paths.length} guided routes through the Atlas for different backgrounds. Each path is a sequence of modules with readings, an interactive exercise and knowledge checks. Progress is stored only in your browser.`} />
      {paths.length === 0 && <Missing what="Learning paths" />}
      <div className="grid gap-4 md:grid-cols-2">
        {paths.map((p) => (
          <article key={p.id} className="card flex flex-col" data-testid="path-card">
            <h2 className="h2 text-lg"><Link className="hover:underline" href={`/learning/${p.slug}`}>{p.name}</Link></h2>
            <p className="mt-1 text-sm text-muted">{p.audience}</p>
            <p className="mt-2 text-sm"><span className="label mr-2">Effort</span>{p.estimatedEffort} · {p.modules.length} modules</p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm">{p.outcomes.slice(0, 3).map((o) => <li key={o}>{o}</li>)}</ul>
            <div className="mt-auto pt-4"><ProgressBar pathId={p.id} total={p.modules.length} /><Link className="btn-primary mt-3 inline-flex" href={`/learning/${p.slug}`}>Open path</Link></div>
          </article>
        ))}
      </div>
    </>
  );
}
