"use client";
import { useEffect, useMemo, useState } from "react";
import type { TFhirExample } from "@/lib/schemas";

/** Interactive FHIR resource explorer over ten linked, synthetic FHIR R4 example resources. */
export default function FhirExplorer({ examples }: { examples: TFhirExample[] }) {
  const [active, setActive] = useState(examples[0]?.resourceType ?? "");
  const [path, setPath] = useState<string | null>(null);
  useEffect(() => { const r = new URLSearchParams(window.location.search).get("resource"); if (r && examples.some((e) => e.resourceType === r)) setActive(r); }, [examples]);
  const choose = (r: string) => { setActive(r); setPath(null); const url = new URL(window.location.href); url.searchParams.set("resource", r); window.history.replaceState(null, "", url); };
  const ex = examples.find((e) => e.resourceType === active);
  const json = useMemo(() => (ex ? JSON.stringify(ex.json, null, 2) : ""), [ex]);
  if (!ex) return <p className="notice">FHIR examples have not been written yet.</p>;
  const types = new Set(examples.map((e) => e.resourceType));
  const refTargets = Array.from(new Set(Array.from(json.matchAll(/"reference":\s*"([A-Za-z]+)\//g)).map((m) => m[1]))).filter((t) => types.has(t));
  const referencedBy = examples.filter((e) => e.resourceType !== active && new RegExp(`"reference":\\s*"${active}/`).test(JSON.stringify(e.json))).map((e) => e.resourceType);
  // highlight the top-level element of the selected key path
  const topKey = path ? path.replace(/^[A-Za-z]+\./, "").split(/[.[]/)[0] : null;
  const lines = json.split("\n");
  // Which lines belong to the selected top-level element (computed without mutating during render).
  const highlighted = lines.reduce<boolean[]>((acc, l) => {
    const m = l.match(/^ {2}"([A-Za-z]+)":/);
    const prev = acc.length ? acc[acc.length - 1] : false;
    acc.push(m ? m[1] === topKey : /^[{}]/.test(l) ? false : prev);
    return acc;
  }, []);
  return (
    <div data-testid="fhir-explorer">
      <div role="tablist" aria-label="FHIR resource types" className="mb-4 flex flex-wrap gap-2">
        {examples.map((e) => <button key={e.resourceType} role="tab" type="button" aria-selected={active === e.resourceType} className="btn" onClick={() => choose(e.resourceType)} data-testid={`fhir-tab-${e.resourceType}`}>{e.resourceType}</button>)}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <p className="mb-2 text-sm"><span className="chip mr-2">synthetic · FHIR R4 style</span>{ex.purpose}</p>
          <pre className="max-h-[70vh] overflow-auto rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed" tabIndex={0} aria-label={`${active} example resource JSON`} data-testid="fhir-json"><code>
            {lines.map((l, i) => <span key={i} className={highlighted[i] ? "block bg-accent-soft" : "block"}>{l || " "}</span>)}
          </code></pre>
        </div>
        <div className="space-y-4">
          <div className="card !p-4">
            <h2 className="label mb-2">Key elements</h2>
            <ul className="space-y-1.5 text-sm">
              {ex.keyElements.map((k) => (
                <li key={k.path}><button type="button" className="w-full rounded-lg border border-border p-2 text-left hover:border-accent" aria-pressed={path === k.path} onClick={() => setPath(path === k.path ? null : k.path)}>
                  <code className="font-mono text-xs text-accent">{k.path}</code><br /><span className="text-muted">{k.meaning}</span></button></li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted">Select an element to highlight it in the JSON.</p>
          </div>
          <div className="card !p-4">
            <h2 className="label mb-2">References to other resources</h2>
            {refTargets.length ? <ul className="flex flex-wrap gap-1.5">{refTargets.map((t) => <li key={t}><button type="button" className="chip" onClick={() => choose(t)}>→ {t}</button></li>)}</ul> : <p className="text-sm text-muted">This example does not reference other example resources.</p>}
            <h2 className="label mb-2 mt-4">Referenced by</h2>
            {referencedBy.length ? <ul className="flex flex-wrap gap-1.5">{referencedBy.map((t) => <li key={t}><button type="button" className="chip" onClick={() => choose(t)}>← {t}</button></li>)}</ul> : <p className="text-sm text-muted">No other example resource points to this one.</p>}
          </div>
          <div className="card !p-4 text-sm">
            <h2 className="label mb-2">How it would be requested</h2>
            <pre className="overflow-x-auto rounded bg-surface-2 p-2 text-xs"><code>{`GET [base]/${active}/${String((ex.json as { id?: string }).id ?? "example-id")}\nAccept: application/fhir+json`}</code></pre>
            <p className="mt-2 text-xs text-muted">Illustrative RESTful read interaction against a hypothetical server base URL. No network request is made.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
