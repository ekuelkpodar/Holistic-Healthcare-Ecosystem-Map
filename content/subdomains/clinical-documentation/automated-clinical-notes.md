---
id: d08-s3
summary: Automated clinical note generation uses templates, structured chart data and generative language models to draft progress notes, discharge summaries, letters and patient instructions for clinician review and signature.
technologyIds: [tech-large-language-models, tech-generative-ai, tech-retrieval-augmented-generation, tech-natural-language-processing, tech-agentic-ai]
relatedSubdomainIds: [d08-s1, d08-s4, d08-s5, d16-s2, d16-s4, d23-s2, d07-s5, d30-s3]
keyTerms:
  - term: SOAP note
    definition: A clinical note organized into Subjective, Objective, Assessment and Plan sections, derived from the problem-oriented medical record.
  - term: Discharge summary
    definition: The document written at the end of a hospital stay that records the course of care, diagnoses, discharge medications, pending results and follow-up arrangements.
  - term: Grounding
    definition: Constraining a generative model's output to information present in supplied source data, and ideally linking each statement to its source.
  - term: Note bloat
    definition: The growth of clinical notes with copied, templated or auto-imported content that lengthens them without adding information and obscures what is new.
  - term: Attestation
    definition: The author's or supervisor's signed statement that a note is accurate and reflects their own assessment, which establishes responsibility for its content.
referenceIds:
  - ref-d07-d09-weed-1968-records
  - ref-d07-d09-tsou-2017-copy-paste
  - ref-d07-d09-ecfr-482-24
  - ref-d07-d09-van-veen-2024-summarization
  - ref-d07-d09-onc-information-blocking
reviewStatus: ai-drafted-unreviewed
---
## Overview

Automation of note-writing did not begin with generative AI. Templates, macros that expand a short phrase into a paragraph, automatic import of laboratory values, and copy-forward of yesterday's note have been part of EHRs for decades. Generative language models add the ability to compose new prose from heterogeneous inputs: a visit transcript, the chart, a message thread. The outputs include SOAP notes, discharge summaries, referral and prior-authorization letters, replies to patient portal messages and after-visit instructions. In every case the product is a draft that a clinician must attest to.

## Plain-language explanation

Much of a medical note is assembling facts that already exist somewhere in the record: test results, medication lists, what happened each day in hospital. Software can gather these and write them up as sentences, the way a careful assistant might prepare a first draft of a report from a folder of papers. The clinician then checks that the draft says what is true and what they actually think, and adds their own reasoning.

## How it works

The problem-oriented structure proposed by Weed gives notes their skeleton: each problem with its data, assessment and plan [[ref-d07-d09-weed-1968-records]]. Automated drafting fills that skeleton in three ways:

- **Deterministic assembly**: templates pull discrete data (vitals, results, active medications) directly into the note. Reliable but indiscriminate.
- **Generative drafting from the record**: a [large language model](/technologies/large-language-models) receives selected chart content, often chosen by a retrieval step (see [retrieval-augmented generation](/technologies/retrieval-augmented-generation)), with instructions to write a specific section, for example a hospital course. Because hospital stays can generate more text than a model can attend to reliably, inputs are filtered and sometimes summarized in stages.
- **Generative drafting from conversation**: as in [ambient AI scribes](/domains/clinical-documentation/ambient-ai-scribes).

Grounding techniques (requiring citations to source documents, restricting the model to supplied data, running a second pass that checks each claim against the source) reduce fabrication but do not eliminate it.

## Workflow and stakeholders

Drafts appear inside the note editor of the [electronic medical record](/domains/electronic-health-records/electronic-medical-records). [Physicians](/stakeholders/physicians), advanced practitioners and [nurses](/stakeholders/nurses) edit and sign. Patient-directed drafts (instructions, message replies) are reviewed before release through the [patient portal](/domains/electronic-health-records/patient-portals). Signed notes feed coders and [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding).

## Data, algorithms and AI

Clinical records are long, redundant and internally inconsistent: a medication may be listed as active in one place and stopped in another. A note generator must resolve such conflicts or expose them, and silently choosing one is a subtle failure. The assessment section poses a deeper issue. Data sections restate facts, but the assessment is supposed to record the clinician's own reasoning. A model can write a plausible assessment, yet if the clinician merely accepts it, the note documents reasoning that did not take place. In a 2024 reader study, adapted language models produced summaries of clinical text that physicians often rated as comparable or better than expert-written ones, which supports feasibility on bounded tasks but did not test deployment at scale [[ref-d07-d09-van-veen-2024-summarization]].

## Standards and infrastructure

Notes are stored and exchanged as [C-CDA](/standards/c-cda) documents or [FHIR](/standards/hl7-fhir) Composition and DocumentReference resources typed with [LOINC](/standards/loinc) codes. Generators read chart data through FHIR APIs or vendor-native interfaces. Provenance metadata recording which text was machine-drafted is technically possible but inconsistently implemented.

## Regulation, privacy and risk

In the US, Medicare hospital rules require records to be accurate, complete and authenticated by the responsible person [[ref-d07-d09-ecfr-482-24]]; these duties do not change when a draft is machine-written. Because patients can generally read their notes under the [information blocking regulations](/regulations/information-blocking), errors and insensitive phrasing reach patients directly [[ref-d07-d09-onc-information-blocking]]. Risks mirror those of other automation: fabricated statements, omitted events, and carried-forward errors. Copy-and-paste has long been recognized as a safety hazard for the same reason [[ref-d07-d09-tsou-2017-copy-paste]]. Billing compliance is a further risk if generated text documents work that was not performed.

## Limitations and challenges

Automation can worsen note bloat if it makes long text cheap. Readers cannot tell verified statements from unverified ones. Models may reflect biased or stigmatizing language present in source notes. Review burden may simply replace writing burden for long documents such as discharge summaries.

## Economics and adoption

Drafting functions are increasingly bundled with EHR platforms from vendors such as [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health) or licensed from specialist companies. Value is usually claimed in clinician time; independent evidence on accuracy and downstream effects is still developing as of the mid-2020s.

## Research directions

Topics include claim-level verification against the record, concise note designs, provenance labelling of machine-drafted text, and studies of how drafted assessments influence clinician judgment.

## Practical example

Hypothetical example: A hospitalist at a fictional hospital asks the system to draft the discharge summary for a synthetic patient after a nine-day stay. The draft lists an antibiotic as a discharge medication, citing the day-3 order, but the drug was stopped on day 6. The hospitalist follows the citation, sees the later discontinuation order, removes the medication and adds a pending culture result the draft had omitted.
