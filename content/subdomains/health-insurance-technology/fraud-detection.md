---
id: d24-s4
summary: Methods payers and government programs use to prevent, detect and investigate fraud, waste and abuse in healthcare claims, combining rules, statistical outlier analysis, machine learning and network analysis with human investigation.
technologyIds: [tech-anomaly-detection, tech-machine-learning, tech-graph-neural-networks, tech-network-science, tech-natural-language-processing, tech-knowledge-graphs]
relatedSubdomainIds: [d24-s2, d24-s5, d24-s3, d23-s3, d23-s2, d30-s4, d29-s4, d18-s4]
keyTerms:
  - term: Fraud, waste and abuse
    definition: A spectrum of improper payment causes, where fraud is intentional deception for gain, waste is careless overuse of resources, and abuse is practice inconsistent with accepted standards that results in unnecessary cost.
  - term: Special investigations unit (SIU)
    definition: The department within a health plan that investigates suspected fraud, builds cases, pursues recovery and refers matters to law enforcement or regulators.
  - term: Pay and chase
    definition: The practice of paying claims first and attempting to recover improper payments afterwards, contrasted with prepayment review that stops payment before it is made.
  - term: Unbundling
    definition: Billing separately for component services that should be reported together under a single comprehensive code, thereby increasing total payment.
  - term: Phantom billing
    definition: Submitting claims for services, supplies or visits that were never provided to the patient, sometimes using stolen patient or provider identities.
referenceIds: [ref-d22-d24-hhs-oig-fraud, ref-d22-d24-doj-false-claims-act, ref-d22-d24-cms-ncci, ref-d22-d24-obermeyer-2019-racial-bias]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Healthcare payment systems process enormous volumes of claims largely on trust: the payer usually cannot observe whether a service was delivered or needed. That creates opportunity for improper payments ranging from honest error through wasteful practice to organized criminal fraud. Fraud detection, more broadly called payment or program integrity, is the payer function that tries to stop improper payments before they are made and recover those already made. It is a subdomain of [health insurance technology](/domains/health-insurance-technology) and the payer-side complement to provider compliance in [healthcare auditing](/domains/healthcare-regulatory-intelligence/healthcare-auditing). Legal references are **US-specific**. This article is conceptual and defensive in orientation.

## Plain-language explanation

Imagine paying millions of bills a day without being able to check each one in person. Most are honest. A few are mistakes, and a very few are deliberate lies: bills for visits that never happened, or for a more expensive service than the one given. Insurers use computers to look for bills and billing patterns that do not make sense, such as a clinic that appears to treat more patients in a day than there are hours, and then send the suspicious ones to human investigators who gather evidence.

## How it works

**Schemes.** Common categories include phantom billing; upcoding; unbundling; medically unnecessary services; kickbacks for referrals; identity theft of patients or clinicians; and prescription-related schemes [[ref-d22-d24-hhs-oig-fraud]].

**Layers of control.**

1. *Provider enrollment screening*: verifying identity, licensure and exclusion status before a provider can bill.
2. *Prepayment edits*: deterministic rules in the adjudication engine, such as National Correct Coding Initiative pairs and unit limits [[ref-d22-d24-cms-ncci]].
3. *Prepayment analytics*: scoring claims or providers so that high-risk claims are pended for review.
4. *Post-payment analytics and audit*: profiling providers against peers, sampling medical records, and extrapolating overpayments.
5. *Investigation and enforcement*: the special investigations unit develops cases, recovers funds, and refers to law enforcement.

**Analytic methods.** *Rules* encode known schemes. *Peer comparison* computes, for each provider, measures such as services per patient or share of highest-level visit codes and flags statistical outliers within a specialty and region. *Supervised learning* trains on previously confirmed cases. *Unsupervised [anomaly detection](/technologies/anomaly-detection)* looks for novel patterns. *Link analysis* builds a graph of providers, patients, addresses, bank accounts and referring relationships to expose collusive rings; see [network science](/technologies/network-science) and [graph neural networks](/technologies/graph-neural-networks).

## Workflow and stakeholders

Data scientists and clinical coders produce leads; investigators, often with nursing or law-enforcement backgrounds, triage them; medical directors assess necessity; legal teams manage recovery. In US public programs, [CMS](/stakeholders/cms) program-integrity contractors, the HHS Office of Inspector General, state Medicaid Fraud Control Units and the Department of Justice share responsibility. [Commercial insurers](/stakeholders/commercial-insurers) run their own units and may use vendors such as [Cotiviti](/companies/cotiviti) and [Optum](/companies/optum) (representative examples). Whistleblowers are a major source of cases under the False Claims Act's qui tam provisions [[ref-d22-d24-doj-false-claims-act]].

## Data, algorithms and AI

Inputs are claims, provider enrollment and ownership records, exclusion lists, prescription data, and complaints. Modeling difficulties are specific. Labels are scarce, delayed and biased toward schemes already known; confirmed fraud is a tiny fraction of claims, so class imbalance is extreme; and adversaries adapt once a pattern is blocked. Evaluation therefore emphasizes precision among the top-ranked leads and recovered amounts per investigator hour rather than overall accuracy. A statistical outlier is not proof of wrongdoing: a specialist with an unusually sick panel may legitimately look anomalous, so case-mix adjustment (see [risk adjustment](/domains/health-insurance-technology/risk-adjustment)) and human review are essential. The broader lesson that convenient proxy targets can encode bias applies here as well [[ref-d22-d24-obermeyer-2019-racial-bias]]. [Natural language processing](/technologies/natural-language-processing) helps compare medical records with billed codes.

## Standards and infrastructure

Analysis runs on claim data derived from [X12 837](/standards/x12-837) transactions, coded with [ICD-10-CM](/standards/icd-10-cm), [CPT](/standards/cpt) and [HCPCS](/standards/hcpcs), keyed by National Provider Identifier. Entity resolution across names and addresses, akin to [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution), is prerequisite for link analysis. Public Medicare provider utilization files allow external researchers to study billing patterns.

## Regulation, privacy and risk

Key US laws are the False Claims Act, which imposes civil liability for knowingly submitting false claims to the government [[ref-d22-d24-doj-false-claims-act]]; the Anti-Kickback Statute; and the physician self-referral (Stark) law. Federal law also directed CMS to apply predictive analytics to Medicare fee-for-service claims. Payers must balance detection against due process: suspending payments or auditing on a model's output alone can harm legitimate providers and patients' access. Use of claims for integrity purposes is a permitted healthcare-operations use under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule). Algorithmic governance frameworks such as the [NIST AI RMF](/regulations/nist-ai-rmf) are relevant on a voluntary basis.

## Limitations and challenges

The true extent of fraud is unknown; official improper-payment rates measure documentation and billing errors, most of which are not fraud. False positives impose audit burden. Fragmentation across payers hides schemes that spread billing thinly across many plans. Recovery after payment is often poor because funds have been moved.

## Economics and adoption

Program-integrity spending is justified by return on investment, comparing recoveries and prevented payments with cost, though "prevented" amounts are estimates. The shift from pay-and-chase to prepayment prevention is a long-standing goal that depends on fast, accurate scoring. Data-sharing partnerships between public and private payers aim to overcome fragmentation.

## Research directions

Learning with few and biased labels, adversarially robust detection, explainable lead generation that investigators can act on, privacy-preserving cross-payer analytics using [privacy-preserving computation](/technologies/privacy-preserving-computation), and fairness auditing of provider targeting.

## Practical example

Hypothetical example: A synthetic payer's peer-comparison model flags the invented "Clinic Q": 92% of its office visits are billed at the highest complexity level, against a specialty median of 18%, and its claims imply more than 30 hours of face-to-face time on several single days. Link analysis shows many of its patients share a small set of addresses with patients of an invented equipment supplier. An investigator requests records for a random sample; documentation for most sampled visits does not support the billed level. The payer places the clinic on prepayment review and refers the case. No real entity is depicted.
