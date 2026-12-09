import Link from "next/link";
import type { Metadata } from "next";
import { getTechnologies, getRegistry } from "@/lib/data";
import { PageHeader, Missing } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "AI & Computational Technology Atlas" };

export default function TechnologiesPage() {
  const techs = getTechnologies();
  const cats = Array.from(new Set(techs.map((t) => t.category)));
  return (
    <>
      <PageHeader eyebrow="Atlas" title="AI & Computational Technology Atlas"
        lede={`${techs.length} computational technologies used across healthcare — what each one is, how it works, where it is applied and how it is validated.`}>
        <p className="mt-3"><Link className="btn-primary" href="/technologies/matrix">Open the AI-to-healthcare application matrix</Link></p>
      </PageHeader>
      {techs.length < getRegistry().technologies.length && <Missing what={`${getRegistry().technologies.length - techs.length} technology entries`} />}
      {cats.map((c) => (
        <section key={c} className="mt-8">
          <h2 className="h2">{c}</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {techs.filter((t) => t.category === c).map((t) => (
              <Link key={t.id} href={`/technologies/${t.id.replace(/^tech-/, "")}`} className="card-link" data-testid="technology-card">
                <h3 className="h3">{t.name}</h3>
                <p className="mt-1 line-clamp-4 text-sm text-muted">{t.definition}</p>
                <p className="mt-2 text-xs text-muted">{t.applications.length} healthcare applications mapped</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
