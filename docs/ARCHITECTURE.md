# Architecture

## Shape of the system

```
/data (JSON) + /content (Markdown)      canonical, versioned, human-editable
        │  Zod schemas (lib/schemas.ts)
        ▼
lib/data.ts loaders ──► lib/graph.ts (knowledge graph)   lib/search/docs.ts (search corpus)   lib/stats.ts
        │
        ▼
app/** server components ──► 615 statically prerendered pages
        │
        └─ client "islands": graph explorer, reading modes, workflows, simulations, search, filters, learning progress
```

There is no database and no server state. The only on-demand code is `POST /api/tutor`, which is disabled by default.

## Decisions

| Decision | Choice | Why |
|---|---|---|
| Framework | Next.js 16 App Router, React 19, TypeScript | Static generation of every page with small interactive islands |
| Content storage | JSON + Markdown with front matter, validated by Zod | Content is reviewable in pull requests; nothing is hard-coded in components; a real database can be added later behind `lib/data.ts` |
| Identity | Canonical ID registry (`data/registry.json`, `data/taxonomy.json`); routes derive from ids | Stable links and cheap referential-integrity checks |
| Reading modes | One article; each canonical `##` heading is tagged with audiences (`lib/sections.ts`) | Avoids writing every article three times and keeps modes consistent |
| Citations | `[[ref-id]]` tokens resolved against `data/references/*.json` | Every citation carries a verification status |
| Knowledge graph | Derived at build time from canonical data plus `data/graph/curated.json`; served as static JSON and Turtle | No graph database; the graph cannot drift from the pages |
| Graph rendering | Cytoscape.js (loaded on demand) with progressive disclosure | 8,881 edges are never drawn at once; a table alternative gives keyboard and screen-reader access |
| Sankey / flows | `d3-sankey` + hand-written SVG | Server-renderable, themeable, accessible |
| Workflow diagrams | Custom SVG stepper instead of React Flow | Smaller bundle; full control of keyboard behaviour |
| Charts | Recharts, isolated in `components/simulations/shared.tsx` | Only simulation pages pay for it |
| Search | MiniSearch in the browser over `/api/search-index` (static) with synonym/acronym expansion | Works offline, no search service |
| Styling | Tailwind CSS 4 with CSS variables; `data-theme` attribute for light/dark | One token set; no-flash theme script |
| Simulations | Pure, seeded functions in `lib/simulations`, UI separate | Deterministic and unit-testable |
| Tutor | Provider adapter (`lib/tutor/provider.ts`), local retrieval, policy pre-filter | Optional, replaceable, off by default |

## Build pipeline

`npm run build` → `prebuild` runs `scripts/validate-content.ts` (fails on schema or reference errors) → Next prerenders all routes (`generateStaticParams` with `dynamicParams = false`, so unknown slugs are 404).

## Adding content

1. Add or edit JSON/Markdown. New entity types need a schema in `lib/schemas.ts`, a loader in `lib/data.ts`, and a rule in the validator.
2. `npm run validate` then `npm test`.
3. If the entity should be searchable or appear in the graph, extend `lib/search/docs.ts` / `lib/graph.ts`.

## Known trade-offs

- The search corpus is about 2.2 MB of JSON (less compressed) and is fetched when `/search` opens.
- `/api/graph` is about 4 MB; the explorer fetches it once per page visit.
- The CSP allows inline scripts and styles because Next.js bootstraps with inline scripts; a nonce-based CSP would require dynamic rendering.
