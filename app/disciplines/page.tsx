import type { Metadata } from "next";
import { getDisciplines, getIdIndex } from "@/lib/data";
import { PageHeader, Section, Chips, Missing } from "@/components/ui/primitives";
import FilterList from "@/components/search/FilterList";

export const metadata: Metadata = { title: "Foundational Scientific Disciplines" };

export default function DisciplinesPage() {
  const { disciplines, combinations } = getDisciplines();
  const idx = getIdIndex();
  const items = disciplines.map((d) => ({
    id: d.id, title: d.name, group: d.group, text: `${d.definition} ${d.coreConcepts.join(" ")}`,
    node: (
      <article id={d.id} className="card h-full" data-testid="discipline-card">
        <p className="label">{d.group}</p>
        <h2 className="h3">{d.name}</h2>
        <p className="mt-1 text-sm">{d.definition}</p>
        <p className="mt-2 text-sm text-muted"><strong className="text-fg">Contribution to healthcare:</strong> {d.contributionToHealthcare}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">{d.coreConcepts.map((c) => <li key={c} className="chip">{c}</li>)}</ul>
        <p className="label mt-3 mb-1">Supports domains</p><Chips ids={d.domainIds} />
        {d.technologyIds.length > 0 && <><p className="label mt-3 mb-1">Underpins technologies</p><Chips ids={d.technologyIds} /></>}
        <p className="label mt-3 mb-1">Related disciplines</p>
        <ul className="flex flex-wrap gap-1.5">{d.relatedDisciplineIds.map((r) => <li key={r}><a className="chip" href={`#${r}`}>{idx.get(r)?.name ?? r}</a></li>)}</ul>
      </article>
    ),
  }));
  return (
    <>
      <PageHeader eyebrow="Knowledge" title="Foundational Scientific Disciplines"
        lede={`${disciplines.length} scientific and engineering disciplines that underpin healthcare, each mapped to the domains and technologies it supports — and how they combine to produce real healthcare technologies.`} />
      {disciplines.length === 0 && <Missing what="The disciplines encyclopedia" />}
      <Section title="How disciplines combine" id="combinations" description="No healthcare technology comes from one field. Each example shows the disciplines that had to meet.">
        <div className="grid gap-3 md:grid-cols-2">
          {combinations.map((c) => (
            <article key={c.id} id={c.id} className="card" data-testid="combination-card">
              <h3 className="h3">{c.title}</h3>
              <ul className="mt-2 flex flex-wrap items-center gap-1.5">{c.disciplineIds.map((d, i) => <li key={d} className="flex items-center gap-1.5">{i > 0 && <span aria-hidden className="text-muted">+</span>}<a className="chip" href={`#${d}`}>{idx.get(d)?.name ?? d}</a></li>)}</ul>
              <p className="mt-2 text-sm">{c.explanation}</p>
              <div className="mt-2"><Chips ids={c.domainIds} /></div>
            </article>
          ))}
        </div>
      </Section>
      <Section title="The disciplines" id="disciplines"><FilterList items={items} groupLabel="Group" placeholder="Discipline or concept" columns={2} testId="disciplines" /></Section>
    </>
  );
}
