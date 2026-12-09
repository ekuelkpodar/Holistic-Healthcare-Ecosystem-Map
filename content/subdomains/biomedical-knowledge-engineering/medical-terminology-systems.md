---
id: d19-s5
summary: Medical terminology systems such as SNOMED CT, LOINC, RxNorm and the UMLS assign stable codes to clinical concepts so that diagnoses, tests and medications mean the same thing across systems.
technologyIds: [tech-semantic-reasoning, tech-natural-language-processing, tech-knowledge-graphs]
relatedSubdomainIds: [d19-s1, d19-s3, d17-s1, d16-s5, d18-s3, d23-s2, d06-s4]
keyTerms:
  - term: Value set
    definition: A named, versioned list of codes drawn from one or more code systems that together define a clinical idea for a specific purpose, such as a quality measure.
  - term: Concept Unique Identifier
    definition: The identifier the UMLS Metathesaurus assigns to a concept, under which synonymous terms from different source vocabularies are grouped.
  - term: Terminology server
    definition: A software service that stores code systems, value sets and mappings and answers requests to look up, validate, expand or translate codes.
  - term: Post-coordination
    definition: Expressing a clinical meaning by combining several existing concepts at the time of data entry rather than relying on a single pre-defined code.
  - term: Concept map
    definition: A structured set of correspondences between the codes of one code system and those of another, each labelled with the type of relationship.
referenceIds:
  - ref-d19-d21-bodenreider-2018-clinical-terminologies
  - ref-d19-d21-bodenreider-2004-umls
  - ref-d19-d21-mcdonald-2003-loinc
  - ref-d19-d21-nelson-2011-rxnorm
  - ref-d19-d21-snomed-international
  - ref-d19-d21-nlm-snomed-ct
  - ref-d19-d21-loinc-home
  - ref-d19-d21-nlm-rxnorm
  - ref-d19-d21-nlm-umls
reviewStatus: ai-drafted-unreviewed
---
## Overview

Terminology systems are the coded vocabularies used in day-to-day clinical and administrative computing. Where the research ontologies described under [medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies) serve science, these systems serve operations: they are the codes inside [HL7 FHIR](/standards/hl7-fhir) resources, laboratory messages and prescriptions. Three of them divide clinical content between them, with a fourth resource linking vocabularies together [[ref-d19-d21-bodenreider-2018-clinical-terminologies]].

## Plain-language explanation

Every hospital computer system needs a way to write down "blood sugar test" or "amoxicillin 500 mg capsule" so that another computer understands exactly the same thing. Terminology systems are shared dictionaries of codes for that purpose. One dictionary covers conditions and procedures, another covers tests and measurements, and another covers medicines. When two organisations use the same dictionaries, a result or prescription sent from one can be filed and acted on by the other without a person retyping it.

## How it works

**[SNOMED CT](/standards/snomed-ct)** covers clinical findings, disorders, procedures, body structures, organisms and substances. Each concept has a permanent identifier, human-readable descriptions and defining relationships to other concepts, and the content is maintained with description-logic tooling so that hierarchies can be computed. Concepts can also be combined at entry time, which is called post-coordination. It is owned by SNOMED International, a not-for-profit membership organisation; use is free of charge within member countries under an affiliate licence and may incur fees elsewhere [[ref-d19-d21-snomed-international]]. The US is a member, and the National Library of Medicine (NLM) distributes the US edition to holders of a UMLS licence [[ref-d19-d21-nlm-snomed-ct]].

**[LOINC](/standards/loinc)** identifies laboratory tests and other observations. A LOINC term is defined by a small number of parts: the component measured, the kind of property, the timing, the specimen or system, the scale and, where relevant, the method [[ref-d19-d21-mcdonald-2003-loinc]]. Two tests that differ in any part receive different codes. LOINC is published by the Regenstrief Institute at no charge under a licence that requires attribution and restricts use of the content to build competing code systems [[ref-d19-d21-loinc-home]].

**[RxNorm](/standards/rxnorm)** provides normalised names for clinical drugs in the US, linking ingredient, strength and dose form, and connecting branded and generic forms and the drug vocabularies used by commercial knowledge bases [[ref-d19-d21-nelson-2011-rxnorm]]. Content created by NLM can be used without a licence, whereas content from proprietary source vocabularies requires a UMLS licence [[ref-d19-d21-nlm-rxnorm]].

**The Unified Medical Language System (UMLS)** is not a coding system for records but a resource that integrates many vocabularies. Its Metathesaurus groups equivalent terms under Concept Unique Identifiers, and its Semantic Network assigns each concept broad semantic types [[ref-d19-d21-bodenreider-2004-umls]]. It is free but requires a signed licence agreement, and some source vocabularies impose further conditions [[ref-d19-d21-nlm-umls]].

The Atlas describes these systems and does not reproduce their content.

## Workflow and stakeholders

Mapping is the central task. [Diagnostic laboratories](/stakeholders/diagnostic-laboratories) map local test codes to LOINC, a step within the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle). Pharmacy and prescribing systems map drug files to RxNorm for the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle). Clinicians select problems and diagnoses through interface terminologies that map to SNOMED CT and, for billing, to [ICD-10-CM](/standards/icd-10-cm), which links this work to [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding). Informaticists author value sets for quality measurement and decision support. [EHR vendors](/stakeholders/ehr-vendors) ship terminology content and update mechanisms.

## Standards and infrastructure

FHIR represents terminologies as CodeSystem, ValueSet and ConceptMap resources, and a terminology server exposes operations to look up a code, validate it against a value set, expand a value set into its member codes and translate between systems. The [OMOP Common Data Model](/standards/omop-cdm) maintains its own standardised vocabulary tables that map source codes to standard concepts for research. In the US, [USCDI](/standards/uscdi) and ONC certification criteria name specific terminologies for specific data elements; other countries make different selections.

## Data, algorithms and AI

[Natural language processing](/technologies/natural-language-processing) tools propose codes from free text and suggest mappings for local codes by comparing names, units and specimen types. Language models can draft mappings quickly, but plausible-looking errors are common, so human review of each mapping remains normal practice.

## Limitations and challenges

Mappings are costly to create and decay as both sides change. Granularity differs: one local code may correspond to several standard codes or to none. Different sites choose different codes for the same test, which undermines comparability even when everyone is nominally using the standard. National extensions and editions diverge. Licensing limits what can be redistributed in open datasets and software.

## Economics and adoption

Adoption is driven largely by regulation and exchange requirements rather than by direct return. Stewardship is funded through government budgets, membership fees and institutional support; provider organisations bear the recurring cost of mapping and updates.

## Practical example

Hypothetical example: a fictional laboratory introduces a new analyser for a serum potassium test. A laboratory informaticist compares the test's component, specimen, units and method with candidate LOINC terms, selects one, records the choice and the reviewer in the mapping table, and loads it to the interface. The next outbound result message carries both the local code and the LOINC code, and the receiving clinic's system trends the value alongside earlier results from a different laboratory.
