# Roadmap

Ordered by how much each item reduces risk for readers.

## 1. Editorial review (highest priority)
- Expert review of all 30 domain and 150 subdomain articles; move `reviewStatus` to `editor-reviewed` / `expert-reviewed` with reviewer and date.
- Re-read cited sources and confirm each attributed claim; resolve the 65 unreachable reference URLs and 16 unreachable organization URLs by hand.
- Legal/regulatory review of the 34 regulation entries (several changed during 2026) and a scheduled re-check cadence.
- Confirm licence and access statements for the 44 data sources and the terminology licensing notes.
- Check the specific items listed under "Claims flagged for human review" in `IMPLEMENTATION_STATUS.md`.

## 2. Quality engineering
- Automated accessibility audit (axe) in the e2e suite and a manual screen-reader pass of the graph explorer and simulations.
- Cross-browser e2e (Firefox, WebKit); visual regression snapshots.
- CI workflow running validate, typecheck, lint, unit and e2e on every pull request.
- Performance budget: split or lazy-load the search corpus; ship a pre-filtered ecosystem graph for the first paint.
- Nonce-based CSP if the app moves to dynamic rendering.

## 3. Content depth
- Trim or split articles that exceed the target length; add more diagrams (12 exist; several domains have none).
- More curated graph entities and sourced edges; estimate `confidence` where evidence supports it.
- Additional sourced statistics for the economics explorer (6 today); country comparisons beyond the US.
- Per-entity pages for data sources and disciplines (currently anchors on one page).

## 4. Features
- Exercise the AI tutor against a live model, add evaluation questions, and add a second provider adapter.
- Printable/PDF article export; shareable deep links for graph state beyond `?focus=`.
- Spaced-repetition review over knowledge checks; export/import of learning progress.
- Optional database adapter behind `lib/data.ts` if content outgrows files.
- Localization.
