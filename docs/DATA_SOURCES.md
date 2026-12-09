# Data sources and licensing

## What the Atlas ships

Only its own curated content: descriptions, relationships and links. It does **not** bundle, mirror or call any external dataset, and it works offline.

## Registry

`data/data-sources.json` lists 44 public datasets and documentation sources (shown at `/data-sources`) with maintainer, access requirements, API availability, formats, licence/terms, redistribution status and privacy classification. An automated check on 2026-12-09 found 41 URLs resolving and 3 unreachable; **licence and access descriptions were written from model knowledge and have not been confirmed against each provider's current terms**.

## Using an external source later

Add an adapter rather than calling an API from a page. Requirements: respect rate limits and authentication; cache responses; record retrieval date and licence with the data; never fetch a user-supplied URL (SSRF); keep controlled-access data out of the repository.

## Terminologies and standards

SNOMED CT, CPT, LOINC, ICD, RxNorm, X12, NCPDP, DICOM, CDISC and similar are **described, not reproduced**. Code examples are minimal, synthetic, and use reserved or obviously fake identifiers. Check each owner's licence before adding any coded content.

## References

`data/references/*.json` holds 845 citations. Status on 2026-12-09: 266 verified (bibliographic metadata confirmed against PubMed, Crossref, arXiv or the source page — full text generally not re-read), 514 URL resolved (content not reviewed), 65 URL unreachable to an automated request, 0 unchecked. `reports/source-verification.md` has the per-file breakdown.

## Synthetic data

`data/synthetic/` (FHIR examples, economics illustrations) and all simulation inputs are invented. No real patient information exists anywhere in the repository.
