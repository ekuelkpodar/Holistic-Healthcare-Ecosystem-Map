import Link from "next/link";
import type { Metadata } from "next";
import { getStandards, getRegistry } from "@/lib/data";
import { PageHeader, Missing } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Standards & Interoperability Encyclopedia" };

export default function StandardsPage() {
  const stds = getStandards();
  const order = getRegistry().standards.map((s) => s.id);
  const sorted = [...stds].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const cats = Array.from(new Set(sorted.map((s) => s.category)));
  return (
    <>
      <PageHeader eyebrow="Knowledge" title="Standards & Interoperability Encyclopedia"
        lede={`${stds.length} healthcare data standards: what each is, why it exists, who maintains it, how it relates to the others, and what its licensing and jurisdictional status is.`}>
        <p className="mt-3"><Link className="btn-primary" href="/standards/fhir-explorer">Open the interactive FHIR resource explorer</Link></p>
      </PageHeader>
      <p className="notice mb-4" role="note">Whether a standard — or a particular version of it — is legally required depends on jurisdiction, programme and date. Nothing here implies that every version of a standard is mandated.</p>
      {stds.length < order.length && <Missing what={`${order.length - stds.length} standard entries`} />}
      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="table-atlas" data-testid="standards-table">
          <thead><tr><th scope="col">Standard</th><th scope="col">Primary subject</th><th scope="col">Category</th><th scope="col">Maintained by</th></tr></thead>
          <tbody>{sorted.map((s) => (
            <tr key={s.id}><th scope="row" className="!bg-transparent"><Link className="link" href={`/standards/${s.id.replace(/^std-/, "")}`}>{s.name}</Link></th><td>{s.primarySubject}</td><td>{s.category}</td><td>{s.maintainers.join("; ")}</td></tr>
          ))}</tbody>
        </table>
      </div>
      {cats.map((c) => (
        <section key={c} className="mt-8">
          <h2 className="h2">{c}</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {sorted.filter((s) => s.category === c).map((s) => (
              <Link key={s.id} href={`/standards/${s.id.replace(/^std-/, "")}`} className="card-link">
                <h3 className="h3">{s.name}</h3><p className="text-xs text-muted">{s.fullName}</p>
                <p className="mt-1 line-clamp-3 text-sm text-muted">{s.whyItExists}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
