---
id: d23-s2
summary: Software that reads clinical documentation and suggests or assigns ICD-10-CM, ICD-10-PCS, CPT and HCPCS codes, ranging from rule-based encoders to language-model systems that code some encounters without human review.
technologyIds: [tech-natural-language-processing, tech-large-language-models, tech-deep-learning, tech-machine-learning, tech-retrieval-augmented-generation, tech-knowledge-graphs]
relatedSubdomainIds: [d23-s1, d23-s3, d23-s4, d08-s3, d08-s5, d19-s5, d19-s1, d24-s5, d30-s4]
keyTerms:
  - term: Computer-assisted coding (CAC)
    definition: Software that analyzes clinical documentation and proposes diagnosis and procedure codes with supporting text evidence for a human coder to accept, edit or reject.
  - term: Autonomous coding
    definition: Automated code assignment in which encounters meeting a confidence threshold are finalized and billed without human coder review, with the remainder routed to people.
  - term: Encoder
    definition: Reference software that guides a coder through code selection using the classification's index, tabular list, guidelines and edits, and often includes a DRG grouper.
  - term: Clinical documentation integrity (CDI)
    definition: A program in which specialists review records and query clinicians so that documentation accurately and completely reflects the patient's conditions and care before coding.
  - term: Upcoding
    definition: Assigning a code that represents a more severe diagnosis or more intensive service than the documentation supports, resulting in higher payment; it is a compliance violation.
referenceIds: [ref-d22-d24-cdc-nchs-icd-10-cm, ref-d22-d24-cms-icd-10, ref-d22-d24-ama-cpt, ref-d22-d24-cms-ms-drg, ref-d22-d24-cms-ncci, ref-d22-d24-doj-false-claims-act]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Medical coding translates what clinicians document into the standardized codes that claims require. Automated medical coding applies software to that translation. It is a mid-cycle function of [revenue cycle management](/domains/revenue-cycle-management) and, in the form described here, is **US-specific** because it targets US code sets and payment rules. The spectrum runs from encoders that help humans look up codes, through computer-assisted coding that proposes codes, to autonomous coding that finalizes them for selected encounter types.

## Plain-language explanation

A doctor writes "patient fell and broke her left wrist; cast applied". An insurer cannot process a sentence; it needs a code for the specific fracture, a code for how the injury happened, and a code for applying the cast. Trained coders make that translation by reading the chart and following detailed rulebooks. Coding software reads the same chart and suggests the codes, pointing to the words that justify each one. For simple, repetitive visits the software may do the whole job; for complicated hospital stays a person still decides.

## How it works

A typical pipeline (1) gathers the encounter's documents: notes, operative reports, orders, results; (2) segments them and handles negation, uncertainty, history versus current problems, and who the statement is about; (3) extracts clinical concepts and maps them to candidate codes; (4) applies coding guidelines, such as sequencing of the principal diagnosis, combination codes, laterality and "code also" instructions [[ref-d22-d24-cdc-nchs-icd-10-cm]]; (5) applies edits, such as National Correct Coding Initiative procedure-pair edits [[ref-d22-d24-cms-ncci]]; (6) for inpatients, runs a grouper to compute the MS-DRG [[ref-d22-d24-cms-ms-drg]]; and (7) outputs codes with confidence scores and evidence links.

Technically, coding is an extreme multi-label classification problem: ICD-10-CM contains tens of thousands of codes, most of them rare. Early systems used hand-written rules and dictionaries; later ones used [deep learning](/technologies/deep-learning) classifiers with label-wise attention; current systems increasingly use [large language models](/technologies/large-language-models), sometimes with [retrieval-augmented generation](/technologies/retrieval-augmented-generation) over guidelines and code descriptions.

## Workflow and stakeholders

Professional coders, credentialed through bodies such as AHIMA and AAPC, review suggestions and remain accountable for the final codes. CDI specialists query [physicians](/stakeholders/physicians) when documentation is ambiguous. Compliance auditors sample coded encounters. Vendors include coding-technology companies such as [Solventum](/companies/solventum) and [Optum](/companies/optum) and EHR vendors (representative examples). Ambient documentation tools described in [ambient AI scribes](/domains/clinical-documentation/ambient-ai-scribes) increasingly propose codes at the point of care, moving coding upstream.

## Data, algorithms and AI

Training data are historical encounters with their final billed codes. This label source is imperfect: billed codes reflect payer rules and coder variability, not a clinical gold standard. Public research has relied heavily on discharge summaries from the MIMIC critical-care datasets, which under-represent outpatient and specialty coding. Evaluation uses micro- and macro-averaged F1, precision at k, and operationally the share of encounters coded without human touch together with audited accuracy on that share. Strong average scores can hide poor performance on rare codes. Language models can produce plausible but non-existent or unsupported codes, so outputs are validated against the code set and linked to evidence spans. See [natural language processing](/technologies/natural-language-processing).

## Standards and infrastructure

Target code sets are [ICD-10-CM](/standards/icd-10-cm), [ICD-10-PCS](/standards/icd-10-pcs) [[ref-d22-d24-cms-icd-10]], [CPT](/standards/cpt) and [HCPCS](/standards/hcpcs). CPT is copyrighted by the American Medical Association and requires a licence for use in software [[ref-d22-d24-ama-cpt]]. Codes are updated on fixed schedules (ICD-10-CM chiefly each 1 October), so models and rules need versioned maintenance. Clinical terminologies such as [SNOMED CT](/standards/snomed-ct) are used as intermediate representations; see [medical terminology systems](/domains/biomedical-knowledge-engineering/medical-terminology-systems).

## Regulation, privacy and risk

Coding software used for billing is administrative and is generally not regulated as a medical device. The legal risk sits with the provider: systematically unsupported codes submitted to federal programs can create False Claims Act exposure whether a human or an algorithm chose them [[ref-d22-d24-doj-false-claims-act]]. Optimizing a model toward revenue rather than accuracy is therefore a compliance hazard, as is cloned or inflated documentation. Under-coding is also an error: it loses legitimate revenue and understates patient complexity for [risk adjustment](/domains/health-insurance-technology/risk-adjustment). Chart data are protected under HIPAA.

## Limitations and challenges

Performance depends on documentation quality; missing or contradictory notes cannot be fixed by a model. Inpatient coding requires reasoning over a whole stay. Annual code and guideline changes cause drift. Payer-specific rules differ from official guidelines. Automation bias can lead coders to accept wrong suggestions.

## Economics and adoption

Drivers are coder shortages, turnaround time (fewer discharged-not-final-billed days) and consistency. Computer-assisted coding is well established in US hospitals; autonomous coding is deployed mainly in high-volume, structured areas such as radiology, pathology, emergency and some primary care encounters. Adoption figures are mostly vendor-reported.

## Research directions

Explainable code assignment with guideline citations, robust handling of rare codes, calibration of confidence for safe autonomous thresholds, auditing for systematic over- or under-coding across patient groups, and shared public benchmarks beyond intensive-care notes.

## Practical example

Hypothetical example: A synthetic emergency note reads: "Right ankle injury after stepping off a kerb. X-ray: no fracture. Assessment: ankle sprain. Splint applied." The system proposes an ICD-10-CM sprain code specifying the right ankle and initial encounter, external-cause codes for the mechanism, an emergency-visit evaluation and management code, and a splint-application procedure code, each linked to the supporting phrase. Confidence exceeds the organization's threshold for this visit type, so the encounter is finalized automatically; a weekly audit samples such encounters for human review.
