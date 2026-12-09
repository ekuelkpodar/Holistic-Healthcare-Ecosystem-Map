---
id: d27
referenceIds:
  - ref-d25-d27-uspstf-grades
  - ref-d25-d27-uspstf-recommendations
  - ref-d25-d27-wilson-jungner-1968
  - ref-d25-d27-fda-general-wellness
  - ref-d25-d27-ftc-health-products-guidance
  - ref-d25-d27-ftc-health-breach-rule
  - ref-d25-d27-knowler-2002-dpp
  - ref-d25-d27-perez-2019-apple-heart
  - ref-d25-d27-kroenke-2001-phq9
  - ref-d25-d27-hhs-health-literacy
  - ref-d25-d27-hhs-physical-activity-guidelines
  - ref-d25-d27-rose-1985-sick-populations
---
## Executive summary

Consumer and preventive health covers the products, programmes and services that people use, largely outside clinics, to stay well, detect disease early and change behaviour: health apps and platforms, fitness trackers, nutrition and coaching services, behavioural and mental health tools, screening programmes and structured lifestyle interventions. The domain's defining difficulty is that it mixes two very different kinds of claim. Some preventive services rest on randomized trials and systematic reviews and carry graded recommendations from bodies such as the US Preventive Services Task Force (USPSTF). Many consumer "wellness" products make claims that have never been tested against health outcomes and, by regulatory design, do not have to be. Reading this domain well means asking of every product: what exactly is claimed, what evidence supports it, and who checked?

## Plain-language explanation

Staying healthy mostly happens at home, not in hospital: what you eat, how much you move, how you sleep, whether you smoke, and whether you get recommended check-ups and vaccinations. A large industry now offers apps, watches, tests and coaches to help. Some of what it offers is solidly proven; for example, certain cancer screenings and structured programmes that help people at risk of diabetes lose weight. Other offerings sound scientific but have only been shown to change a number on a screen, or have not been tested at all. A product being popular, expensive or "personalized" tells you nothing about whether it works.

## Historical development

Organized prevention began with sanitation and vaccination, then added population screening in the mid-twentieth century; Wilson and Jungner's 1968 principles for the World Health Organization set out when screening is justified [[ref-d25-d27-wilson-jungner-1968]]. The USPSTF was convened in 1984 to review evidence for clinical preventive services. Consumer health technology developed separately: pedometers and home blood-pressure cuffs, then websites, then smartphone apps and sensor-equipped wearables in the 2010s. Direct-to-consumer laboratory and genetic testing, telehealth-first companies and employer-sponsored digital programmes followed. The COVID-19 pandemic accelerated remote and self-directed care, linking this domain closely to [virtual healthcare](/domains/virtual-healthcare).

## Scientific and technical foundations

Prevention is classified by timing: primary prevention stops disease from occurring (vaccination, tobacco control, physical activity); secondary prevention detects it early (screening); tertiary prevention limits complications of established disease. [Behavioral science](/disciplines) supplies models of behaviour change, including goal setting, self-monitoring, feedback, habit formation and the view that behaviour requires capability, opportunity and motivation. [Epidemiology](/disciplines) supplies the logic of screening and of population versus high-risk strategies [[ref-d25-d27-rose-1985-sick-populations]].

Three distinctions organize the evidence:

| Question | Weaker evidence | Stronger evidence |
|---|---|---|
| What was measured? | Engagement, steps, a biomarker | Disease incidence, function, mortality |
| How was it compared? | Before–after in volunteers | Randomized or well-controlled comparison |
| Who assessed it? | The vendor | Independent systematic review or regulator |

A surrogate marker (for example, a smoother glucose curve in someone without diabetes) is not a health outcome unless the link has been established for that population.

## Problems addressed

- Chronic diseases with modifiable behavioural risk factors.
- Late detection of conditions for which early treatment improves outcomes.
- Unmet need for mental health support.
- Limited health literacy, which Healthy People 2030 defines at both personal and organizational levels [[ref-d25-d27-hhs-health-literacy]].
- Gaps between episodic clinical visits, where daily self-management actually occurs.

## How it works

Consumer platforms follow a common loop: capture data (sensors, self-report, linked records), interpret it (scores, trends, risk estimates), prompt action (nudges, plans, coaching, referral) and measure response. Screening programmes follow a different pipeline: define the eligible population, invite, test, follow up positives with diagnostic confirmation, treat, and audit quality at each step; a screening test without a follow-up pathway does harm.

USPSTF recommendations illustrate graded evidence. The Task Force, an independent US panel, assigns each service a letter: A (recommended; high certainty of substantial net benefit), B (recommended; high certainty of moderate net benefit or moderate certainty of moderate to substantial net benefit), C (offer selectively based on professional judgment and patient preferences; net benefit is small), D (recommend against; no net benefit or harms outweigh benefits) or I (evidence insufficient to assess the balance) [[ref-d25-d27-uspstf-grades]]. Grades apply to defined populations and can change as evidence evolves, so the current topic list should always be consulted [[ref-d25-d27-uspstf-recommendations]]. These recommendations are US-specific; other countries rely on their own bodies, which sometimes reach different conclusions from the same trials.

{{diagram:diagnostic-test-matrix}}

## Healthcare workflow

Consumer tools enter clinical care at defined hand-offs in the [patient care journey](/workflows/patient-care-journey): a wearable notification leads to a visit; a screening result leads to diagnostic work-up through the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) or the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle); a coach escalates a concern to a clinician. Each hand-off needs a clear owner, because unsolicited consumer data arriving without context adds workload without benefit.

## Stakeholders

[Patients and caregivers](/stakeholders/patients-and-caregivers) as consumers; [digital health companies](/stakeholders/digital-health-companies); [employers](/stakeholders/employers) and [commercial insurers](/stakeholders/commercial-insurers) that purchase programmes; [primary care clinics](/stakeholders/primary-care-clinics) that deliver screening and counselling; and public bodies including the [CDC](/stakeholders/cdc), [AHRQ](/stakeholders/ahrq) (which supports the USPSTF), the [FDA](/stakeholders/fda) and the Federal Trade Commission.

## Data inputs and outputs

Inputs: activity, heart rate, sleep and glucose streams from [wearables](/domains/wearables-and-remote-monitoring); food logs and photos; questionnaires such as the nine-item Patient Health Questionnaire (PHQ-9) for depression severity [[ref-d25-d27-kroenke-2001-phq9]]; self-collected samples; and records retrieved through [patient portals](/domains/electronic-health-records/patient-portals). Outputs: scores, recommendations, reminders, coach messages, screening results and referrals.

## Algorithms and AI applications

[Medical signal processing](/technologies/medical-signal-processing) converts raw sensor data to steps, heart rhythm and sleep estimates. [Machine learning](/technologies/machine-learning) personalizes recommendations and predicts disengagement. [Large language models](/technologies/large-language-models) power conversational coaching and health-information assistants; they can produce fluent but incorrect advice and need guardrails, escalation paths and evaluation. [Reinforcement learning](/technologies/reinforcement-learning) is studied for timing of just-in-time prompts. Validation standards vary: the Apple Heart Study enrolled 419,297 participants, of whom 0.52% received an irregular-pulse notification, and found atrial fibrillation on subsequent patch monitoring in 34% of notified participants who returned a patch [[ref-d25-d27-perez-2019-apple-heart]]. That is evidence about detection performance, not evidence that such screening improves outcomes, a distinction the USPSTF framework makes explicit.

## Software architecture

Mobile apps with cloud back ends; sensor data aggregated through phone-platform health stores; coaching consoles; content and rules engines; and, where integrated with care, [SMART on FHIR](/standards/smart-on-fhir) connections to EHRs built on [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure).

## Hardware and physical infrastructure

Smartwatches, rings, patches, connected scales and blood-pressure cuffs, [continuous glucose monitors](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring), home sample-collection kits and the laboratories that process them. Screening programmes rely on mammography, endoscopy and laboratory capacity.

## Interoperability standards

[HL7 FHIR](/standards/hl7-fhir) Observation resources with [LOINC](/standards/loinc) codes carry patient-generated data into records; [USCDI](/standards/uscdi) defines data classes patients can retrieve in the US. Much consumer data remains in proprietary formats, and device-derived metrics with the same name (for example, "sleep score") are not comparable across vendors.

## Representative companies and institutions

Representative examples, not endorsements: [Apple](/companies/apple), [Oura](/companies/oura), [WHOOP](/companies/whoop) and [Withings](/companies/withings) (consumer wearables); [Omada Health](/companies/omada-health) (digital chronic-disease prevention programmes); [Hinge Health](/companies/hinge-health) and [Sword Health](/companies/sword-health) (digital musculoskeletal care); [Lyra Health](/companies/lyra-health) and [Talkspace](/companies/talkspace) (mental health services); [Hims & Hers Health](/companies/hims-and-hers-health) (direct-to-consumer telehealth); [Exact Sciences](/companies/exact-sciences) (a stool-based colorectal cancer screening test); and [Dexcom](/companies/dexcom) and [Abbott](/companies/abbott) (glucose sensors).

## Public datasets

Population surveys and indicators from [CDC data](/data-sources) and [AHRQ](/data-sources), and trial registrations and results on [ClinicalTrials.gov](/data-sources). Proprietary consumer datasets are rarely public; published studies using them are subject to selection bias because users differ from the general population.

## Regulatory considerations

US-specific framework: the FDA's general wellness policy states that it does not intend to examine low-risk products intended only for general wellness uses, such as promoting activity or sleep, which is why many trackers are not reviewed as medical devices [[ref-d25-d27-fda-general-wellness]]. A product that claims to diagnose, treat or prevent a specific disease is a device subject to [FDA oversight](/regulations/fda-medical-device-oversight), possibly as [software as a medical device](/regulations/samd). Dietary supplements may carry structure–function claims without FDA pre-approval. Advertising claims must be truthful and substantiated under Federal Trade Commission standards [[ref-d25-d27-ftc-health-products-guidance]]. Under the Affordable Care Act, most private plans must cover USPSTF grade A and B services without cost sharing, a provision that has been litigated. Elsewhere, the [EU Medical Device Regulation](/regulations/eu-mdr) and national rules apply.

## Privacy and cybersecurity risks

Most consumer health apps are not HIPAA covered entities, so [HIPAA](/regulations/hipaa-privacy-rule) does not protect their data unless they act for a provider or plan. In the US, the FTC's Health Breach Notification Rule and general consumer-protection law apply instead [[ref-d25-d27-ftc-health-breach-rule]]; in the EU, health data are a special category under the [GDPR](/regulations/gdpr). Risks include sharing with advertisers, inference of sensitive conditions (pregnancy, mental illness) and re-identification of location traces. See [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations

Engagement decays; users are disproportionately healthy, affluent and motivated; effects on hard outcomes are often unmeasured; screening causes false positives, overdiagnosis and anxiety; and personalization claims frequently outrun evidence.

## Implementation challenges

Integrating patient-generated data into clinical workflow, reimbursement, digital access and literacy gaps, language and cultural adaptation, and sustaining behaviour change beyond the first months.

## Economic and business considerations

Revenue models include consumer subscriptions, device sales, employer and health-plan contracts (sometimes with outcomes-based terms) and, for regulated products, insurance reimbursement. Prevention does not always save money; many effective services are cost-effective rather than cost-saving, and savings may accrue to a different payer years later. See [economics](/economics).

## Research opportunities and future developments

Pragmatic trials embedded in consumer platforms, validated digital biomarkers, equitable design, risk-tailored screening intervals, and rigorous evaluation of generative-AI coaches.

## Practical example

Hypothetical example: "Sam Rivera", a synthetic 52-year-old, receives a reminder from a fictional health-plan app that colorectal cancer screening is recommended at their age and is covered without cost sharing. Sam completes a home stool test; the positive result is routed to a primary care clinic, which arranges a diagnostic colonoscopy. The same app also advertises a "metabolic optimization" supplement bundle. The first offer reflects a graded, evidence-based recommendation with a defined follow-up pathway [[ref-d25-d27-uspstf-recommendations]]; the second is a wellness claim with no comparable evidence. A separate referral to a structured lifestyle programme reflects trial evidence that such programmes reduced diabetes incidence by 58% relative to placebo in high-risk adults [[ref-d25-d27-knowler-2002-dpp]].

## Sections not applicable

None; all canonical sections apply to this domain.
