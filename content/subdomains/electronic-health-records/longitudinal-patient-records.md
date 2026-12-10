---
id: d16-s5
summary: A longitudinal patient record assembles a person's health information across time, care settings and organizations into one coherent, reconciled view, which depends on identity matching, record location, exchange standards and deduplication.
technologyIds: [tech-distributed-systems, tech-large-language-models, tech-knowledge-graphs, tech-information-retrieval]
relatedSubdomainIds: [d16-s2, d16-s4, d17-s3, d17-s1, d18-s4, d18-s1, d08-s4, d28-s5, d05-s4]
keyTerms:
  - term: Record locator service
    definition: A directory that knows which organizations hold records for a given person, without necessarily storing the clinical data, so that a requester knows where to send queries.
  - term: Continuity of Care Document (CCD)
    definition: A C-CDA document type that summarizes a patient's key clinical information, such as problems, medications, allergies and results, for use at transitions between providers.
  - term: Clinical reconciliation
    definition: The clinician-supervised process of comparing externally received problems, medications and allergies with the local lists and deciding which entries to add, merge or discard.
  - term: Federated record model
    definition: An architecture in which each organization keeps its own data and responds to queries on demand, in contrast to a centralized model that copies data into a shared repository.
referenceIds:
  - ref-d16-d18-hl7-ccda
  - ref-d16-d18-hl7-fhir-spec
  - ref-d16-d18-onc-tefca
  - ref-d16-d18-ihe-profiles
  - ref-d16-d18-fellegi-sunter-1969
reviewStatus: ai-drafted-unreviewed
---
## Overview

Most people receive care from many organizations over a lifetime: primary care, hospitals, specialists, pharmacies, laboratories and long-term care. Each keeps its own record. A longitudinal patient record is the attempt to present these fragments as one continuous history. It is less a product than an outcome of several capabilities working together: [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution), record location, standards-based exchange, and reconciliation of overlapping content.

## Plain-language explanation

If you have seen five different doctors in three cities, each has a piece of your story. A longitudinal record tries to put the pieces in one timeline, so that an emergency physician who has never met you can still see your allergies, your recent heart scan and the medicines another doctor started last month.

## How it works

There are three broad architectures.

- **Centralized.** Data from participating organizations are copied into a shared clinical data repository, normalized and deduplicated. Queries are fast, but governance of the shared copy is demanding.
- **Federated.** Each organization retains its data. A record locator service identifies where records exist, and documents are retrieved on demand, for example using the IHE cross-community profiles for patient discovery and document query [[ref-d16-d18-ihe-profiles]].
- **Hybrid.** A central index and selected data elements are combined with on-demand retrieval of documents.

In all three, the first step is matching: deciding that "A. Rivera, born 1970" at one site is the same person as "Alex Rivera" at another. Probabilistic linkage methods descended from the Fellegi–Sunter model weigh agreement and disagreement on each demographic field [[ref-d16-d18-fellegi-sunter-1969]].

Content is exchanged as documents or as discrete resources. The Continuity of Care Document defined in [C-CDA](/standards/c-cda) packages a summary into sections [[ref-d16-d18-hl7-ccda]]. [HL7 FHIR](/standards/hl7-fhir) allows finer-grained retrieval, and defines a Patient `$everything` operation that returns the resources related to one patient [[ref-d16-d18-hl7-fhir-spec]].

Finally, received data must be **reconciled**. Five organizations may each list the same diabetes diagnosis and the same statin; deduplication uses codes, dates and sources to collapse them, and a clinician confirms what enters the local lists.

## Workflow and stakeholders

At a new-patient visit or emergency presentation, the EHR queries connected networks, usually automatically at registration. Outside documents appear in a dedicated view; clinicians review and reconcile. [Health information exchanges](/domains/healthcare-interoperability/health-information-exchanges), national networks and [EHR vendors](/stakeholders/ehr-vendors) supply the connectivity. Researchers reuse longitudinal data for [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics), typically after transformation into a [clinical data warehouse](/domains/healthcare-data-engineering/clinical-data-warehouses).

## Data, algorithms and AI

A merged record can run to thousands of documents. [Information retrieval](/technologies/information-retrieval) and [clinical summarization](/domains/clinical-documentation/clinical-summarization) with [large language models](/technologies/large-language-models) are being applied to surface what is relevant to the current visit. Such summaries can omit or misstate facts, so traceability from each summary statement back to its source document is an important design requirement. Representing a patient history as a graph of linked events is another active approach (see [knowledge graphs](/technologies/knowledge-graphs)).

## Standards and infrastructure

Beyond C-CDA and FHIR, a longitudinal record depends on shared terminologies ([SNOMED CT](/standards/snomed-ct), [LOINC](/standards/loinc), [RxNorm](/standards/rxnorm)) so that equivalent entries can be recognized as duplicates, and on a master patient index. In the United States, TEFCA aims to let a participant in one network locate and retrieve records held by participants in another under common rules [[ref-d16-d18-onc-tefca]]. The end-to-end flow is shown in the [healthcare data exchange workflow](/workflows/healthcare-data-exchange).

## Regulation, privacy and risk

Assembling records across organizations raises consent and sensitivity questions. In the US, some categories of information, such as certain substance use disorder treatment records, are subject to rules stricter than the general [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule), and states differ on consent models for exchange. A false match can place another person's data in a chart, which is a safety as well as a privacy hazard.

## Limitations and challenges

Completeness is never guaranteed: care at unconnected providers, self-paid services and over-the-counter medicines are often missing, and an absent entry does not mean an absent condition. Duplicated and conflicting entries create noise. Free-text and scanned content cannot be reconciled automatically. Clinicians may not have time to review large volumes of external data.

## Practical example

Hypothetical example: A synthetic patient visiting from another region arrives at an emergency department with chest pain. Registration triggers a network query; two organizations respond with summary documents. The reconciliation screen shows an external allergy to contrast dye and a recently started anticoagulant, neither known locally. The physician accepts both into the local record, with their source and date retained.
