---
id: d25-s4
summary: Pharmacovigilance is the science and regulated practice of detecting, assessing, understanding and preventing adverse effects of medicines after they reach the market, using spontaneous reports and large healthcare databases.
technologyIds: [tech-natural-language-processing, tech-bayesian-modeling, tech-causal-inference, tech-anomaly-detection, tech-knowledge-graphs]
relatedSubdomainIds: [d25-s5, d05-s4, d01-s5, d07-s3, d30-s5, d30-s2, d18-s1, d19-s5, d02-s2]
keyTerms:
  - term: Individual case safety report (ICSR)
    definition: A structured report of one suspected adverse reaction in one patient, containing at minimum an identifiable patient, reporter, suspect product and adverse event.
  - term: Safety signal
    definition: Information from one or more sources suggesting a new potentially causal association, or a new aspect of a known association, between a medicine and an event that warrants verification.
  - term: Disproportionality analysis
    definition: A statistical screen that asks whether a drug–event pair is reported more often than expected relative to all other drugs and events in the same database.
  - term: MedDRA
    definition: The Medical Dictionary for Regulatory Activities, a licensed hierarchical terminology used internationally to code adverse events in regulatory safety reports.
  - term: Active surveillance
    definition: Systematic querying of pre-existing healthcare data such as claims and EHRs to estimate adverse event rates in exposed populations, rather than waiting for voluntary reports.
referenceIds: [ref-d25-d27-openfda-faers, ref-d25-d27-fda-sentinel, ref-d25-d27-who-umc-vigibase, ref-d25-d27-ich-guidelines]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Pre-approval trials enrol a few thousand selected patients for limited periods, so they cannot reliably reveal reactions that are rare, delayed, or specific to groups excluded from trials (pregnancy, frailty, multiple co-medications). Pharmacovigilance fills that gap across the product's lifetime. It combines passive collection of spontaneous reports with active analysis of [real-world data](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) and feeds regulatory actions such as label changes, risk-management programmes, restrictions or withdrawal.

## Plain-language explanation

When a new medicine is approved, we know its common side effects but not the rare ones. After launch, doctors, pharmacists, patients and companies send in reports whenever they suspect a medicine caused harm. Analysts look for patterns: is one problem turning up with one drug more than you would expect? A pattern is a clue, not proof, so it is then checked using stronger studies before warnings are changed.

## How it works

1. **Case intake.** Reports arrive from clinicians, patients, literature and company programmes. Manufacturers must forward qualifying cases to regulators within fixed timelines.
2. **Case processing.** Each case is de-duplicated, coded (events in MedDRA, products against drug dictionaries), assessed for seriousness and expectedness, and transmitted as an ICSR in the ICH E2B format [[ref-d25-d27-ich-guidelines]].
3. **Signal detection.** Pooled databases such as the US FDA Adverse Event Reporting System (FAERS) [[ref-d25-d27-openfda-faers]], the EU's EudraVigilance and the WHO's VigiBase [[ref-d25-d27-who-umc-vigibase]] are screened with disproportionality statistics. For a 2×2 table of reports:

```
                 event of interest   all other events
drug of interest        a                  b
all other drugs         c                  d

PRR (proportional reporting ratio) = [a / (a + b)] / [c / (c + d)]
ROR (reporting odds ratio)         = (a × d) / (b × c)
```

Bayesian shrinkage variants stabilize estimates when counts are small.
4. **Signal evaluation.** Clinical review of case series, biological plausibility and, where possible, epidemiological studies with a defined exposed population.
5. **Risk management and communication.** Label updates, safety communications, and in the US Risk Evaluation and Mitigation Strategies.

## Workflow and stakeholders

[Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and their [contract research organizations](/stakeholders/contract-research-organizations) process most cases. The [FDA](/stakeholders/fda), the [European Medicines Agency](/stakeholders/european-medicines-agency) and other authorities run national systems; the [WHO](/stakeholders/world-health-organization) programme pools reports internationally. [Physicians](/stakeholders/physicians), [pharmacists](/stakeholders/pharmacists) and [patients](/stakeholders/patients-and-caregivers) are the reporters on whom the system depends.

## Data, algorithms and AI

Spontaneous reports have numerators without denominators. Active systems address this: the FDA Sentinel System runs standardized analyses across a distributed network of data partners who keep their data locally in a common data model and return only results [[ref-d25-d27-fda-sentinel]], an approach related to [federated analysis](/domains/healthcare-cloud-and-computing/federated-learning) and to the [OMOP common data model](/standards/omop-cdm) used by the OHDSI community. Designs such as self-controlled case series and new-user cohort comparisons apply [causal inference](/technologies/causal-inference). [Bayesian modeling](/technologies/bayesian-modeling) underlies shrinkage-based signal scores. [Natural language processing](/technologies/natural-language-processing) supports intake triage, literature screening, duplicate detection and extraction from narratives; [knowledge graphs](/technologies/knowledge-graphs) link drugs, targets and events to judge plausibility. Automated case processing is an area of active adoption, but regulators expect validated, auditable systems with human oversight.

## Standards and infrastructure

ICH E2B(R3) for ICSR structure, MedDRA for events, and identification-of-medicinal-products standards for substances and products. Validated safety databases keep audit trails. [openFDA](/data-sources) exposes FAERS through a public API.

## Regulation, privacy and risk

Reporting obligations are legal requirements for marketing authorization holders (in the US under FDA regulations; in the EU under good pharmacovigilance practices). Reports contain health data and are exchanged with patient identities minimized; the [GDPR](/regulations/gdpr) and [HIPAA](/regulations/hipaa-privacy-rule) shape what can be shared.

## Limitations and challenges

Under-reporting, stimulated reporting after publicity, duplicates, missing data and confounding by indication all distort spontaneous data. Disproportionality does not measure risk and cannot establish causation. Signal volume can overwhelm reviewers.

## Economics and adoption

Case processing is labour-intensive and often outsourced; automation is pursued chiefly to control cost per case while meeting timelines.

## Research directions

Linking [pharmacogenomic](/domains/genomics-and-precision-medicine/pharmacogenomics) data to explain idiosyncratic reactions, near-real-time vaccine and drug safety monitoring, and rigorous benchmarking of language models for case extraction.

## Practical example

Hypothetical example: analysts at a fictional regulator see that reports of a specific liver injury term with a synthetic drug "Examplavir" have a PRR of 4 with 30 cases. Clinical review finds consistent timing after starting therapy. A cohort analysis in a distributed claims network then estimates the incidence in new users against a comparator, and the label is updated with monitoring advice.
