---
id: d08
referenceIds:
  - ref-d07-d09-weed-1968-records
  - ref-d07-d09-sinsky-2016-time-motion
  - ref-d07-d09-ecfr-482-24
  - ref-d07-d09-cms-em-visits
  - ref-d07-d09-tsou-2017-copy-paste
  - ref-d07-d09-delbanco-2012-opennotes
  - ref-d07-d09-onc-information-blocking
  - ref-d07-d09-koenecke-2024-whisper
  - ref-d07-d09-van-veen-2024-summarization
  - ref-d07-d09-hhs-hipaa-privacy
  - ref-d07-d09-fda-cds-guidance
---
## Executive summary

Clinical documentation is the written record of what was observed, thought, decided and done for a patient. It serves at least five masters at once: the next clinician who must continue care, the patient who is entitled to read it, the coder who translates it into billable codes, the quality and research analyst who counts from it, and the lawyer or auditor who treats it as evidence. That overload is why documentation consumes so much clinician time and why it has become the first large-scale clinical use of generative artificial intelligence (AI). Speech recognition, ambient AI scribes, automated note drafting and summarization can reduce the clerical burden, but they introduce specific failure modes (fabricated content, omissions, transcription errors and privacy exposure) that make clinician review and signature a safety control rather than a formality.

## Plain-language explanation

After every visit, a clinician writes down the story: why you came, what they found, what they think is going on and what happens next. Other people rely on that note. Your next doctor reads it instead of asking you everything again. The billing office uses it to work out what to charge. You can usually read it yourself through a patient portal.

Writing these notes takes a long time, often in the evening after clinic. New tools listen to the conversation (with permission) and write a first draft. A draft is helpful only if it is right. A note that confidently says something that was never said, or leaves out the one thing that mattered, can mislead everyone who reads it later, so the clinician must read and correct it before signing.

## Historical development

Paper charts were chronological and organized by source. In 1968 Lawrence Weed argued for a problem-oriented medical record in which each problem has its own data, assessment and plan [[ref-d07-d09-weed-1968-records]]; the SOAP note (Subjective, Objective, Assessment, Plan) descends from that idea. Dictation with human transcription dominated the late twentieth century. Widespread [electronic health record](/domains/electronic-health-records) adoption, accelerated in the United States by the [HITECH Act](/regulations/hitech-act), brought templates, structured fields and copy-forward, and also brought longer notes and more after-hours work. A 2016 time-and-motion study in four specialties found that for every hour physicians spent in direct clinical face time, nearly two additional hours went to EHR and desk work [[ref-d07-d09-sinsky-2016-time-motion]]. Front-end speech recognition, human and virtual scribes, and since about 2023 ambient AI scribes built on large language models are successive responses to that burden.

## Problems addressed

Documentation technology aims to cut clerical time, restore attention to the patient during the visit, improve completeness and timeliness of notes, reduce "note bloat" that hides important information, and support accurate coding without after-the-fact queries.

## How it works

### The documentation lifecycle

1. **Capture**: information is gathered by typing, templates, dictation, device feeds or ambient recording.
2. **Compose**: a note is assembled in a defined format.
3. **Review and authenticate**: the responsible clinician reads, corrects and signs; trainees' notes are attested by supervisors.
4. **Store and share**: the note becomes part of the legal record and is released to the patient and other providers.
5. **Reuse**: coding, quality measurement, registries, research and later clinical decisions draw on it.
6. **Amend**: corrections are made by dated addenda, never by silent overwriting.

### Core document types

| Document | Purpose | Typical content |
|---|---|---|
| History and physical | Baseline at admission | Complaint, history, examination, initial plan |
| SOAP or progress note | Encounter or daily update | Subjective, Objective, Assessment, Plan |
| Procedure or operative note | Record of an intervention | Indication, technique, findings, complications |
| Consultation note | Specialist opinion | Question asked, findings, recommendations |
| Discharge summary | Handover at end of stay | Course, diagnoses, medications, follow-up, pending results |
| Encounter record | The administrative wrapper | Date, location, participants, diagnoses, services |

The SOAP structure separates what the patient reports (S) from what is measured or observed (O), the clinician's reasoning (A) and intended actions (P). The discharge summary is the highest-stakes handover document, because the receiving clinician often has nothing else.

## Healthcare workflow

In clinic, notes are produced during or after each visit in the [patient care journey](/workflows/patient-care-journey). In hospital, the admission history, daily progress notes, consultations and discharge summary form a chain, and nursing documentation runs alongside in flowsheets. With an [ambient AI scribe](/domains/clinical-documentation/ambient-ai-scribes), the conversation is recorded with the patient's agreement, a draft appears within minutes, and the clinician edits and signs. Signed notes flow to coders and to the patient portal.

### Coding dependencies

Documentation is the evidentiary basis for the claim. Diagnoses are coded in [ICD-10-CM](/standards/icd-10-cm), professional services in [CPT](/standards/cpt), and inpatient procedures in [ICD-10-PCS](/standards/icd-10-pcs); coders may code only what is documented. In US inpatient payment, the specificity of documented diagnoses and complications affects the diagnosis-related group assigned, which is why hospitals run clinical documentation integrity programs that query clinicians when the record is ambiguous. For US office visits, evaluation and management code selection has, since 2021, been based on medical decision-making or total time rather than on counting history and examination elements, which removed some incentive for padded notes [[ref-d07-d09-cms-em-visits]]. See [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding) and [risk adjustment](/domains/health-insurance-technology/risk-adjustment).

{{diagram:revenue-cycle}}

## Stakeholders

[Physicians](/stakeholders/physicians) and [nurses](/stakeholders/nurses) author most documentation. Health information management staff, coders and documentation specialists consume and query it. [Patients and caregivers](/stakeholders/patients-and-caregivers) read it. [EHR vendors](/stakeholders/ehr-vendors) host it, [healthcare AI startups](/stakeholders/healthcare-ai-startups) build drafting tools, and [CMS](/stakeholders/cms) and accreditors set requirements.

## Data inputs and outputs

Inputs: speech audio, typed text, structured chart data (problems, medications, results, vitals), prior notes and device data. Outputs: narrative notes, structured fields (diagnoses, orders, problem-list updates), patient-facing instructions, referral letters and suggested codes. Clinical text is the least standardized and most information-rich data in the record, and is the raw material for [healthcare data engineering](/domains/healthcare-data-engineering).

## Algorithms and AI applications

- **Automatic speech recognition** converts audio to text; see [medical transcription](/domains/clinical-documentation/medical-transcription).
- **Speaker diarization** attributes speech to clinician, patient or companion.
- **[Large language models](/technologies/large-language-models)** restructure a transcript into note sections, a task that is abstractive: the model writes new sentences rather than copying, which is the source of both fluency and fabrication risk. See [automated clinical notes](/domains/clinical-documentation/automated-clinical-notes).
- **Summarization** condenses long records; in one 2024 reader study, summaries from adapted language models were often rated equivalent or superior to those written by medical experts on selected tasks, an evaluation result rather than proof of safety in deployment [[ref-d07-d09-van-veen-2024-summarization]]. See [clinical summarization](/domains/clinical-documentation/clinical-summarization).
- **[Natural language processing](/technologies/natural-language-processing)** extracts codes and quality elements and checks completeness; see [documentation quality](/domains/clinical-documentation/documentation-quality).

## Software architecture

An ambient pipeline typically comprises a capture client on a phone or room device, encrypted streaming to a speech service, a transcript store, a prompt-and-model layer that may also retrieve chart context, a review interface that links each drafted sentence to its supporting transcript span, and write-back into the EHR. Integration through [FHIR](/standards/hl7-fhir) APIs and [SMART on FHIR](/standards/smart-on-fhir) launch determines whether the draft lands in the right encounter and whether discrete data are filed or only text.

## Hardware and physical infrastructure

Capture quality depends on microphones (smartphones, badges, ceiling arrays), room acoustics and network reliability. Most inference runs in the cloud; on-device or on-premises processing is an option when policy restricts audio leaving the facility (see [edge computing](/domains/healthcare-cloud-and-computing/edge-computing)).

## Interoperability standards

[C-CDA](/standards/c-cda) defines document templates such as the Continuity of Care Document and Discharge Summary. FHIR represents notes with DocumentReference and Composition resources, and note types are identified with [LOINC](/standards/loinc) document codes. [USCDI](/standards/uscdi) names clinical note types that certified US health IT must be able to exchange. Older interfaces move transcribed documents as [HL7 v2](/standards/hl7-v2) messages.

## Representative companies and institutions

Representative examples only: ambient and assistant products from [Abridge](/companies/abridge), [Ambience Healthcare](/companies/ambience-healthcare), [Suki](/companies/suki), [Nabla](/companies/nabla) and [Microsoft](/companies/microsoft); EHR-embedded drafting tools from [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health); and coding and documentation-integrity software from [Solventum](/companies/solventum).

## Regulatory considerations

US-specific: Medicare's hospital Conditions of Participation require medical records to be accurately written, promptly completed, authenticated, and to contain specified elements including a discharge summary, with records completed within 30 days of discharge [[ref-d07-d09-ecfr-482-24]]. Payer rules require documentation to support medical necessity for billed services. The [21st Century Cures Act](/regulations/21st-century-cures-act) [information blocking regulations](/regulations/information-blocking) generally require that patients can access their electronic notes without unnecessary delay [[ref-d07-d09-onc-information-blocking]], building on earlier evidence that sharing notes was well received by patients and manageable for clinicians [[ref-d07-d09-delbanco-2012-opennotes]]. Documentation software that only transcribes or drafts administrative text has generally been positioned as outside medical device regulation; tools that go further and generate diagnostic or treatment suggestions raise the questions addressed in the FDA [CDS guidance](/regulations/fda-cds-guidance) [[ref-d07-d09-fda-cds-guidance]]. This boundary is evolving and should be checked against current agency statements.

## Privacy and cybersecurity risks

Ambient recording captures everything said in the room, including information about third parties and remarks the patient would not expect to be stored. Key controls are informed patient agreement (some US states require all-party consent to record), minimal retention of audio and transcripts, contractual limits on vendor reuse of data for model training, business associate agreements under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) [[ref-d07-d09-hhs-hipaa-privacy]], encryption, and access logging. Using consumer AI tools that lack such agreements to process patient information is a privacy violation risk in itself. See [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations

AI-generated documentation fails in four characteristic ways:

- **Hallucination (fabrication)**: the draft states an examination finding, history item or plan that never occurred. Speech models can also invent text; a 2024 analysis of one general-purpose speech recognizer found fabricated phrases in roughly 1% of transcriptions, a share of them potentially harmful, more often around long pauses [[ref-d07-d09-koenecke-2024-whisper]].
- **Omission**: clinically important content, a medication change or a patient's stated concern, is dropped during summarization. Omissions are harder to notice than errors.
- **Inaccurate transcription**: sound-alike drug names, numbers, negations ("no chest pain" versus "chest pain") and misattributed speakers; error rates rise with accents, interpreters, masks and background noise.
- **Privacy violations**: over-capture, unintended retention and secondary use.

Older technologies have their own hazards: copied-forward text propagates outdated or wrong information [[ref-d07-d09-tsou-2017-copy-paste]], and templates generate statements nobody verified.

## Implementation challenges

Clinician review is the principal safeguard, but polished drafts invite skimming. Programs therefore measure edit rates, sample notes for audit against recordings, train clinicians on typical error types, and define who may use the tool for which visit types. Specialty templates, multilingual visits and EHR write-back are common technical hurdles.

## Economic and business considerations

The costs of documentation fall mainly on clinician time and well-being; the benefits of automation are argued in terms of time saved, retention and patient experience. Because documentation drives coding, tools that produce more complete notes can also raise billed intensity, which attracts payer scrutiny and creates a compliance duty to ensure the note reflects the care actually delivered. Pricing is typically per clinician subscription.

## Research opportunities and future developments

Open questions include reliable automatic detection of unsupported statements, evaluation metrics that weight clinical importance, performance equity across languages and speech patterns, the effect of AI drafts on clinician reasoning, and notes designed for patients as primary readers.

## Practical example

Hypothetical example: At the fictional Riverbend Family Clinic, a synthetic patient, "Patient B", agrees to ambient recording. During the visit the clinician says, "Let's hold off on increasing the dose for now." The AI draft's plan reads "Increase dose." The review screen shows the supporting transcript line beside the sentence; the clinician spots the reversal, corrects the plan, deletes a templated "normal neurological examination" that was never performed, and signs. The clinic's monthly audit records the error type and reports it to the vendor.

## Sections not applicable

- **Scientific and technical foundations**: the relevant speech and language modeling foundations are covered under the linked technology pages; documentation itself is a professional practice rather than a science.
- **Public datasets**: real clinical notes are rarely public because of re-identification risk; de-identified collections such as MIMIC-IV notes require credentialed access and are discussed in the subdomain articles.
