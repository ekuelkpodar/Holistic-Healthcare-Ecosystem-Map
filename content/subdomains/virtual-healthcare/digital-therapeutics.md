---
id: d10-s5
summary: Digital therapeutics are software products that deliver an evidence-based therapeutic intervention to prevent, manage or treat a disease, and are evaluated and regulated as medical devices rather than as wellness apps.
technologyIds: [tech-machine-learning, tech-reinforcement-learning, tech-causal-inference, tech-natural-language-processing]
relatedSubdomainIds: [d10-s1, d27-s3, d27-s5, d25-s3, d05-s5, d13-s2, d30-s2, d02-s4]
keyTerms:
  - term: Prescription digital therapeutic
    definition: A digital therapeutic that, under its regulatory authorization, may be dispensed only on the order of a licensed clinician; often abbreviated PDT.
  - term: Sham control
    definition: A comparison app used in digital therapeutic trials that mimics the look and time demands of the treatment without its active therapeutic content, so participants can be blinded.
  - term: Engagement decay
    definition: The tendency for use of a digital intervention to fall over time, which limits the delivered dose of therapy and complicates interpretation of trial results.
  - term: DiGA
    definition: Digitale Gesundheitsanwendung, a category of low-risk-class digital health application that can be prescribed and reimbursed in Germany's statutory health insurance after listing in a federal directory.
  - term: Just-in-time adaptive intervention
    definition: An intervention design that uses sensor or self-report data to decide when and how to deliver support at moments of need or receptivity.
referenceIds:
  - ref-d10-d12-fda-reset-de-novo-2017
  - ref-d10-d12-bfarm-diga
  - ref-d10-d12-fda-device-software-functions
  - ref-d10-d12-fda-general-wellness
  - ref-d10-d12-imdrf-samd-risk-framework
reviewStatus: ai-drafted-unreviewed
---
## Overview

Digital therapeutics (DTx) are the clearest case of *regulated medical software* within [virtual healthcare](/domains/virtual-healthcare). The software is not a channel for a clinician's advice; it is itself the intervention. Typical targets are conditions where structured behavioural treatment works but trained therapists are scarce: insomnia, substance use disorders, depression and anxiety, attention disorders, chronic pain, and diabetes self-management.

## Plain-language explanation

A digital therapeutic is a treatment delivered as an app. Instead of a pill taken daily, the "dose" is a series of lessons, exercises and tasks completed over weeks — for example, a programme that retrains sleep habits. Unlike ordinary wellness apps, these products are tested in clinical trials and reviewed by regulators for a specific medical condition, and some require a prescription.

## How it works

Most DTx digitize an established psychological or behavioural method:

- **Cognitive behavioural therapy (CBT)** modules that teach skills and assign practice, including CBT for insomnia with sleep-restriction schedules computed from a sleep diary.
- **Contingency management and skills training** for substance use disorders.
- **Exposure, attention or sensory-motor training**, sometimes delivered as game-like tasks or through virtual reality.
- **Self-management coaching** for chronic disease, tied to device data such as glucose readings (see [continuous glucose monitoring](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring)).

The software sequences content, adapts difficulty or timing to the user's inputs, sends reminders, and reports progress to a clinician dashboard. The mechanism of action is behavioural or cognitive change, so benefit depends on sustained engagement.

## Workflow and stakeholders

For prescription products, a clinician orders the therapeutic, the patient receives an access code (sometimes through a specialty pharmacy-style fulfilment service), and progress data return to the prescriber. [Digital health companies](/stakeholders/digital-health-companies) develop products; [physicians](/stakeholders/physicians) and behavioural health clinicians prescribe; [commercial insurers](/stakeholders/commercial-insurers), [pharmacy benefit managers](/stakeholders/pharmacy-benefit-managers) and [employers](/stakeholders/employers) decide coverage. Non-prescription programmes are often contracted directly by employers and plans.

## Data, algorithms and AI

Inputs include self-reports, diaries, task performance and passive phone or wearable signals. Personalization ranges from simple rules to [reinforcement learning](/technologies/reinforcement-learning) approaches for choosing message timing — the latter mostly at research stage. Evidence comes from randomized trials, increasingly run as [decentralized clinical trials](/domains/clinical-trials-and-research-intelligence/decentralized-clinical-trials); design challenges include credible sham controls, blinding, and attrition. Generative conversational agents for therapy are being studied but are distinct from products authorized on the basis of fixed, validated content.

## Standards and infrastructure

DTx are built as mobile or web applications with cloud back ends. Integration with prescriber workflows via [HL7 FHIR](/standards/hl7-fhir) and [SMART on FHIR](/standards/smart-on-fhir) is uneven; many products still rely on separate portals. Software life-cycle and quality processes follow [IEC 62304](/regulations/iec-62304) and [ISO 13485](/regulations/iso-13485) (see [embedded medical software](/domains/medical-devices/embedded-medical-software) for the engineering discipline).

## Regulation, privacy and risk

Because they make treatment claims, DTx fall under [Software as a Medical Device](/regulations/samd) frameworks [[ref-d10-d12-imdrf-samd-risk-framework]]. In the United States the first prescription digital therapeutic, for substance use disorder, received marketing authorization through the De Novo pathway in 2017 [[ref-d10-d12-fda-reset-de-novo-2017]]; later products have used De Novo or 510(k) routes. Products limited to general wellness claims are outside this pathway [[ref-d10-d12-fda-general-wellness]], and FDA policy describes where it exercises enforcement discretion for lower-risk software functions [[ref-d10-d12-fda-device-software-functions]]. Germany lists reimbursable digital health applications (DiGA) in a directory maintained by its federal medical device institute after assessment of safety, data protection and evidence of benefit [[ref-d10-d12-bfarm-diga]]. Behavioural health data are highly sensitive; privacy obligations depend on whether the developer is a HIPAA-covered entity or business associate (US) and on [GDPR](/regulations/gdpr) in the EU.

## Limitations and challenges

Effect sizes vary and often depend on the comparator; engagement decay reduces real-world benefit relative to trials; products may not suit people with low digital literacy or without smartphones; and long-term durability of effect is under-studied. Authorization does not guarantee coverage.

## Economics and adoption

Reimbursement has been the main barrier in the United States: products fit poorly into either pharmacy or medical benefit structures, and as of the mid-2020s several early DTx companies had restructured or exited. Medicare introduced limited payment codes for digital mental health treatment devices used under a clinician's care beginning in 2025. Germany's DiGA pathway provides a contrasting model with provisional listing while evidence is generated. See [medication adherence](/domains/pharmaceutical-and-pharmacy-technology/medication-adherence) for adjacent drug-plus-software models.

## Research directions

Real-world effectiveness, adaptive and just-in-time interventions, combination with pharmacotherapy, standardized engagement metrics, and evaluation frameworks for AI-generated therapeutic content.

## Practical example

Hypothetical example: a synthetic patient with chronic insomnia is prescribed a nine-week CBT-for-insomnia programme. Each morning she logs her sleep; the app calculates a sleep window, delivers a weekly lesson, and shares a summary with her clinician, who reviews progress at a follow-up [telemedicine](/domains/virtual-healthcare/telemedicine) visit.
