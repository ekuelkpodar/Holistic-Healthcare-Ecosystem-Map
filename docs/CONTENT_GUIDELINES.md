# Content guidelines

These rules apply to every author (human or AI) adding content to the Healthcare Ecosystem Atlas.
The Atlas is **educational**. It is not medical, legal, regulatory or investment advice.

## 1. Where things live

| What | Path | Schema (`lib/schemas.ts`) |
|---|---|---|
| Taxonomy (30 domains, 150 subdomains) — **do not edit** | `data/taxonomy.json` | `DomainStub` |
| Canonical ID registry — **do not edit** | `data/registry.json` | — |
| Domain metadata | `data/domain-meta/<domain-slug>.json` | `DomainMeta` |
| Domain article | `content/domains/<domain-slug>.md` | `DomainArticleFrontmatter` |
| Subdomain article | `content/subdomains/<domain-slug>/<subdomain-slug>.md` | `SubdomainFrontmatter` |
| References (one file per authoring batch) | `data/references/<batch>.json` (array) | `Reference` |
| Technologies (batch files) | `data/technologies/<batch>.json` (array) | `Technology` |
| Companies (batch files) | `data/companies/<batch>.json` (array) | `Company` |
| Curated glossary (batch files) | `data/glossary/<batch>.json` (array) | `GlossaryTerm` |
| Standards / FHIR examples | `data/standards.json`, `data/synthetic/fhir-examples.json` | `Standard`, `FhirExample` |
| Regulations | `data/regulations.json` | `Regulation` |
| Stakeholders | `data/stakeholders.json` | `Stakeholder` |
| Data sources | `data/data-sources.json` | `DataSource` |
| Workflows | `data/workflows.json` | `Workflow` |
| Disciplines | `data/disciplines.json` `{disciplines, combinations}` | `Discipline`, `DisciplineCombination` |
| Learning paths | `data/learning-paths.json` | `LearningPath` |
| Opportunities | `data/opportunities.json` | `Opportunity` |
| Economics | `data/economics.json` `{topics, statistics}` | `EconomicsTopic`, `SourcedStatistic` |
| Multiscale | `data/multiscale.json` `{levels, concepts, caseStudies}` | `ScaleLevel`, `ComplexityConcept`, `CaseStudy` |
| Infrastructure | `data/infrastructure.json` | `InfraDependency` |
| Curated knowledge graph | `data/graph/curated.json` `{nodes, edges}` | `CuratedGraph` |

Read the Zod schema for the thing you are writing **before** writing it; field names and minimum lengths are enforced.

Validate with:

    npx tsx scripts/validate-content.ts --filter <substring-of-your-files>

Fix every `✗` error that mentions your files. "Incomplete" items for files outside your assignment are expected.

## 2. IDs and cross-references

- Use **only** IDs that exist in `data/taxonomy.json` (`d01`…`d30`, `d01-s1`…`d30-s5`) and `data/registry.json`
  (`tech-…`, `std-…`, `reg-…`, `stk-…`, `co-…`, `ds-…`, `wf-…`, `disc-…`, `sim-…`). Never invent an ID in these namespaces.
- Reference IDs are yours to create: `ref-<batch>-<short-slug>` (e.g. `ref-d01-jumper-2021-alphafold`). Put them in
  `data/references/<batch>.json`. Every `referenceIds` entry must exist there (or in another references file).
- Internal Markdown links must point to real routes:
  `/domains/<domain-slug>`, `/domains/<domain-slug>/<subdomain-slug>`, `/technologies/<id without tech->`,
  `/standards/<id without std->`, `/regulations/<id without reg->`, `/stakeholders/<id without stk->`,
  `/companies/<id without co->`, `/workflows/<id without wf->`, `/simulations/<id without sim->`,
  and the static routes in `lib/routes.ts` (e.g. `/glossary`, `/economics`, `/knowledge-graph`, `/standards/fhir-explorer`).
- Link generously: every article should link to several related domains, subdomains, standards, technologies or workflows
  in running prose. The Atlas must read as one interconnected body of knowledge, not disconnected pages.

## 3. Article format

Articles are Markdown with YAML front matter. Use `##` headings **exactly** as listed below (a subset is fine; order as listed).
Never use `#` (h1). `###` sub-headings, tables, lists and fenced code are welcome. No raw HTML. No images.

Inline citations: write `[[ref-id]]` immediately after the sentence it supports; the id must also be in front matter `referenceIds`.
Diagrams: a line containing only `{{diagram:<name>}}` embeds a built-in SVG diagram. Names are listed in `lib/diagram-names.ts`.
Math: use plain text / Unicode or fenced code blocks (no LaTeX).

### Domain article — target 1,000–2,000 words

```
---
id: d01
referenceIds: [ref-d01-..., ...]      # at least 3; typically 6–12
---
## Executive summary
## Plain-language explanation
## Historical development
## Scientific and technical foundations
## Problems addressed
## How it works
## Healthcare workflow
## Stakeholders
## Data inputs and outputs
## Algorithms and AI applications
## Software architecture
## Hardware and physical infrastructure
## Interoperability standards
## Representative companies and institutions
## Public datasets
## Regulatory considerations
## Privacy and cybersecurity risks
## Limitations
## Implementation challenges
## Economic and business considerations
## Research opportunities and future developments
## Practical example
## Sections not applicable
```

- Cover everything named in the domain's `scope` field in `data/taxonomy.json`.
- Omit sections that are genuinely inapplicable and list them, with a one-line reason each, under
  `## Sections not applicable`. Do not write generic filler to fill a heading.
- `## Practical example` must begin with the words **"Hypothetical example:"** and use invented, clearly synthetic details.
- Related domains, key terms, takeaways and knowledge checks live in the domain-meta JSON, not the article.

The reading-mode switcher shows sections by audience (see `lib/sections.ts`): write "Plain-language explanation" for a
curious newcomer with no jargon; write the technical sections for engineers and scientists; write workflow/economics/
regulatory sections for industry professionals.

### Subdomain article — target 400–800 words

```
---
id: d01-s1
summary: One or two sentences (≥ 40 characters).
technologyIds: [tech-..., ...]
relatedSubdomainIds: [d01-s2, d03-s1, ...]     # include subdomains from other domains where relevant
keyTerms:
  - term: Term
    definition: A self-contained definition of at least 20 characters.
referenceIds: [ref-...]
reviewStatus: ai-drafted-unreviewed
---
## Overview
## Plain-language explanation
## How it works
## Workflow and stakeholders
## Data, algorithms and AI
## Standards and infrastructure
## Regulation, privacy and risk
## Limitations and challenges
## Economics and adoption
## Research directions
## Practical example
```

- Provide 3–5 `keyTerms` per subdomain and 5–8 per domain meta. These feed the global glossary, so define each term so it
  stands alone, and prefer terms not already obvious duplicates of the subdomain title. Quote YAML strings containing colons.

## 4. Accuracy and integrity (non-negotiable)

1. **Never fabricate** publications, DOIs, PMIDs, datasets, statistics, company facts, product names, regulatory
   decisions, dates or quotations. If you are not confident a specific fact is true, leave it out or state the uncertainty.
2. **Numbers**: do not state market sizes, adoption rates, funding, revenue, valuations, customer counts, employee counts
   or market share. Well-established scientific constants and definitional numbers are fine (e.g. "the human genome is
   about 3 billion base pairs", "Phase 3 trials typically enroll hundreds to thousands of participants"). Any published
   statistic needs a citation and a year.
3. **References**: cite authoritative, stable sources you are confident exist — agency pages (FDA, CMS, ASTP/ONC, NIH,
   CDC, AHRQ, WHO, EMA), standards bodies (HL7, DICOM/NEMA, X12, NCPDP, ISO, IEC, NIST, W3C, CDISC, OHDSI), database
   home pages, and landmark peer-reviewed papers. Give a DOI/PMID in `identifier` **only if you are certain**; otherwise
   `null`. Prefer a stable landing-page URL over a deep link you are unsure of.
   - Set `verificationStatus: "unverified"` unless you actually checked the source with a tool in this session
     (e.g. a PubMed lookup or a successful fetch), in which case use `"verified"` and set `accessDate`.
   - Never claim verification you did not perform.
4. **Evidence language**: distinguish established evidence from hypotheses; research prototypes from deployed products;
   regulatory authorization (e.g. FDA 510(k) clearance, De Novo, PMA) from general commercial availability; AI
   demonstrations from clinically validated systems; statistical association from causal mechanism.
5. **Jurisdiction**: label US-specific rules as US-specific (HIPAA, CMS, CPT, X12, Medicare/Medicaid). Do not imply
   a standard version or rule is legally mandated unless it is; distinguish statutes, regulations, guidance,
   voluntary standards and institutional policy.
6. **Recency**: the knowledge behind AI-drafted content has a cutoff. For fast-moving facts (company ownership,
   pending rules, compliance dates), say "as of <year>" and avoid asserting current status you cannot confirm.
7. **Synthetic only**: every example patient, claim, payload or scenario is invented and labelled synthetic/hypothetical.
   Never include real patient data. Cybersecurity content is defensive and conceptual — no exploit or attack instructions,
   no real facility vulnerabilities.
8. **Not advice**: no diagnosis, individual treatment recommendations, legal conclusions or compliance guarantees.
9. **Licensing**: do not reproduce licensed content. CPT codes/descriptors are AMA copyright — mention only a few
   well-known codes illustratively, with no long descriptor tables. SNOMED CT, UMLS, ICD, LOINC, X12 and NCPDP have their
   own terms; describe the licensing rather than copying content. X12/NCPDP examples must be short, synthetic,
   structural illustrations.
10. All AI-drafted content carries `reviewStatus: "ai-drafted-unreviewed"` and `lastReviewedAt: null` until a human reviews it.

## 5. Style

- Precise, neutral, encyclopedic; explain mechanisms and reasons, not marketing claims.
- Define an acronym at first use in each article.
- Companies are *representative examples*, not endorsements or rankings; reference only companies in `data/registry.json`.
- Prefer concrete mechanisms ("the interface engine transforms an HL7 v2 ORU^R01 message into…") over vague generalities.
- Write complete JSON (UTF-8, 2-space indent, no comments, no trailing commas).
