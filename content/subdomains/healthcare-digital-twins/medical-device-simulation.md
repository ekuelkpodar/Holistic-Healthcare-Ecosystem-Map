---
id: d15-s5
summary: Medical device simulation uses computational models of devices and their interaction with the body to support design, testing and regulatory evidence, with model credibility judged through verification, validation and uncertainty quantification scaled to the risk of the decision.
technologyIds: [tech-digital-twins, tech-uncertainty-quantification, tech-scientific-machine-learning, tech-bayesian-modeling, tech-optimization-algorithms, tech-systems-biology]
relatedSubdomainIds: [d15-s2, d15-s1, d15-s4, d11-s1, d11-s2, d11-s3, d11-s4, d05-s3, d30-s2, d13-s2]
keyTerms:
  - term: Model credibility
    definition: The trust, established through collected evidence, in the predictive capability of a computational model for a specific context of use.
  - term: Model influence
    definition: In ASME V&V 40, the contribution of the computational model to a decision relative to other available evidence such as bench or clinical data.
  - term: Decision consequence
    definition: In ASME V&V 40, the significance of an adverse outcome that could result from an incorrect decision informed by the model.
  - term: Virtual cohort
    definition: A collection of computational patient or anatomy models spanning realistic variability, used to test a device across a simulated population.
  - term: Applicability
    definition: The relevance of a model's validation evidence to the context of use, reflecting how closely validation conditions match the conditions the model will be used to predict.
referenceIds:
  - ref-d13-d15-asme-vv40
  - ref-d13-d15-fda-cms-credibility-guidance
  - ref-d13-d15-viceconti-2021-in-silico-trials
  - ref-d13-d15-kovatchev-2009-in-silico
  - ref-d13-d15-nasem-2024-digital-twins
reviewStatus: ai-drafted-unreviewed
---
## Overview

Engineers have long simulated medical devices to predict stress, flow, heating and electrical behaviour before building prototypes. What has changed is that simulation results are increasingly offered to regulators as evidence, alongside bench, animal and clinical data. That raises the question at the centre of this article: when is a model credible enough to rely on? Medical device simulation is where the [digital twin](/domains/healthcare-digital-twins) field's methods for answering that question, namely verification, validation and uncertainty quantification, are most mature.

## Plain-language explanation

Before a new heart valve, stent or hip implant is tested in people, engineers want to know whether it will break, wear out, overheat in an MRI scanner or damage blood cells. Many of these questions can be explored on a computer: build a virtual copy of the device, place it in virtual anatomy, and apply the physics. This is faster and cheaper than building and testing every design, and it can explore body shapes and conditions that are hard to test in a lab. But a simulation can be wrong, so developers must show evidence that the model matches reality, and the more the safety decision depends on the model, the stronger that evidence has to be.

## How it works

**Typical analyses.**

| Question | Method |
|---|---|
| Will an implant fracture or fatigue under repeated loading? | Finite element structural analysis |
| Does a blood pump or valve cause clotting or red-cell damage? | Computational fluid dynamics |
| Does an implant heat or move in an MRI scanner? | Electromagnetic and thermal simulation |
| Does a control algorithm behave safely across patients? | Physiological simulation with virtual cohorts |
| How does an imaging system perform across anatomies? | Simulated imaging of digital phantoms |

**Credibility assessment.** The ASME V&V 40 standard sets out a risk-informed process [[ref-d13-d15-asme-vv40]]:

1. State the **question of interest**, the decision the model helps answer.
2. Define the **context of use**: the model's specific role and scope.
3. Assess **model risk** from model influence and decision consequence.
4. Set **credibility goals** for each credibility factor, covering code and calculation verification, validation of the model form and inputs against a comparator, and applicability of the validation to the context of use.
5. Gather the evidence, then judge whether the model is sufficiently credible for that context of use.

A model used only to rank early design concepts needs little; a model replacing a physical test of a life-sustaining implant needs a great deal. The FDA's 2023 guidance generalises this approach for device submissions and describes categories of credibility evidence [[ref-d13-d15-fda-cms-credibility-guidance]].

## Workflow and stakeholders

Within the [medical device lifecycle](/workflows/medical-device-lifecycle), simulation engineers at [medical device manufacturers](/stakeholders/medical-device-manufacturers) work with test laboratories that generate validation data, with regulatory affairs staff who document the credibility case, and with reviewers at the [FDA](/stakeholders/fda) or EU notified bodies. Simulation informs design inputs, worst-case selection for bench testing (choosing which sizes to test physically), risk analysis under [ISO 14971](/regulations/iso-14971), and post-market investigation of failures. Design controls sit within the manufacturer's quality system ([FDA QMSR](/regulations/fda-qmsr); [ISO 13485](/regulations/iso-13485)).

## Data, algorithms and AI

Inputs are device geometry, material properties from testing, loading conditions, and anatomical models derived from imaging. Outputs are predicted stresses, flows, temperatures or control responses with uncertainty. Three developments extend the classical toolkit:

- **Virtual cohorts and in silico trials.** Instead of one nominal anatomy, a device is simulated across many virtual patients. A simulator of people with type 1 diabetes was accepted by the FDA as a substitute for animal trials in preclinical testing of closed-loop insulin controllers [[ref-d13-d15-kovatchev-2009-in-silico]], and frameworks for the verification, validation and uncertainty quantification of models used in regulatory evaluation have been published [[ref-d13-d15-viceconti-2021-in-silico-trials]]. In silico evidence currently supplements, and only in limited cases replaces, physical and clinical testing.
- **Surrogate models.** [Scientific machine learning](/technologies/scientific-machine-learning) emulators allow thousands of design variants or [uncertainty](/technologies/uncertainty-quantification) samples to be evaluated; their approximation error must itself be quantified.
- **Operational device twins.** Connected devices report telemetry that can feed a model of each fielded unit for predictive maintenance. This fits the strict definition of a twin, a model continually updated from its physical counterpart [[ref-d13-d15-nasem-2024-digital-twins]], but concerns the equipment, not the patient.

## Standards and infrastructure

Beyond V&V 40, relevant frameworks are the software lifecycle standard [IEC 62304](/regulations/iec-62304) when simulation software is part of a device, and electrical safety testing under [IEC 60601](/regulations/iec-60601), which simulation can inform but does not replace. Anatomical inputs use [DICOM](/standards/dicom). Large studies run on [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) or cloud clusters. Simulation tools and input files need version control and qualification so that results are reproducible.

## Regulation, privacy and risk

In the United States, modelling evidence is reviewed within the ordinary premarket pathways ([FDA medical device oversight](/regulations/fda-medical-device-oversight)); the credibility guidance is non-binding and US-specific. In the EU, modelling can contribute to the technical documentation required by the [MDR](/regulations/eu-mdr). ASME V&V 40 is a voluntary consensus standard. None of these instruments guarantees acceptance of a model: reviewers judge the evidence for each context of use. Virtual cohorts built from patient imaging must respect privacy rules, and for [AI-enabled devices](/domains/medical-devices/ai-enabled-medical-devices) simulated data may support, but not substitute for, clinical performance evidence.

## Limitations and challenges

- Validation comparators (bench or clinical measurements) are expensive and often available only for a few conditions, so applicability to the full context of use is argued, not demonstrated.
- Biological responses such as tissue healing, clotting and infection are far harder to model than mechanics.
- Material and anatomical inputs carry uncertainty that is frequently under-reported.
- Organisational pressure can turn simulation into confirmation of a design already chosen.
- Regulators' familiarity with modelling varies by product area.

## Economics and adoption

Simulation reduces the number of physical prototypes and can shorten development, and it is routine at large manufacturers such as [Medtronic](/companies/medtronic), [Boston Scientific](/companies/boston-scientific), [Edwards Lifesciences](/companies/edwards-lifesciences) and [Abbott](/companies/abbott). Smaller firms rely on consultancies and commercial software. The cost of building a credibility case for a high-risk context of use can approach that of the physical testing it replaces, so the business case is strongest where physical or clinical testing is impractical or unethical.

## Research directions

Validated virtual populations, credibility methods for machine-learned and continually updated models, models of long-term biological response, shared benchmark problems with open validation data, and international alignment on in silico evidence.

## Practical example

Hypothetical example: A fictional company developing a blood pump runs flow simulations across twenty operating points to identify the conditions with the highest predicted red-cell damage. It validates the model against bench flow measurements at three of those points, documents the remaining uncertainty, and uses the simulation to choose which conditions to test physically, a medium-influence context of use in which bench testing remains the primary evidence. The company and figures are invented.
