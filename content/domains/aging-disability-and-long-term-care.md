---
id: d28
referenceIds:
  - ref-d28-d30-who-ageing-health
  - ref-d28-d30-who-icf
  - ref-d28-d30-katz-1963-adl
  - ref-d28-d30-lawton-1969-iadl
  - ref-d28-d30-fried-2001-frailty
  - ref-d28-d30-temel-2010-early-palliative
  - ref-d28-d30-cms-nursing-home-mds
  - ref-d28-d30-cms-oasis
  - ref-d28-d30-cms-hospice
  - ref-d28-d30-medicaid-evv
  - ref-d28-d30-medicaid-hcbs
  - ref-d28-d30-medicaid-pace
  - ref-d28-d30-medicare-care-compare
  - ref-d28-d30-pacio-project
  - ref-d28-d30-nasem-2016-families-caring
  - ref-d28-d30-ada-gov
---
## Executive summary

Aging, disability and long-term care is the part of the health system concerned with people who need help over months or years: older adults with several chronic conditions, people with physical, cognitive or developmental disabilities, people recovering function after a stroke or fracture, and people approaching the end of life. The organizing question is not "what is the diagnosis?" but "what can this person do, and what help do they need to live the way they want?" Care is delivered across a chain of settings (rehabilitation units, home health, personal care at home, assisted living, skilled nursing facilities (SNFs) and hospice) by a workforce dominated by nurses, therapists, aides and unpaid family members. Technology in this domain includes specialized electronic records, standardized assessment instruments, visit scheduling and verification, remote monitoring, mobility and assistive devices, and tools that keep families and professionals coordinated. Populations are ageing in nearly every country, which makes this domain a growing share of health-system demand [[ref-d28-d30-who-ageing-health]].

## Plain-language explanation

Most medical care is built around fixing a problem: an infection is treated, a bone is set, the person goes home. Long-term care is different. It is the ongoing help a person needs when a health condition, a disability or simply advanced age makes everyday tasks hard: getting out of bed, washing, taking the right pills, cooking, getting to appointments.

That help comes from many places. A relative may do most of it. A paid aide may visit a few hours a week. A nurse or physiotherapist may come to the house after a hospital stay. Some people move to an assisted living community, where meals and help are on hand, or to a nursing home, where nurses are present day and night. Near the end of life, a hospice team focuses on comfort rather than cure.

Technology here is mostly about three things: noticing when something changes (a fall, a missed medication, a slow decline), making sure the right helper arrives at the right time, and keeping everyone (family, aides, nurses, doctors) working from the same information.

## Historical development

For most of history, care of frail and disabled people was a family and charitable matter. In the United States the creation of Medicare and Medicaid in 1965 unintentionally built a nursing home industry, because Medicaid became the main public payer for long-stay institutional care. Concerns about quality led to federal nursing home reforms in 1987 that introduced a standardized resident assessment, the ancestor of today's Minimum Data Set (MDS) [[ref-d28-d30-cms-nursing-home-mds]].

Three later shifts shaped the modern field. The disability rights movement, the Americans with Disabilities Act of 1990 and subsequent case law established community living, rather than institutionalization, as a civil-rights expectation [[ref-d28-d30-ada-gov]]. The modern hospice movement, which grew from work in the United Kingdom in the 1960s, was adopted into US Medicare as a hospice benefit in the 1980s. And measurement matured: the Katz index of activities of daily living (ADLs) and the Lawton scale of instrumental activities gave clinicians a shared vocabulary for function [[ref-d28-d30-katz-1963-adl]] [[ref-d28-d30-lawton-1969-iadl]], while the World Health Organization's International Classification of Functioning, Disability and Health (ICF) reframed disability as an interaction between a health condition and a person's environment [[ref-d28-d30-who-icf]].

Digitization came late. US incentive payments for electronic health records in the 2010s largely excluded long-term and post-acute providers, which is one reason these settings still exchange a great deal of information by fax and telephone.

## Scientific and technical foundations

- **Functional status.** ADLs (bathing, dressing, toileting, transferring, continence, feeding) and instrumental ADLs (medications, finances, shopping, transport, housekeeping) quantify dependence.
- **Geriatric syndromes.** Falls, delirium, incontinence, pressure injuries and polypharmacy cut across organ systems and have multiple interacting causes. Frailty has been operationalized as a phenotype of weight loss, exhaustion, weakness, slow gait and low activity that predicts falls, disability and death [[ref-d28-d30-fried-2001-frailty]].
- **Multimorbidity.** Guidelines written for single diseases can conflict when one person has five conditions; care planning becomes a prioritization problem.
- **Rehabilitation science.** Recovery after stroke or injury depends on task-specific, repeated practice, which motivates the dosing models behind therapy and [rehabilitation robotics](/domains/medical-robotics/rehabilitation-robotics).
- **Palliative medicine.** Symptom assessment, prognostication and structured conversations about goals of care.

## Problems addressed

- People are discharged from hospital earlier and with more complex needs into settings with far fewer clinicians.
- Decline at home is often gradual and unobserved until it causes an emergency admission.
- Paid care is delivered by a dispersed, high-turnover workforce that is hard to schedule and supervise.
- Family caregivers carry a large, mostly unsupported load and are rarely treated as part of the care team [[ref-d28-d30-nasem-2016-families-caring]].
- Information is lost at every transition between hospital, SNF, home and hospice.

## How it works

A typical path begins with a triggering event such as a hospital stay, a new diagnosis or a fall. A needs assessment follows, using an instrument defined by the setting and payer. From this a care plan is written: which services, how often, by whom, toward which goals. Services are then delivered and documented visit by visit or shift by shift, the person is reassessed at defined intervals or when their condition changes, and the plan is revised. Throughout, the person may move between levels of care: from post-acute rehabilitation to home with home health, later to personal care, assisted living or a nursing home, and eventually to hospice.

## Healthcare workflow

In US home health, a referral leads to an intake check of eligibility and coverage, a start-of-care visit at which a nurse or therapist completes the Outcome and Assessment Information Set (OASIS), a physician-signed plan of care, scheduled visits documented on mobile devices, and periodic recertification [[ref-d28-d30-cms-oasis]]. In SNFs the MDS is completed on admission and at set intervals and drives both care-area triggers and payment classification [[ref-d28-d30-cms-nursing-home-mds]]. For Medicaid-funded personal care, electronic visit verification (EVV) records the time, place, worker and service for each visit [[ref-d28-d30-medicaid-evv]]. Hospice begins with certification of a limited prognosis and the patient's election of the benefit, followed by interdisciplinary team review at regular intervals [[ref-d28-d30-cms-hospice]]. These flows connect upstream to the hospital stages of the [patient care journey](/workflows/patient-care-journey) and to [bed management](/domains/hospital-operations-intelligence/bed-management), since a hospital cannot discharge a patient until a post-acute place is arranged.

## Stakeholders

[Skilled nursing facilities](/stakeholders/skilled-nursing-facilities), [home health agencies](/stakeholders/home-health-agencies), [hospice organizations](/stakeholders/hospice-organizations) and [rehabilitation centers](/stakeholders/rehabilitation-centers) deliver care. [Patients and caregivers](/stakeholders/patients-and-caregivers) are both recipients and a major part of the workforce. [Nurses](/stakeholders/nurses), therapists, social workers and aides provide most professional contact; physicians typically oversee from a distance. [Government insurance programs](/stakeholders/government-insurance-programs) and [managed care organizations](/stakeholders/managed-care-organizations) pay, and [CMS](/stakeholders/cms) and state agencies license, survey and publish quality ratings.

## Data inputs and outputs

Inputs include standardized assessments (MDS, OASIS, hospice assessment data), care plans, medication lists, therapy minutes, visit records and EVV events, sensor streams from wearables and home devices, advance directives and portable medical orders, and caregiver observations. Outputs include care-plan tasks, alerts, claims, quality measures and public ratings such as those on Medicare's Care Compare site [[ref-d28-d30-medicare-care-compare]].

## Algorithms and AI applications

Applications, at varying maturity, include [fall detection](/domains/wearables-and-remote-monitoring/fall-detection) from accelerometers, radar or cameras; [anomaly detection](/technologies/anomaly-detection) on activity patterns to flag decline; [risk prediction](/domains/clinical-decision-support/clinical-risk-prediction) for rehospitalization, falls or pressure injury from assessment data; visit routing and staff matching with [optimization algorithms](/technologies/optimization-algorithms); [natural language processing](/technologies/natural-language-processing) of nursing notes; and prognostic models that prompt palliative care referral. Most published models are retrospective; evidence that deploying them improves outcomes in long-term care is limited, and performance often falls when a model is moved to a new facility or population.

## Software architecture

Long-term and post-acute care (LTPAC) records are usually cloud-hosted, multi-tenant systems with an offline-capable mobile client for point-of-care documentation, an electronic medication administration record, an assessment engine that enforces instrument logic and submission formats, billing tied to assessment-derived payment categories, and family or resident portals. Monitoring platforms follow a device-to-gateway-to-cloud pattern in which [edge AI](/technologies/edge-ai) may classify events locally before sending summaries upstream.

{{diagram:data-pipeline}}

## Hardware and physical infrastructure

Hardware includes personal emergency response pendants, wearables, bed and chair sensors, ambient motion and radar sensors, nurse-call and wander-management systems, automated medication dispensers, patient lifts, powered wheelchairs and exoskeletons, and telehealth carts. Homes add constraints that hospitals do not have: consumer Wi-Fi or cellular connectivity, no on-site technical support and dependence on household power (see [/infrastructure](/infrastructure)).

## Interoperability standards

Assessment items are increasingly mapped to [LOINC](/standards/loinc) and exchanged using [HL7 FHIR](/standards/hl7-fhir); the PACIO Project publishes FHIR implementation guides for functional status, cognitive status, advance directives and transitions of care [[ref-d28-d30-pacio-project]]. [C-CDA](/standards/c-cda) transfer summaries, [HL7 v2](/standards/hl7-v2) admission-discharge-transfer notifications and [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges) carry information across transitions. Claims use [X12 837](/standards/x12-837) with [HCPCS](/standards/hcpcs) and [ICD-10-CM](/standards/icd-10-cm) codes.

## Representative companies and institutions

Representative, non-exhaustive examples: [PointClickCare](/companies/pointclickcare), [MatrixCare](/companies/matrixcare), [WellSky](/companies/wellsky) and [Netsmart](/companies/netsmart) supply records software for post-acute and long-term settings; [Homecare Homebase](/companies/homecare-homebase), [AlayaCare](/companies/alayacare) and [HHAeXchange](/companies/hhaexchange) focus on home-based care operations; [Honor](/companies/honor) and [Papa](/companies/papa) work on home and companion care; [CarePredict](/companies/carepredict) offers wearable-based activity monitoring for senior living.

## Public datasets

CMS open data (see [/data-sources](/data-sources)) publishes provider-level nursing home, home health and hospice quality, staffing and inspection data, and Medicare public use files describe utilization. Internationally, WHO and OECD publish ageing and long-term care indicators. Resident-level assessment data are available to researchers only under data use agreements.

## Regulatory considerations

In the United States, nursing homes, home health agencies and hospices must meet federal conditions or requirements of participation to bill Medicare and Medicaid and are inspected by state survey agencies. Assisted living is licensed by states, with widely varying rules. Medicaid home- and community-based services operate under state plans and waivers [[ref-d28-d30-medicaid-hcbs]]; EVV is required by the [21st Century Cures Act](/regulations/21st-century-cures-act). Monitoring products that make medical claims may fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight), while general wellness or safety products may not. The [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) applies to covered providers. Other countries organize long-term care very differently, for example through dedicated social insurance. This article is educational and not legal advice.

## Privacy and cybersecurity risks

Continuous monitoring inside a home or bedroom is intrusive, and the monitored person may have cognitive impairment that complicates consent; decisions are often made by a surrogate. Family access must be scoped to what the person has authorized. Consumer devices sold directly to families may sit outside HIPAA entirely. Small providers have limited security staff, which makes the practices described under [healthcare cybersecurity](/domains/healthcare-cybersecurity) hard to sustain.

## Limitations

Technology cannot substitute for hands-on care: a sensor can detect a fall but cannot lift the person. Evidence for many monitoring and prediction tools is thin. Assessment data are entered by busy staff and are influenced by payment incentives. Alert fatigue is common.

## Implementation challenges

High staff turnover erodes training; margins leave little capital for IT; homes lack reliable connectivity; hospital and post-acute systems often cannot exchange structured data; and older users vary widely in vision, hearing, dexterity and digital confidence.

## Economic and business considerations

Financing is fragmented. In the US, Medicare pays for time-limited post-acute care and hospice, Medicaid is the main public payer for long-term custodial care and home- and community-based services, and assisted living is largely paid privately. Payment formulas keyed to assessments reward accurate documentation. Capitated models such as the Program of All-Inclusive Care for the Elderly (PACE) give one organization responsibility for all of a frail person's care, which strengthens the case for prevention and monitoring [[ref-d28-d30-medicaid-pace]]. See [/economics](/economics).

## Research opportunities and future developments

Open questions include whether passive sensing can detect decline early enough to change outcomes, how to measure and support caregiver burden, how [assistive robotics](/domains/medical-robotics/assistive-robotics) performs outside laboratories, how to embed palliative care earlier (a randomized trial in metastatic lung cancer found better quality of life with early palliative care [[ref-d28-d30-temel-2010-early-palliative]]), and how to make functional data flow reliably between settings.

## Practical example

Hypothetical example: "Mrs. A", an invented 84-year-old, is discharged after a hip fracture repair to a fictional SNF. Her admission MDS records that she needs extensive help with transfers. After three weeks of therapy she goes home with home health: a nurse completes an OASIS assessment, a therapist visits twice a week, and a personal care aide's visits are confirmed by EVV. Her daughter uses a shared app to see the visit schedule and medication list. A bedside sensor later shows she is getting up more often at night; the nurse calls, identifies a possible urinary infection and arranges a same-day telehealth visit, avoiding an emergency department trip. All details are synthetic.
