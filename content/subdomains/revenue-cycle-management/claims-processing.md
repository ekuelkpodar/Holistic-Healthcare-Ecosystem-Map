---
id: d23-s3
summary: How a US healthcare claim is assembled, validated, routed through a clearinghouse and adjudicated by a payer, including the X12 transactions, acknowledgements and edits involved at each step.
technologyIds: [tech-distributed-systems, tech-machine-learning, tech-anomaly-detection, tech-agentic-ai, tech-natural-language-processing]
relatedSubdomainIds: [d23-s1, d23-s2, d23-s4, d23-s5, d24-s1, d24-s2, d24-s4, d17-s5, d29-s5]
keyTerms:
  - term: Claim scrubber
    definition: Software that checks a claim against formatting rules, code-validity tables, coding edits and payer-specific requirements before submission so that errors can be corrected in advance.
  - term: Adjudication
    definition: The payer's process of evaluating a claim against eligibility, benefits, medical policy, coding edits and contract pricing to decide payment, adjustment or denial for each service line.
  - term: Auto-adjudication
    definition: Adjudication of a claim entirely by the payer's rules engine with no manual examiner intervention; claims that fail a rule are pended for human review.
  - term: Timely filing limit
    definition: The deadline, set by the payer's contract or program rules, by which a claim must be received after the date of service; claims submitted later are denied and usually cannot be billed to the patient.
  - term: Implementation acknowledgement (999)
    definition: An X12 transaction returned by the receiver of a batch to report whether each transaction set was accepted or rejected for syntax and implementation-guide compliance.
referenceIds: [ref-d22-d24-cms-administrative-simplification, ref-d22-d24-x12-org, ref-d22-d24-caqh-core-operating-rules, ref-d22-d24-cms-ncci, ref-d22-d24-hhs-change-healthcare-incident]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Claims processing is the journey of a claim from the provider's billing system to a payment decision. It has a provider side (build, scrub, submit, track) and a payer side (intake, adjudicate, pay), with clearinghouses in between. It is the central transaction flow of [revenue cycle management](/domains/revenue-cycle-management) and of payer operations in [health insurance technology](/domains/health-insurance-technology). The mechanics here are **US-specific**. The end-to-end picture is in the [insurance claims lifecycle workflow](/workflows/insurance-claims-lifecycle).

## Plain-language explanation

Think of a claim as a standardized envelope. The provider fills it with who the patient is, who treated them, what was wrong and what was done. A sorting hub, the clearinghouse, checks that the envelope is filled in properly and forwards it to the right insurer. The insurer's computer then runs through a checklist: Was this person covered that day? Is this service covered? Was approval needed? Do the codes make sense together? What price did we agree with this provider? Most claims pass automatically; some are set aside for a person to look at.

## How it works

**Assembly.** The billing system builds an [X12 837](/standards/x12-837) transaction: a hierarchy of billing provider, subscriber, patient, claim and service lines, each carrying identifiers, codes, dates and charges [[ref-d22-d24-x12-org]].

**Pre-submission edits.** A scrubber checks syntax, National Provider Identifiers, code validity for the date of service, diagnosis-to-procedure consistency, modifier use, and bundling edits such as National Correct Coding Initiative pairs and medically unlikely unit limits [[ref-d22-d24-cms-ncci]].

**Clearinghouse.** The clearinghouse converts formats, applies payer-specific edits, and routes. Acknowledgements come back in layers: a 999 reports whether the file was syntactically acceptable; a 277CA claim acknowledgement reports, claim by claim, whether the payer accepted it into its adjudication system. A claim turned back at either layer is a **rejection**: it has no payer claim number, does not appear on a remittance, and must be corrected and resubmitted before the timely filing limit.

**Adjudication.** Accepted claims pass through the payer's sequence: member match and eligibility on the service date; provider network status; duplicate check; benefit and coverage rules; authorization match; clinical and coding edits; pricing against the contract or fee schedule; application of deductible, copayment and coinsurance; coordination of benefits. A high proportion of claims are auto-adjudicated; the rest pend for examiners or requests for medical records. A service line that completes adjudication with no payment is a **denial** and is reported with reason codes (see [denial management](/domains/revenue-cycle-management/denial-management)).

**Status and payment.** Providers query status with the [X12 276/277](/standards/x12-276-277) pair. Finalized claims generate an [X12 835](/standards/x12-835) remittance and payment (see [payment reconciliation](/domains/revenue-cycle-management/payment-reconciliation)).

## Workflow and stakeholders

Provider billers work scrubber edits and rejections daily. [Claims clearinghouses](/stakeholders/claims-clearinghouses) such as [Waystar](/companies/waystar), [Availity](/companies/availity) and [Optum](/companies/optum)'s Change Healthcare (representative examples) connect thousands of submitters to payers. Payer-side claims examiners, medical reviewers and special investigation units handle pended claims; self-funded employer plans are adjudicated by [third-party administrators](/stakeholders/third-party-administrators). Medicare fee-for-service claims are processed by regional Medicare Administrative Contractors on behalf of [CMS](/stakeholders/cms).

## Data, algorithms and AI

Adjudication engines are large rule systems configured with benefit plans, provider contracts and medical policies. [Machine learning](/technologies/machine-learning) is layered around them: on the provider side to predict which claims will be denied so they can be fixed first; on the payer side to route pended claims, select claims for prepayment review and detect anomalies (see [fraud detection](/domains/health-insurance-technology/fraud-detection)). [Agentic AI](/technologies/agentic-ai) automates status inquiries. Automated payer review that leads to denial without individual clinical assessment has attracted regulatory and legal scrutiny in the US; how it is governed is an evolving policy area.

## Standards and infrastructure

HIPAA requires covered entities that conduct these transactions electronically to use the adopted X12 version 5010 standards, and CAQH CORE operating rules add infrastructure requirements such as acknowledgement and connectivity conventions [[ref-d22-d24-cms-administrative-simplification]] [[ref-d22-d24-caqh-core-operating-rules]]. Retail pharmacy claims use a separate NCPDP standard and are adjudicated in real time; see the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle). Medical claims are mostly batch-oriented [distributed systems](/technologies/distributed-systems) with daily cycles. The following is a short synthetic structural illustration, not a valid transaction:

```
CLM*SYNTH0001*180***11:B:1~
HI*ABK:I10~
SV1*HC:99213*180*UN*1***1~
```

## Regulation, privacy and risk

Claims are protected health information under the [HIPAA Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules; clearinghouses are themselves HIPAA covered entities. State prompt-payment laws and Medicare rules set deadlines for paying clean claims. Concentration in clearinghouse infrastructure is a systemic risk: the February 2024 cyberattack on Change Healthcare interrupted claim and payment flows nationally [[ref-d22-d24-hhs-change-healthcare-incident]]; see [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience).

## Limitations and challenges

Payer-specific companion guides and edits fragment a nominally standard format. Claim attachments (medical records) still often travel by portal, fax or mail. Status responses can be uninformative. Providers cannot see the payer's rules in advance, so first-pass success depends on experience encoded in scrubber rules.

## Economics and adoption

Electronic claim submission is nearly universal in the US; the remaining cost lies in exceptions. Providers pay clearinghouse fees per transaction or by subscription; payers benefit from high auto-adjudication rates because manual review is expensive. The [claims cash-flow simulation](/simulations/claims-cash-flow) illustrates how rejection and denial rates lengthen the time to payment.

## Research directions

Real-time adjudication for medical claims, FHIR-based claim and attachment exchange ([HL7 FHIR](/standards/hl7-fhir)), machine-readable payer policies, and transparent evaluation of algorithmic review.

## Practical example

Hypothetical example: The fictional "Northgate Orthopedics" submits a batch of 200 claims. The 999 accepts the file. The 277CA rejects three claims: two for an invalid subscriber ID and one for a diagnosis code not valid on the service date. Staff correct and resubmit these the same day. Of the 197 accepted, 180 auto-adjudicate and pay within two weeks, 12 pend for records, and 5 are denied for missing authorization. All figures are synthetic.
