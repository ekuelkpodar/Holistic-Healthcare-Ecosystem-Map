---
id: d27-s3
summary: Mental health technology delivers assessment, psychotherapy, self-help and crisis support through teletherapy platforms, apps, chatbots and sensors; some interventions have strong trial evidence, while many consumer apps have little.
technologyIds: [tech-natural-language-processing, tech-large-language-models, tech-machine-learning, tech-generative-ai, tech-medical-signal-processing]
relatedSubdomainIds: [d27-s5, d10-s1, d10-s5, d10-s4, d13-s4, d07-s4, d30-s3, d29-s4]
keyTerms:
  - term: PHQ-9
    definition: The nine-item Patient Health Questionnaire, a self-administered scale scoring each DSM depression criterion from 0 to 3 to screen for and grade the severity of depression.
  - term: Internet-delivered cognitive behavioural therapy (iCBT)
    definition: Structured cognitive behavioural therapy provided through online modules, with or without therapist guidance, for conditions such as depression, anxiety and insomnia.
  - term: Measurement-based care
    definition: The routine use of validated symptom scales during treatment to track progress and adjust the plan when a patient is not improving.
  - term: Digital phenotyping
    definition: Inference of behavioural or mental state from passively collected smartphone and wearable data such as movement, sleep, typing and communication patterns; largely a research method.
  - term: Stepped care
    definition: A service model in which people start with the least intensive effective intervention and move to more intensive treatment if they do not improve.
referenceIds: [ref-d25-d27-kroenke-2001-phq9, ref-d25-d27-uspstf-recommendations, ref-d25-d27-ftc-health-breach-rule, ref-d25-d27-fda-general-wellness]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Demand for mental health care exceeds the supply of clinicians in most health systems, and technology is used to extend reach. The field has four layers: remote delivery of conventional care by licensed clinicians ([telemedicine](/domains/virtual-healthcare/telemedicine)); structured digital programmes, some regulated as [digital therapeutics](/domains/virtual-healthcare/digital-therapeutics); self-help and mindfulness apps positioned as wellness; and research tools for sensing and prediction. The evidence, regulation and risk of each layer differ sharply, and marketing often blurs them.

## Plain-language explanation

You can now see a therapist by video, work through a therapy course on your phone, chat with a support bot, or use an app to meditate or track your mood. Video therapy is ordinary care delivered differently. Some structured online courses have been tested in trials and help with depression, anxiety and insomnia, especially when a person supports you through them. Many other apps have never been tested. Apps and chatbots are not a substitute for urgent help: anyone in crisis should contact local emergency or crisis services.

## How it works

- **Screening and assessment.** Validated questionnaires are administered digitally. In its original validation, a PHQ-9 score of 10 or more had a sensitivity of 88% and specificity of 88% for major depression against a structured clinical interview [[ref-d25-d27-kroenke-2001-phq9]]. A positive screen indicates the need for clinical assessment; it is not a diagnosis. The USPSTF recommends screening adults for depression and anxiety in specified populations, with adequate systems for follow-up; current wording and grades should be checked at the source [[ref-d25-d27-uspstf-recommendations]].
- **Matching and delivery.** Platforms triage by severity and preference to self-guided content, coaching, therapy or psychiatry (stepped care), and deliver sessions by video or messaging.
- **Digital programmes.** iCBT modules teach skills such as cognitive restructuring and behavioural activation with exercises between sessions.
- **Monitoring.** Repeated scales support measurement-based care; risk items trigger safety protocols and escalation to a human clinician.

## Workflow and stakeholders

[Employers](/stakeholders/employers) and [insurers](/stakeholders/commercial-insurers) contract with platforms; representative companies include [Lyra Health](/companies/lyra-health), [Talkspace](/companies/talkspace) and [Teladoc Health](/companies/teladoc-health). [Primary care clinics](/stakeholders/primary-care-clinics) screen and co-manage under collaborative-care models. Licensed therapists, psychiatrists and coaches deliver services; [patients and caregivers](/stakeholders/patients-and-caregivers) choose among options with little independent guidance on quality.

## Data, algorithms and AI

[Natural language processing](/technologies/natural-language-processing) is used for triage of messages, quality monitoring of therapy sessions and detection of risk language, always with human review for safety-critical decisions. [Large language models](/technologies/large-language-models) power conversational agents; early trials of purpose-built therapy chatbots are being reported, but general-purpose chatbots are not validated treatments and have documented failure modes, including inappropriate responses to users in crisis. Digital phenotyping with [machine learning](/technologies/machine-learning) on phone and [sleep](/domains/wearables-and-remote-monitoring/sleep-analytics) data seeks early warning of relapse; reproducibility across populations is limited.

## Standards and infrastructure

Clinical platforms document in EHRs and exchange assessments as [FHIR](/standards/hl7-fhir) Questionnaire and Observation resources with [LOINC](/standards/loinc)-coded instruments. Video infrastructure follows general telehealth practice.

## Regulation, privacy and risk

US-specific points: therapists are licensed by state, which constrains cross-state practice. Software intended to treat a psychiatric condition is a medical device and some products have FDA authorization, while general wellness apps for stress or mindfulness are typically outside device review [[ref-d25-d27-fda-general-wellness]]. Psychotherapy records held by providers are protected by [HIPAA](/regulations/hipaa-privacy-rule); data in consumer apps are generally not, and fall under Federal Trade Commission rules [[ref-d25-d27-ftc-health-breach-rule]]. Mental health data are especially sensitive to disclosure, and AI tools in this area raise questions addressed under [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Limitations and challenges

High drop-out from self-guided programmes; trial populations that do not reflect severe illness; unclear quality of the many available apps; workforce limits that technology redistributes but does not remove; and digital exclusion of people without private space, devices or connectivity.

## Economics and adoption

Employer-sponsored benefits and health-plan networks are the main purchasers; reimbursement for digital therapeutics remains inconsistent. Pay-per-session and subscription models create different incentives for engagement versus recovery.

## Research directions

Head-to-head trials against active controls, safety evaluation frameworks for conversational agents, prediction of who benefits from which modality, and culturally adapted content.

## Practical example

Hypothetical example: a synthetic employee completes a PHQ-9 in a benefits app and scores 14. The platform offers a video assessment with a licensed therapist within days, who confirms moderate depression and begins therapy with fortnightly symptom scores. Because one questionnaire item indicated risk, a clinician called the same day under the platform's safety protocol.
