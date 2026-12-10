# Healthcare Ecosystem Atlas — working notes for AI coding agents

@AGENTS.md

## What this is
A statically generated Next.js (App Router) encyclopedia + interactive systems map of healthcare. All content is data: JSON in `/data`, Markdown in `/content`. Pages, search index and knowledge graph are derived at build time. No database, no auth, no analytics.

## Commands
- `npm run dev` — dev server · `npm run build` (runs the content validator first) · `npm start`
- `npm run validate` — schema + referential integrity + completeness (`--filter <text>` to scope)
- `npm run typecheck` · `npm run lint` · `npm test` (vitest) · `npm run test:e2e` (Playwright; needs a build)
- `npm run report` — writes `reports/*.md` · `npm run check:links -- --write` — honest URL status update

## Rules that matter
- **Next 16 differs from older versions**: `params` is a Promise; read `node_modules/next/dist/docs/` before using an unfamiliar API.
- **Never hard-code content in components.** Add/extend a Zod schema in `lib/schemas.ts`, put data in `/data` or `/content`, load via `lib/data.ts`.
- **IDs are canonical** (`data/registry.json`, `data/taxonomy.json`): `d01`…`d30`, `d01-s1`, `tech-`, `std-`, `reg-`, `stk-`, `co-`, `ds-`, `wf-`, `disc-`, `sim-`, `ref-`. Do not rename; routes derive from them.
- **The taxonomy is fixed at 8 systems / 6 layers / 30 domains / 150 subdomains** and is a custom educational framework — never describe it as an official WHO/FDA/CMS classification.
- **Integrity**: no invented statistics, revenue, funding, valuations, headcount, customers, market share or regulatory decisions. Numbers are either cited (`[[ref-id]]`) or labelled synthetic. Never set `verificationStatus: "verified"` or a review status above `ai-drafted-unreviewed` unless that check really happened. Synthetic patients only.
- **No medical, legal or compliance advice**; infrastructure/cybersecurity content stays generic and defensive.
- Authoring rules for articles: `docs/CONTENT_GUIDELINES.md`. Article headings must be the canonical ones in `lib/sections.ts` (they drive reading modes).
- Markdown renders without raw HTML. Diagrams are referenced as `{{diagram:name}}` (names in `lib/diagram-names.ts`).
- Client components: named `lucide-react` imports only; URL/localStorage state is read in an effect after mount.
- The tutor (`lib/tutor`, `app/api/tutor`) must stay off by default, grounded in retrieved Atlas text, tool-less, and must refuse personal medical questions.
- After any content change run `npm run validate && npm test`. Don't commit unless asked.
