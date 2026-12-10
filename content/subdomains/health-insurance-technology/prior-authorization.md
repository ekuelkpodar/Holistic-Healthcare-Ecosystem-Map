---
id: d24-s2
summary: The utilization-management process in which a health plan must approve certain services, drugs or items before they are provided for them to be covered, and the standards and automation being applied to it.
technologyIds: [tech-natural-language-processing, tech-large-language-models, tech-machine-learning, tech-retrieval-augmented-generation, tech-agentic-ai, tech-semantic-reasoning]
relatedSubdomainIds: [d24-s1, d24-s4, d23-s4, d23-s3, d07-s5, d17-s1, d25-s1, d30-s3, d08-s4]
keyTerms:
  - term: Utilization management
    definition: The set of techniques a health plan uses to evaluate the necessity, appropriateness and efficiency of services, including prior authorization, concurrent review and retrospective review.
  - term: Medical necessity criteria
    definition: The clinical rules a plan applies to decide whether a requested service is appropriate for a patient's condition, drawn from its medical policies or licensed guideline sets.
  - term: Adverse determination
    definition: A plan's decision to deny, reduce or terminate coverage of a requested service, which must be communicated with a reason and carries appeal rights.
  - term: Step therapy
    definition: A requirement that a patient try one or more preferred, usually lower-cost, treatments and have them fail or be unsuitable before the plan will cover a non-preferred option.
  - term: Gold carding
    definition: A policy exempting clinicians with a consistently high prior-authorization approval rate from authorization requirements for specified services for a period of time.
referenceIds: [ref-d22-d24-cms-0057-f, ref-d22-d24-hl7-da-vinci, ref-d22-d24-cms-administrative-simplification, ref-d22-d24-caqh-core-operating-rules]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Prior authorization (also called preauthorization or precertification) is a requirement that a provider obtain a health plan's approval before delivering a specified service, drug or item, as a condition of coverage. Payers use it to check medical necessity, steer care to preferred settings or products, and deter low-value or fraudulent use. Providers and patients experience it as a source of delay and administrative work. It is one of the most contested interfaces between [health insurance technology](/domains/health-insurance-technology) and care delivery, and a major automation target. The rules described are **US-specific**.

## Plain-language explanation

For some expensive or easily overused treatments, such as certain scans, surgeries, specialty medicines and medical equipment, your insurer wants to review the request first. Your doctor's office sends the insurer the reason you need it. Often a computer or a nurse approves it quickly. If it does not clearly meet the plan's rules, a doctor working for the insurer reviews it and may approve it, ask for more information, or deny it. If it is denied, you and your doctor can appeal.

## How it works

1. **Determine whether authorization is required.** This depends on the plan, product, service code, site of service and sometimes diagnosis. Finding out is itself a burden because requirements differ across payers and change often.
2. **Assemble the request.** Patient and coverage identifiers, requesting and servicing providers, procedure or drug codes, diagnosis codes, dates, and supporting clinical documentation.
3. **Submit.** Channels are payer or vendor web portals, telephone, fax, the [X12 278](/standards/x12-278) transaction, or, for prescriptions, electronic prior authorization within [NCPDP SCRIPT](/standards/ncpdp-script) (see [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing)).
4. **Review.** Rules engines approve requests meeting criteria. Others go to nurse reviewers; under typical accreditation and regulatory requirements, a denial on medical-necessity grounds must be made by an appropriately qualified clinician, commonly a physician medical director. A peer-to-peer conversation may be offered.
5. **Decide and communicate.** Outcomes are approved, approved as modified, pended for information, or denied (an adverse determination). An approval yields an authorization number with a validity window and approved units.
6. **Claim matching.** At adjudication the claim is matched to the authorization; mismatches in code, provider, date or units cause denials handled in [denial management](/domains/revenue-cycle-management/denial-management).

## Workflow and stakeholders

Practice staff and hospital authorization teams prepare requests; [physicians](/stakeholders/physicians) supply clinical justification and join peer-to-peer calls. Payer utilization-management nurses and medical directors decide. Many plans delegate specific categories, such as imaging, oncology or musculoskeletal care, to specialty benefit-management vendors, and drugs to [pharmacy benefit managers](/stakeholders/pharmacy-benefit-managers). Technology vendors such as [Cohere Health](/companies/cohere-health) and [Availity](/companies/availity) are representative examples. [Patients](/stakeholders/patients-and-caregivers) wait, and bear the consequences of delay.

## Data, algorithms and AI

Automation is being applied at each step: determining requirements from payer rules; extracting evidence from the chart with [natural language processing](/technologies/natural-language-processing) and [large language models](/technologies/large-language-models) to pre-populate questionnaires; and, on the payer side, auto-approving requests that match criteria encoded as computable logic (see [clinical guideline intelligence](/domains/clinical-decision-support/clinical-guideline-intelligence)). A common governance position is that algorithms may approve but that denials require human clinical review. US regulators have stated that Medicare Advantage coverage decisions must be based on the individual patient's circumstances rather than on an algorithm's output alone, and several states have legislated on the topic; this is an evolving area and current rules should be checked. Evidence on the accuracy and fairness of AI in authorization is limited and largely unpublished.

## Standards and infrastructure

The X12 278 is the HIPAA-adopted transaction for authorization requests and responses, but adoption has been low compared with other transactions, in part because clinical attachments lacked an adopted standard [[ref-d22-d24-cms-administrative-simplification]]. The HL7 Da Vinci Project defines three [HL7 FHIR](/standards/hl7-fhir) implementation guides that together automate the process: Coverage Requirements Discovery (is authorization needed?), Documentation Templates and Rules (what information is required?), and Prior Authorization Support (submit and receive a decision) [[ref-d22-d24-hl7-da-vinci]]. These are designed to run inside the clinician's [EHR](/domains/electronic-health-records) workflow using CDS Hooks and [SMART on FHIR](/standards/smart-on-fhir).

## Regulation, privacy and risk

The CMS Interoperability and Prior Authorization final rule (2024) applies to Medicare Advantage organizations, state Medicaid and CHIP programs and their managed care plans, and issuers on the federally facilitated exchanges. It requires a FHIR-based prior authorization API, shorter decision timeframes for standard and expedited requests, a specific reason for each denial, and public reporting of authorization metrics, with operational provisions and API requirements phased in over 2026 and 2027; it excludes drugs [[ref-d22-d24-cms-0057-f]]. See [CMS interoperability and prior authorization rules](/regulations/cms-interoperability-rules). Commercial employer plans are outside its scope; state laws and accreditation standards set their timelines. The clinical risk is delayed or abandoned care.

## Limitations and challenges

Payer rules are heterogeneous and frequently not published in computable form. Much documentation exchange is still by fax or portal upload. Electronic standards address transport but not disagreement about criteria. Automation on both sides may raise volumes without reducing friction.

## Economics and adoption

Payers argue that authorization lowers spending and improves safety; providers point to staff cost and delay. Rigorous public evidence on net effects, including the "sentinel" effect of deterring requests, is sparse and varies by service. Some payers have reduced the list of services requiring authorization or introduced gold carding; durability and impact of such programs remain to be evaluated.

## Research directions

Computable, shareable coverage criteria; measurement of authorization's effect on outcomes and total cost; real-time decisions at order entry; and auditing of automated decision support for bias, connecting to [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Practical example

Hypothetical example: A clinician at a fictional practice orders a lumbar spine MRI for invented patient "Sam Specimen". On order signing, a Coverage Requirements Discovery call returns that the synthetic plan requires authorization. A Documentation Templates and Rules questionnaire is auto-filled from the chart: six weeks of documented conservative therapy and a neurological finding. The Prior Authorization Support submission returns an approval with an authorization number within a minute, and the number is attached to the scheduled order and later to the claim.
