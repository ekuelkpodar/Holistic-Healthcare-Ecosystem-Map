---
id: d24-s1
summary: Determining whether a person has active health coverage on a given date, under which plan and with what benefits and cost sharing, through enrollment systems and real-time eligibility transactions.
technologyIds: [tech-distributed-systems, tech-machine-learning, tech-agentic-ai, tech-anomaly-detection]
relatedSubdomainIds: [d24-s2, d24-s5, d23-s1, d23-s3, d23-s4, d18-s4, d17-s5, d16-s4]
keyTerms:
  - term: Eligibility verification
    definition: Confirming with a payer, before or at the time of service, that a patient has active coverage and retrieving the benefit details that determine what the plan and the patient will pay.
  - term: Subscriber
    definition: The person who holds the insurance policy, typically the employee or primary enrollee; dependents are covered under the subscriber's policy and may share its identifier.
  - term: Accumulator
    definition: A running total a payer keeps of how much a member or family has paid toward the deductible and out-of-pocket maximum in the current benefit period.
  - term: Open enrollment
    definition: The annual period during which people may enroll in or change health plans without a qualifying life event; outside it, enrollment requires a special enrollment trigger.
  - term: Redetermination
    definition: The periodic review by a Medicaid agency of whether an enrollee still meets the program's eligibility criteria, after which coverage is renewed or terminated.
referenceIds: [ref-d22-d24-cms-administrative-simplification, ref-d22-d24-caqh-core-operating-rules, ref-d22-d24-medicaid-gov, ref-d22-d24-healthcare-gov-glossary, ref-d22-d24-x12-org]
reviewStatus: ai-drafted-unreviewed
---
## Overview

"Eligibility" has two meanings in health insurance. The first is **program or plan eligibility**: whether a person qualifies to enroll, by employment, age, income, disability or residence. The second is **eligibility verification**: a provider's check, at the time of care, that the patient is currently enrolled and what the plan covers. Both are foundational: every downstream payer and provider process assumes the coverage facts are right. This subdomain of [health insurance technology](/domains/health-insurance-technology) is described from a **US perspective**; it is also the first step of provider [revenue cycle management](/domains/revenue-cycle-management).

## Plain-language explanation

Before a clinic treats you, it wants to know three things: Do you have insurance today? Which plan is it? How much will you have to pay yourself? The clinic's computer sends a short electronic question to your insurer and gets back an answer in seconds, including whether your plan is active, whether the clinic is in your network, your copayment, and how much of your deductible you have already paid this year. If this check is skipped or the answer is wrong, the bill is likely to bounce later.

## How it works

**Enrollment.** Coverage begins when a sponsor (employer, marketplace, Medicare or a state Medicaid agency) transmits an enrollment record to the plan, in the US typically using the X12 834 benefit enrollment transaction. The plan's membership system stores the member, coverage span, product and dependents. Changes such as hiring, termination, birth, marriage, a move or an income change create new spans; retroactive changes are common.

**Program rules.** Medicare eligibility is determined federally. Medicaid eligibility is determined by each state using income (for most groups, modified adjusted gross income relative to the federal poverty level), household composition and category, and is periodically redetermined [[ref-d22-d24-medicaid-gov]]. Marketplace subsidy eligibility depends on income and access to other coverage.

**Verification.** A provider sends an [X12 270](/standards/x12-270-271) inquiry containing the payer, provider, subscriber or dependent identifiers, date of service and, optionally, service-type codes. The payer returns a 271 with coverage status, plan and group, effective dates, benefit details by service type (copayment, coinsurance, deductible and remaining amounts, limits), other insurance on file, and sometimes the primary care provider [[ref-d22-d24-x12-org]]. Operating rules adopted under HIPAA specify minimum content and real-time response expectations [[ref-d22-d24-caqh-core-operating-rules]]. Checks are run in batch before scheduled visits and in real time at registration.

**Coordination of benefits.** When a person has two plans, rules establish which pays first: for example, a plan covering someone as an employee is generally primary to one covering them as a dependent, and special Medicare Secondary Payer rules apply to working beneficiaries.

## Workflow and stakeholders

Patient-access staff at [hospitals](/stakeholders/hospitals) and clinics run verification and explain estimated costs to [patients](/stakeholders/patients-and-caregivers). [Employers](/stakeholders/employers) and benefits administrators maintain enrollment. Payers, including [commercial insurers](/stakeholders/commercial-insurers), [government insurance programs](/stakeholders/government-insurance-programs) and [third-party administrators](/stakeholders/third-party-administrators), answer inquiries. [Claims clearinghouses](/stakeholders/claims-clearinghouses) and vendors such as [Availity](/companies/availity), [Experian Health](/companies/experian-health) and [Waystar](/companies/waystar) (representative examples) route transactions.

## Data, algorithms and AI

The hard technical problem is identity matching: the payer must find the right member from name, date of birth and ID as typed at a front desk, the same problem treated in [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution). Beyond that, "insurance discovery" tools use probabilistic matching and [machine learning](/technologies/machine-learning) to find unreported coverage for patients registered as self-pay; rules and models normalize inconsistent 271 responses into usable estimates; and [agentic AI](/technologies/agentic-ai) or robotic process automation retrieve details from payer portals when the 271 is too sparse. On the program side, agencies use data matching against income and other government sources to automate renewals. These are administrative tools; their error rates matter because a false "not eligible" can delay care.

## Standards and infrastructure

HIPAA designates the X12 270/271 as the standard eligibility transaction for covered entities [[ref-d22-d24-cms-administrative-simplification]]. [HL7 FHIR](/standards/hl7-fhir) defines Coverage, CoverageEligibilityRequest and CoverageEligibilityResponse resources, and FHIR-based payer APIs increasingly expose coverage information to members; see [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure). Member ID cards have layout guidelines but limited machine-readable standardization.

## Regulation, privacy and risk

Eligibility exchanges disclose protected health information and are permitted under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) for payment purposes. Because an eligibility query reveals whether a person is insured and with whom, access controls and audit logging matter; misuse for identity fraud is a recognized risk. Procedural errors in public-program redeterminations can cause eligible people to lose coverage, a policy concern rather than a technical one.

## Limitations and challenges

A 271 is a snapshot, not a guarantee of payment: coverage can be terminated retroactively, and benefit detail returned varies widely by payer. Accumulators can lag behind recent claims. Network status for a specific provider, location and plan is often not reliably conveyed. Patients frequently present outdated cards.

## Economics and adoption

Electronic eligibility checking is among the most widely adopted administrative transactions in the US because it is cheap relative to the cost of a denied claim. Eligibility-related errors remain a leading category in [denial management](/domains/revenue-cycle-management/denial-management), which sustains investment in front-end verification and patient cost estimation (see [medical billing](/domains/revenue-cycle-management/medical-billing)).

## Research directions

Richer, standardized benefit responses; real-time accumulators; reliable machine-readable network status; and evaluation of automated ("ex parte") renewal in public programs.

## Practical example

Hypothetical example: The fictional "Elm Park Family Practice" runs a batch 270 two days before invented patient "Morgan Placeholder's" visit. The 271 shows the commercial plan on file terminated last month. Staff phone Morgan, who has changed jobs; the new plan's ID is entered and a real-time 270 returns active coverage, a $25 primary-care copayment, and $400 remaining on a $1,000 deductible. A second coverage through a spouse is also on file, so staff record the new employer plan as primary. The claim later pays on first submission.
