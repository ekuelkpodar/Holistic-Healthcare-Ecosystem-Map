# Implementation status

Status on 2026-12-09. Counts are not restated by hand: the block below is rewritten by `npm run report` from the same data as `reports/content-completeness.md`, and a unit test fails if it is stale.

<!-- generated:counts:start (npm run report) -->
| Measure | Value |
|---|---|
| Validation | 0 errors, 0 incomplete |
| Domain articles | 30 articles, 62,392 words (article body, front matter excluded) |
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
| AI tutor | Implemented, **not exercised against a live model** | Off by default; policy, retrieval, rate limit and disabled path are tested; the provider call itself has never been run because no credentials were available |

## Tested

- `npm run validate`: 0 errors, 0 incomplete.
- `npm run typecheck`, `npm run lint`: clean.
- `npm test`: 62 unit tests pass (taxonomy invariants, content integrity, internal links, graph integrity, search relevance, simulations, tutor policy).
- `npm run build`: succeeds; all routes prerendered.
- `npm run test:e2e`: 58 Playwright tests pass on Chromium (desktop + Pixel 7 viewport): every navigation route renders without console errors; all 30 domain, 150 subdomain and 383 entity pages return 200; search; graph expand/collapse/filters/table; reading modes; workflow stepper; simulations; filters; learning progress; theme; keyboard; mobile overflow and drawer; 404; security headers; APIs.

## Not done or not verified

- **No human or expert review of any content.** Every article is `ai-drafted-unreviewed`.
- **Citations are not claim-checked.** 266 of 845 references had bibliographic metadata confirmed; full texts were generally not re-read. 514 only had their URL resolve; 65 were unreachable to an automated request.
- **Organizations:** 31 of 213 checked against the organization's website; 166 URL-resolved only; 16 unreachable.
- **Data source licence/access text** not confirmed against provider terms.
- No automated accessibility audit (axe/Lighthouse) and no manual screen-reader testing; accessibility was built in but is unmeasured.
- Only Chromium was tested. No CI configuration. No performance measurement.
- No licence file for the repository.
- Data sources and disciplines do not have individual pages.
- Infrastructure graph labels are small at default zoom (zoomable).

## Claims flagged for human review

Recorded by the drafting process as stated from memory or time-sensitive:

- **Regulation (changed in 2026; primary-source summaries only skimmed):** ONC rule of 2026-10-28 removing/revising HTI-1 certification criteria; HIPAA Privacy Rule final rule of 2026-11-19; EU AI Act high-risk date changes; FDA CDS guidance (January 2026) and device cybersecurity guidance (February 2026) versions; CMS-0057-F compliance dates; EU MDR/IVDR transition and EHDS dates; ICH E6(R3) timing; HIPAA Security Rule proposal status.
- **Clinical/AI evidence stated without a dedicated citation:** electronic AKI alert trial results; adenoma detection with polyp-detection software; Medicare add-on payment for a stroke triage tool; a procedure code for autonomous retinopathy screening; E/M documentation changes; De Novo authorizations for CT-derived FFR (2014) and an AI sepsis tool (2024); first over-the-counter CGM (2024); smartwatch sleep-apnea features; revision of a vendor sepsis model.
- **History:** details of the imatinib case study; findings attributed to Bagust 1999 and Aiken 2002.
- **Licensing statements** for HPO, ChEBI, MONDO and GO.
- **Maturity labels** in the technology matrix are editorial judgements.
- One listed organization's entry may be outdated regarding a product recall and market status.

## Deviations from the original specification

- Articles use 22 canonical sections plus metadata-driven blocks rather than 28 separately authored parts; non-applicable sections are omitted and listed.
- Workflow diagrams use custom SVG (not React Flow); Sankey uses d3-sankey.
- The "optional" Turtle export is implemented with a placeholder namespace.
