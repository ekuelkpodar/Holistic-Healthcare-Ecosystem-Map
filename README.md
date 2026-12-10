# Healthcare Ecosystem Atlas

> This repository is named `Holistic-Healthcare-Ecosystem-Map`; the application it contains is called the **Healthcare Ecosystem Atlas**. They are the same project.

**Understanding the interconnected systems of human health, medicine, biotechnology, artificial intelligence, economics and healthcare infrastructure.**

An interactive encyclopedia, systems map and learning platform. It runs entirely from the files in this repository: no database, accounts, analytics or AI service is required.

> **Read this first.** The taxonomy (8 macro-systems, 6 layers, 30 domains, 150 subdomains) is a **custom educational framework, not an official WHO, FDA or CMS classification**. All articles were **drafted by an AI model and have not been reviewed by subject-matter experts**. Nothing here is medical, legal, compliance or investment advice. See `/methodology` in the app and `docs/IMPLEMENTATION_STATUS.md`.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build        # validates content, then prerenders every page statically
npm start            # http://localhost:3000
```

Requires Node.js 20.9+ (developed on Node 22).

## What is in it

| Area | Route | Contents |
|---|---|---|
| Ecosystem map | `/ecosystem` | Interactive graph (radial / force / hierarchical / dependency layouts), system-flow view, Sankey, table alternative, path finding, JSON/PNG export |
| Encyclopedia | `/domains` | 30 domain + 150 subdomain articles with beginner / professional / technical reading modes, key takeaways, diagrams, knowledge checks, references |
| Knowledge graph | `/knowledge-graph` | Typed, directed relationships between every entity, each with an evidence tier; JSON and RDF/Turtle export (`/api/graph`, `/api/graph/turtle`) |
| AI & technology | `/technologies` | 40 technologies and an AI-to-healthcare matrix |
| Standards | `/standards` | 24 standards and a FHIR resource explorer with 10 synthetic resources |
| Regulation | `/regulations` | 34 instruments (US, EU, international) |
| Industry | `/stakeholders`, `/companies`, `/workflows`, `/opportunities` | 54 stakeholder types, 213 organizations with comparison, 12 step-through workflows, 15 opportunity analyses |
| Economics | `/economics` | 25 topics, payment-model comparison, synthetic money-flow Sankey, sourced statistics |
| Systems | `/multiscale`, `/infrastructure`, `/simulations` | Molecules-to-society explorer with 8 case studies, 12 infrastructure dependencies, 6 seeded simulations |
| Reference | `/data-sources`, `/disciplines`, `/glossary` | 44 public data sources, 32 disciplines, 1,000+ glossary terms |
| Learning | `/learning`, `/search`, `/tutor` | 8 learning paths with local progress, full-text search with acronym expansion, optional AI tutor (off by default) |

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` / `build` / `start` | Develop, build, serve |
| `npm run validate` | Schema, referential-integrity and completeness checks (`npm run validate:strict` fails on incomplete items) |
| `npm run typecheck` / `npm run lint` | TypeScript and ESLint |
| `npm test` | Unit tests (taxonomy invariants, content integrity, graph, search, simulations, tutor policy) |
| `npm run test:e2e` | Playwright end-to-end tests against the production build (`npm run build` first; first time: `npx playwright install`; runs Chromium, Firefox and WebKit) |
| `npm run report` | Writes the reports in `reports/` (completeness, source verification, graph evidence, review coverage) and the generated counts in `docs/IMPLEMENTATION_STATUS.md` |
| `npm run build:search` / `build:graph` | Writes the search corpus and graph (JSON + Turtle) to `generated/` for reuse |
| `npm run check:links -- --write` | Re-checks unverified/unreachable URLs and records the outcome |
| `npm run check:claims` | Lists every sentence with a number, date or regulatory statement and no citation in `reports/uncited-claims.md`. Report only |
| `npm run eval:tutor` | Runs the tutor evaluation set (`evals/tutor-questions.json`) when `ANTHROPIC_API_KEY` is set; skips otherwise |
| `npm run measure:weight` | Measures first-visit page weight for `/search` and `/ecosystem` against a running production build |

## Deployment

The app is a standard Next.js server build; every page is prerendered and only `/api/tutor` runs on demand.

- **Any Node host / container:** `npm ci && npm run build && npm start` (set `PORT` as needed). Put it behind HTTPS.
- **Vercel or similar:** import the repository; the default Next.js settings work. No environment variables are required.
- **Optional tutor:** set `TUTOR_ENABLED=true` and `ANTHROPIC_API_KEY` in the host's secret store (see `.env.example`). Its rate limiter is in-memory per instance; use a shared store if you run several instances.

Security headers (CSP, `nosniff`, frame denial, referrer and permissions policies) are set in `next.config.ts`.

## Project layout

```
app/            routes (App Router); pages are server components reading lib/data.ts
components/     UI: layout, encyclopedia, graphs, diagrams, workflows, simulations, search, learning, tutor
content/        Markdown articles: domains/<slug>.md, subdomains/<domain>/<slug>.md
data/           canonical JSON: taxonomy, registry, entities, references, glossary, graph, synthetic examples
lib/            schemas (Zod), loaders, graph builder, search, simulations, tutor
scripts/        validate-content, generate (search/graph/reports), check-links
tests/          unit (vitest) and e2e (Playwright)
docs/           architecture, taxonomy, ontology, data sources, security, simulations, roadmap, status
reports/        generated content and verification reports
```

## Documentation

`docs/ARCHITECTURE.md` · `docs/TAXONOMY.md` · `docs/ONTOLOGY.md` · `docs/DATA_SOURCES.md` · `docs/SIMULATION_MODELS.md` · `docs/SECURITY.md` · `docs/CONTENT_GUIDELINES.md` · `docs/ROADMAP.md` · `docs/IMPLEMENTATION_STATUS.md`

## Licence

- **Code** (everything outside `/content` and `/data`): MIT, see [`LICENSE`](LICENSE).
- **Content** (`/content` and `/data`: articles, entity records, glossary, taxonomy, curated graph, synthetic examples): Creative Commons Attribution 4.0 International (CC BY 4.0), see [`LICENSE-CONTENT`](LICENSE-CONTENT). Reuse is welcome with attribution to "Healthcare Ecosystem Atlas"; please keep the notice that the content is AI-drafted and unreviewed.

These licences cover original Atlas material only. Third-party terminologies and standards (SNOMED CT, CPT, LOINC, ICD, X12, DICOM and others) are described, not reproduced, and remain subject to their owners' terms. Organization names and trademarks belong to their owners; listing is not endorsement.
