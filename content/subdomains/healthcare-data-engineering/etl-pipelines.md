---
id: d18-s3
summary: ETL pipelines extract data from clinical source systems, transform them through parsing, identity resolution, terminology and unit normalization, and load them into analytic models, with testing, quality checks and lineage at each step.
technologyIds: [tech-distributed-systems, tech-natural-language-processing, tech-anomaly-detection, tech-large-language-models]
relatedSubdomainIds: [d18-s1, d18-s2, d18-s4, d17-s1, d17-s2, d17-s5, d19-s5, d20-s3, d23-s3]
keyTerms:
  - term: ETL and ELT
    definition: Extract-transform-load processes reshape data before loading them into the target store, whereas extract-load-transform processes load raw data first and transform them inside the target platform.
  - term: Idempotent job
    definition: A pipeline step that produces the same result whether it runs once or several times on the same input, which allows safe retries after failures without creating duplicates.
  - term: Source-to-concept map
    definition: A lookup table that relates each local or source code to a standard vocabulary concept, used during transformation to populate standardized fields.
  - term: Data quality check
    definition: An automated test, such as a range, uniqueness, referential or distribution rule, that is run on a dataset and whose pass or fail result is recorded with the data.
  - term: Late-arriving data
    definition: Records that reach a pipeline after the period they describe has already been processed, such as a corrected laboratory result, and that must be merged without corrupting earlier outputs.
referenceIds:
  - ref-d16-d18-book-of-ohdsi
  - ref-d16-d18-ohdsi-cdm
  - ref-d16-d18-kahn-2016-data-quality
  - ref-d16-d18-hl7-v2-to-fhir
  - ref-d16-d18-hl7-bulk-data
  - ref-d16-d18-w3c-prov
reviewStatus: ai-drafted-unreviewed
---
## Overview

ETL stands for extract, transform, load. In healthcare the "transform" step carries most of the difficulty, because it is where clinical meaning must be preserved while structure and codes are changed. A pipeline is a sequence of such steps, scheduled or continuous, with monitoring and tests. Pipelines populate [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses) and the refined zones of [data lakes](/domains/healthcare-data-engineering/healthcare-data-lakes).

## Plain-language explanation

An ETL pipeline is an assembly line for data. Raw material comes in from hospital systems. At each station something is done: records are read, people are matched, codes are translated into a common language, units are converted, obvious errors are flagged. At the end, clean and consistently labelled data come off the line, with a tag showing how they were made.

## How it works

{{diagram:data-pipeline}}

**Extract.** Sources and methods include nightly queries against the EHR reporting database, change data capture from transaction logs, [HL7 v2](/domains/healthcare-interoperability/hl7-v2) message streams, FHIR Bulk Data export [[ref-d16-d18-hl7-bulk-data]], and flat files such as claims. Incremental extraction uses timestamps or log positions to pick up only changes.

**Transform.** Typical steps, in order:

1. Parse and validate structure; quarantine malformed records.
2. Resolve patient, provider and location identities (see [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution)).
3. Map codes with source-to-concept maps: local laboratory codes to [LOINC](/standards/loinc), formulary items to [RxNorm](/standards/rxnorm), diagnoses to [SNOMED CT](/standards/snomed-ct).
4. Normalize units, dates and time zones.
5. Apply business rules, for example which of several result statuses counts as final, or how overlapping bed assignments become one visit.
6. Deduplicate and handle corrections and deletions.

**Load.** Data are written to the target model with inserts, updates or merges. For an OMOP target, the OHDSI community describes a recommended process: profile the source, design mappings from source tables to CDM tables, map source codes to standard concepts, implement the ETL, and evaluate quality, with open tools for each step [[ref-d16-d18-book-of-ohdsi]] [[ref-d16-d18-ohdsi-cdm]].

**Streaming variants.** When data must be minutes rather than hours old, events are processed continuously. HL7's v2-to-FHIR mappings provide a standard starting point for converting message segments to resources [[ref-d16-d18-hl7-v2-to-fhir]]. The pipeline must cope with out-of-order and late-arriving messages and must be idempotent.

## Workflow and stakeholders

Data engineers write and operate pipelines. Clinical informaticists, pharmacists and laboratory staff review mappings, because a mapping decision is a clinical-meaning decision. Analysts report anomalies they find downstream. Changes to source systems should be announced to the data team through change control, although in practice unannounced changes are a leading cause of breakage.

## Data, algorithms and AI

Mapping tools use lexical similarity to propose candidate concepts for human approval. [Natural language processing](/technologies/natural-language-processing) steps extract coded facts from text. [Large language models](/technologies/large-language-models) are being tried for mapping suggestions and for generating transformation code; outputs need review, since a fluent but wrong mapping is difficult to spot later. [Anomaly detection](/technologies/anomaly-detection) on row counts, null rates and value distributions provides early warning of upstream changes.

## Standards and infrastructure

Pipelines are code and are managed as such: version control, automated tests with synthetic fixtures (see [synthetic healthcare data](/domains/healthcare-data-engineering/synthetic-healthcare-data)), separate development and production environments, and orchestrators that manage dependencies and retries. Each run should emit lineage, recording which inputs and code version produced which outputs, which can be modelled using W3C PROV concepts [[ref-d16-d18-w3c-prov]]. Reliability techniques are shared with [distributed systems](/domains/healthcare-cloud-and-computing/distributed-systems).

## Regulation, privacy and risk

Pipelines handle identifiable data at every stage, including in logs, temporary files and error queues, which are easy to overlook in access reviews. Where outputs feed regulatory submissions, payment or clinical decision support, undocumented transformation logic is an audit and safety risk. De-identification steps should be explicit, tested pipeline stages rather than ad hoc scripts.

## Limitations and challenges

Quality checks, organized by conformance, completeness and plausibility, detect many defects but not all [[ref-d16-d18-kahn-2016-data-quality]]. Silent failures are the most damaging: a job succeeds while loading no rows for one clinic, or a unit change shifts values by a constant factor. Mapping coverage is never complete, and unmapped codes must be tracked rather than dropped. Historical reprocessing after a logic fix can be expensive.

## Practical example

Hypothetical example: A synthetic hospital's nightly pipeline loads laboratory results. One morning a distribution check fails: the median hemoglobin for one location has risen roughly tenfold. Lineage shows the affected rows came from a newly connected clinic analyzer reporting in g/L rather than g/dL. The engineer adds a unit conversion keyed on the source unit field, reprocesses the affected partition, and adds a regression test using synthetic results in both units.
