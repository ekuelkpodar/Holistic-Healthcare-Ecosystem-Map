---
id: d07-s5
summary: Clinical guideline intelligence converts narrative practice guidelines and medical literature into retrievable, computable and maintainable knowledge that can drive decision support at the point of care.
technologyIds: [tech-information-retrieval, tech-retrieval-augmented-generation, tech-large-language-models, tech-knowledge-graphs, tech-semantic-reasoning, tech-natural-language-processing]
relatedSubdomainIds: [d19-s3, d19-s4, d19-s1, d07-s2, d07-s1, d17-s1, d30-s3]
keyTerms:
  - term: Clinical practice guideline
    definition: A set of statements, informed by a systematic review of evidence and an assessment of benefits and harms, intended to optimize care for a defined clinical situation.
  - term: Computable guideline
    definition: A guideline whose recommendations are expressed in a formal, machine-executable representation so that software can evaluate them against patient data.
  - term: Clinical Quality Language
    definition: An HL7 standard language for writing clinical logic, such as eligibility criteria and recommendations, in a form readable by clinicians and executable by software.
  - term: Value set
    definition: A curated list of codes from standard terminologies that together define a clinical concept, such as all codes meaning type 2 diabetes, for use in computable logic.
  - term: Living guideline
    definition: A guideline that is updated continuously as new evidence emerges, rather than at fixed multi-year intervals.
referenceIds:
  - ref-d07-d09-iom-2011-guidelines
  - ref-d07-d09-guyatt-2008-grade
  - ref-d07-d09-hl7-cql
  - ref-d07-d09-ahrq-cds-connect
  - ref-d07-d09-sackett-1996-ebm
  - ref-d07-d09-fda-cds-guidance
reviewStatus: ai-drafted-unreviewed
---
## Overview

Guidelines are how evidence-based medicine is packaged for practice. The US Institute of Medicine described trustworthy guidelines as statements informed by a systematic review of evidence and an assessment of the benefits and harms of alternative options, developed by a transparent, multidisciplinary process [[ref-d07-d09-iom-2011-guidelines]]. Most guidelines are still published as long narrative documents. Guideline intelligence covers the methods for finding the right recommendation quickly, translating recommendations into executable logic, and keeping that logic current.

## Plain-language explanation

Medical societies publish detailed advice about how to manage conditions, often running to hundreds of pages and revised every few years. No clinician can remember it all. Guideline intelligence is about making that advice usable: a search that finds the exact relevant paragraph, a reminder generated automatically when a patient fits a recommendation, and a system that notices when the advice has changed.

## How it works

Translation from narrative to software is often described in four knowledge levels: narrative text; semi-structured text that separates each recommendation into population, action and strength; structured logic with coded criteria; and executable code inside a specific system. Each step requires interpretation. Guidelines contain vague terms ("consider", "high risk", "recent") that must be resolved into precise criteria, and those decisions should be recorded.

At the structured level, recommendations are written in Clinical Quality Language (CQL), which references [value sets](/glossary) and a data model, typically [FHIR](/standards/hl7-fhir) [[ref-d07-d09-hl7-cql]]. A recommendation such as "offer therapy X to adults with condition Y and risk above Z" becomes an inclusion expression, exclusion expressions and a proposed action. Each recommendation carries its strength and the certainty of the underlying evidence, following systems such as GRADE [[ref-d07-d09-guyatt-2008-grade]].

Retrieval is the complementary path. [Semantic search](/domains/biomedical-knowledge-engineering/semantic-search) indexes guideline passages as embeddings; [retrieval-augmented generation](/technologies/retrieval-augmented-generation) passes the retrieved passages to a [large language model](/technologies/large-language-models) that drafts an answer with citations the clinician can open and check.

## Workflow and stakeholders

Professional societies and national bodies author guidelines. Knowledge engineers and clinical informaticists at [hospitals](/stakeholders/hospitals), [EHR vendors](/stakeholders/ehr-vendors) and content publishers encode them. [AHRQ](/stakeholders/ahrq) hosts CDS Connect, a repository where computable artifacts can be shared and reused [[ref-d07-d09-ahrq-cds-connect]]. Clinicians meet the result as reminders, order sets (see [treatment recommendations](/domains/clinical-decision-support/treatment-recommendations)) or question-answering tools such as those from [OpenEvidence](/companies/openevidence).

## Data, algorithms and AI

[Natural language processing](/technologies/natural-language-processing) can extract candidate recommendations, populations and interventions from guideline text, and language models can draft CQL, but expert review is still required because small logical errors (an inclusive instead of exclusive bound, a missing exclusion) change who receives a recommendation. [Knowledge graphs](/technologies/knowledge-graphs) linking conditions, drugs and recommendations help detect conflicts between guidelines for patients with multiple conditions. [GraphRAG](/domains/biomedical-knowledge-engineering/graphrag) combines graph structure with text retrieval. Source material is indexed in PubMed and Europe PMC.

## Standards and infrastructure

FHIR Clinical Reasoning resources (PlanDefinition, ActivityDefinition, Library, Measure) package logic and metadata; terminology services expand value sets drawn from [SNOMED CT](/standards/snomed-ct), [LOINC](/standards/loinc) and [RxNorm](/standards/rxnorm). [Medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies) provide the hierarchy that lets a rule about "beta blockers" cover every member of the class.

## Regulation, privacy and risk

Displaying guideline content and matching it to patient data for a clinician who can review the source is the archetype of non-device decision support described in the US FDA [CDS guidance](/regulations/fda-cds-guidance) [[ref-d07-d09-fda-cds-guidance]]. Risks are mostly about fidelity and currency: a generative answer may cite a superseded guideline, merge recommendations for different populations, or state a recommendation more strongly than the source does. Guideline text is frequently copyrighted, which constrains redistribution.

## Limitations and challenges

Guidelines disagree with each other, lag behind evidence and are written for typical patients with one condition. Evidence-based practice always required integrating recommendations with clinical expertise and patient values [[ref-d07-d09-sackett-1996-ebm]]; high adherence is therefore not always the right target. Local code mappings make shared artifacts expensive to install, and every guideline update triggers re-encoding and re-testing.

## Research directions

Active topics include "computable from birth" guidelines published with executable logic, living guidelines linked to continuously updated evidence syntheses, automatic detection of affected rules when a source changes, and rigorous evaluation of citation accuracy in language-model assistants.

## Practical example

Hypothetical example: A fictional health system encodes a screening recommendation. The narrative says "adults at increased risk". The informatics team and a specialist panel define that phrase as three coded criteria, build the value sets, write the CQL and test it against synthetic patient records generated with Synthea. When the society later revises the age range, the system's artifact registry shows which rule and reminders must be updated.
