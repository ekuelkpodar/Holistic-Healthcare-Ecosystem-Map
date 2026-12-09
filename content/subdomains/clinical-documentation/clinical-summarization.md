---
id: d08-s4
summary: Clinical summarization condenses long, multi-source patient records into short, task-specific overviews for handoffs, chart review and patient communication, where faithfulness and completeness matter more than fluency.
technologyIds: [tech-large-language-models, tech-natural-language-processing, tech-retrieval-augmented-generation, tech-information-retrieval, tech-knowledge-graphs]
relatedSubdomainIds: [d08-s3, d08-s5, d16-s5, d19-s3, d07-s1, d17-s3, d05-s1]
keyTerms:
  - term: Extractive summarization
    definition: Summarization that selects and presents existing sentences or data elements from the source without rewriting them.
  - term: Abstractive summarization
    definition: Summarization that generates new sentences expressing the source's content, allowing concision and synthesis but also allowing unsupported statements.
  - term: Faithfulness
    definition: The property that every statement in a summary is supported by the source material, with nothing invented or distorted.
  - term: Handoff
    definition: The transfer of responsibility for a patient from one clinician or team to another, together with the information needed to continue care safely.
  - term: Chart biopsy
    definition: An informal term for a clinician's rapid, selective review of a patient's record to build a working picture before an encounter.
referenceIds:
  - ref-d07-d09-van-veen-2024-summarization
  - ref-d07-d09-tsou-2017-copy-paste
  - ref-d07-d09-fda-cds-guidance
  - ref-d07-d09-hhs-hipaa-privacy
reviewStatus: ai-drafted-unreviewed
---
## Overview

Electronic records accumulate faster than anyone can read them. A patient with several chronic conditions may have thousands of notes, results and messages across institutions. Summarization tools aim to give a clinician the relevant picture in the minute or two available: what is wrong, what has been tried, what changed recently and what is pending. Typical uses are pre-visit chart review, shift handoffs, emergency department arrivals, referral triage, and plain-language summaries for patients.

## Plain-language explanation

Imagine being handed a thousand-page file about a stranger and having five minutes before you must make decisions about their health. A summarizer is a tool that reads the file and gives you one page. The danger is obvious: if that page leaves out the drug allergy, or says something the file never said, you may never find out, because the whole point was not to read the thousand pages.

## How it works

Summarizers differ along three axes:

- **Extractive or abstractive**. Extractive tools surface existing items (the latest value of each key lab, the most recent note from each specialty). Abstractive tools, built on [large language models](/technologies/large-language-models), write new prose. Extractive output is faithful by construction but can be disjointed; abstractive output reads well but can introduce errors.
- **Generic or query-focused**. A generic summary tries to serve everyone. A query-focused summary answers a question such as "what is this patient's anticoagulation history?"
- **Single-document or longitudinal**. Summarizing one radiology report is tractable. Summarizing years of [longitudinal patient records](/domains/electronic-health-records/longitudinal-patient-records) requires deciding what is still true: problems resolve, medications stop, and early impressions are revised.

Longitudinal pipelines usually retrieve candidate content first ([information retrieval](/technologies/information-retrieval) over notes and structured data), order it in time, de-duplicate copied text, and then generate a summary with links back to sources.

## Workflow and stakeholders

[Physicians](/stakeholders/physicians) use summaries before visits and at admission; [nurses](/stakeholders/nurses) use them at shift change; care managers and prior-authorization staff use them to locate supporting facts. Records arriving through [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges) are a strong use case because external documents are voluminous and unfamiliar in layout. Summarization for trial screening connects to [patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching).

## Data, algorithms and AI

Clinical text is hard to summarize for reasons specific to medicine. Redundancy is extreme because of copy-forward [[ref-d07-d09-tsou-2017-copy-paste]], so frequency is not a signal of importance. Negation and uncertainty ("rule out", "unlikely", "family history of") change meaning entirely. Temporality matters: "started", "held", "resumed". Evaluating summaries is also difficult. Text-overlap metrics correlate poorly with clinical quality, so studies rely on clinician readers scoring completeness, correctness and conciseness. In one such 2024 study across radiology reports, patient questions, progress notes and dialogue, summaries from the best adapted models were rated equivalent or superior to medical experts' summaries in a majority of comparisons, while the authors still documented errors [[ref-d07-d09-van-veen-2024-summarization]]. Results on curated benchmark documents do not establish performance on full multi-year charts.

## Standards and infrastructure

Sources arrive as [FHIR](/standards/hl7-fhir) resources and [C-CDA](/standards/c-cda) documents; mapping them to common terminologies such as [SNOMED CT](/standards/snomed-ct) helps de-duplication across institutions. [Semantic search](/domains/biomedical-knowledge-engineering/semantic-search) indexes support retrieval.

## Regulation, privacy and risk

Omission is the characteristic risk of summarization, and it is invisible to the reader. Fabrication and distortion (for example, turning "possible pneumonia" into "pneumonia") are the others. A summary that merely organizes record content for a clinician sits differently under the US FDA [CDS guidance](/regulations/fda-cds-guidance) from one that interprets findings and recommends action, and developers must consider where their product falls [[ref-d07-d09-fda-cds-guidance]]. Summarizing requires broad access to the chart, so the HIPAA minimum necessary principle and access logging apply [[ref-d07-d09-hhs-hipaa-privacy]]; sensitive categories such as behavioral health notes may need exclusion rules.

## Limitations and challenges

Summaries can anchor clinicians on an earlier, possibly wrong diagnosis by repeating it. Importance is task-dependent, so a single summary rarely serves all users. Source records themselves contain errors that a summary will faithfully repeat. Long inputs strain model context and increase the chance of missed details.

## Economics and adoption

Summarization is commonly delivered as an EHR feature or as part of a broader documentation product rather than sold alone; its value is measured in chart-review time and is difficult to quantify independently.

## Research directions

Priorities include importance-weighted evaluation, automatic faithfulness checking, summaries that express uncertainty and conflicts instead of resolving them silently, and problem-oriented views that update as new data arrive.

## Practical example

Hypothetical example: A synthetic patient is transferred to a fictional hospital with 180 pages of outside records. The summarizer produces a half-page overview with source links. The admitting clinician notices the summary lists no allergies, opens the linked source list, and finds a scanned document, not machine-readable, recording a severe reaction to a contrast agent. The team adds the allergy and reports the gap: the tool could not read scanned images and had not said so.
