---
id: d18-s1
summary: A clinical data warehouse is a governed, query-optimized store that integrates data from EHRs and other systems into a consistent model for reporting, quality measurement, operations and research.
technologyIds: [tech-distributed-systems, tech-causal-inference, tech-machine-learning, tech-natural-language-processing]
relatedSubdomainIds: [d18-s2, d18-s3, d18-s4, d16-s5, d05-s4, d07-s4, d19-s5, d21-s4, d24-s5]
keyTerms:
  - term: Star schema
    definition: A dimensional database design in which a central fact table of measurable events is joined to surrounding dimension tables, such as patient, date, provider and location, to simplify analytic queries.
  - term: Standard concept
    definition: In the OMOP vocabularies, the single concept designated to represent a clinical meaning within a domain, to which equivalent source codes from other vocabularies are mapped.
  - term: Observation period
    definition: In the OMOP model, a span of time during which a person's clinical events are expected to be captured in the data source, used to define the population at risk in analyses.
  - term: Cohort definition
    definition: A precise, executable specification of the entry events, inclusion criteria and exit rules that determine which persons, and which time intervals, belong to a study population.
  - term: Honest broker
    definition: A person or service that sits between identifiable source data and researchers, releasing only de-identified or approved data and holding any linking keys separately.
referenceIds:
  - ref-d16-d18-ohdsi-cdm
  - ref-d16-d18-book-of-ohdsi
  - ref-d16-d18-hripcsak-2015-ohdsi
  - ref-d16-d18-kahn-2016-data-quality
  - ref-d16-d18-hhs-deidentification
reviewStatus: ai-drafted-unreviewed
---
## Overview

A clinical data warehouse (CDW), also called an enterprise or research data warehouse, is a database separate from the production EHR into which clinical, administrative and financial data are copied, integrated and restructured for analysis. Its defining properties are a stable, documented data model, historical depth, and governance over who may query what.

## Plain-language explanation

The live medical record system is like a busy shop counter, built for serving one customer at a time. Asking it "how did all our heart-failure patients do over five years?" would slow everyone down and would be hard to answer anyway. A data warehouse is the back office: a copy of the records, tidied and arranged so that questions about many patients can be answered quickly without disturbing care.

## How it works

Data arrive from the EHR's reporting database and other sources through [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines), usually nightly, sometimes more often. Records are linked to a single person identifier, local codes are mapped to standard terminologies, and the result is loaded into a target model. Three model families are common:

- **Vendor reporting models**, supplied with the EHR and close to its internal structure.
- **Dimensional models**, with fact tables (encounters, charges, results) and conformed dimensions, suited to dashboards and operational reporting.
- **Common data models**, shared across institutions for research.

The [OMOP Common Data Model](/standards/omop-cdm) is a widely used example of the third kind. Clinical tables such as CONDITION_OCCURRENCE, DRUG_EXPOSURE and MEASUREMENT hold one row per event, each with a person, a date, a standard concept and the original source value [[ref-d16-d18-ohdsi-cdm]]. Vocabulary tables (CONCEPT, CONCEPT_RELATIONSHIP, CONCEPT_ANCESTOR) hold the standard concepts and their hierarchies, so that a query for "all beta blockers" can be expressed as descendants of an ingredient class rather than a hand-built code list [[ref-d16-d18-book-of-ohdsi]]. Derived tables, such as drug eras and condition eras, collapse repeated records into continuous episodes.

Because structure and vocabulary are standardized, an analysis program written at one OMOP site can be executed unchanged at another, which is the basis of OHDSI's distributed network studies: each site runs the code locally and shares aggregate results [[ref-d16-d18-hripcsak-2015-ohdsi]].

## Workflow and stakeholders

Typical consumers are quality-improvement teams, finance and operations analysts, population-health programs and researchers. A data governance committee sets access tiers. For research, an honest-broker service commonly fulfils approved requests, returning de-identified extracts or cohort counts. [Academic medical centers](/stakeholders/academic-medical-centers) often run a separate research warehouse alongside the operational one.

## Data, algorithms and AI

Warehouses are the usual source of training data for [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction) and of cohorts for [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) and [causal inference](/technologies/causal-inference). Computable phenotypes define conditions from combinations of codes, medications and laboratory values. Text-derived facts from [natural language processing](/technologies/natural-language-processing) can be loaded into the same model; OMOP provides tables for notes and NLP output.

## Standards and infrastructure

Standard terminologies ([SNOMED CT](/standards/snomed-ct), [LOINC](/standards/loinc), [RxNorm](/standards/rxnorm), [ICD-10-CM](/standards/icd-10-cm)) are the semantic backbone. Warehouses run on relational or columnar analytic databases, increasingly cloud-hosted, and overlap with the lakehouse designs described under [healthcare data lakes](/domains/healthcare-data-engineering/healthcare-data-lakes).

## Regulation, privacy and risk

In the US, use of warehouse data for treatment, payment and operations is permitted under HIPAA with minimum-necessary limits, while research use generally requires authorization, a waiver, a limited data set agreement or de-identified data [[ref-d16-d18-hhs-deidentification]]. Because a warehouse holds an entire population, role-based access, row- and column-level security, query logging and small-cell suppression in outputs are standard controls.

## Limitations and challenges

Data quality must be assessed for each use; the conformance, completeness and plausibility framework offers a shared vocabulary for reporting it [[ref-d16-d18-kahn-2016-data-quality]]. Mapping to standard concepts can lose detail or introduce errors. Warehouses lag the source by hours to days. Definitions drift when source build changes, and the same metric computed by different teams can disagree unless definitions are centrally managed.

## Practical example

Hypothetical example: An analyst at a synthetic health system defines a cohort of adults with a first heart-failure diagnosis and at least one year of prior observation. Using the concept hierarchy, the definition captures all descendant diagnosis concepts. Data quality checks show that ejection-fraction measurements are missing for one hospital because they are stored only in echocardiography report text, so the analyst restricts that variable to the sites where it is complete and documents the limitation.
