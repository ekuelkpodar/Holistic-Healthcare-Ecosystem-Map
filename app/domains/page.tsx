import Link from "next/link";
import type { Metadata } from "next";
import { getDomains, getLayers, getDomainMeta, domainsOfLayer } from "@/lib/data";
import { PageHeader } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Domain Encyclopedia" };

export default function DomainsPage() {
  const layers = getLayers();
  const total = getDomains().length;
  const subs = getDomains().reduce((a, d) => a + d.subdomains.length, 0);
  return (
    <>
      <PageHeader eyebrow="Encyclopedia" title="Domain Encyclopedia"
        lede={`${total} domains and ${subs} subdomains organized in ${layers.length} layers. Every domain and subdomain has its own article, metadata, relationships and references.`} />
      <nav aria-label="Layers" className="mb-6 flex flex-wrap gap-2">
        {layers.map((l) => <a key={l.id} href={`#${l.slug}`} className={`layer-${l.color} layer-badge rounded-full px-3 py-1 text-sm font-medium`}>Layer {l.roman} · {l.name}</a>)}
      </nav>
      {layers.map((l) => (
        <section key={l.id} id={l.slug} className={`layer-${l.color} mb-10`}>
          <h2 className="h2 layer-rule pl-3"><span className="layer-text">Layer {l.roman}</span> — {l.name}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {domainsOfLayer(l.id).map((d) => (
              <article key={d.id} className="card layer-rule" data-testid="domain-card">
                <h3 className="h3"><span className="mr-2 font-mono text-xs text-muted">{String(d.number).padStart(2, "0")}</span><Link href={`/domains/${d.slug}`} className="hover:text-accent">{d.name}</Link></h3>
                <p className="mt-1 text-sm text-muted">{getDomainMeta(d)?.summary ?? d.scope.split(". ")[0] + "."}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {d.subdomains.map((s) => <li key={s.id}><Link className="link" href={`/domains/${d.slug}/${s.slug}`}>{s.name}</Link></li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
