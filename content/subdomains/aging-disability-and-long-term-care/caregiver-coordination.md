---
id: d28-s5
summary: Caregiver coordination covers the tools and processes that connect family caregivers, paid aides and clinicians around a shared plan so that tasks, information and responsibility do not fall through the gaps.
technologyIds: [tech-optimization-algorithms, tech-natural-language-processing, tech-large-language-models, tech-machine-learning, tech-knowledge-graphs]
relatedSubdomainIds: [d28-s1, d28-s2, d28-s4, d16-s4, d17-s3, d10-s3, d25-s3, d27-s5, d21-s3]
keyTerms:
  - term: Family caregiver
    definition: A relative, partner or friend who provides unpaid help with daily activities, medical tasks or care coordination to a person with illness or disability.
  - term: Caregiver burden
    definition: The physical, emotional, social and financial strain experienced by a person providing ongoing care, often measured with structured questionnaires.
  - term: Proxy access
    definition: Authorized access to another person's patient portal or health record, granted to a caregiver or legal representative with defined permissions.
  - term: Respite care
    definition: Short-term substitute care, at home or in a facility, that gives a regular caregiver a planned break.
  - term: Care transition
    definition: The movement of a person between care settings or providers, such as hospital to home, during which information and responsibility must be handed over.
referenceIds:
  - ref-d28-d30-nasem-2016-families-caring
  - ref-d28-d30-nia-caregiving
  - ref-d28-d30-medicaid-pace
  - ref-d28-d30-hhs-privacy-rule
  - ref-d28-d30-medicaid-hcbs
reviewStatus: ai-drafted-unreviewed
---
## Overview

Most long-term care is not delivered by the health system at all but by relatives and friends, who manage medications, wounds, appointments, transport, finances and negotiations with insurers, usually without training. A National Academies report described family caregivers as essential yet largely invisible to providers and payers and recommended that they be identified, assessed and supported as part of care delivery [[ref-d28-d30-nasem-2016-families-caring]]. Alongside them work paid aides, home health clinicians, primary care, specialists, pharmacies and community agencies, each with its own records and schedules. Caregiver coordination is the practice, and the supporting technology, of making this loose network behave like a team.

## Plain-language explanation

Picture three siblings, a paid aide who comes on weekdays, a visiting nurse, a family doctor and a heart specialist all helping one elderly parent. Who is taking Dad to the appointment on Thursday? Did the doctor change the water pill, and does the aide know? Who noticed he seems more confused this week? Without a shared place to keep track, the answers live in text messages and memory. Coordination tools provide a shared calendar and task list, a single up-to-date medication list, a way to message the care team, and permission for the right family members to see medical information.

## How it works

- **Shared care plan.** Goals, tasks, contacts and schedules visible to authorized family members and professionals.
- **Proxy access.** [Patient portals](/domains/electronic-health-records/patient-portals) let a patient or legal representative grant a caregiver access to results, messages and scheduling.
- **Task and shift coordination.** Family apps assign and confirm tasks; agency systems match aides to clients and confirm visits (see [home health automation](/domains/aging-disability-and-long-term-care/home-health-automation)).
- **Medication support.** Shared lists, reminders and dispenser alerts (see [medication adherence](/domains/pharmaceutical-and-pharmacy-technology/medication-adherence)).
- **Observation capture.** Aides and relatives record simple structured observations, such as appetite, mood and mobility, that can signal change.
- **Caregiver support.** Education, burden screening, peer support, and navigation to respite and benefits; the US National Institute on Aging publishes practical guidance for caregivers [[ref-d28-d30-nia-caregiving]].
- **Remote coordination.** Video visits and group calls bring distant relatives and clinicians into one conversation (see [remote consultations](/domains/virtual-healthcare/remote-consultations)).

## Workflow and stakeholders

A care manager, often a nurse or social worker employed by a health plan, clinic or agency, typically owns the plan. They assess the person and the caregiver, arrange services, monitor, and reconvene the team when things change. Integrated models such as the US Program of All-Inclusive Care for the Elderly (PACE) place an interdisciplinary team and a single capitated budget around each participant, making coordination a core function rather than an add-on [[ref-d28-d30-medicaid-pace]]. Key parties are [patients and caregivers](/stakeholders/patients-and-caregivers), [home health agencies](/stakeholders/home-health-agencies), [primary care clinics](/stakeholders/primary-care-clinics) and [managed care organizations](/stakeholders/managed-care-organizations).

## Data, algorithms and AI

Data are sparse and informal compared with hospital care: messages, checklists, visit logs and a few device readings. Emerging uses include [large language models](/technologies/large-language-models) that turn discharge instructions into plain-language task lists or summarize a week of aide notes for the nurse, classifiers that flag worrying phrases in caregiver messages, and matching algorithms that pair aides and clients for continuity, language and skills. These are early-stage; generated instructions can be wrong and need clinical review before families act on them.

## Standards and infrastructure

[HL7 FHIR](/standards/hl7-fhir) includes CarePlan, CareTeam and RelatedPerson resources that can represent shared plans and caregivers, and [SMART on FHIR](/standards/smart-on-fhir) lets third-party apps connect to records with patient authorization. Event notifications about admissions and discharges through [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges) tell care managers when a transition is happening. In practice many family tools are stand-alone and not connected to clinical systems.

## Regulation, privacy and risk

In the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) permits providers to share relevant information with family members involved in a person's care in defined circumstances and gives personal representatives access rights [[ref-d28-d30-hhs-privacy-rule]]; state law governs powers of attorney and guardianship. Consumer coordination apps not offered on behalf of a covered entity may fall outside HIPAA. Risks include over-sharing against the person's wishes, shared passwords instead of proper proxy accounts, financial exploitation, and family conflict surfaced by shared visibility. This is general education, not legal advice.

## Limitations and challenges

- Caregivers are time-poor; another app can add work rather than remove it.
- Clinician workflows rarely have a place to record who the caregiver is.
- Digital access and language barriers exclude some families.
- Coordination cannot create services that are unavailable or unaffordable.

## Economics and adoption

Coordination work has historically been unpaid or weakly reimbursed. Capitated plans and value-based contracts have clearer incentives to fund it than fee-for-service providers do. Some US Medicaid programmes allow family members to be paid caregivers under self-directed service options [[ref-d28-d30-medicaid-hcbs]]. Employers increasingly offer caregiving benefits because caregiving affects workforce participation.

## Research directions

Validated digital measures of caregiver burden, evidence on whether shared plans reduce avoidable admissions, safe use of generative AI for caregiver education, and consent models that let a person with declining cognition set sharing preferences in advance.

## Practical example

Hypothetical example: an invented family uses a shared plan for their father, who has Parkinson's disease. The weekday aide logs "two near-falls this week". The app notifies the daughter, who holds proxy access, and the clinic's care manager. The care manager arranges a physiotherapy review and a home-safety visit, and the son, who lives abroad, joins the follow-up video call. All details are synthetic.
