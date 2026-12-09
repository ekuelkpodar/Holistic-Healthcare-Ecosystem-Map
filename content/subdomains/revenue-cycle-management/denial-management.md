---
id: d23-s4
summary: The systematic US provider process of identifying, categorizing, correcting, appealing and preventing payer claim denials, using remittance reason codes, root-cause analysis and predictive analytics.
technologyIds: [tech-machine-learning, tech-large-language-models, tech-natural-language-processing, tech-generative-ai, tech-anomaly-detection]
relatedSubdomainIds: [d23-s1, d23-s2, d23-s3, d23-s5, d24-s2, d24-s1, d08-s5, d30-s4]
keyTerms:
  - term: Claim denial
    definition: A payer's decision, after adjudicating a claim, not to pay for a claim or service line; it is reported on the remittance advice with reason codes and may be appealable.
  - term: Claim rejection
    definition: The return of a claim before adjudication because it failed format, identifier or front-end edits; the claim is corrected and resubmitted rather than appealed.
  - term: Remittance advice remark code (RARC)
    definition: A standardized code that supplements a claim adjustment reason code on a remittance, giving additional explanation or conveying information about remittance processing.
  - term: Medical necessity denial
    definition: A denial issued because the payer judges that the documented clinical circumstances do not meet its coverage criteria for the service, setting or length of stay.
  - term: Peer-to-peer review
    definition: A conversation between the treating clinician and a payer's medical director about a denied or pending service, offered as a step before or alongside formal appeal.
  - term: External review
    definition: Review of a health plan's final adverse determination by an independent organization outside the plan, available to enrollees of most US plans for qualifying denials.
referenceIds: [ref-d22-d24-x12-org, ref-d22-d24-cms-medicare-ffs-appeals, ref-d22-d24-cms-administrative-simplification, ref-d22-d24-cms-0057-f]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Denial management is the back-end discipline of [revenue cycle management](/domains/revenue-cycle-management) concerned with claims a payer has processed and refused to pay in whole or part. It has two halves: **recovery** (working individual denials through correction or appeal) and **prevention** (finding the upstream cause and fixing the process so the denial does not recur). The appeal rights and code sets described are **US-specific**.

## Plain-language explanation

Sometimes an insurer answers a bill with "no" or "not all of it". The reasons range from clerical (the claim arrived twice, or too late) to substantive (the insurer says the treatment needed approval first, or was not medically necessary). The provider's denial team reads the reason, decides whether the insurer is right, and either fixes and resends the claim, argues the case with evidence, or accepts the loss. Good teams also ask why it happened and change the earlier step that caused it.

## How it works

**Rejection versus denial.** A rejection happens before adjudication and never appears on a remittance; a denial is an adjudicated outcome. Confusing them wastes time, because appealing a rejected claim goes nowhere and merely resubmitting a denied claim usually produces a duplicate denial. See [claims processing](/domains/revenue-cycle-management/claims-processing).

**Reading the denial.** Each adjusted line on the [X12 835](/standards/x12-835) carries a group code assigning liability (for example contractual obligation versus patient responsibility), a claim adjustment reason code, and often a remark code. The code lists are maintained as X12 external code sets [[ref-d22-d24-x12-org]].

**Categorizing.** Common root-cause families are: registration and eligibility (coverage terminated, wrong payer); authorization (missing or mismatched); coding and bundling; medical necessity and level of care; missing documentation; duplicate; timely filing; and non-covered service. A useful distinction is "soft" denials, fixable by supplying information, versus "hard" denials, which require appeal or write-off.

**Resolving.** Options are a corrected claim (using the claim frequency code that marks it as a replacement), a reconsideration request, a peer-to-peer review, or a formal appeal with a letter and records. Each payer sets deadlines and levels. Original Medicare has five: redetermination by the Medicare Administrative Contractor, reconsideration by a Qualified Independent Contractor, hearing before an administrative law judge, review by the Medicare Appeals Council, and federal district court [[ref-d22-d24-cms-medicare-ffs-appeals]]. Enrollees in most private plans have internal appeal and external review rights under federal and state law.

**Preventing.** Denials are trended by payer, reason, department and clinician; the top causes are assigned to owners in patient access, coding or clinical departments.

## Workflow and stakeholders

Denial specialists, often organized by payer or denial type, work prioritized queues. Clinical appeals nurses and physician advisors handle medical-necessity cases. Coders review coding denials. Patient-access leaders own eligibility and authorization fixes. On the other side are payer appeals units and medical directors at [commercial insurers](/stakeholders/commercial-insurers) and [managed care organizations](/stakeholders/managed-care-organizations). Outsourcers such as [R1 RCM](/companies/r1-rcm) and [Ensemble Health Partners](/companies/ensemble-health-partners) and technology vendors such as [FinThrive](/companies/finthrive) and [AKASA](/companies/akasa) are representative participants.

## Data, algorithms and AI

Inputs are 835 remittances, claim history, authorization records, clinical documentation and payer policy documents. [Machine learning](/technologies/machine-learning) models predict, before submission, the probability that a claim will be denied and for what reason, and, after denial, the probability and expected value of overturn, so work can be ranked by expected recovery rather than age. [Large language models](/technologies/large-language-models) draft appeal letters that cite the chart and the payer's own policy; such drafts need human verification because fabricated clinical facts or citations in an appeal are a compliance risk. Reason codes are coarse, and payers use them inconsistently, so [natural language processing](/technologies/natural-language-processing) of denial letters is often required to learn the real cause. Published independent evidence on these tools is limited.

## Standards and infrastructure

Besides the 835, the [X12 276/277](/standards/x12-276-277) status transactions and [X12 278](/standards/x12-278) authorization transactions supply context. Appeals themselves have no universally adopted electronic standard and commonly travel through payer portals, fax or mail.

## Regulation, privacy and risk

Appeal timeframes and rights derive from Medicare regulations, federal law governing employer plans and marketplace plans, and state insurance law, so they differ by coverage type. A 2024 CMS rule requires affected payers to give specific reasons for prior-authorization denials and to report prior-authorization metrics, with phased compliance dates; see [CMS interoperability and prior authorization rules](/regulations/cms-interoperability-rules) [[ref-d22-d24-cms-0057-f]]. Appeals contain detailed clinical records and must be handled under HIPAA.

## Limitations and challenges

Many denials are never appealed because the expected recovery is less than the labor cost. Payer rules change without notice. Feedback loops to front-end departments are organizationally difficult. When both providers and payers deploy automation, volumes of appeals and reviews can escalate without resolving underlying disagreements.

## Economics and adoption

Denials delay cash, add rework cost and, when written off, reduce net revenue. Prevention is generally cheaper than recovery, because a prevented denial incurs no rework. Industry surveys report denial rates and overturn rates, but definitions vary and figures are not directly comparable; this article therefore cites none.

## Research directions

Standardized, machine-readable denial reasons; shared provider-payer rules to enable pre-adjudication checks; evaluation of generative appeal drafting; and analysis of whether denial patterns differ across patient populations.

## Practical example

Hypothetical example: A fictional hospital's 835 shows an inpatient claim for invented patient "Casey Trial" denied in full with a reason indicating that the payer considers the stay not medically necessary at an inpatient level. The predictive model scores a moderate chance of overturn. A physician advisor holds a peer-to-peer call, which is unsuccessful; a clinical appeals nurse then files a first-level appeal attaching vital-sign trends and treatment records and citing the payer's published criteria. The payer maintains the denial at first level, but a second-level appeal succeeds and the claim is reprocessed for payment. The team also finds that the initial order lacked a documented rationale and updates the admission order template.
