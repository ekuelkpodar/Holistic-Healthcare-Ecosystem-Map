---
id: d05-s5
summary: Decentralized clinical trials move some or all trial activities—consent, visits, assessments, drug delivery and data collection—out of traditional research sites to participants' homes and local care settings using telehealth and digital health technologies.
technologyIds: [tech-medical-signal-processing, tech-edge-ai, tech-distributed-systems, tech-anomaly-detection, tech-machine-learning]
relatedSubdomainIds: [d05-s1, d05-s2, d10-s1, d10-s3, d13-s1, d13-s3, d28-s2, d29-s4]
keyTerms:
  - term: Decentralized element
    definition: Any trial-related activity that takes place at a location other than a traditional clinical trial site, such as a telehealth visit, home nursing visit or local laboratory draw.
  - term: Electronic informed consent
    definition: The use of electronic systems and media to convey study information, assess understanding and document a participant's consent, sometimes remotely.
  - term: Digital health technology
    definition: A system using computing platforms, connectivity, software or sensors for health-related uses, including wearables and apps that capture trial data remotely.
  - term: Electronic clinical outcome assessment
    definition: Collection of patient-reported, clinician-reported, observer-reported or performance outcomes through electronic devices rather than paper forms.
  - term: Hybrid trial
    definition: A trial that combines traditional site visits for some procedures with decentralized elements for others; the most common form of decentralization in practice.
referenceIds: [ref-d04-d06-fda-dct, ref-d04-d06-perez-2019-apple-heart]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Traditional trials require participants to travel repeatedly to a research site, which restricts who can take part. Decentralized clinical trials (DCTs) relocate activities toward the participant. Few trials are fully remote; most are hybrid, keeping site visits for procedures such as infusions or imaging. The approach expanded during the COVID-19 pandemic, and the US FDA has since issued guidance on conducting trials with decentralized elements, stating that regulatory requirements are the same as for site-based trials [[ref-d04-d06-fda-dct]].

## Plain-language explanation

Instead of the patient always going to the study, parts of the study come to the patient. A participant might read and sign the consent form on a tablet with a video call to the study doctor, receive the study medicine by courier, have blood taken by a visiting nurse or at a nearby laboratory, wear a sensor that records activity or heart rhythm, and answer symptom questions on a phone. This can make taking part possible for people who live far from big hospitals or cannot take time off — provided they have the technology and support to use it.

## How it works

- **Remote identification and consent**: online prescreening, identity verification, electronic consent with a live discussion ([patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching)).
- **Tele-visits**: investigators conduct visits by video ([telemedicine](/domains/virtual-healthcare/telemedicine), [remote consultations](/domains/virtual-healthcare/remote-consultations)).
- **Home and local care**: mobile nurses and local laboratories or clinicians perform protocol procedures ([home health automation](/domains/aging-disability-and-long-term-care/home-health-automation)).
- **Direct-to-participant supply**: investigational product is shipped with temperature monitoring, accountability and return procedures.
- **Remote data capture**: electronic outcome assessments and sensor data from [biosensors](/domains/wearables-and-remote-monitoring/biosensors) flow to the trial database.
- **Oversight**: the investigator remains responsible for participant safety and delegated tasks; central monitoring watches data streams for gaps and anomalies.

The Apple Heart Study illustrated the scale possible with app-based enrolment: more than 400,000 participants enrolled without site visits in a study of smartwatch irregular-pulse notifications, with ECG patches mailed to those notified [[ref-d04-d06-perez-2019-apple-heart]]. It was a single-arm pragmatic study, not a randomized drug trial, and incomplete follow-up of notified participants showed the engagement challenge of remote designs.

## Workflow and stakeholders

Sponsors and [contract research organizations](/stakeholders/contract-research-organizations) design the operating model. Investigators at [clinical research sites](/stakeholders/clinical-research-sites) supervise remotely. [Home health agencies](/stakeholders/home-health-agencies), [diagnostic laboratories](/stakeholders/diagnostic-laboratories), couriers and technology vendors perform delegated tasks. [Institutional review boards](/stakeholders/institutional-review-boards) review remote consent and privacy arrangements. Trial platforms from registry companies such as [Medidata](/companies/medidata) and [Veeva Systems](/companies/veeva-systems) include electronic consent and outcome modules (examples, not endorsements).

## Data, algorithms and AI

Sensor streams are high-frequency and noisy; [medical signal processing](/technologies/medical-signal-processing) converts raw accelerometry, photoplethysmography or ECG into endpoints such as step count or arrhythmia burden ([cardiac monitoring](/domains/wearables-and-remote-monitoring/cardiac-monitoring)). [Anomaly detection](/technologies/anomaly-detection) flags non-wear, implausible values or possible fraud. A digitally measured endpoint needs evidence that the sensor measures accurately (verification), that the algorithm yields the intended quantity (analytical validation), and that the quantity is clinically meaningful in the target population (clinical validation).

## Standards and infrastructure

Data are consolidated into [CDISC](/standards/cdisc) structures for submission. Integration with health records uses [HL7 FHIR](/standards/hl7-fhir). Regulated electronic records and signatures need audit trails and access controls.

## Regulation, privacy and risk

US-specific points: FDA guidance addresses investigator oversight, use of local healthcare providers, electronic consent, shipping of investigational product and digital health technologies [[ref-d04-d06-fda-dct]]; telehealth across state lines is subject to state professional licensure rules. [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp) applies regardless of location. Data collected at home pass through consumer devices and networks, raising [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection) concerns under the [HIPAA Security Rule](/regulations/hipaa-security-rule) where applicable and [GDPR](/regulations/gdpr) in the EU. Rules differ between countries, complicating multinational decentralized trials.

## Limitations and challenges

- **Digital divide**: decentralization can exclude people without connectivity, devices or digital confidence unless these are provided.
- **Data variability**: measurements by many local providers and consumer-grade sensors add noise and missingness.
- **Safety**: adverse events may be noticed later without in-person contact.
- **Operational complexity**: logistics shift from sites to sponsors and vendors.
- **Evidence**: claims that decentralization improves diversity, retention or cost are plausible but supported by limited comparative data.

## Research directions

Validated digital endpoints, comparisons of remote versus in-clinic measurement, methods for sensor missing data, and trials embedded in routine care are being pursued.

## Practical example

Hypothetical example: A synthetic hybrid trial of an invented oral therapy for a chronic lung condition holds two site visits (baseline and final) for spirometry and imaging. In between, participants complete weekly symptom diaries on a provided phone, use a home spirometer, and have monthly video visits. A central dashboard notices that one fictional participant has stopped uploading spirometry; a coordinator calls, finds a broken device, and couriers a replacement, limiting missing data.
