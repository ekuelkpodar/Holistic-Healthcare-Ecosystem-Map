---
id: d10-s3
summary: Remote consultations connect clinicians to distant specialists, synchronously or asynchronously, so that expertise such as stroke neurology, dermatology or critical care reaches patients without transferring them.
technologyIds: [tech-computer-vision, tech-distributed-systems, tech-natural-language-processing]
relatedSubdomainIds: [d10-s1, d10-s2, d06-s1, d06-s2, d09-s3, d09-s5, d14-s2, d14-s3, d17-s3, d17-s4]
keyTerms:
  - term: eConsult
    definition: An asynchronous, clinician-to-clinician exchange in which a referring clinician sends a focused question and relevant record data to a specialist, who replies with advice without seeing the patient.
  - term: Telestroke
    definition: A hub-and-spoke service in which remote stroke specialists evaluate patients at other hospitals by video and review brain imaging to guide time-critical treatment decisions.
  - term: Hub-and-spoke model
    definition: A network design in which a central site with specialist expertise supports multiple peripheral sites that lack that expertise locally.
  - term: Credentialing by proxy
    definition: A US mechanism allowing a hospital receiving telemedicine services to rely on the credentialing decisions of the distant-site hospital or entity instead of repeating the full process.
referenceIds:
  - ref-d10-d12-dorsey-2016-telehealth
  - ref-d10-d12-hhs-telehealth
  - ref-d10-d12-who-digital-interventions-2019
reviewStatus: ai-drafted-unreviewed
---
## Overview

Where [telemedicine](/domains/virtual-healthcare/telemedicine) links a patient with a clinician, remote consultation links a clinician (and often their patient) with a more specialized clinician elsewhere. It is one of the oldest forms of virtual care — teleradiology, telepsychiatry and telestroke networks long predate consumer video visits — and it addresses the uneven geographic distribution of specialists [[ref-d10-d12-dorsey-2016-telehealth]].

## Plain-language explanation

A small hospital may not have a stroke specialist on site at 3 a.m. With a remote consultation, the local team wheels a camera cart to the bedside, a specialist far away examines the patient on video, looks at the brain scan, and advises on treatment. In a slower version, a family doctor sends a written question and a photo to a specialist and gets a written answer in a day or two, often sparing the patient a referral.

## How it works

Remote consultations fall on two axes — live or delayed, and with or without the patient present:

| Pattern | Timing | Example |
|---|---|---|
| Synchronous, patient present | Live | Telestroke, telepsychiatry in the emergency department, tele-ICU rounds |
| Synchronous, clinician only | Live | Phone or video advice between clinicians |
| Asynchronous | Delayed | eConsults, teledermatology, teleophthalmology screening, teleradiology and telepathology reads |
| Case-based tele-mentoring | Scheduled | Group case conferences that build local capacity |

Asynchronous models depend on good capture at the referring site: a standard question template, adequate images, and the relevant history. The specialist's answer either resolves the question, requests more data, or converts to a formal referral.

## Workflow and stakeholders

The referring clinician remains responsible for the patient unless care is formally transferred. [Hospitals](/stakeholders/hospitals), particularly rural and community sites, contract with [academic medical centers](/stakeholders/academic-medical-centers) or specialist groups; [primary care clinics](/stakeholders/primary-care-clinics) use eConsults to manage access to [specialty clinics](/stakeholders/specialty-clinics). In emergencies the consultation is woven into [emergency triage](/domains/emergency-and-critical-care-technology/emergency-triage) and, in some regions, begins in the ambulance (see [ambulance systems](/domains/emergency-and-critical-care-technology/ambulance-systems)).

## Data, algorithms and AI

Imaging is the backbone of many consultations. Automated tools can flag suspected findings on scans and notify the remote specialist in parallel with the radiologist (see [radiology AI](/domains/medical-diagnostics/radiology-ai) and [neurological AI](/domains/specialty-medicine/neurological-ai)); several such triage functions have received FDA marketing authorization, which is distinct from evidence that they improve patient outcomes in every setting. Autonomous or assistive grading of retinal photographs supports remote eye screening ([ophthalmology AI](/domains/specialty-medicine/ophthalmology-ai)). Language models are being explored to draft eConsult summaries; this remains an emerging use.

## Standards and infrastructure

Images move as [DICOM](/standards/dicom) objects (see [DICOM](/domains/healthcare-interoperability/dicom) and the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle)); clinical context travels as [C-CDA](/standards/c-cda) documents or [HL7 FHIR](/standards/hl7-fhir) resources, often via [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges). When referring and consulting organizations use different EHRs, the consult note must be returned to the referring record — a frequent integration gap.

## Regulation, privacy and risk

The consultant must be licensed and credentialed for the site where the patient is; US rules allow receiving hospitals to rely on the distant site's credentialing under defined agreements [[ref-d10-d12-hhs-telehealth]]. Responsibility must be explicit: who writes orders, who documents, and who follows up. Sharing records across organizations must satisfy the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) (US) or equivalent law.

## Limitations and challenges

Advice is only as good as the information provided; poor images or missing history lead to hedged answers. Consultants cannot examine the patient directly in asynchronous models. Networks can create dependence without building local skills unless tele-mentoring is included. The World Health Organization recommends provider-to-provider telemedicine under conditions including clear accountability [[ref-d10-d12-who-digital-interventions-2019]].

## Economics and adoption

Hub hospitals are typically paid through service contracts with spoke hospitals, professional fees, or both. eConsults can reduce avoidable specialist visits, but fee-for-service payment for the specialist's time has historically been limited, so adoption has been strongest in integrated and capitated systems.

## Research directions

Outcome and equity effects of eConsult programmes, AI-assisted pre-work for consultants, prehospital consultation, and quality standards for remote specialist advice.

## Practical example

Hypothetical example: a synthetic community hospital activates its telestroke protocol for a patient with sudden weakness. The CT images are transmitted to the hub; within minutes a remote neurologist examines the patient by video with the bedside nurse's help, reviews the scan, and advises the local physician on treatment and whether transfer is needed.
