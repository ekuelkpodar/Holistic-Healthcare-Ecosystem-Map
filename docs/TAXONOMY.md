# Taxonomy

**This is a custom educational taxonomy created for the Atlas. It is not an official classification of the WHO, FDA, CMS or any other body.**

## Two views

1. **Macro-systems (8)** — `data/macro-systems.json`. A high-level organizing view: biology and life sciences; clinical healthcare delivery; medical technology and devices; digital infrastructure; healthcare operations; public and population health; healthcare financing and economics; regulation, governance and ethics.
2. **Layers (6) → domains (30) → subdomains (150)** — `data/layers.json`, `data/taxonomy.json`. The detailed encyclopedia.

The mapping between domains and macro-systems is **many-to-many** (`macroSystemIds` on each domain).

## Identifiers

| Entity | Id pattern | Route |
|---|---|---|
| Macro-system | `sys-…` | `/ecosystem/systems/<slug>` |
| Layer | `layer-1` … `layer-6` | `/domains#<slug>` |
| Domain | `d01` … `d30` | `/domains/<slug>` |
| Subdomain | `d01-s1` … `d30-s5` | `/domains/<domain-slug>/<slug>` |

Ids never change. Names and slugs can be revised, but a slug change breaks external links, so treat slugs as stable too.

## Invariants (enforced by `tests/unit/content.test.ts` and the validator)

- exactly 8 macro-systems, 6 layers, 30 domains, 5 subdomains per domain (150);
- every domain belongs to one layer and at least one macro-system; every macro-system contains at least one domain;
- every domain has metadata (`data/domain-meta/<slug>.json`) and an article; every subdomain has an article.

## Extending

The five subdomains per domain are a baseline. To add related topics without breaking the invariant, add them as glossary terms, curated graph nodes, or sections inside an article (domain 09 does this under "Related specialties").

## Article structure

Domain articles use the canonical headings in `lib/sections.ts` (executive summary, plain-language explanation, history, foundations, problems addressed, how it works, workflow, stakeholders, organizations, technologies, data, standards, regulation, economics, AI applications, infrastructure, implementation challenges, security and privacy, ethics, limitations, future directions, practical example). Sections that do not apply are omitted and listed under "Sections not applicable". Related domains, glossary terms, knowledge checks and references come from metadata.
