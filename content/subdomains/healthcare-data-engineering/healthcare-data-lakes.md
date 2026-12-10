---
id: d18-s2
summary: A healthcare data lake stores raw and refined data of every type, including FHIR resources, HL7 messages, notes, images, waveforms and genomic files, on low-cost object storage, applying structure progressively as data are refined.
technologyIds: [tech-distributed-systems, tech-multimodal-ai, tech-deep-learning, tech-privacy-preserving-computation]
relatedSubdomainIds: [d18-s1, d18-s3, d18-s5, d17-s1, d17-s4, d20-s1, d20-s4, d06-s5, d02-s1, d29-s4]
keyTerms:
  - term: Schema-on-read
    definition: An approach in which data are stored in their original form and a structure is applied only when they are queried, in contrast to schema-on-write, where data must fit a predefined model before loading.
  - term: Lakehouse
    definition: An architecture that adds database features such as transactions, schema enforcement and versioned tables to files in a data lake, so that one platform serves both exploratory and warehouse-style workloads.
  - term: Medallion architecture
    definition: A convention for organizing a data lake into successive layers, commonly called bronze, silver and gold, holding raw, cleaned and business-ready data respectively.
  - term: NDJSON
    definition: Newline-delimited JSON, a file format with one JSON object per line, used by FHIR Bulk Data export so that large sets of resources can be processed as a stream.
  - term: Data catalog
    definition: A searchable inventory of datasets with their descriptions, schemas, owners, sensitivity classifications and lineage, which makes the contents of a data platform discoverable and governable.
referenceIds:
  - ref-d16-d18-hl7-bulk-data
  - ref-d16-d18-hl7-fhir-spec
  - ref-d16-d18-dicom-standard
  - ref-d16-d18-w3c-prov
  - ref-d16-d18-hhs-security-rule
reviewStatus: ai-drafted-unreviewed
---
## Overview

A data warehouse accepts only data that fit its model. A data lake accepts everything, in its native format, and defers modeling. That makes it the natural home for the large and varied data healthcare now produces: imaging studies, pathology slides, continuous monitor waveforms, sequencing output, clinical text and high-volume message streams, alongside conventional tables.

## Plain-language explanation

If a data warehouse is a library where every book has been catalogued and shelved, a data lake is the receiving dock: everything that arrives is kept, in its original packaging, with a label saying where it came from. Later, people unpack and organize what they need. Without good labels, the dock becomes a jumble, often called a "data swamp".

## How it works

{{diagram:data-pipeline}}

Files are written to object storage organized into zones.

- **Raw (bronze).** Exact copies of source data: FHIR NDJSON files from bulk export [[ref-d16-d18-hl7-bulk-data]], [HL7 v2](/domains/healthcare-interoperability/hl7-v2) messages, database change records, [DICOM](/domains/healthcare-interoperability/dicom) objects, documents. Nothing is altered, so processing can be replayed.
- **Cleaned (silver).** Parsed, deduplicated, identity-resolved and terminology-normalized data in columnar formats, partitioned for efficient scans.
- **Curated (gold).** Use-specific tables: an [OMOP](/standards/omop-cdm) instance, quality-measure marts, machine-learning feature tables.

Open table formats add transaction logs to the files, giving atomic writes, schema enforcement and "time travel" to earlier versions; this combination of lake storage with warehouse guarantees is the lakehouse pattern. Query engines read the same tables for SQL analytics and for model training.

**FHIR in the lake.** FHIR resources are deeply nested and use references between resources [[ref-d16-d18-hl7-fhir-spec]]. Engineers flatten them into tabular projections, for example one row per Observation with patient id, code, value, unit and time, choosing which repeating elements to explode. Community work on standard SQL views over FHIR aims to make such projections portable between platforms.

**Images and signals.** For DICOM, pixel data stay in object storage while header metadata are extracted to an index table, so that cohorts can be selected by modality, body part or acquisition parameters before any large files are read [[ref-d16-d18-dicom-standard]].

## Workflow and stakeholders

Data engineers build ingestion and refinement jobs; data stewards classify and document datasets; data scientists and researchers consume curated and, under controls, raw zones. [Healthcare cloud providers](/stakeholders/healthcare-cloud-providers) and platform vendors such as [Databricks](/companies/databricks) and [Snowflake](/companies/snowflake), named as representative examples, supply storage and compute (see [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms)).

## Data, algorithms and AI

Lakes make [multimodal AI](/technologies/multimodal-ai) practical by keeping images, text and structured data for the same patients in one governed place, which supports work such as [multimodal diagnostics](/domains/medical-diagnostics/multimodal-diagnostics). [Deep learning](/technologies/deep-learning) training jobs read directly from object storage. Reproducibility depends on pinning the exact table versions used to train a model.

## Standards and infrastructure

A catalog records each dataset's schema, owner, sensitivity and lineage. Lineage metadata can follow the W3C PROV concepts of entities, activities and agents [[ref-d16-d18-w3c-prov]]. Compute-intensive workloads, such as genomic pipelines from [genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing), draw on [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing).

## Regulation, privacy and risk

A raw zone contains fully identifiable data in many formats, including free text and image headers, where identifiers are hard to find and remove. In the US, the HIPAA Security Rule's access, audit and transmission safeguards apply [[ref-d16-d18-hhs-security-rule]]. Typical controls are encryption, private networking, fine-grained access policies tied to data classification, separate de-identified zones for research, and automated scanning for misconfigured storage. See [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations and challenges

Flexibility shifts effort rather than removing it: someone must still model the data before use, and if every team does so differently, results diverge. Ungoverned lakes accumulate undocumented, duplicated and stale datasets. Deleting or correcting one person's data across many file copies is harder than in a database. Cost control requires attention to storage tiers and query patterns.

## Practical example

Hypothetical example: A synthetic academic center wants to study whether chest radiograph features add to a pneumonia severity model. Engineers land DICOM studies and bulk FHIR exports in the raw zone, build a silver table linking each imaging study's accession number to the encounter, and publish a gold dataset in a de-identified research zone containing image references, laboratory values and outcomes, with lineage back to the source loads.
