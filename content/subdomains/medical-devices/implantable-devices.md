---
id: d11-s3
summary: Implantable devices are placed inside the body for long periods to sense, stimulate, deliver therapy or replace structure, and must reconcile biocompatibility, hermetic packaging, power limits, wireless communication and lifelong follow-up.
technologyIds: [tech-medical-signal-processing, tech-edge-ai, tech-anomaly-detection, tech-survival-analysis]
relatedSubdomainIds: [d11-s2, d11-s1, d13-s3, d13-s1, d09-s2, d09-s3, d29-s1, d12-s5, d30-s5, d13-s2]
keyTerms:
  - term: Active implantable medical device
    definition: An implant that relies on an electrical or other power source rather than gravity or the body itself, such as a pacemaker, implantable defibrillator, neurostimulator or cochlear implant.
  - term: Biocompatibility
    definition: The ability of a material to perform in contact with the body without causing an unacceptable local or systemic response, assessed through a standardized series of biological evaluations.
  - term: Hermetic seal
    definition: An airtight, moisture-proof enclosure, typically a welded titanium case with ceramic or glass feedthroughs, that protects implant electronics from body fluids for years.
  - term: Remote interrogation
    definition: Retrieval of stored and real-time data from an implanted device through a home transmitter or smartphone so clinicians can review device function and detected events without a clinic visit.
  - term: Elective replacement indicator
    definition: A device status signalling that the battery has reached a level at which replacement should be scheduled while reliable function is still expected for a defined period.
referenceIds:
  - ref-d10-d12-fda-implants
  - ref-d10-d12-fda-classify-device
  - ref-d10-d12-fda-udi
  - ref-d10-d12-fda-cybersecurity
  - ref-d10-d12-fda-mdr-reporting
  - ref-d10-d12-hochberg-2012-neural-arm
reviewStatus: ai-drafted-unreviewed
---
## Overview

Implants range from passive structural devices — joint prostheses, stents, intraocular lenses, heart valves — to active electronic systems such as pacemakers, implantable cardioverter-defibrillators (ICDs), neurostimulators, cochlear implants, implantable drug pumps and implanted sensors [[ref-d10-d12-fda-implants]]. This article emphasizes active implants, where the engineering problems of [medical devices](/domains/medical-devices) are sharpened by one fact: the device cannot easily be reached once it is in place.

## Plain-language explanation

An implant is a device that lives inside the body. A hip replacement simply has to be strong and well tolerated. A pacemaker has to do much more: listen to the heart, decide when a beat is missing, deliver a tiny electrical pulse, and keep doing that for years on one battery — while reporting back to the clinic by radio. Because surgery is needed to replace it, everything about it is designed for endurance and reliability.

## How it works

An active implant typically contains:

- **A hermetically sealed case**, usually titanium, with insulated feedthroughs connecting internal electronics to external leads or electrodes.
- **A power source** — a primary (non-rechargeable) lithium battery in most cardiac devices, or a rechargeable cell charged through the skin by inductive coupling in many neurostimulators.
- **Sensing circuits** that amplify signals such as intracardiac electrograms and compare them with programmable thresholds.
- **A therapy output stage** — pacing pulses, a high-energy capacitor discharge for defibrillation, patterned neurostimulation, or a micro-pump.
- **Ultra-low-power firmware** implementing timing and detection logic (see [embedded medical software](/domains/medical-devices/embedded-medical-software)).
- **Telemetry**, by short-range inductive link or radio, for programming and data retrieval.

A demand pacemaker illustrates the logic: after each sensed or paced beat a timer starts; if no intrinsic beat is sensed before it expires, the device paces. Leadless pacemakers and subcutaneous ICDs remove transvenous leads, historically a common point of failure. Materials are chosen for biocompatibility and fatigue resistance, and the body's foreign-body response (fibrous encapsulation) changes electrode impedance over time.

## Workflow and stakeholders

Implantation is performed by [physicians](/stakeholders/physicians) in [hospitals](/stakeholders/hospitals) or [ambulatory surgical centers](/stakeholders/ambulatory-surgical-centers), often with a manufacturer representative providing technical support. Follow-up combines in-clinic checks with remote interrogation, connecting implants to [cardiac monitoring](/domains/wearables-and-remote-monitoring/cardiac-monitoring) programmes. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) track implants; [patients and caregivers](/stakeholders/patients-and-caregivers) carry device identification and manage home transmitters.

## Data, algorithms and AI

Implants store counters, electrograms, impedance trends, battery status and detected episodes. Rhythm discrimination algorithms decide, for example, whether a fast rhythm warrants a shock; these are largely rule-based and tuned to balance missed therapy against inappropriate shocks. Research applies machine learning to remote-monitoring data for heart-failure decompensation prediction ([cardiovascular AI](/domains/specialty-medicine/cardiovascular-ai)) and to adaptive, closed-loop neurostimulation ([neurological AI](/domains/specialty-medicine/neurological-ai)). Implanted brain–computer interfaces have enabled people with tetraplegia to control a robotic arm in research studies [[ref-d10-d12-hochberg-2012-neural-arm]] but remain investigational (see [assistive robotics](/domains/medical-robotics/assistive-robotics)).

## Standards and infrastructure

Remote-monitoring data flow from manufacturer cloud services into clinic systems, with integration into the EHR via [HL7 v2](/standards/hl7-v2) or [HL7 FHIR](/standards/hl7-fhir) varying by vendor. Unique Device Identification supports recording the exact implant in the patient record and matching it to recalls [[ref-d10-d12-fda-udi]]. Compatibility with magnetic resonance imaging is a labelled, device-specific property.

## Regulation, privacy and risk

Many active implants are Class III in the United States and require premarket approval with clinical evidence, while many orthopaedic implants are Class II [[ref-d10-d12-fda-classify-device]]. The EU [Medical Device Regulation](/regulations/eu-mdr) places most implants in its highest risk classes and requires implant cards. Failures are reported through adverse event systems [[ref-d10-d12-fda-mdr-reporting]], and advisories on implanted devices pose difficult choices because replacement surgery carries its own risk. Wireless interfaces make cybersecurity a patient-safety issue; regulators expect secure design and coordinated vulnerability handling [[ref-d10-d12-fda-cybersecurity]] (see [medical device security](/domains/healthcare-cybersecurity/medical-device-security)).

## Limitations and challenges

Battery depletion requires replacement procedures; leads can fracture or become infected; premarket trials cannot observe decades of performance; and data are held in vendor-specific systems. Registries partly fill the long-term evidence gap ([patient safety monitoring](/domains/healthcare-regulatory-intelligence/patient-safety-monitoring)).

## Economics and adoption

Implants are high-value products paid for largely within procedure payments. Remote monitoring shifts follow-up work to device clinics, creating data-review workload that reimbursement does not always match.

## Research directions

Energy harvesting and wireless power, leadless and miniaturized systems, bioresorbable electronics, closed-loop neuromodulation, and long-term real-world evidence from [survival analysis](/technologies/survival-analysis) of registry data.

## Practical example

Hypothetical example: a synthetic patient's pacemaker transmits nightly to a bedside unit. The device clinic's dashboard flags an elective replacement indicator; staff schedule a generator change weeks ahead, avoiding an emergency.
