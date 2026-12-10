---
id: d08-s1
summary: Ambient AI scribes record the clinician-patient conversation with consent and use speech recognition and language models to draft the visit note, which the clinician must review, correct and sign.
technologyIds: [tech-large-language-models, tech-generative-ai, tech-natural-language-processing, tech-deep-learning, tech-retrieval-augmented-generation]
relatedSubdomainIds: [d08-s2, d08-s3, d08-s5, d16-s1, d23-s2, d10-s1, d29-s4, d30-s3]
keyTerms:
  - term: Ambient clinical intelligence
    definition: Technology that passively captures a clinical encounter, usually by audio, and converts it into documentation or other structured outputs without explicit dictation.
  - term: Speaker diarization
    definition: The automatic partitioning of an audio recording into segments labelled by who is speaking, needed to tell patient statements from clinician statements.
  - term: Hallucination
    definition: Output from a generative model that is fluent and plausible but not supported by its input, such as a note stating an examination finding that was never mentioned.
  - term: Pajama time
    definition: An informal term for the hours clinicians spend completing documentation and inbox work in the EHR outside scheduled clinical hours.
  - term: Evidence linking
    definition: A review-interface feature that ties each generated sentence to the transcript or audio segment that supports it, so a reviewer can verify it quickly.
referenceIds:
  - ref-d07-d09-sinsky-2016-time-motion
  - ref-d07-d09-koenecke-2024-whisper
  - ref-d07-d09-hhs-hipaa-privacy
  - ref-d07-d09-fda-cds-guidance
reviewStatus: ai-drafted-unreviewed
---
## Overview

An ambient AI scribe listens to a visit and produces a draft clinical note. It differs from dictation, where the clinician speaks the note itself, and from a human scribe, who types in the room. The motivation is the documented clerical load: a 2016 study observed nearly two hours of EHR and desk work for each hour of direct patient contact in ambulatory practice [[ref-d07-d09-sinsky-2016-time-motion]]. Ambient scribes became widely available after general-purpose large language models made it practical to turn a meandering conversation into an organized note.

## Plain-language explanation

Instead of typing while you talk, your clinician asks whether the visit can be recorded. An app listens, writes out what was said, and then turns that into a tidy summary in the usual medical format. The clinician reads it, fixes mistakes, and saves it to your record. The aim is for the clinician to look at you rather than at a screen. The tool does not decide anything about your care; it drafts paperwork.

## How it works

1. **Consent and capture**: the clinician confirms the patient's agreement and starts recording on a phone or room device.
2. **Speech recognition**: audio is transcribed (see [medical transcription](/domains/clinical-documentation/medical-transcription)).
3. **Diarization and role assignment**: segments are attributed to clinician, patient or others.
4. **Note generation**: a [large language model](/technologies/large-language-models) is prompted with the transcript, a specialty template and sometimes chart context to write sections such as history, assessment and plan (see [automated clinical notes](/domains/clinical-documentation/automated-clinical-notes)).
5. **Review**: the clinician edits the draft, ideally with each sentence linked to its supporting transcript span.
6. **Filing**: the signed note is written to the encounter in the [EHR](/domains/electronic-health-records/ehr-platforms); some products also draft orders, patient instructions or suggested billing codes for separate confirmation.

## Workflow and stakeholders

[Physicians](/stakeholders/physicians) and other clinicians in [primary care](/stakeholders/primary-care-clinics) and [specialty clinics](/stakeholders/specialty-clinics) are the main users; adoption in inpatient and nursing workflows is more recent. Compliance, privacy and informatics leaders set consent scripts and usage policies. Representative vendors include [Abridge](/companies/abridge), [Ambience Healthcare](/companies/ambience-healthcare), [Suki](/companies/suki), [Nabla](/companies/nabla) and [Microsoft](/companies/microsoft), and EHR vendors increasingly embed comparable functions.

## Data, algorithms and AI

The generation step is abstractive summarization of dialogue, which is harder than summarizing prose: speakers interrupt, refer back, change their minds and use gestures the audio does not capture ("it hurts here"). The model must separate small talk from clinical content, resolve who "he" refers to, and represent decisions that were revised mid-visit. Quality is assessed by clinician rating scales, by counting unsupported and missing statements against the transcript, and by measuring how much clinicians edit drafts.

## Standards and infrastructure

Integration uses [SMART on FHIR](/standards/smart-on-fhir) launch for encounter context and [FHIR](/standards/hl7-fhir) DocumentReference or vendor APIs for write-back. Audio and transcripts are processed on [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms) under contractual safeguards.

## Regulation, privacy and risk

Four risks define governance:

- **Hallucinations**: fabricated findings or plans. Even the speech layer can invent text; one 2024 study of a general-purpose recognizer found fabricated passages in about 1% of transcriptions [[ref-d07-d09-koenecke-2024-whisper]].
- **Omissions**: content the model judged unimportant but the clinician would not have.
- **Transcription and attribution errors**: wrong drug names, lost negations, or a family member's history attributed to the patient.
- **Privacy**: recordings contain sensitive and third-party information. In the US, vendors handling this data for a covered entity operate as business associates under [HIPAA](/regulations/hipaa-privacy-rule) [[ref-d07-d09-hhs-hipaa-privacy]], and some states require every party's consent to recording. Retention periods and secondary use for model training should be explicit.

Scribes that only draft documentation have generally been marketed in the US as non-device software; features that propose diagnoses or treatments move toward the territory of the FDA [CDS guidance](/regulations/fda-cds-guidance) [[ref-d07-d09-fda-cds-guidance]].

## Limitations and challenges

Performance varies with accent, language, interpreter use, speech impairments and noise. Physical examination is poorly captured unless verbalized. A fluent draft encourages cursory review, shifting the clinician's task from writing to proofreading, a task humans do less reliably when errors are rare. Published evaluations as of the mid-2020s are mostly observational studies of clinician-reported burden rather than controlled measurements of note accuracy or patient outcomes.

## Economics and adoption

Scribes are usually licensed per clinician. Health systems weigh subscription cost against clinician retention, reported well-being and visit capacity. More complete notes may support higher-level billing codes, so organizations need compliance review to ensure coding reflects care delivered (see [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding)).

## Practical example

Hypothetical example: In a fictional clinic, a synthetic patient mentions that her mother had a stroke. The draft note lists "history of stroke" under the patient's own past medical history. Because the review screen highlights the source sentence, the clinician sees the misattribution, moves it to family history and signs. Had it been missed, later risk calculators and coders could have treated the error as fact.
