# Implementation status

Status on 2026-12-10, after the hardening pass (licences, CI, evidence tiers and identifiers, trust signals, accessibility and cross-browser tests). Counts are not restated by hand: the block below is rewritten by `npm run report` from the same data as `reports/content-completeness.md`, and a unit test fails if it is stale.

<!-- generated:counts:start (npm run report) -->
| Measure | Value |
|---|---|
| Validation | 0 errors, 0 incomplete |
| Domain articles | 30 articles, 62,402 words (article body, front matter excluded) |
| Subdomain articles | 150 articles, 123,985 words (article body, front matter excluded) |
| Entities | 40 technologies, 24 standards, 34 regulations, 54 stakeholder types, 213 organizations, 44 data sources, 12 workflows, 32 disciplines |
| Glossary | 1,021 terms |
| Knowledge graph | 774 nodes, 8,881 edges (inferred 5,514, conceptual 2,903, structural 261, curated 112, factual 66, synthetic 25) |
| Human review | 0 of 180 articles reviewed by a person |
| External identifiers | Disease MONDO 11/13, Medication ChEMBL 10/10, Medication RxNorm 10/10, Gene HGNC 8/8, Gene NCBI Gene 8/8, Protein UniProtKB 9/10, Organization Wikidata 121/213, Standard Official URI 11/24, Standards body Wikidata 16/20 |
| References | 866: 288 verified, 513 URL-resolved, 65 unreachable, 0 unverified |
| Organizations | 213: 31 verified, 166 URL-resolved, 16 unreachable, 0 unverified |
| Data sources | 44: 0 verified, 41 URL-resolved, 3 unreachable, 0 unverified |
<!-- generated:counts:end -->

## Implemented and working

| Requirement | Status | Notes |
|---|---|---|
| 8 macro-systems, 6 layers, 30 domains, 150 subdomains, many-to-many mapping | Done | Invariants enforced by tests |
| Domain articles (30) and subdomain articles (150) | Done — AI-drafted, unreviewed | Word counts are in the generated block above and per domain in `reports/content-completeness.md`. All meet the minimum length; most exceed the upper target |
| Reading modes (beginner / professional / technical) | Done | Section-level audience tagging |
| Key takeaways, glossary links, knowledge checks, references, diagrams | Done | 4 knowledge checks and 8 key terms per domain; 12 SVG diagrams, not every domain has one |
| Interactive ecosystem graph | Done | Zoom, pan, search, select, expand/collapse, neighbourhood, relationship/type/layer filters, focus, reset, full screen, legend, arrows, shortest path, JSON + PNG export; radial, force, hierarchical, dependency layouts; system-flow and Sankey views; table alternative |
| Knowledge graph | Done | 774 nodes, 8,881 edges; JSON and Turtle export; no external database |
| Stakeholder atlas (54) with relationship map | Done | |
| Workflows (12, 112 stages) | Done | Stepper with participants, data, standards, AI opportunities, failure modes, security, branch/feedback transitions |
| Standards (24) + FHIR explorer (10 resources) | Done | Synthetic examples |
| Technologies (40) + AI-to-healthcare matrix | Done | |
| Company directory (213) with filters, comparison, segment diagram | Done | No financial metrics recorded |
| Economics explorer | Done | 25 topics, comparison table, synthetic Sankey, cost structure, worked claim; 6 sourced statistics |
| Multiscale explorer | Done | 7 levels, 13 concepts, 8 case studies (1 historical, 7 illustrative) |
| Infrastructure dependency atlas | Done | 12 sectors, dependency graph, scenario links |
| Simulations (6) | Done | Seeded, with equations, assumptions, limitations, reset; `docs/SIMULATION_MODELS.md` |
| Regulatory atlas (34) | Done | Status notes dated December 2026 |
| Data source registry (44), disciplines (32 + 10 combinations) | Done | Single pages with anchors |
| Learning paths (8, 65 modules, 190 checks) with local progress | Done | |
| Business opportunities (15) | Done | Qualitative; no market sizing |
| Search | Done | Full text, synonyms/acronyms, typo tolerance, type and layer filters, highlights, suggestions, URL state |
| Glossary | Done | 1,021 terms (177 curated + key terms from articles) |
| Light/dark theme, responsive layout, breadcrumbs, sidebar, skip link, keyboard shortcuts | Done | |
| Methodology page stating the taxonomy is not an official classification | Done | `/methodology` |
| Security headers, input validation, no secrets | Done | `docs/SECURITY.md` |
| Validation, unit tests, e2e tests, reports | Done | See below |
| AI tutor | Implemented, **not exercised against a live model** | Off by default; policy, retrieval, rate limit and disabled path are tested; an evaluation set and runner exist (`npm run eval:tutor`) but have not been run because no credentials were available |

## Tested

Run on 2026-12-10 on macOS; the CI workflow (`.github/workflows/ci.yml`) runs the same commands on pull requests and pushes to `main`.

- `npm run validate`: 0 errors, 0 incomplete.
- `npm run typecheck`, `npm run lint`: clean.
- `npm test`: 99 unit tests pass (taxonomy invariants, content integrity, internal links, graph integrity and evidence rules, RDF export, search relevance, simulations, tutor policy and evaluation set, uncited-claim heuristics, regulation freshness, review coverage, diagram coverage, generated documentation counts).
- `npm run build`: succeeds; all routes prerendered. Turbopack prints 5 "dynamic filesystem access" warnings from the build-time content loaders.
- `npm run test:e2e`: 219 Playwright tests pass across five projects: Chromium desktop, Firefox, WebKit, Pixel 7 and iPhone 14 viewports. They cover every navigation route without console errors; all 30 domain, 150 subdomain and 383 entity pages; search and its lazy loading; graph tiers, expansion, filters and table; reading modes; workflow stepper; simulations; learning progress; theme; keyboard; mobile overflow and drawer; trust signals; 404; security headers; APIs.
- Accessibility: axe-core (WCAG 2.0, 2.1 and 2.2 A and AA rules plus best practices) runs on all 30 top-level routes and 11 detail pages in the light theme and 5 pages in the dark theme, in Chromium. **0 violations remain, and no rule is excluded.** Violations found and fixed: touch targets under 24 px (home page domain links, graph relationship filters), heading levels that skipped (FHIR explorer, company directory, multiscale explorer), two unlabelled search landmarks, a duplicate breadcrumb landmark, scrollable diagram regions without keyboard access, an invalid `role` on simulation figures, and workflow stage buttons whose accessible name did not contain their visible text.
- Cross-browser defects found and fixed: horizontal page overflow on iPhone-width Safari on `/economics` and `/search`.

### Page weight (first visit, production build, Chromium, cache disabled)

Measured with `npm run measure:weight`. "Before" is the `main` branch before the hardening pass.

| Page | Before: transferred / decoded | After: transferred / decoded | Data fetched on load, after |
|---|---|---|---|
| `/search` | 1,302 KB / 4,467 KB | 648 KB / 2,314 KB | none (was the 685 KB / 2,266 KB search corpus) |
| `/ecosystem` | 1,009 KB / 6,311 KB | 800 KB / 2,934 KB | 26 KB / 190 KB first-paint graph (was the 252 KB / 3,667 KB full graph) |

The search corpus now loads when a query is typed: a title-and-summary index first (274 KB / 1,043 KB), then the full text (685 KB / 2,266 KB). A visit that searches therefore downloads more in total than before (1,767 KB against 1,302 KB); the saving is for visits that do not search, and results appear before the full text arrives. The larger graph files load only when a reader opens a view or tier that needs them.

## Not done or not verified

- **No human or expert review of any content.** Every article is `ai-drafted-unreviewed`; `/methodology#review-coverage` and `reports/review-coverage.md` show this from the data.
- **Citations are not claim-checked.** The generated block above gives the counts. "Verified" means the bibliographic or regulatory record was retrieved; full texts were generally not re-read.
- **Uncited claims.** `reports/uncited-claims.md` lists about 800 sentences that state a number, date or regulatory fact with no citation in the same sentence. It is a worklist from text heuristics, not a list of errors.
- **Regulation entries.** 11 of 34 were compared with a primary source on 2026-12-10 and 2 more record a viewing on 2026-12-09; 21 have never been checked and say so on their pages.
- **Knowledge graph.** 112 edges that were labelled factual without a source are now labelled curated (`reports/graph-evidence.md` lists them). External identifiers are missing where a lookup was ambiguous: 2 diseases, 1 protein, 92 organizations, 13 standards, 4 standards bodies.
- **Organizations:** 31 of 213 checked against the organization's website; 166 URL-resolved only; 16 unreachable.
- **Data source licence/access text** not confirmed against provider terms, apart from the GO, MONDO and ChEBI licences.
- **Accessibility** is measured by automated checks only. No manual screen-reader or switch-device testing was done, and axe ran in Chromium only. The Cytoscape graph canvas is not exposed to assistive technology; the table view beside it is the accessible alternative.
- **AI tutor** is still off and has never been run against a live model. `evals/tutor-questions.json` holds 30 questions with expected behaviour and `npm run eval:tutor` runs them when `ANTHROPIC_API_KEY` is set; no key was available, so only the skip path and the grader's unit tests ran.
- **CI** has not yet run on GitHub; the workflow was written and its commands were run locally.
- The Turtle export uses the placeholder namespace `https://YOUR-DOMAIN/ns/` until `ATLAS_NAMESPACE` is set.
- No visual regression tests. The ten diagrams added in this pass were checked by eye once.
- Data sources and disciplines do not have individual pages.
- Infrastructure graph labels are small at default zoom (zoomable).

## Claims flagged for human review

The first build flagged the items below as stated from memory or time-sensitive. On 2026-12-10 each was compared with primary sources by an AI model; **the outcome for every item is in `docs/CLAIMS_REVIEW.md`**. That check is not human review. Still open for a human reviewer:

- **Regulation:** the supersession chain in the FDA CDS guidance entry; sentences in four articles that describe HTI-1 source-attribute requirements without the removal that takes effect on 28 December 2026; three new facts about the October 2026 ONC rule and the ICH E6(R3) Annex 2 date that entries do not yet state.
- **Clinical/AI evidence:** "spread quickly" and "helped" for stroke triage software; "one of the few" for the retinopathy screening code; "first" for the 2024 sepsis De Novo; the effect of the 2021 E/M change on notes.
- **History:** unconfirmed sentences in the imatinib case study; "rising steeply" attributed to Bagust 1999.
- **Licensing:** the HPO licence appears stricter than the text says.
- **Organizations:** the Philips entry is out of date on recall remediation.
- **Maturity labels** in the technology matrix are editorial judgements.

## Deviations from the original specification

- Articles use 22 canonical sections plus metadata-driven blocks rather than 28 separately authored parts; non-applicable sections are omitted and listed.
- Workflow diagrams use custom SVG (not React Flow); Sankey uses d3-sankey.
- The Turtle export maps predicates to Biolink, schema.org, SKOS and Dublin Core where they fit (`docs/ONTOLOGY.md`) and keeps a placeholder namespace until `ATLAS_NAMESPACE` is set.
