import { getReferenceMap } from "@/lib/data";
import { Ext, VerificationBadge } from "@/components/ui/primitives";

export function refNumbers(ids: string[] | undefined) {
  return new Map((ids ?? []).map((id, i) => [id, i + 1]));
}

export function ReferenceList({ ids }: { ids?: string[] }) {
  const map = getReferenceMap();
  const refs = (ids ?? []).map((id) => map.get(id)).filter((r) => r !== undefined);
  if (refs.length === 0) return <p className="text-sm text-muted">No references recorded for this entry yet.</p>;
  return (
    <ol className="space-y-2 text-sm" data-testid="references">
      {refs.map((r, i) => (
        <li key={r.id} id={r.id} className="flex gap-2">
          <span className="font-mono text-muted">[{i + 1}]</span>
          <span>
            {r.authorOrOrganization}. <Ext href={r.url}>{r.title}</Ext>
            {r.publicationDate ? ` (${r.publicationDate})` : ""}{r.identifier ? ` · ${r.identifier}` : ""}{" "}
            <span className="ml-1 inline-flex flex-wrap gap-1 align-middle">
              <span className="chip">{r.sourceType}</span>
              <VerificationBadge status={r.verificationStatus} date={r.accessDate} />
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
