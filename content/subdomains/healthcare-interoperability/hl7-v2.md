---
id: d17-s2
summary: HL7 version 2 is a family of delimited, event-triggered messages for admissions, orders, results, scheduling and other transactions, and remains a workhorse of system-to-system integration inside healthcare organizations.
technologyIds: [tech-distributed-systems, tech-machine-learning]
relatedSubdomainIds: [d17-s1, d17-s5, d17-s3, d16-s3, d16-s1, d06-s4, d18-s3, d26-s2, d21-s1]
keyTerms:
  - term: Trigger event
    definition: A real-world occurrence, such as a patient admission or the finalization of a laboratory result, that causes a system to generate and send a specific HL7 v2 message.
  - term: Segment
    definition: A line in an HL7 v2 message that begins with a three-character identifier, such as MSH, PID or OBX, and groups related fields separated by delimiter characters.
  - term: ADT message
    definition: An HL7 v2 Admit, Discharge, Transfer message that communicates patient registration and movement events and keeps downstream systems synchronized with the patient census.
  - term: MLLP
    definition: The Minimal Lower Layer Protocol, a simple framing convention that wraps each HL7 v2 message in start and end characters for transmission over a TCP connection.
  - term: Z-segment
    definition: A locally defined HL7 v2 segment, whose name begins with Z, used to carry data not covered by the standard and therefore requiring a private agreement between sender and receiver.
referenceIds:
  - ref-d16-d18-hl7-v2-standard
  - ref-d16-d18-hl7-v2-to-fhir
  - ref-d16-d18-cms-interoperability
reviewStatus: ai-drafted-unreviewed
---
## Overview

HL7 version 2 (v2) is a messaging standard first published in the late 1980s and revised through a series of backward-compatible releases (2.1 through 2.9) [[ref-d16-d18-hl7-v2-standard]]. It defines messages that one system pushes to another when something happens. Despite its age, it carries a large proportion of the internal traffic between EHRs and laboratory, radiology, pharmacy, billing and device systems, and much US public health reporting. The standard entry is at [/standards/hl7-v2](/standards/hl7-v2).

## Plain-language explanation

When you are admitted to hospital, a dozen computer systems need to know: the laboratory, the pharmacy, the kitchen, the billing office. Rather than staff telling each one, the registration system sends out a short, coded text message announcing "this patient has been admitted to this bed". HL7 v2 is the format of that message.

## How it works

A message is plain text. Segments are separated by carriage returns; fields by `|`; components by `^`; repetitions by `~`; subcomponents by `&`. The first segment, MSH, declares these delimiters and identifies the message. A synthetic admission message with invented data:

```
MSH|^~\&|REG|SYNTH_HOSP|LAB|SYNTH_HOSP|20260115081500||ADT^A01^ADT_A01|MSG00042|T|2.5.1
EVN|A01|20260115081500
PID|1||SYN-000123^^^SYNTH_HOSP^MR||TESTPATIENT^ALEX^Q||19800101|U
PV1|1|I|4WEST^412^A||||9999^EXAMPLE^CLINICIAN
```

`ADT^A01` means an admission event. PID-3 holds the medical record number with its assigning authority; PV1 holds the patient class (`I`, inpatient) and location. The `T` in MSH-11 marks the message as training data rather than production.

Common message families include ADT (registration and movement), ORM and OML (orders), ORU (results), SIU (scheduling), DFT (charges), MDM (documents) and VXU (immunizations). The receiver replies with an ACK message whose MSA segment echoes the control id and reports acceptance or error, which lets the sender retry or raise an alert.

Messages usually travel over persistent TCP connections using MLLP framing, typically inside a protected network or tunnel, and pass through an **interface engine** that filters, transforms and routes them. A result message for the laboratory case is shown in the [domain article](/domains/healthcare-interoperability).

## Workflow and stakeholders

Interface analysts in [hospitals](/stakeholders/hospitals) and at vendors write specifications, build mappings and monitor queues. [Diagnostic laboratories](/stakeholders/diagnostic-laboratories) receive orders and return results as described in the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle). ADT feeds drive [bed management](/domains/hospital-operations-intelligence/bed-management) and event notifications to community providers. Public health agencies receive electronic laboratory reports and immunization messages (see [infectious disease surveillance](/domains/public-health-intelligence/infectious-disease-surveillance)).

## Data, algorithms and AI

V2 streams are a real-time source for analytics: ADT events for census and flow models, ORU results for [sepsis prediction](/domains/emergency-and-critical-care-technology/sepsis-prediction) and similar early-warning tools. [Machine learning](/technologies/machine-learning) is used experimentally to propose field mappings and to detect anomalous interface traffic, but production mappings are normally reviewed by analysts.

## Standards and infrastructure

Coded fields can carry [LOINC](/standards/loinc), [SNOMED CT](/standards/snomed-ct) or local codes, with the coding system named in the field. HL7 publishes an implementation guide mapping v2 segments and fields to [FHIR](/domains/healthcare-interoperability/hl7-fhir) resources, which supports gradual migration and FHIR façades over v2 feeds [[ref-d16-d18-hl7-v2-to-fhir]]. Version 3 messaging, a separate model-driven standard, saw limited adoption for messaging, although its document format, CDA, became widely used through [C-CDA](/standards/c-cda).

## Regulation, privacy and risk

In the United States, specific v2 implementation guides are named in certification criteria and in public health reporting programs, and a CMS rule requires hospitals, as a condition of participation, to send electronic notifications of admission, discharge and transfer events to other providers, commonly generated from ADT feeds [[ref-d16-d18-cms-interoperability]]. The base standard has no built-in encryption or authentication, so confidentiality depends on the transport and network controls described in [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security).

## Limitations and challenges

V2 is often described as a framework for negotiation rather than a strict specification. Many fields are optional, the same fact can legitimately appear in more than one place, and sites add Z-segments. Each interface therefore needs its own specification and testing, and a change in one system can silently break a downstream consumer. Messages describe events, not state, so a missed message leaves systems out of step until reconciled.

## Practical example

Hypothetical example: A synthetic hospital's laboratory analyzer upgrade changes the unit for a troponin assay. The interface engine's mapping still labels values with the old unit. A validation rule that compares incoming OBX-6 units against the expected unit for each test code stops the messages in an error queue, and an analyst corrects the map before any result reaches the chart.
