---
id: d27-s5
summary: Health coaching supports people in changing behaviours such as diet, activity, sleep, tobacco use and medication-taking through structured, goal-oriented conversations delivered by trained humans, software, or both.
technologyIds: [tech-large-language-models, tech-reinforcement-learning, tech-machine-learning, tech-natural-language-processing, tech-agentic-ai]
relatedSubdomainIds: [d27-s1, d27-s2, d27-s3, d25-s3, d10-s2, d10-s5, d13-s2, d28-s5]
keyTerms:
  - term: Motivational interviewing
    definition: A collaborative counselling style that strengthens a person's own motivation for change by exploring ambivalence, rather than by instructing or persuading.
  - term: Self-monitoring
    definition: The regular recording of one's own behaviour or measurements, such as weight, food intake or steps, a core technique in behavioural interventions.
  - term: Just-in-time adaptive intervention (JITAI)
    definition: A digital intervention design that uses real-time data to deliver the type and amount of support a person needs at the moment they are most likely to benefit.
  - term: Lifestyle change program
    definition: A structured, curriculum-based intervention, typically lasting many months, that combines education, coaching and peer support to achieve weight, activity or risk-factor goals.
  - term: Health literacy
    definition: The degree to which individuals can find, understand and use information and services to inform health-related decisions and actions for themselves and others.
referenceIds: [ref-d25-d27-knowler-2002-dpp, ref-d25-d27-cdc-national-dpp, ref-d25-d27-nbhwc, ref-d25-d27-hhs-health-literacy, ref-d25-d27-osterberg-2005-adherence]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Information alone rarely changes behaviour. Coaching adds the ingredients that behavioural research associates with change: specific goals, self-monitoring, feedback, problem-solving, accountability and social support. The strongest evidence comes from intensive, structured programmes. In the US Diabetes Prevention Program trial, 3,234 adults with elevated glucose were randomized to placebo, metformin or a lifestyle programme aiming for at least 7% weight loss and 150 minutes of weekly activity; over an average of 2.8 years the lifestyle programme reduced diabetes incidence by 58% and metformin by 31% compared with placebo [[ref-d25-d27-knowler-2002-dpp]]. That result underlies the CDC-led National Diabetes Prevention Program, which recognizes organizations delivering the curriculum in person or online [[ref-d25-d27-cdc-national-dpp]]. Evidence for lighter-touch, app-only coaching is more mixed.

## Plain-language explanation

A health coach does not diagnose or prescribe. A coach helps you decide on a realistic goal, such as walking after dinner four days a week, works out what gets in the way, and checks in so you keep going. Coaching can happen in person, by phone, by text or through an app, and increasingly an automated assistant handles some of the messages. It works best when it is structured, lasts months rather than days, and fits your life.

## How it works

1. **Enrolment and assessment.** Eligibility (for example, a prediabetes blood test), baseline measures, readiness and preferences.
2. **Goal setting.** Specific, measurable targets agreed with the participant, using motivational interviewing to draw out the person's own reasons.
3. **Curriculum and self-monitoring.** Scheduled lessons; logging of weight, meals and activity, often through connected scales and trackers ([fitness intelligence](/domains/consumer-and-preventive-health/fitness-intelligence), [personalized nutrition](/domains/consumer-and-preventive-health/personalized-nutrition)).
4. **Feedback and problem-solving.** Coach messages, group sessions and tailored content; a JITAI may prompt at detected moments of need.
5. **Escalation.** Defined rules route clinical concerns, such as abnormal readings or mental health risk, to licensed clinicians.
6. **Outcome tracking.** Attendance, weight change and risk-factor measures, reported to the sponsor.

## Workflow and stakeholders

Coaches come from varied backgrounds; in the US a voluntary board certification exists [[ref-d25-d27-nbhwc]], but "health coach" is not a licensed profession and scope-of-practice boundaries with dietitians, nurses and therapists matter. [Employers](/stakeholders/employers), [insurers](/stakeholders/commercial-insurers) and [government programs](/stakeholders/government-insurance-programs) pay for programmes; [primary care clinics](/stakeholders/primary-care-clinics) refer; [digital health companies](/stakeholders/digital-health-companies) such as [Omada Health](/companies/omada-health), [Hinge Health](/companies/hinge-health) and [Sword Health](/companies/sword-health) are representative providers. Coaching overlaps with [virtual nursing](/domains/virtual-healthcare/virtual-nursing) and [caregiver coordination](/domains/aging-disability-and-long-term-care/caregiver-coordination).

## Data, algorithms and AI

[Machine learning](/technologies/machine-learning) models predict drop-out so that coaches can intervene early. [Reinforcement learning](/technologies/reinforcement-learning), often evaluated with micro-randomized trials, optimizes the timing and content of prompts. [Large language models](/technologies/large-language-models) draft coach replies, summarize participant history and, in some products, converse directly; [agentic](/technologies/agentic-ai) designs chain these with scheduling and data lookup. Risks include confidently wrong health information, advice beyond a coaching scope, and inconsistent handling of safety-critical disclosures, so human oversight, constrained scope and auditing are standard design requirements. Evidence that AI-only coaching matches human-supported programmes on clinical outcomes is not yet established.

## Standards and infrastructure

Device data arrive as [FHIR](/standards/hl7-fhir) Observations or vendor APIs; referrals and outcome summaries can be exchanged with EHRs, including through [patient portals](/domains/electronic-health-records/patient-portals). Content should follow plain-language and health-literacy principles [[ref-d25-d27-hhs-health-literacy]].

## Regulation, privacy and risk

Coaching itself is generally unregulated; software that makes disease-specific treatment claims may be a [medical device](/regulations/samd). When a programme is delivered for a health plan or provider in the US, [HIPAA](/regulations/hipaa-privacy-rule) applies; direct-to-consumer services fall under consumer-protection law. Employer-sponsored programmes must guard against individual health data reaching the employer.

## Limitations and challenges

Attrition is high; weight regain after programmes end is common; participants are self-selected; and outcomes reported by vendors are often uncontrolled before–after comparisons. Structural barriers such as food cost, unsafe neighbourhoods and shift work limit what individual coaching can achieve.

## Economics and adoption

Contracts increasingly tie payment to enrolment milestones or outcomes such as weight loss. The newer anti-obesity medicines change the context: programmes are repositioning as behavioural support alongside pharmacotherapy, which also brings [medication adherence](/domains/pharmaceutical-and-pharmacy-technology/medication-adherence) into scope [[ref-d25-d27-osterberg-2005-adherence]].

## Research directions

Long-term maintenance, hybrid human–AI coaching trials, tailoring for under-served groups, and linking programme data to clinical outcomes.

## Practical example

Hypothetical example: a synthetic participant with prediabetes joins a year-long online lifestyle programme. A human coach reviews weekly weigh-ins from a connected scale; an assistant drafts encouragement that the coach edits. After a fortnight without logging, a drop-out model flags the participant and the coach calls to re-plan around a new work schedule.
