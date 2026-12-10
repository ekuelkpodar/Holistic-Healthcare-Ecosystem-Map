---
id: d05-s4
summary: Real-world evidence analytics derives clinical evidence about the use, benefits and risks of medical products from data generated in routine care, using study designs and causal methods that address confounding and data-quality limitations.
technologyIds: [tech-causal-inference, tech-survival-analysis, tech-machine-learning, tech-natural-language-processing, tech-federated-learning, tech-privacy-preserving-computation]
relatedSubdomainIds: [d05-s2, d05-s3, d18-s1, d18-s3, d25-s4, d16-s5, d26-s5, d24-s5]
keyTerms:
  - term: Real-world data
    definition: Data relating to patient health status or the delivery of health care that are routinely collected from sources such as electronic health records, claims, registries and digital health technologies.
  - term: Real-world evidence
    definition: Clinical evidence about the usage and potential benefits or risks of a medical product derived from the analysis of real-world data.
  - term: Target trial emulation
    definition: Designing an observational analysis by first specifying the protocol of the randomized trial one would ideally run and then emulating each of its components with observational data.
  - term: Confounding by indication
    definition: Bias that occurs when the clinical reasons for prescribing a treatment are themselves related to the outcome, making treated and untreated patients non-comparable.
  - term: Immortal time bias
    definition: A bias created when follow-up time during which the outcome could not have occurred by design is wrongly credited to the treated group, making treatment appear protective.
referenceIds: [ref-d04-d06-sherman-2016-rwe, ref-d04-d06-fda-rwe, ref-d04-d06-hernan-2016-target-trial, ref-d04-d06-ohdsi]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Randomized trials answer narrow questions in selected populations. Routine care generates far more data — records, insurance claims, registries, pharmacy dispensing, device and wearable streams — about broader populations over longer periods. Real-world evidence (RWE) is what results when such real-world data (RWD) are analysed with appropriate design to answer a clinical question [[ref-d04-d06-sherman-2016-rwe]]. In the US the 21st Century Cures Act directed the FDA to develop a programme for evaluating RWE in certain regulatory decisions, and the agency maintains a framework and guidance series [[ref-d04-d06-fda-rwe]].

## Plain-language explanation

Every clinic visit, prescription and insurance bill leaves a data trail. Looking across millions of these trails can show how treatments perform in everyday life: in older patients, over many years, alongside other illnesses. The catch is that in everyday life doctors choose treatments for reasons — sicker patients may get the stronger drug — so a simple comparison can be badly misleading. Real-world evidence methods are the techniques for making such comparisons as fair as the data allow, and for being honest about what remains uncertain.

## How it works

1. **Ask a causal question precisely** and write the protocol of the hypothetical "target trial": eligibility, treatment strategies, assignment, time zero, outcomes, follow-up and analysis [[ref-d04-d06-hernan-2016-target-trial]].
2. **Assess data fitness**: are exposure, outcome and key confounders captured reliably and completely in this source?
3. **Design to avoid avoidable bias**: compare new users of one drug with new users of an active alternative; align eligibility, treatment start and follow-up start to prevent immortal time bias.
4. **Adjust for confounding** with propensity scores, weighting, or outcome models; time-varying confounding needs specialised methods ([causal inference](/technologies/causal-inference)).
5. **Probe robustness**: negative-control outcomes, quantitative bias analysis, alternative definitions, replication in other databases.
6. **Report transparently**, ideally with a pre-registered protocol and shared code.

## Workflow and stakeholders

[Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use RWE for safety surveillance, label expansions, natural-history studies and reimbursement dossiers. The [FDA](/stakeholders/fda) and [European Medicines Agency](/stakeholders/european-medicines-agency) run and review RWE studies, particularly for [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance). [Commercial insurers](/stakeholders/commercial-insurers) and [government insurance programs](/stakeholders/government-insurance-programs) use it for coverage decisions; [academic research institutions](/stakeholders/academic-research-institutions) develop methods. Registry examples of RWD organisations include [Flatiron Health](/companies/flatiron-health), [TriNetX](/companies/trinetx), [Truveta](/companies/truveta), [Komodo Health](/companies/komodo-health), [HealthVerity](/companies/healthverity) and [IQVIA](/companies/iqvia) (not endorsements).

## Data, algorithms and AI

Claims capture billed diagnoses, procedures and dispensed drugs across providers but lack clinical detail; health records hold laboratory values and notes but are fragmented across institutions. Linking sources requires [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution) or privacy-preserving tokenisation. [Natural language processing](/technologies/natural-language-processing) extracts outcomes from notes; [machine learning](/technologies/machine-learning) assists phenotyping and high-dimensional confounder selection. Prediction accuracy is not causal validity: a model that predicts who does well says nothing by itself about what treatment caused.

## Standards and infrastructure

The [OMOP Common Data Model](/standards/omop-cdm) standardises structure and vocabulary so the same analysis code runs across databases; the OHDSI community maintains open tools and conducts network studies in which analyses travel to the data rather than the reverse [[ref-d04-d06-ohdsi]]. Source data arrive via [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines) into [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses) coded in [ICD-10-CM](/standards/icd-10-cm), [RxNorm](/standards/rxnorm), [LOINC](/standards/loinc) and [SNOMED CT](/standards/snomed-ct).

## Regulation, privacy and risk

US-specific: the [21st Century Cures Act](/regulations/21st-century-cures-act) underlies the FDA RWE programme; the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) governs de-identification and research use. In the EU, [GDPR](/regulations/gdpr) and the [European Health Data Space](/regulations/ehds) shape secondary use. Regulatory acceptance depends on the question, the data's relevance and reliability, and the design; RWE has been used most routinely for safety and less often as primary evidence of effectiveness.

## Limitations and challenges

- **Residual and unmeasured confounding** cannot be excluded without randomization.
- **Misclassification**: billing codes are proxies for clinical truth.
- **Missingness is informative**: tests are ordered for a reason.
- **Selection**: data reflect who has access to care and insurance.
- **Analytic flexibility** permits many defensible analyses with different answers, so pre-specification matters.

## Research directions

Benchmarking observational analyses against randomized trials of the same question, pragmatic randomized trials embedded in routine data collection, [federated](/domains/healthcare-cloud-and-computing/federated-learning) analytics, and auditable use of language models for data curation are active areas.

## Practical example

Hypothetical example: A synthetic analysis asks whether invented drug A or drug B leads to fewer hospitalisations in adults over 75, a group under-represented in the original trials. Using a fictional claims-plus-records database, analysts emulate a target trial: new users of either drug, follow-up from first dispensing, propensity-score weighting on 80 covariates. A negative-control outcome (ingrown toenail) shows no difference, as expected. The estimated hazard ratio modestly favours drug A, reported with a bias analysis and the caveat that frailty was only partly measured.
