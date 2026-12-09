---
id: d15-s1
summary: Patient digital twins are computational models personalised to an individual and updated with that person's data to predict disease course or treatment response; a few narrow forms are in clinical use, while comprehensive patient twins remain a research goal.
technologyIds: [tech-digital-twins, tech-bayesian-modeling, tech-uncertainty-quantification, tech-scientific-machine-learning, tech-causal-inference, tech-systems-biology]
relatedSubdomainIds: [d15-s2, d15-s5, d02-s4, d04-s4, d04-s5, d13-s2, d05-s3, d07-s2, d09-s1, d09-s2, d14-s1]
keyTerms:
  - term: Virtual patient
    definition: A set of model parameters representing a plausible individual, either fitted to a real person or sampled to represent variability in a population.
  - term: Data assimilation
    definition: The process of combining new measurements with a model's current state estimate to update the model, weighting each by its uncertainty.
  - term: Model-informed precision dosing
    definition: The use of pharmacokinetic and pharmacodynamic models, updated with an individual's drug-level measurements and characteristics, to select a dose for that patient.
  - term: Counterfactual prediction
    definition: A model-based estimate of what would happen to an individual under a treatment or scenario different from the one that actually occurs.
  - term: Model predictive control
    definition: A control method that uses a model to forecast a system's future response and repeatedly chooses the action that optimises the forecast subject to constraints.
referenceIds:
  - ref-d13-d15-nasem-2024-digital-twins
  - ref-d13-d15-corral-acero-2020-digital-twin
  - ref-d13-d15-katsoulakis-2024-dt-scoping
  - ref-d13-d15-kovatchev-2009-in-silico
  - ref-d13-d15-brown-2019-closed-loop
  - ref-d13-d15-asme-vv40
reviewStatus: ai-drafted-unreviewed
---
## Overview

A patient digital twin is a model of one person's physiology or disease that is fitted to that person's data, kept current as new data arrive, and used to ask "what will happen if…?" before acting on the real patient. It is the most ambitious and the most over-claimed form of [healthcare digital twin](/domains/healthcare-digital-twins). It helps to sort claims into three tiers: (1) established, narrowly scoped personalised models in clinical use; (2) research prototypes with early clinical evaluation; and (3) conceptual visions of comprehensive whole-person twins, which do not currently exist.

## Plain-language explanation

Doctors usually choose treatments based on what worked on average for other people. A patient digital twin aims to do better by building a computer model of you, tuned with your own scans, blood tests and sensor readings, so that treatments could be tried on the model first. Some simple versions are real today: an insulin pump that predicts where your blood sugar is heading and adjusts itself is using a small model of your body. But a full "virtual you" that could predict how any illness or drug would affect you is not something medicine can build yet, because much of human biology cannot be measured or is not understood well enough.

## How it works

1. **Choose a model structure** matched to the clinical question: a compartmental glucose–insulin model, a pharmacokinetic model, an anatomically detailed [organ model](/domains/healthcare-digital-twins/organ-simulation), a tumour growth model, or a statistical trajectory model.
2. **Personalise** by estimating parameters from the individual's imaging, laboratory, genomic or sensor data, often with [Bayesian methods](/technologies/bayesian-modeling) that start from population priors.
3. **Predict** outcomes under candidate interventions (counterfactual prediction), with [uncertainty](/technologies/uncertainty-quantification).
4. **Update** as observations arrive (data assimilation), and compare predictions with what happened.
5. **Feed back** to decisions, by a clinician or by an automatic controller.

The US National Academies definition stresses the last two steps: dynamic updating and bidirectional interaction separate a twin from a static personalised model [[ref-d13-d15-nasem-2024-digital-twins]]. Mechanistic and statistical models are complementary: mechanistic models supply structure where data are sparse, statistical models capture patterns that the mechanisms omit [[ref-d13-d15-corral-acero-2020-digital-twin]].

## Workflow and stakeholders

Where personalised models are in use, they are embedded in existing workflows. In diabetes, the patient and endocrinology team interact with an automated insulin delivery system day to day. In model-informed precision dosing, a clinical [pharmacist](/stakeholders/pharmacists) enters drug levels into dosing software and recommends an adjustment to the [physician](/stakeholders/physicians). For image-based twins, imaging data pass to an analysis service and a report returns. Researchers at [academic medical centers](/stakeholders/academic-medical-centers) run prospective studies of newer twins, and [patients](/stakeholders/patients-and-caregivers) must consent to the data use involved.

## Data, algorithms and AI

**Tier 1: established.** Automated insulin delivery uses [continuous glucose monitoring](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring) data in a control algorithm, in some systems model predictive control, and has randomised trial evidence of improved time in target glucose range [[ref-d13-d15-brown-2019-closed-loop]]. A simulator of virtual people with type 1 diabetes was accepted by the FDA as a substitute for animal trials in preclinical testing of such algorithms [[ref-d13-d15-kovatchev-2009-in-silico]]. Bayesian dosing of narrow-therapeutic-index drugs and radiotherapy treatment planning, which simulates dose deposition in a patient's own anatomy, are long-standing practice, although seldom marketed as "twins". Image-derived coronary flow simulation has regulatory authorisation.

**Tier 2: research prototypes.** Cardiac electrophysiology twins to guide ablation, oncology twins that forecast tumour response for adaptive therapy, and machine-learned "twins" that forecast a trial participant's likely control-arm outcome (related to [synthetic control arms](/domains/clinical-trials-and-research-intelligence/synthetic-control-arms)) have early prospective data. Results are promising in places but come from small or single-centre studies.

**Tier 3: conceptual.** Whole-body, multiscale twins integrating [genomics](/domains/genomics-and-precision-medicine), [multi-omics](/domains/multi-omics-and-computational-biology), physiology and behaviour are a long-term research agenda. A scoping review concluded that digital twins for health remain at an early stage [[ref-d13-d15-katsoulakis-2024-dt-scoping]].

Large language models and generative models are sometimes described as patient twins when they generate synthetic trajectories. These are statistical forecasts; without mechanistic grounding or causal validation, their counterfactual predictions should be treated as hypotheses.

## Standards and infrastructure

Inputs arrive as [DICOM](/standards/dicom) images and [HL7 FHIR](/standards/hl7-fhir) resources from the [longitudinal patient record](/domains/electronic-health-records/longitudinal-patient-records). No standard yet defines how a patient twin, its parameters and its provenance are stored or exchanged. Compute ranges from an embedded microcontroller in a pump to [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) for three-dimensional models.

## Regulation, privacy and risk

Patient-specific predictive software for diagnosis or treatment is generally regulated as a medical device ([SaMD](/regulations/samd)). Credibility frameworks such as ASME V&V 40 tie the evidence required to the context of use and the consequence of error [[ref-d13-d15-asme-vv40]]. Twins that learn continuously raise the question of how to validate a model that keeps changing; [predetermined change control plans](/regulations/fda-pccp) are one regulatory mechanism for planned updates. A twin concentrates sensitive data about one person and may be re-identifying; consent, ownership and secondary use are unresolved governance questions.

## Limitations and challenges

- Individual-level counterfactuals cannot be directly verified: a patient receives only one treatment at a time.
- Sparse, noisy clinical data leave many parameters non-identifiable.
- Models validated in one population may fail in another, raising equity concerns if development data under-represent some groups.
- Automation bias: clinicians may over-trust a confident visualisation.
- Maintaining a twin over years as the patient ages and devices change is an unsolved operational problem.

## Economics and adoption

Adoption has followed clear, reimbursable use cases with a measurable decision (a dose, an insulin rate, whether to proceed to an invasive test). Broad twins lack a payment model, and their development costs are high. Representative organisations include [Tandem Diabetes Care](/companies/tandem-diabetes-care), [Insulet](/companies/insulet) and [Medtronic](/companies/medtronic) for closed-loop insulin, and [HeartFlow](/companies/heartflow) for image-derived simulation.

## Research directions

Priorities include methods for validating continually updated models, identifiability-aware model design, fusion of mechanistic models with machine learning ([scientific machine learning](/technologies/scientific-machine-learning)), prospective trials comparing twin-guided with standard care, and governance frameworks for patient control of their models.

## Practical example

Hypothetical example: A research group at the fictional Harlow University builds a glucose–insulin model for a synthetic volunteer, "Participant 12", from two weeks of sensor data. The model predicts overnight glucose within a stated interval on most nights but fails after unusual exercise. The team reports both the accuracy and the failure cases, and classifies the system as a research prototype, not a clinical tool.
