---
id: d10-s2
summary: Virtual nursing places experienced nurses at a remote hub to perform documentation, education, surveillance and support tasks for hospitalized or home-based patients, working alongside bedside staff rather than replacing them.
technologyIds: [tech-computer-vision, tech-machine-learning, tech-anomaly-detection, tech-edge-ai]
relatedSubdomainIds: [d10-s1, d10-s3, d14-s1, d14-s5, d21-s3, d13-s5, d28-s2, d08-s3, d16-s1]
keyTerms:
  - term: Virtual nurse
    definition: A licensed nurse who works from a remote location and interacts with patients and bedside staff through in-room audio-video systems, performing tasks that do not require physical touch.
  - term: Tele-sitting
    definition: Continuous remote video observation of several patients at risk of falls or self-harm by one observer who can speak to the patient and alert unit staff.
  - term: Tele-ICU
    definition: A model in which a remote team of intensive care clinicians monitors critically ill patients across one or more units and supports bedside staff with surveillance and consultation.
  - term: Dual verification
    definition: An independent second check of a high-risk step, such as a high-alert medication dose, by another qualified clinician, which in virtual nursing may be performed over video.
referenceIds:
  - ref-d10-d12-hhs-telehealth-licensure
  - ref-d10-d12-cms-hospital-at-home
  - ref-d10-d12-drew-2014-alarm-fatigue
reviewStatus: ai-drafted-unreviewed
---
## Overview

Virtual nursing applies telehealth *inside* care delivery organizations. Instead of connecting a patient at home to a clinic, it connects a patient in a hospital bed (or a hospital-at-home patient) to a nurse in a remote command centre. The model emerged from tele-ICU programmes and expanded to general medical-surgical units as hospitals sought ways to relieve bedside workload and retain experienced nurses who can no longer do physically demanding shifts.

## Plain-language explanation

A hospital room is fitted with a camera, speaker and screen. A nurse working elsewhere can "enter" the room on the screen, greet the patient, go through admission questions, explain discharge instructions or double-check a medication with the nurse in the room. The bedside nurse still does everything that requires hands — assessments, wound care, giving medicines — while the virtual nurse takes on tasks that are mostly talking, checking and typing.

## How it works

Three functional patterns are common:

- **Task-based virtual nursing**: admission histories, medication reconciliation, patient education, discharge teaching, and dual verification of high-alert medications.
- **Surveillance**: tele-sitting and tele-ICU, in which remote staff watch video and physiological data streams and escalate changes (see [ICU intelligence](/domains/emergency-and-critical-care-technology/icu-intelligence)).
- **Expert support**: mentoring newly qualified nurses, answering protocol questions, and coordinating rapid responses.

The remote nurse works in the same [EHR](/domains/electronic-health-records/ehr-platforms) as the unit, with a worklist of tasks triggered by admission, discharge and order events. A privacy indicator and a "knock" chime announce when the camera becomes active.

## Workflow and stakeholders

[Nurses](/stakeholders/nurses) at the bedside and at the hub share accountability under an agreed division of tasks; nursing leadership in [hospitals](/stakeholders/hospitals) defines which tasks move, staffing ratios, and escalation rules. [Workforce scheduling](/domains/hospital-operations-intelligence/workforce-scheduling) must treat the hub as part of the staffing model rather than an add-on. For home-based acute care, virtual nurses conduct scheduled video rounds and respond to monitoring alerts between in-person visits [[ref-d10-d12-cms-hospital-at-home]].

## Data, algorithms and AI

Inputs are video, audio, EHR data and bedside monitor feeds. [Computer vision](/technologies/computer-vision) models are marketed for detecting bed exits or patient movement; such functions vary in validation and, depending on claims, may be regulated device software. Early-warning scores and [continuous vital-sign analytics](/domains/emergency-and-critical-care-technology/continuous-vital-sign-analytics) can prioritize the virtual nurse's attention. Surveillance models inherit the false-alarm problem of physiological monitoring: one intensive care study recorded more than 2.5 million monitor alarms in 31 days and found most annotated arrhythmia alarms to be false positives (published 2014) [[ref-d10-d12-drew-2014-alarm-fatigue]].

## Standards and infrastructure

Rooms need reliable network connectivity, cameras with pan-tilt-zoom and night vision, two-way audio, and often integration with the television or a dedicated display. Admission, discharge and transfer events usually arrive as [HL7 v2](/standards/hl7-v2) messages that open and close virtual-nursing tasks; device data may flow through [edge computing](/domains/healthcare-cloud-and-computing/edge-computing) gateways.

## Regulation, privacy and risk

Virtual nurses practise nursing and need appropriate licensure for the patient's location; in the United States, multi-state compact licences simplify staffing hubs that serve several states [[ref-d10-d12-hhs-telehealth-licensure]]. In-room cameras raise consent, dignity and recording-retention questions, and video endpoints become part of the clinical network that must be secured (see [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security)).

## Limitations and challenges

Evidence on outcomes and return on investment is still emerging and largely from single-organization reports. Poorly designed programmes add interruptions rather than removing work. Patients with hearing, vision or cognitive impairment may struggle with screen-based interaction. Bedside staff may perceive surveillance rather than support if roles are not co-designed.

## Economics and adoption

Costs include room hardware, network upgrades, software licences and hub staffing; hoped-for returns come from reduced overtime and agency use, faster discharges, fewer falls and better retention. There is generally no separate payment for inpatient virtual nursing, so the case rests on operational savings within existing hospital payment.

## Research directions

Controlled evaluations of safety and nurse workload, optimal virtual-to-bedside ratios, validated vision-based fall prevention, and integration with [patient flow optimization](/domains/hospital-operations-intelligence/patient-flow-optimization).

## Practical example

Hypothetical example: on a synthetic 30-bed surgical unit, a virtual nurse completes the admission history for a new patient by video while the bedside nurse performs the physical assessment. Later the virtual nurse delivers discharge teaching and confirms understanding using teach-back, freeing the bedside nurse for a deteriorating patient next door.
