---
id: d16-s4
summary: Patient portals are secure web and mobile applications, tethered to a provider's EHR, through which patients and their proxies view records, receive results, message clinicians, schedule visits and connect third-party apps.
technologyIds: [tech-large-language-models, tech-natural-language-processing, tech-distributed-systems]
relatedSubdomainIds: [d16-s1, d16-s5, d17-s1, d17-s5, d10-s1, d10-s3, d27-s4, d30-s1, d28-s5]
keyTerms:
  - term: Tethered portal
    definition: A patient portal that is supplied by and directly connected to a specific provider organization's EHR, as opposed to a standalone personal health record controlled by the patient.
  - term: Proxy access
    definition: Authorization for another person, such as a parent, adult child or legal guardian, to use a patient's portal account on the patient's behalf, usually with configurable limits.
  - term: Identity proofing
    definition: The process of establishing that a person requesting an account is who they claim to be, for example by in-person document checks or remote verification, before credentials are issued.
  - term: Patient access API
    definition: A standardized programming interface, typically based on FHIR and SMART authorization, that lets an application chosen by the patient retrieve that patient's health data from a provider or payer system.
referenceIds:
  - ref-d16-d18-hhs-right-of-access
  - ref-d16-d18-onc-cures-final-rule
  - ref-d16-d18-hl7-smart-app-launch
  - ref-d16-d18-nist-800-63
  - ref-d16-d18-cms-interoperability
reviewStatus: ai-drafted-unreviewed
---
## Overview

A patient portal is the patient-facing surface of the EHR. It exposes selected chart content, such as results, medication lists, visit summaries and clinical notes, and supports transactions such as secure messaging, appointment booking, prescription renewal requests, questionnaires, video visits and bill payment. Portals turn the patient from a subject of the record into a user of it.

## Plain-language explanation

A portal is like online banking for your health information. After proving who you are, you can log in to see your test results and visit notes, send a question to your care team, book an appointment or ask for a repeat prescription. A parent can be given access to a child's account, and an adult child to an elderly parent's.

## How it works

The portal is a web and mobile front end that reads from and writes to the EHR's database through the vendor's services. Accounts are created after identity proofing, in person or remotely, and are protected by passwords and increasingly by multifactor authentication; the NIST Digital Identity Guidelines describe assurance levels for proofing and authentication that organizations commonly use as a reference [[ref-d16-d18-nist-800-63]]. Release rules determine when each type of result or note becomes visible. Messages from patients arrive in a clinical inbox, are triaged by staff and are stored as part of the record.

Portals also act as the consent screen for third-party apps. Under the SMART App Launch framework a patient signs in with portal credentials, reviews the data scopes an app is requesting, and authorizes it to retrieve data through the [FHIR API](/domains/healthcare-interoperability/hl7-fhir) [[ref-d16-d18-hl7-smart-app-launch]].

## Workflow and stakeholders

[Patients and caregivers](/stakeholders/patients-and-caregivers) use the portal; nurses, medical assistants and physicians answer messages; front-desk staff handle enrolment and proxy forms; privacy officers define release and proxy policies. Portal messaging has become a significant channel of asynchronous care alongside [telemedicine](/domains/virtual-healthcare/telemedicine), and message volume is a recognized contributor to clinician workload. [Caregiver coordination](/domains/aging-disability-and-long-term-care/caregiver-coordination) relies heavily on proxy access.

## Data, algorithms and AI

Some organizations use [large language models](/technologies/large-language-models) to draft replies to patient messages for clinician editing, or to rewrite results in plainer language. These are emerging uses; drafts require human review, and evidence on quality and time savings is still developing. Simpler automation, such as routing messages by topic and sending reminders for [preventive screening](/domains/consumer-and-preventive-health/preventive-screening), is well established.

## Standards and infrastructure

Patient-facing APIs use [HL7 FHIR](/standards/hl7-fhir) with [SMART on FHIR](/standards/smart-on-fhir) authorization, and the content they return in the US is profiled against [USCDI](/standards/uscdi) data elements. Downloadable visit summaries are commonly [C-CDA](/standards/c-cda) documents. You can inspect synthetic examples of these resources in the [FHIR explorer](/standards/fhir-explorer).

## Regulation, privacy and risk

The following is US-specific. The HIPAA Privacy Rule gives individuals a right to access and obtain copies of their health information held in a designated record set, with limited exceptions [[ref-d16-d18-hhs-right-of-access]]. The Cures Act Final Rule's [information blocking](/regulations/information-blocking) provisions discourage practices that unreasonably delay access to electronic health information, which led many organizations to release results and notes to portals without routine holding periods [[ref-d16-d18-onc-cures-final-rule]]. CMS rules separately require certain regulated payers to offer patient access APIs [[ref-d16-d18-cms-interoperability]].

Privacy risks are specific and practical: proxy accounts for adolescents must respect confidential services under applicable state law; shared family devices and email accounts can expose information; and once data are transferred to a consumer app that is not a HIPAA-covered entity, HIPAA protections generally no longer apply to that copy.

## Limitations and challenges

Portal use is uneven. People with limited internet access, limited digital or health literacy, disabilities or a preferred language the portal does not support are less likely to benefit, which can widen existing disparities. Patients may see a worrying result before a clinician has explained it. Clinical notes written for colleagues can be hard to interpret or may contain wording patients find upsetting.

## Practical example

Hypothetical example: A synthetic patient receives a portal notification that a cholesterol panel has resulted. She views the values with reference ranges, sends a message asking whether to change her diet, and connects a third-party app that requests read-only scopes for laboratory results and medications. She approves the request on the portal's authorization screen, and the app retrieves her data through the FHIR API.
