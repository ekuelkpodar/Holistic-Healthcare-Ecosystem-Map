---
id: d10-s1
summary: Telemedicine is the delivery of clinical care by a licensed professional to a patient at a distance, most often through live video or audio visits, governed by the same professional standards as in-person care.
technologyIds: [tech-distributed-systems, tech-natural-language-processing, tech-large-language-models]
relatedSubdomainIds: [d10-s3, d10-s4, d10-s2, d16-s4, d25-s1, d13-s3, d08-s1, d27-s3, d24-s1]
keyTerms:
  - term: Distant site
    definition: In US telehealth payment policy, the location of the clinician delivering the service, as distinct from the originating site where the patient is located.
  - term: WebRTC
    definition: An open web standard and set of protocols for real-time, encrypted audio and video communication between browsers and mobile apps, widely used as the media layer of video visits.
  - term: Audio-only visit
    definition: A telehealth encounter conducted by telephone or voice call without video, often used when patients lack broadband or video-capable devices.
  - term: Webside manner
    definition: The communication skills clinicians use on camera, such as eye contact through the lens, explicit verbal empathy and narrating actions, to compensate for reduced non-verbal cues.
referenceIds:
  - ref-d10-d12-dorsey-2016-telehealth
  - ref-d10-d12-hhs-telehealth
  - ref-d10-d12-hhs-telehealth-licensure
  - ref-d10-d12-cms-telehealth
  - ref-d10-d12-who-digital-interventions-2019
reviewStatus: ai-drafted-unreviewed
---
## Overview

Telemedicine is the patient-facing core of [virtual healthcare](/domains/virtual-healthcare): a clinician diagnoses, counsels, prescribes or follows up with a patient who is somewhere else. The term "telehealth" is often used more broadly to include education, monitoring and administrative contacts, while "telemedicine" usually means the clinical encounter itself. It is a *clinical service*, not a product: the accountable party is the licensed professional, and the software is the venue.

## Plain-language explanation

A telemedicine visit is an appointment held over a video call or phone call. The clinician asks questions, looks at what the camera can show, reviews your record, and decides what to do next — advice, a prescription, a test, or a recommendation to be seen in person. It works well for conversations and visual problems, and poorly for anything that needs hands-on examination.

## How it works

A visit has a technical layer and a clinical layer. Technically, the patient's device and the clinician's workstation establish an encrypted media session; a signalling service matches the two parties, and relay servers carry the stream when a direct path is blocked. The software adapts video quality to bandwidth, and falls back to audio when necessary.

Clinically, the encounter follows a modified examination: history, observation on camera, patient-assisted manoeuvres ("press here and tell me if it hurts"), and data from home devices or connected peripherals such as digital stethoscopes. The clinician confirms identity and physical location at the start, because location determines both licensing jurisdiction and where to send emergency services.

## Workflow and stakeholders

The visit is embedded in the wider [patient care journey](/workflows/patient-care-journey): scheduling through a [patient portal](/domains/electronic-health-records/patient-portals), [eligibility checking](/domains/health-insurance-technology/insurance-eligibility), digital intake, the encounter, documentation, [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing) and billing. [Physicians](/stakeholders/physicians), advanced practice clinicians and [nurses](/stakeholders/nurses) deliver care; [primary care clinics](/stakeholders/primary-care-clinics), [urgent care centers](/stakeholders/urgent-care-centers) and [digital health companies](/stakeholders/digital-health-companies) organize it. Models range from a patient's own clinician offering video slots, to on-demand services staffed by a separate clinician network.

## Data, algorithms and AI

Visits generate notes, orders and claims like any encounter. AI is applied around the visit more than within it: intake summarization, [ambient AI scribes](/domains/clinical-documentation/ambient-ai-scribes) that draft the note, queue routing, and pre-visit [symptom assessment](/domains/virtual-healthcare/symptom-assessment). Automated analysis of the video itself (for example, estimating vital signs from facial video) is an active research area and should not be assumed to be clinically validated.

## Standards and infrastructure

Scheduling and encounter data map to [HL7 FHIR](/standards/hl7-fhir) Appointment and Encounter resources; launching a visit from within the EHR commonly uses [SMART on FHIR](/standards/smart-on-fhir). Prescriptions travel as [NCPDP SCRIPT](/standards/ncpdp-script) messages. In US billing, telehealth is usually indicated with place-of-service codes and modifiers on [CPT](/standards/cpt) service codes rather than with a separate code set.

## Regulation, privacy and risk

In the United States, clinicians must generally hold a license in the state where the patient is located, with compacts and state-specific exceptions easing multi-state practice [[ref-d10-d12-hhs-telehealth-licensure]]. Medicare coverage rules for location, modality and eligible practitioners were loosened in 2020 and have been extended and revised several times, so current status should be checked at the source [[ref-d10-d12-cms-telehealth]]. Covered entities must meet [HIPAA Security Rule](/regulations/hipaa-security-rule) safeguards for the platforms they use [[ref-d10-d12-hhs-telehealth]]. Clinical risks include missed findings without physical examination and antibiotic or controlled-substance prescribing without adequate assessment.

## Limitations and challenges

Telemedicine cannot palpate, percuss or run a point-of-care test. Quality depends on the patient's connection, device and private space. Stand-alone on-demand services may lack the patient's history and may not send records back, fragmenting care. The World Health Organization recommends client-to-provider telemedicine as a complement to face-to-face care under conditions that include monitoring of safety and privacy [[ref-d10-d12-who-digital-interventions-2019]].

## Economics and adoption

Before 2020 adoption was limited by payment restrictions and licensing [[ref-d10-d12-dorsey-2016-telehealth]]; pandemic-era policy changes drove a rapid expansion followed by stabilization at a level above the pre-pandemic baseline, with behavioural health retaining the largest virtual share. Payers continue to debate payment parity with in-person visits and whether virtual visits substitute for or add to in-person use.

## Research directions

Comparative outcome studies by condition, remote examination tools, equity effects of audio-only access, and hybrid care models that assign each contact to the most suitable modality.

## Practical example

Hypothetical example: a synthetic patient, "Devon", books a 15-minute video follow-up for newly started blood pressure medication. He enters home readings beforehand; the physician reviews them, asks about dizziness, adjusts the dose and sends the prescription electronically. No travel was needed, and the note lands in the same record as his clinic visits.
