---
id: d30-s2
summary: FDA regulatory intelligence is the tracking and interpretation of US Food and Drug Administration requirements, guidance, decisions and safety data to plan how drugs, devices and software reach the market and stay compliant afterwards.
technologyIds: [tech-natural-language-processing, tech-information-retrieval, tech-retrieval-augmented-generation, tech-knowledge-graphs, tech-bayesian-modeling]
relatedSubdomainIds: [d30-s3, d30-s5, d30-s4, d11-s1, d11-s2, d29-s1, d25-s4, d25-s5, d05-s2, d05-s4, d01-s5, d06-s1]
keyTerms:
  - term: 510(k) premarket notification
    definition: A US submission showing that a new device is substantially equivalent to a legally marketed predicate device, leading to FDA clearance.
  - term: De Novo classification
    definition: A US pathway for novel low-to-moderate-risk devices with no predicate, which creates a new device type and special controls.
  - term: Premarket approval (PMA)
    definition: The most stringent US device pathway, requiring scientific evidence of safety and effectiveness for high-risk Class III devices.
  - term: Predetermined change control plan (PCCP)
    definition: A plan authorized with a device that describes specific future modifications and how they will be validated, so they can be made without a new submission.
  - term: Intended use
    definition: The purpose for which a product is meant to be used according to its manufacturer's labelling and claims, which largely determines how it is regulated.
referenceIds:
  - ref-d28-d30-fda-device-regulation-overview
  - ref-d28-d30-fda-mdr
  - ref-d28-d30-fda-ai-samd
  - ref-d28-d30-fda-cds-guidance
  - ref-d28-d30-fda-medwatch
  - ref-d28-d30-fda-sentinel
  - ref-d28-d30-fda-cybersecurity
  - ref-d28-d30-imdrf-samd
reviewStatus: ai-drafted-unreviewed
---
## Overview

The US Food and Drug Administration (FDA) regulates drugs, biologics, medical devices (including much medical software), and other products under the Federal Food, Drug, and Cosmetic Act and related statutes. Regulatory intelligence in this context means continuously gathering and analysing public information, such as statutes, regulations, guidance, advisory committee materials, authorization decisions, warning letters, recalls and adverse-event data, to answer practical questions: Is this product regulated? Which pathway applies? What evidence did FDA accept for similar products? What is changing? The topic is US-specific; other jurisdictions have their own systems, such as the [EU MDR](/regulations/eu-mdr). Nothing here is legal or regulatory advice.

## Plain-language explanation

Before a company can sell a new medicine or many kinds of medical device in the United States, it has to show the FDA that the product is safe enough and does what it claims. How much proof is needed depends on how risky the product is: a tongue depressor needs very little, a heart valve needs a great deal. After the product is on sale, the company must keep watching for problems and report them. Regulatory intelligence is the homework behind all of this: reading the rules and the agency's explanations, studying how similar products were handled, and watching for changes.

## How it works

**Devices.** Devices are placed in Class I, II or III by risk. Many Class I devices are exempt from premarket review; most Class II devices need 510(k) clearance; novel moderate-risk devices may use De Novo; Class III devices need premarket approval [[ref-d28-d30-fda-device-regulation-overview]]. "Cleared", "granted" and "approved" are distinct terms tied to these pathways, and none is the same as mere commercial availability. All manufacturers must follow quality system requirements, now framed by the [Quality Management System Regulation](/regulations/fda-qmsr), which incorporates [ISO 13485](/regulations/iso-13485) by reference. See [FDA medical device oversight](/regulations/fda-medical-device-oversight).

**Software and AI.** Software intended for a medical purpose may be a device ([SaMD](/regulations/samd)), a concept developed internationally through the IMDRF [[ref-d28-d30-imdrf-samd]]. Statute excludes certain software functions, and FDA's [clinical decision support guidance](/regulations/fda-cds-guidance) explains how the agency interprets the criteria [[ref-d28-d30-fda-cds-guidance]]. For AI-enabled devices FDA publishes a public list of authorized products and guidance on [predetermined change control plans](/regulations/fda-pccp) [[ref-d28-d30-fda-ai-samd]]. [Device cybersecurity](/regulations/fda-device-cybersecurity) documentation is expected in premarket submissions [[ref-d28-d30-fda-cybersecurity]].

**Drugs and biologics.** Development proceeds under an investigational new drug application through clinical phases to a new drug application or biologics license application; see [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) and the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle).

{{diagram:drug-development-pipeline}}

**Post-market.** Manufacturers, importers and device user facilities report certain adverse events and malfunctions [[ref-d28-d30-fda-mdr]]; clinicians and the public can report voluntarily through MedWatch [[ref-d28-d30-fda-medwatch]]; FDA conducts active surveillance of drug safety using electronic healthcare data through the Sentinel system [[ref-d28-d30-fda-sentinel]]. Recalls, safety communications and labelling changes follow.

**The intelligence cycle.** Define questions; monitor sources; analyse precedents (predicate devices, decision summaries, review documents); assess impact; advise product strategy; update procedures.

## Workflow and stakeholders

Regulatory affairs professionals at [device](/stakeholders/medical-device-manufacturers), [pharmaceutical](/stakeholders/pharmaceutical-manufacturers) and [biotechnology](/stakeholders/biotechnology-companies) companies and [AI developers](/stakeholders/healthcare-ai-startups) work with quality, clinical, engineering and legal teams, and interact with [FDA](/stakeholders/fda) through pre-submission meetings, submissions and inspections. Hospitals use the same public information when evaluating products and responding to recalls. The stages align with the [medical device lifecycle](/workflows/medical-device-lifecycle) and [clinical trial lifecycle](/workflows/clinical-trial-lifecycle).

## Data, algorithms and AI

Public sources include openFDA application programming interfaces for adverse events, recalls and labelling, device classification and clearance databases, drug approval databases and structured product labels (see [/data-sources](/data-sources)). [Information retrieval](/technologies/information-retrieval) and [natural language processing](/technologies/natural-language-processing) are used to search precedents and compare guidance versions; [retrieval-augmented generation](/technologies/retrieval-augmented-generation) is being tested for drafting summaries, with the caveat that generated statements must be verified against the source document. Disproportionality analysis, including [Bayesian](/technologies/bayesian-modeling) shrinkage methods, screens spontaneous-report databases for [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance) signals. Spontaneous reports are subject to under-reporting, duplicate reports and reporting bias, and cannot by themselves establish incidence or causation.

## Standards and infrastructure

FDA recognizes consensus standards that sponsors may use to support submissions, including [ISO 14971](/regulations/iso-14971) for risk management, [IEC 62304](/regulations/iec-62304) for software life cycle, [IEC 62366-1](/regulations/iec-62366-1) for usability and [IEC 60601](/regulations/iec-60601) for electrical safety. Conformance is generally voluntary but streamlines review. Clinical study data for drug submissions use [CDISC](/standards/cdisc) standards. Unique device identification supports traceability.

## Regulation, privacy and risk

Guidance documents state FDA's current thinking and are generally not binding on the agency or the public, although departing from them requires justification; statutes and regulations are binding. Policies of enforcement discretion can change. Other frameworks may apply at the same time, such as the [Common Rule](/regulations/common-rule) for research, the [HIPAA rules](/regulations/hipaa-privacy-rule) for data and [ICH E6](/regulations/ich-e6-gcp) good clinical practice. International alignment is pursued through the [IMDRF](/regulations/imdrf) but is incomplete.

## Limitations and challenges

- Public summaries omit proprietary detail, so precedents are only partly visible.
- Guidance evolves; a cached interpretation can be out of date.
- Borderline software (wellness versus device, decision support versus device) involves judgment.
- Adverse-event databases are noisy and unsuitable for comparing product safety directly.

## Economics and adoption

Pathway choice affects evidence cost, time to market and reimbursement prospects; authorization does not guarantee payer coverage (see [/economics](/economics)). Larger firms run dedicated intelligence functions with commercial databases, while smaller firms rely on consultants and public sources.

## Research directions

Structured, machine-readable guidance; evaluation of language models on regulatory question answering; real-world evidence methods for regulatory decisions (see [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics)); and post-market performance monitoring for adaptive AI.

## Practical example

Hypothetical example: a fictional company developing imaging-triage software searches FDA's public databases for similar authorized products, reads their decision summaries to see what performance studies were described, and concludes that a 510(k) with a specific predicate is plausible. It requests a pre-submission meeting to confirm, and drafts a change control plan for future model retraining. All details are synthetic and not regulatory advice.
