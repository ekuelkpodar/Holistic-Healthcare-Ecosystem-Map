# Roadmap

Ordered by how much each item reduces risk for readers.

## Done in the hardening pass (December 2026)

Licences and CI workflow; evidence tiers with factual edges required to cite a source; external identifiers where a lookup confirmed them; mapped RDF export; `lastChecked` on regulation entries with a 90-day warning; review coverage generated from data; the uncited-claims report; a primary-source check of the flagged claims; axe checks; Firefox and WebKit tests; lazy search corpus and first-paint graph; a diagram for every domain; a tutor evaluation set.

## 1. Editorial review (highest priority)
- Expert review of all 30 domain and 150 subdomain articles; move `reviewStatus` to `editor-reviewed` / `expert-reviewed` with reviewer and date.
- Resolve the open items in `docs/CLAIMS_REVIEW.md`, starting with the four articles that describe HTI-1 requirements removed from 28 December 2026 and the FDA CDS guidance entry.
- Work through `reports/uncited-claims.md`: cite, qualify or remove each uncited number, date and regulatory statement.
- Legal/regulatory review of the 34 regulation entries. 21 have never been compared with a primary source; re-check all of them at least every 90 days, which is when the page warning appears.
- Re-read cited sources and confirm each attributed claim; resolve the 65 unreachable reference URLs and 16 unreachable organization URLs by hand.
- Source or confirm the 112 curated graph edges listed in `reports/graph-evidence.md`, and fill the missing external identifiers.
- Confirm licence and access statements for the 44 data sources, including the HPO licence wording.

## 2. Quality engineering
- Confirm the first CI run on GitHub and make the checks required for merging.
- Manual screen-reader pass of the graph explorer, workflow stepper and simulations; run axe in Firefox and WebKit as well.
- Visual regression snapshots, starting with the 22 diagrams.
- Shrink the title-and-summary search index (274 KB compressed) or serve a prebuilt index, so a visit that searches does not download more than before.
- Set `ATLAS_NAMESPACE` to a domain you control before publishing the Turtle export.
- Nonce-based CSP if the app moves to dynamic rendering.

## 3. Content depth
- Trim or split articles that exceed the target length.
- Diagrams for subdomain articles (every domain now has at least one).
- More curated graph entities and sourced edges; estimate `confidence` where evidence supports it.
- Additional sourced statistics for the economics explorer (6 today); country comparisons beyond the US.
- Per-entity pages for data sources and disciplines (currently anchors on one page).

## 4. Features
- Run `npm run eval:tutor` against a live model, read the answers, and only then consider enabling the tutor; add a second provider adapter.
- Printable/PDF article export; shareable deep links for graph state beyond `?focus=`.
- Spaced-repetition review over knowledge checks; export/import of learning progress.
- Optional database adapter behind `lib/data.ts` if content outgrows files.
- Localization.
