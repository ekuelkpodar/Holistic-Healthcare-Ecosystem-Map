---
id: d01-s5
summary: Computational prediction of how a candidate molecule will behave in a living body — absorption, distribution, metabolism, excretion, organ toxicity and therapeutic effect — and the reasons safety predictions are more tractable than efficacy predictions.
technologyIds:
  - tech-machine-learning
  - tech-deep-learning
  - tech-uncertainty-quantification
  - tech-bayesian-modeling
  - tech-scientific-machine-learning
  - tech-cheminformatics
relatedSubdomainIds:
  - d01-s1
  - d01-s3
  - d02-s2
  - d05-s2
  - d15-s2
  - d25-s4
keyTerms:
  - term: hERG liability
    definition: The tendency of a compound to block the hERG potassium channel in cardiac cells, which can prolong the QT interval and cause dangerous arrhythmias, making it a standard early safety screen.
  - term: Physiologically based pharmacokinetic model
    definition: A mechanistic simulation that represents the body as connected tissue compartments with measured blood flows and volumes to predict drug concentration over time in each tissue.
  - term: Therapeutic index
    definition: The ratio between the exposure that produces toxicity and the exposure that produces the desired effect, expressing how much margin for error a drug allows.
  - term: Applicability domain
    definition: The region of chemical space in which a predictive model's training data support its predictions; molecules outside it receive outputs that should not be trusted.
  - term: In vitro to in vivo extrapolation
    definition: The use of measured cell-based or enzyme-based parameters, such as intrinsic clearance, to infer whole-body pharmacokinetic behaviour through mechanistic scaling.
referenceIds:
  - ref-d01-d03-tox21-program
  - ref-d01-d03-lipinski-2001-rule-of-five
  - ref-d01-d03-wong-2019-trial-success
  - ref-d01-d03-chembl-home
reviewStatus: ai-drafted-unreviewed
---
## Overview

Toxicity and efficacy prediction covers the models that estimate what a molecule will do to a body and for a body. The two halves are asymmetric. Many safety and pharmacokinetic endpoints are mechanistically local, measurable in standard assays and therefore learnable: metabolic stability, permeability, plasma protein binding, cardiac ion-channel blockade, mutagenicity. Clinical efficacy is not: it depends on target validity, disease heterogeneity, dosing and patient-level factors, which is why insufficient efficacy remains a leading cause of late-stage failure [[ref-d01-d03-wong-2019-trial-success]].

## Plain-language explanation

A drug has to survive a journey. It must dissolve, cross the gut wall, escape destruction by the liver, travel in the blood, reach the right tissue at a useful concentration, and avoid interfering with things it should leave alone — especially the heart's electrical rhythm and the liver's chemistry. Computer models estimate each leg of that journey from the molecule's structure, because measuring every leg experimentally for every candidate is impossible. These models are good at spotting molecules that clearly will not survive the journey, moderate at ranking those that might, and poor at predicting whether patients will actually get better.

## How it works

**Property prediction.** Supervised models map molecular representations to measured endpoints: aqueous solubility, lipophilicity, passive permeability, cytochrome P450 inhibition and metabolic turnover, transporter interaction, plasma protein binding. Early physicochemical heuristics for oral drug-likeness [[ref-d01-d03-lipinski-2001-rule-of-five]] remain useful coarse filters; learned models refine them with target-specific data drawn in part from curated bioactivity resources [[ref-d01-d03-chembl-home]].

**Toxicity prediction.** Structural alerts flag reactive or known-problematic substructures. Classifiers trained on standardised in vitro panels — such as the public Tox21 screening datasets covering nuclear receptor and stress response pathways [[ref-d01-d03-tox21-program]] — predict assay outcomes. Specific high-consequence endpoints get dedicated models: hERG blockade, hepatotoxicity signals, mutagenicity in bacterial reverse-mutation assays, phototoxicity.

**Mechanistic simulation.** Physiologically based pharmacokinetic models combine in vitro measurements with physiological parameters to simulate concentration-time curves in plasma and tissues, enabling first-in-human dose projection and drug-interaction forecasting. Quantitative systems pharmacology models extend this to pathway-level response, linking to [organ simulation](/domains/healthcare-digital-twins/organ-simulation) and [mechanistic biological simulations](/domains/systems-biology-and-network-medicine/mechanistic-biological-simulations).

**Efficacy inference.** Rather than predicting clinical benefit directly, teams predict intermediate quantities — target occupancy at an achievable dose, biomarker movement, exposure-response relationships — and treat clinical benefit as something to be tested, not computed.

## Workflow and stakeholders

Predictions gate progression at each decision point of the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle): compound selection, candidate nomination and investigational-application-enabling toxicology. [Contract research organizations](/stakeholders/contract-research-organizations) perform the confirmatory in vitro and animal studies; safety pharmacologists and toxicologists interpret discrepancies; regulators review the resulting nonclinical package. Post-approval, the same endpoints reappear as signals in [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance).

## Data, algorithms and AI

Training data are heterogeneous: different laboratories, protocols, readouts and censoring conventions, with heavy publication bias toward actives. Gradient-boosted trees on fingerprints remain strong baselines; graph neural networks and pretrained chemical encoders help on larger endpoints; multi-task learning shares signal across correlated assays. Conformal prediction and ensemble variance provide calibrated uncertainty, and applicability-domain checks are essential because the practical question is usually "can this model speak about this molecule at all?" See [uncertainty quantification](/technologies/uncertainty-quantification) and [scientific machine learning](/technologies/scientific-machine-learning).

## Standards and infrastructure

Nonclinical safety expectations follow international guidance from the ICH framework, and study conduct follows good laboratory practice where required; submission datasets use [CDISC](/standards/cdisc) standards for nonclinical and clinical data. Infrastructure needs a canonical assay data warehouse with protocol metadata, versioned model registries, and audit trails linking each go/no-go decision to the model version and data snapshot that informed it.

## Regulation, privacy and risk

Computational predictions are generally used to prioritise and to design studies rather than to replace them; required nonclinical testing before human exposure is set out under [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements), with international alignment through ICH. Regulatory interest in reducing animal testing is active in several jurisdictions, but accepted alternatives are endpoint-specific, so claims that in silico methods substitute for toxicology studies should be treated as jurisdiction- and context-dependent as of 2026. Patient data are not usually involved until clinical stages.

## Limitations and challenges

Models interpolate within the chemistry they have seen; novel scaffolds, new modalities and unusual physicochemical ranges fall outside the applicability domain. Idiosyncratic human toxicities — rare immune-mediated liver injury, for instance — have no reliable predictor and little training signal. Animal findings translate imperfectly to humans in both directions. Benchmark leakage from analogue series inflates reported accuracy. And a model that is well calibrated on average can still be badly wrong for the single molecule a programme cares about.

## Economics and adoption

ADMET prediction is the most routinely deployed machine learning in discovery because its cost saving is immediate and its risk is bounded: a wrong prediction loses a compound, not a patient. Value is realised as fewer assay plates and fewer late surprises. Avoiding a single late-stage safety failure dominates the entire computational budget of a programme, which is why organisations invest in internal assay data quality over model novelty.

## Research directions

Open problems include human-relevant toxicity prediction from organ-on-chip and multi-omics readouts (see [multi-omics and computational biology](/domains/multi-omics-and-computational-biology)), clinical-exposure-aware safety margins, transferable models for new modalities, rigorous prospective benchmarks, and causal exposure-response modelling to support dose selection.

## Practical example

Hypothetical example: a lead against the invented target "KNX-7" is predicted to have moderate hERG affinity and high metabolic turnover. An invented microsomal assay confirms rapid clearance; a fabricated patch-clamp measurement puts the hERG margin at roughly 20-fold over the projected efficacious exposure. A physiologically based model using these invented parameters projects sub-therapeutic oral exposure, so the team redesigns toward reduced lipophilicity — accepting a potency loss in exchange for exposure. All values are invented for illustration.
