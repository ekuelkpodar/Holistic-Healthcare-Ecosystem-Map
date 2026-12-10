import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLearningPaths } from "@/lib/data";
import { PageHeader, Section, Chips, Bullets } from "@/components/ui/primitives";
import PathModules from "@/components/learning/PathModules";

export const dynamicParams = false;
export const generateStaticParams = () => getLearningPaths().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = getLearningPaths().find((x) => x.slug === slug);
  return { title: p ? `${p.name} — Learning Path` : "Learning Path" };
}

export default async function LearningPathPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getLearningPaths().find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHeader eyebrow="Learning path" title={p.name} lede={p.audience} />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card"><h2 className="label mb-1">Prerequisites</h2><Bullets items={p.prerequisites} /></div>
        <div className="card"><h2 className="label mb-1">Learning outcomes</h2><Bullets items={p.outcomes} /></div>
        <div className="card"><h2 className="label mb-1">Estimated effort</h2><p className="text-sm">{p.estimatedEffort}</p><h2 className="label mt-3 mb-1">Related domains</h2><Chips ids={p.relatedDomainIds} /></div>
      </div>
      <Section title="Modules" id="modules" description="Answer every knowledge check in a module correctly to complete it automatically, or tick it off yourself.">
        <PathModules path={p} />
      </Section>
    </>
  );
}
