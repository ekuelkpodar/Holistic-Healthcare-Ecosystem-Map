import Link from "next/link";
import type { Metadata } from "next";
import { getStats } from "@/lib/stats";
import { getReviewCoverage, REVIEW_STATUSES } from "@/lib/review";
import { STALE_AFTER_DAYS } from "@/lib/freshness";
import { PageHeader, Section } from "@/components/ui/primitives";
import { RELATIONSHIP_TYPES, EVIDENCE_TYPES } from "@/lib/schemas";

export const metadata: Metadata = { title: "Methodology" };

export default function MethodologyPage() {
  const s = getStats();
  const rc = getReviewCoverage();
  const STATUS_LABEL: Record<string, string> = { "ai-drafted-unreviewed": "AI-drafted, unreviewed", "editor-reviewed": "Editor-reviewed", "expert-reviewed": "Expert-reviewed" };
  const pct = (n: number) => (s.references ? `${Math.round((n / s.references) * 100)}%` : "0%");
  return (
    <>
      <PageHeader eyebrow="Learn" title="Methodology" lede="How the Atlas is organized, how its content was produced, what has and has not been verified, and what the Atlas must not be used for." />

      <Section title="The taxonomy is a custom educational framework" id="taxonomy">
        <div className="notice" role="note" data-testid="taxonomy-disclaimer">
          <p><strong>The 8 macro-systems, 6 layers, {s.domains} domains and {s.subdomains} subdomains are an editorial structure created for this Atlas.</strong> They are <strong>not</strong> an official classification of the World Health Organization (WHO), the U.S. Food and Drug Administration (FDA), the Centers for Medicare &amp; Medicaid Services (CMS) or any other body, and should not be cited as one.</p>
        </div>
        <div className="prose-atlas mt-3 max-w-3xl">
          <p>Healthcare has no single agreed map. Official classifications exist for narrower purposes — industry codes for statistics, WHO health-system building blocks for policy, regulatory product classes for oversight — and none was designed to teach how science, care delivery, technology, finance and infrastructure fit together. The Atlas therefore uses its own two-level scheme:</p>
          <ul>
            <li><strong>Eight macro-systems</strong> give a high-level organizing view (for example “Biomedical Science and Discovery” or “Healthcare Financing and Economics”).</li>
            <li><strong>Six layers containing thirty domains</strong>, each with five baseline subdomains, form the detailed encyclopedia.</li>
          </ul>
          <p>The two views are related many-to-many: a domain can belong to several macro-systems. Boundaries are judgement calls, and reasonable experts would draw some differently. Each domain and subdomain has a stable identifier (<code>d01</code>…<code>d30</code>, <code>d01-s1</code>…) so the structure can be revised without breaking links. Further detail: <code>docs/TAXONOMY.md</code>.</p>
        </div>
      </Section>

      <Section title="How content was produced and reviewed" id="review-status">
        <div className="prose-atlas max-w-3xl">
          <p>All {s.domainArticles} domain articles, {s.subArticles} subdomain articles (about {Math.round(s.words / 1000).toLocaleString("en-US")},000 words) and the structured entries for technologies, standards, regulations, stakeholders, organizations and workflows were <strong>drafted with an AI model (Anthropic’s Claude) and have not yet been reviewed by human subject-matter experts</strong>. Every article carries a review badge:</p>
          <ul>
            <li><strong>AI-drafted, unreviewed</strong> — the current status of all content.</li>
            <li><strong>Editor-reviewed</strong> — checked by a human editor for clarity and consistency.</li>
            <li><strong>Expert-reviewed</strong> — checked by a named domain expert, with a review date.</li>
          </ul>
          <p>Authoring rules (in <code>docs/CONTENT_GUIDELINES.md</code>) prohibited invented statistics, market sizes, funding, revenue, customer counts and regulatory decisions. Where a number appears it is either attributed to a cited source or explicitly labelled synthetic. Examples involving patients, organizations or products inside articles are hypothetical and labelled as such. AI-drafted text can still contain errors, outdated statements or misattributions; treat it as a starting point and check the primary sources.</p>
        </div>
      </Section>

      <Section title="Review coverage" id="review-coverage" description="Generated from the review status recorded on each article when the site was built. Nothing in this table is typed by hand.">
        <p className="notice mb-3" role="note" data-testid="review-coverage-summary"><strong>{rc.totals.reviewed} of {rc.totals.articles} articles have been reviewed by a person.</strong> {rc.totals.reviewed === 0 ? "Every article is an unreviewed AI draft." : "The rest are unreviewed AI drafts."}</p>
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="table-atlas" data-testid="review-coverage">
            <caption className="sr-only">Articles by review status</caption>
            <thead><tr><th scope="col">Content</th><th scope="col" className="text-right">Total</th>{REVIEW_STATUSES.map((st) => <th key={st} scope="col" className="text-right">{STATUS_LABEL[st]}</th>)}</tr></thead>
            <tbody>
              {rc.articles.map((r) => (<tr key={r.label}><th scope="row" className="!bg-transparent">{r.label}</th><td className="text-right font-mono">{r.total}</td>{REVIEW_STATUSES.map((st) => <td key={st} className="text-right font-mono">{r.counts[st]}</td>)}</tr>))}
              {rc.byLayer.map((r) => (<tr key={r.label}><th scope="row" className="!bg-transparent pl-6 font-normal text-muted">{r.label}</th><td className="text-right font-mono">{r.total}</td>{REVIEW_STATUSES.map((st) => <td key={st} className="text-right font-mono">{r.counts[st]}</td>)}</tr>))}
            </tbody>
          </table>
        </div>
        <div className="prose-atlas mt-3 max-w-3xl">
          <p>The structured entries do not carry a per-entry review field, and none has been through human review: {rc.untracked.map((u) => `${u.total.toLocaleString("en-US")} ${u.label.toLowerCase()}`).join(", ")}.</p>
          <p>Regulation entries additionally record when their status was last compared with the primary source. Of {rc.regulationChecks.total} entries, {rc.regulationChecks.fresh} were checked in the {STALE_AFTER_DAYS} days before this build, {rc.regulationChecks.stale} were checked longer ago and {rc.regulationChecks.never} have never been checked. Each regulation page shows its own date and warns when it is out of date.</p>
        </div>
      </Section>

      <Section title="Source verification" id="sources" description="A citation is only as good as the check behind it. The Atlas records what was actually done for each reference.">
        <div className="overflow-x-auto rounded-xl border border-border bg-surface"><table className="table-atlas" data-testid="verification-table">
          <thead><tr><th scope="col">Status</th><th scope="col">What it means</th><th scope="col" className="text-right">References</th><th scope="col" className="text-right">Share</th></tr></thead>
          <tbody>
            <tr><th scope="row" className="!bg-transparent">Verified</th><td>Bibliographic details (title, authors, venue, identifier) were confirmed against a primary record such as PubMed, Crossref, arXiv or the publisher’s page during drafting. The full text was generally <em>not</em> re-read, so specific claims attributed to the source still need checking.</td><td className="text-right font-mono">{s.refVerified}</td><td className="text-right font-mono">{pct(s.refVerified)}</td></tr>
            <tr><th scope="row" className="!bg-transparent">URL resolved</th><td>The URL returned a successful response to an automated request. Page content was not reviewed.</td><td className="text-right font-mono">{s.refResolved}</td><td className="text-right font-mono">{pct(s.refResolved)}</td></tr>
            <tr><th scope="row" className="!bg-transparent">URL unreachable</th><td>An automated request failed or was blocked. The link may still work in a browser.</td><td className="text-right font-mono">{s.refUnreachable}</td><td className="text-right font-mono">{pct(s.refUnreachable)}</td></tr>
            <tr><th scope="row" className="!bg-transparent">Unverified</th><td>Recorded from the drafting model’s knowledge; not checked. The source is believed to exist but the URL or details may be wrong.</td><td className="text-right font-mono">{s.refUnverified}</td><td className="text-right font-mono">{pct(s.refUnverified)}</td></tr>
          </tbody>
          <tfoot><tr><th scope="row" className="!bg-transparent">Total</th><td /><td className="text-right font-mono">{s.references}</td><td /></tr></tfoot>
        </table></div>
        <p className="mt-3 max-w-3xl text-sm">Organizations: {s.companiesVerified} of {s.companies} directory entries were checked against the organization’s own website and carry a verification date; the remainder are marked unverified. The directory never states revenue, funding, valuation, headcount, customer counts or market share. Regulations change frequently — each regulatory entry has a status note and a link to the primary source, which is authoritative. Run <code>npm run report</code> for the current per-file breakdown (<code>reports/</code>).</p>
      </Section>

      <Section title="The knowledge graph" id="knowledge-graph">
        <div className="prose-atlas max-w-3xl">
          <p>The <Link href="/knowledge-graph">knowledge graph</Link> is generated at build time from the same canonical files that produce the pages, plus a curated set of biomedical and industry example entities. Nothing is stored in an external database. Every edge has a type from a fixed vocabulary of {RELATIONSHIP_TYPES.length} relationships, a direction, a description, a provenance note and an evidence class:</p>
          <ul>
            <li><strong>factual</strong> (shown as “Cited”) — carries at least one entry from the reference list that supports the relationship. The content validator rejects a factual edge with no source.</li>
            <li><strong>curated</strong> — a hand-written, textbook-level statement that has no source attached yet.</li>
            <li><strong>structural</strong> — membership in the Atlas’s own taxonomy (system, layer, domain, subdomain). True by definition of this custom framework; not a fact about the outside world.</li>
            <li><strong>inferred</strong> — derived automatically from the Atlas’s own AI-drafted metadata (for example, a domain uses a technology because its metadata lists it). Not individually checked.</li>
            <li><strong>conceptual</strong> — an editorial “related to” link or a flow in the Atlas’s teaching model.</li>
            <li><strong>synthetic</strong> — involves an invented entity, used only for illustration.</li>
          </ul>
          <p>The graph explorer opens on the first three tiers only; inferred, conceptual and synthetic relationships are an opt-in layer, because they are generated or editorial rather than sourced. Tiers in the schema, strongest first: {EVIDENCE_TYPES.join(", ")}. Where an entity has been matched to an external registry (MONDO, ChEMBL, RxNorm, HGNC, UniProt, Wikidata), the identifier was confirmed by looking the record up and is exported as <code>skos:exactMatch</code>. The graph is an educational model of the industry, not a clinical knowledge base, and must not be used for clinical reasoning. Schema and export formats: <code>docs/ONTOLOGY.md</code>.</p>
        </div>
      </Section>

      <Section title="Synthetic data and simulations" id="synthetic">
        <div className="prose-atlas max-w-3xl">
          <p>The Atlas contains no real patient data. FHIR examples, claims, workflow scenarios and economics illustrations use invented entities and values and are labelled “synthetic”. The <Link href="/simulations">simulations</Link> are deliberately simple teaching models with stated equations, assumptions and limitations (<code>docs/SIMULATION_MODELS.md</code>); they are not forecasting, capacity-planning or clinical tools. Infrastructure and cybersecurity material is generic and defensive, and describes no real facility.</p>
        </div>
      </Section>

      <Section title="What the Atlas is not" id="limits">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li><strong>Not medical advice.</strong> Nothing here should be used to diagnose, treat or make decisions about anyone’s health.</li>
          <li><strong>Not legal or compliance advice.</strong> Regulatory summaries are educational; the Atlas does not certify compliance or constitute regulatory approval of anything.</li>
          <li><strong>Not investment advice or market research.</strong> Listing an organization is not an endorsement, ranking or recommendation.</li>
          <li><strong>Not exhaustive or current.</strong> Coverage is weighted toward the United States, with European Union and international context where noted. Content reflects the state of drafting and is not continuously updated.</li>
        </ul>
        <p className="mt-3 text-sm">Third-party terminologies and standards (such as SNOMED CT, CPT, LOINC, ICD, X12 and DICOM) are described, not reproduced; consult their owners for licensed content. Names and trademarks belong to their respective owners.</p>
      </Section>
    </>
  );
}
