---
id: d30-s3
summary: Clinical AI governance is the set of structures, processes and evidence requirements by which healthcare organizations and regulators decide which AI systems may be used in care, under what conditions, and how they are monitored over time.
technologyIds: [tech-machine-learning, tech-large-language-models, tech-generative-ai, tech-uncertainty-quantification, tech-causal-inference, tech-agentic-ai]
relatedSubdomainIds: [d30-s2, d30-s5, d30-s4, d30-s1, d07-s4, d07-s2, d06-s1, d08-s1, d11-s1, d14-s4, d20-s5, d28-s4]
keyTerms:
  - term: Model card
    definition: A structured summary of an AI model's intended use, training data, performance across subgroups, limitations and maintenance, written for those who deploy or oversee it.
  - term: Dataset shift
    definition: A change between the data a model was developed on and the data it meets in use, which can silently degrade performance.
  - term: Calibration
    definition: The agreement between a model's predicted probabilities and the observed frequency of outcomes, important when predictions drive thresholds or risk communication.
  - term: Algorithmic bias
    definition: Systematic differences in a model's performance or effects across groups that lead to unfair or harmful outcomes for some of them.
  - term: Human oversight
    definition: Arrangements that let qualified people understand, supervise, override and take responsibility for the use of an AI system's outputs.
referenceIds:
  - ref-d28-d30-nist-ai-rmf
  - ref-d28-d30-fda-ai-samd
  - ref-d28-d30-fda-gmlp
  - ref-d28-d30-fda-cds-guidance
  - ref-d28-d30-astp-hti-1
  - ref-d28-d30-eu-ai-act
  - ref-d28-d30-who-2021-ai-ethics
  - ref-d28-d30-obermeyer-2019-bias
reviewStatus: ai-drafted-unreviewed
---
## Overview

AI systems in healthcare range from regulated [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices) that read images, through risk scores embedded in the record, to [ambient scribes](/domains/clinical-documentation/ambient-ai-scribes) and administrative automation. No single rule covers them all. Governance is therefore layered: external requirements (law, regulation, guidance), voluntary frameworks and standards, and an organization's own committees and policies. Its purpose is to ensure that an AI tool is appropriate for its intended use, performs adequately in the local population, is used as intended, and remains safe and fair as conditions change. This article is educational and not legal advice.

## Plain-language explanation

A hospital would not let a new drug or a new surgeon loose on patients without checks. AI tools need similar care. Someone has to ask: What exactly is this tool for? Was it tested on patients like ours? How often is it wrong, and for whom? Who is responsible when it is? Will anyone notice if it gets worse? Clinical AI governance is the system that asks and answers these questions before a tool is switched on and keeps asking them afterwards.

## How it works

**External layers, by type of instrument.**

- *Statute and regulation.* In the US, software meeting the device definition falls under [FDA medical device oversight](/regulations/fda-medical-device-oversight) and [SaMD](/regulations/samd) principles [[ref-d28-d30-fda-ai-samd]]. The [HTI-1 rule](/regulations/onc-hti-1) requires certified health IT to make specified "source attribute" information about predictive decision support interventions available to users [[ref-d28-d30-astp-hti-1]]. Privacy law ([HIPAA](/regulations/hipaa-privacy-rule)) and federal non-discrimination rules also apply to AI use. In the EU, the [AI Act](/regulations/eu-ai-act) sets risk-tiered obligations, treating AI that is a medical device subject to third-party conformity assessment as high-risk, with obligations applying in phases [[ref-d28-d30-eu-ai-act]], alongside the [MDR](/regulations/eu-mdr) and [GDPR](/regulations/gdpr).
- *Guidance.* FDA's [clinical decision support guidance](/regulations/fda-cds-guidance) [[ref-d28-d30-fda-cds-guidance]], [predetermined change control plan](/regulations/fda-pccp) guidance, and the Good Machine Learning Practice guiding principles issued jointly by US, Canadian and UK regulators [[ref-d28-d30-fda-gmlp]].
- *Voluntary frameworks.* The [NIST AI Risk Management Framework](/regulations/nist-ai-rmf) organizes work into Govern, Map, Measure and Manage functions [[ref-d28-d30-nist-ai-rmf]]; WHO has published ethical principles for AI in health [[ref-d28-d30-who-2021-ai-ethics]] (see [WHO digital health](/regulations/who-digital-health)).
- *Institutional policy.* Each organization's own rules on procurement, approval, permitted uses of generative AI, and monitoring.

**The local life cycle.**

1. *Intake and inventory.* Register every AI tool, including features embedded in purchased systems.
2. *Risk tiering.* Classify by potential for harm, autonomy and reversibility.
3. *Evidence review.* Examine intended use, training data, external validation, subgroup performance, regulatory status and vendor transparency documents.
4. *Local validation.* Test silently on local data for discrimination, calibration and fairness before clinical use.
5. *Workflow and human-factors design.* Decide who sees the output, when, and what they should do; train users.
6. *Approval with conditions.*
7. *Monitoring.* Track performance, drift, usage, overrides, safety events and equity metrics.
8. *Change control and retirement.*

## Workflow and stakeholders

A multidisciplinary committee typically includes clinical leaders, informatics, data science, [nurses](/stakeholders/nurses), compliance and legal, privacy and security, ethics, equity and patient representatives. Vendors, including [AI startups](/stakeholders/healthcare-ai-startups) and [EHR vendors](/stakeholders/ehr-vendors), supply documentation. Regulators such as [FDA](/stakeholders/fda) and [ASTP/ONC](/stakeholders/astp-onc) set external requirements. Clinicians remain responsible for decisions, which makes usable explanations and clear accountability part of governance.

## Data, algorithms and AI

Evaluation goes beyond a single accuracy figure: discrimination, calibration, decision-curve or net-benefit analysis, subgroup performance, and [uncertainty quantification](/technologies/uncertainty-quantification). Monitoring needs outcome labels, which may arrive late or be altered by the intervention itself, so [causal inference](/technologies/causal-inference) thinking is required to interpret post-deployment performance. A widely cited study showed how an algorithm that predicted healthcare cost as a proxy for need systematically underestimated the needs of Black patients, illustrating that label choice is a governance issue [[ref-d28-d30-obermeyer-2019-bias]]. [Generative AI](/technologies/generative-ai) and [agentic systems](/technologies/agentic-ai) add concerns such as fabricated content, variable outputs and automation of multi-step actions, for which evaluation methods are still maturing. See also [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction) and [sepsis prediction](/domains/emergency-and-critical-care-technology/sepsis-prediction).

## Standards and infrastructure

Useful artefacts include model cards, data documentation, and the transparency attributes surfaced through certified health IT. Infrastructure includes a model registry, a silent-mode evaluation environment, logging of inputs, outputs and user actions, and dashboards for monitoring. Risk management concepts from [ISO 14971](/regulations/iso-14971) carry over to AI hazards.

## Regulation, privacy and risk

Whether a tool is a regulated device depends on intended use and function, and the same model can be regulated in one use and not in another. Regulatory authorization shows that a product met requirements for its stated use; it does not establish that it improves outcomes in every setting. Data used for training and monitoring must respect privacy law, and security of models and data pipelines falls under [healthcare cybersecurity](/domains/healthcare-cybersecurity). Compliance dates and proposals in this area are changing quickly, so statements here are as of the mid-2020s.

## Limitations and challenges

- Many organizations lack the data science capacity for local validation.
- Vendors may not disclose training data or subgroup results.
- Embedded AI features can arrive through routine software updates, bypassing review.
- Performance monitoring is hard when outcomes are rare or delayed.
- Frameworks are high-level and leave implementation choices open.

## Economics and adoption

Governance has real costs in staff time and infrastructure, which are easier for large systems to bear; collaborative assurance networks and shared evaluations are proposed ways to spread them. Weak governance carries its own costs in harm, liability and wasted spending on tools that do not work locally.

## Research directions

Prospective trials of AI-enabled care, scalable drift detection, fairness metrics tied to clinical benefit, evaluation of generative models, and methods for governing continuously learning systems.

## Practical example

Hypothetical example: the fictional "Greenfield Health System" is offered a deterioration-prediction model bundled with its record system. The AI committee registers it, rates it high risk, and runs it silently for three months. Local calibration is poor in the oncology ward, so the committee approves use on general wards only, with a defined response protocol, quarterly performance review and a named clinical owner. All details are synthetic.
