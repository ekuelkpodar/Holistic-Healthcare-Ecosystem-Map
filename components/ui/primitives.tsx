import Link from "next/link";
import { ExternalLink as ExtIcon } from "lucide-react";
import { getLayer, resolveIds, type Resolved } from "@/lib/data";
import type { TDomainStub } from "@/lib/schemas";

export function PageHeader({ eyebrow, title, lede, children }: { eyebrow?: string; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6">
      {eyebrow && <p className="label mb-1">{eyebrow}</p>}
      <h1 className="h1">{title}</h1>
      {lede && <p className="lede mt-2">{lede}</p>}
      {children}
    </header>
  );
}

export function Section({ title, id, children, description }: { title: string; id?: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-8">
      <h2 className="h2">{title}</h2>
      {description && <p className="mt-1 max-w-3xl text-sm text-muted">{description}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function LayerBadge({ layerId, short }: { layerId: string; short?: boolean }) {
  const l = getLayer(layerId);
  if (!l) return null;
  return <span className={`layer-${l.color} layer-badge inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium`}>Layer {l.roman}{short ? "" : ` · ${l.name}`}</span>;
}

export function DomainNumber({ d }: { d: TDomainStub }) {
  return <span className="font-mono text-xs text-muted">{String(d.number).padStart(2, "0")}</span>;
}

export function Chips({ ids, items, empty }: { ids?: string[]; items?: Resolved[]; empty?: string }) {
  const list = items ?? resolveIds(ids);
  if (list.length === 0) return empty ? <p className="text-sm text-muted">{empty}</p> : null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {list.map((r) => <li key={r.id}><Link className="chip" href={r.href}>{r.name}</Link></li>)}
    </ul>
  );
}

export function TextChips({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-1.5">{items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>;
}

export function Bullets({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-1 pl-5 text-sm">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="link inline-flex items-center gap-1">
      {children}<ExtIcon className="h-3 w-3" aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const REVIEW_LABEL: Record<string, string> = {
  "ai-drafted-unreviewed": "AI-drafted · not yet expert-reviewed",
  "editor-reviewed": "Editor-reviewed",
  "expert-reviewed": "Expert-reviewed",
};
export function ReviewBadge({ status }: { status?: string }) {
  const s = status ?? "ai-drafted-unreviewed";
  return <Link href="/methodology#review-status" className="chip" title="Content review status — see Methodology">{REVIEW_LABEL[s] ?? s}</Link>;
}
const VERIF_LABEL: Record<string, string> = {
  unverified: "Source not yet verified",
  "url-resolved": "URL resolved (automated check)",
  "url-unreachable": "URL unreachable at last check",
  verified: "Verified against source",
};
export function VerificationBadge({ status, date }: { status?: string; date?: string | null }) {
  const s = status ?? "unverified";
  return <span className="chip" title="Source verification status — see Methodology">{VERIF_LABEL[s] ?? s}{date ? ` · ${date}` : ""}</span>;
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div><dt className="label">{label}</dt><dd className="mt-1 text-sm">{children}</dd></div>);
}

export function SyntheticNotice({ children }: { children?: React.ReactNode }) {
  return <p className="notice" role="note"><strong>Synthetic / educational.</strong> {children ?? "All data shown here is invented for teaching purposes and does not describe real patients, organizations or transactions."}</p>;
}

export function Missing({ what }: { what: string }) {
  return <p className="notice" role="note">{what} has not been written yet. It is tracked in the content completeness report (<code>npm run report</code>).</p>;
}
