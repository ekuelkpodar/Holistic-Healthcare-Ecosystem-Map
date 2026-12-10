---
id: d08-s2
summary: Medical transcription converts clinicians' speech into text, historically through human transcriptionists and now mainly through automatic speech recognition, with accuracy on medical vocabulary as the central concern.
technologyIds: [tech-deep-learning, tech-natural-language-processing, tech-medical-signal-processing, tech-edge-ai]
relatedSubdomainIds: [d08-s1, d08-s3, d08-s5, d06-s1, d16-s2, d29-s4]
keyTerms:
  - term: Automatic speech recognition
    definition: Software that converts spoken audio into written text using acoustic and language modeling, abbreviated ASR.
  - term: Word error rate
    definition: The standard ASR accuracy metric, calculated as substitutions plus deletions plus insertions divided by the number of words in the reference transcript.
  - term: Front-end speech recognition
    definition: Dictation in which text appears in real time as the clinician speaks, so the clinician corrects errors immediately and no separate editor is involved.
  - term: Back-end speech recognition
    definition: Dictation in which recorded audio is transcribed after the fact and the draft is corrected by a human editor before returning to the clinician for signature.
  - term: Critical error
    definition: A transcription mistake that changes clinical meaning, such as a wrong drug, dose, laterality or a lost negation, as opposed to a cosmetic error.
referenceIds:
  - ref-d07-d09-koenecke-2024-whisper
  - ref-d07-d09-ecfr-482-24
  - ref-d07-d09-hhs-hipaa-privacy
reviewStatus: ai-drafted-unreviewed
---
## Overview

Dictation has been part of clinical work for generations: a clinician speaks a report and someone or something turns it into text. Radiology, pathology, surgery and cardiology rely on it heavily because their output is a narrative report. The work has shifted from human transcriptionists typing from recordings, to speech recognition with human editors, to real-time recognition that the clinician corrects directly. Transcription differs from [ambient AI scribes](/domains/clinical-documentation/ambient-ai-scribes) in that the goal is a faithful, verbatim rendering of deliberate dictation, not a summary of a conversation.

## Plain-language explanation

Speaking is faster than typing. A radiologist looking at a scan talks through what she sees, and the words appear on screen. The software has to know that "ileum" and "ilium" are different body parts that sound the same, and that "fifteen" and "fifty" milligrams are very different doses. Small slips that would not matter in a text message can matter a great deal in a medical record.

## How it works

Speech recognition proceeds from sound to text in stages. The microphone signal is converted to a time-frequency representation. An acoustic model maps short audio frames to sound units, and a language model favors word sequences that are probable in the domain. Modern systems merge these into a single end-to-end neural network, commonly a transformer encoder-decoder trained on very large audio collections, then adapted to medical vocabulary. Post-processing formats numbers, units, dates and section headings, and expands voice commands ("new paragraph", "insert normal chest template").

Two deployment modes exist. In **front-end** recognition the clinician sees text immediately and self-corrects. In **back-end** recognition the draft goes to an editor, which costs time but adds a second reader. Dictation directed at a headset microphone in a quiet reading room is a far easier recognition problem than multi-speaker conversation in an examination room.

## Workflow and stakeholders

In the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle), the radiologist dictates into reporting software linked to the image viewer; the signed report is sent to the ordering clinician (see [radiology AI](/domains/medical-diagnostics/radiology-ai)). Surgeons dictate operative notes, and many clinicians dictate consultation letters. Health information management departments historically managed transcription services and turnaround times. The author remains responsible for the text: US Medicare hospital rules require entries to be authenticated by the person responsible [[ref-d07-d09-ecfr-482-24]].

## Data, algorithms and AI

Accuracy is measured by word error rate, but the average hides what matters clinically. A system can score well overall while failing on rare drug names, eponyms, numbers and negation. Evaluations therefore also count critical errors. Errors concentrate in predictable places: sound-alike terms, speakers whose accent or speech pattern is under-represented in training data, noisy environments and long silences. Generative speech models can also insert text that was never spoken; a 2024 study of one widely used open model found such fabrications in about 1% of transcribed segments, more often for speakers with longer pauses [[ref-d07-d09-koenecke-2024-whisper]]. Language models are now applied after recognition to fix grammar and structure, which improves readability but adds a second place where meaning can change.

## Standards and infrastructure

Transcribed reports move between dictation systems and the record as [HL7 v2](/standards/hl7-v2) document or result messages, or as [FHIR](/standards/hl7-fhir) DocumentReference and DiagnosticReport resources. Radiology reports may be linked to images through [DICOM](/standards/dicom) structured reporting. Recognition may run in the cloud or locally (see [edge computing](/domains/healthcare-cloud-and-computing/edge-computing)), a choice that affects latency and where audio is stored.

## Regulation, privacy and risk

Dictated audio and transcripts are protected health information; outsourced transcription and cloud recognition services act as business associates under the US [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) [[ref-d07-d09-hhs-hipaa-privacy]]. The main clinical risk is an uncorrected critical error in a signed report. Disclaimers such as "dictated but not read" do not remove the author's responsibility.

## Limitations and challenges

Self-editing in front-end mode moves proofreading onto the busiest person in the process, and time pressure leads to unnoticed errors. Voice commands and templates speed work but insert boilerplate. Multilingual settings and code-switching remain difficult. Performance differences across accents and speech disorders are an equity concern.

## Economics and adoption

Speech recognition reduced transcription labor cost and report turnaround, which is why it became standard in radiology. The human transcription workforce has largely moved to editing and quality-assurance roles.

## Research directions

Work continues on domain adaptation with limited labelled audio, confidence scores that flag doubtful words for the reviewer, detection of fabricated segments, and fairness evaluation across speaker groups.

## Practical example

Hypothetical example: A radiologist at a fictional imaging center dictates "no evidence of pneumothorax" for a synthetic patient. The recognizer outputs "evidence of pneumothorax". The reporting software's consistency check notices that the impression section says the lungs are clear and flags the contradiction; the radiologist corrects the sentence before signing.
