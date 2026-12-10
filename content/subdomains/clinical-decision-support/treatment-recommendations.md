---
id: d07-s2
summary: Treatment recommendation support presents evidence-based therapeutic options, order sets and pathway steps matched to a patient's characteristics, leaving the choice to the clinician and patient.
technologyIds: [tech-causal-inference, tech-reinforcement-learning, tech-machine-learning, tech-retrieval-augmented-generation, tech-knowledge-graphs]
relatedSubdomainIds: [d07-s3, d07-s5, d02-s4, d09-s1, d16-s3, d05-s4]
keyTerms:
  - term: Order set
    definition: A predefined group of related orders for a condition or procedure that a clinician can review, adjust and sign together, encoding local best practice.
  - term: Clinical pathway
    definition: A structured, time-ordered plan of care for a defined patient group that translates guideline recommendations into local steps and responsibilities.
  - term: Heterogeneity of treatment effect
    definition: Variation in how much benefit or harm a treatment produces across patients with different characteristics, which average trial results can conceal.
  - term: Shared decision-making
    definition: A process in which clinician and patient jointly choose among reasonable options using the best evidence and the patient's own values and preferences.
  - term: Confounding by indication
    definition: Bias in observational treatment comparisons that arises because the reasons a clinician chose a treatment also influence the outcome.
referenceIds:
  - ref-d07-d09-sackett-1996-ebm
  - ref-d07-d09-guyatt-2008-grade
  - ref-d07-d09-kawamoto-2005-cds-features
  - ref-d07-d09-fda-cds-guidance
  - ref-d07-d09-hl7-cds-hooks
reviewStatus: ai-drafted-unreviewed
---
## Overview

Once a diagnosis is reasonably established, the question becomes what to do. Treatment decision support brings the relevant options, their supporting evidence and patient-specific cautions to the point of ordering. It is the most direct expression of evidence-based medicine in software, and the original definition of that term applies: best external evidence is integrated with individual clinical expertise and the patient's choices, not substituted for them [[ref-d07-d09-sackett-1996-ebm]].

## Plain-language explanation

For many conditions there is a recommended first treatment, a set of alternatives, and reasons one might suit a particular person better. Treatment support works like a carefully prepared checklist that appears when the clinician is writing orders: here is what guidelines suggest for this situation, here is what to check first, and here is why. The clinician and patient still decide together.

## How it works

The most common mechanism is the **order set**: opening "community-acquired pneumonia admission" presents pre-selected, editable orders. **Pathways** extend this across time, and **rule-based prompts** fire when a guideline-indicated therapy is absent, for example a missing preventive medication at discharge. Recommendations are usually tagged with the strength of the recommendation and the certainty of evidence, following schemes such as GRADE [[ref-d07-d09-guyatt-2008-grade]]. Systems that deliver an actionable recommendation automatically inside the workflow change practice more reliably than those offering only an assessment [[ref-d07-d09-kawamoto-2005-cds-features]].

More advanced systems attempt individualized ranking. In oncology, molecular findings are matched to therapies and trials (see [personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection) and [oncology AI](/domains/specialty-medicine/oncology-ai)). In dosing, pharmacokinetic models propose a regimen from weight, kidney function and drug levels.

## Workflow and stakeholders

Content is owned by specialty committees and pharmacy and therapeutics committees within [hospitals](/stakeholders/hospitals); informatics teams build it into [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry). [Physicians](/stakeholders/physicians) and advanced practitioners use it, [pharmacists](/stakeholders/pharmacists) verify the resulting orders, and payers' coverage rules influence which options are practical, linking treatment CDS to [prior authorization](/domains/health-insurance-technology/prior-authorization).

## Data, algorithms and AI

Predicting an outcome is not the same as recommending an action. A model trained on observational records learns what happened to patients who were treated a certain way, and those patients were chosen for reasons that also affect outcomes. Estimating what would happen under a different treatment requires [causal inference](/technologies/causal-inference) methods and explicit assumptions, or randomized evidence. [Reinforcement learning](/technologies/reinforcement-learning) for sequential treatment policies remains a research topic for the same reason: policies learned offline cannot be safely evaluated without strong assumptions. [Retrieval-augmented generation](/technologies/retrieval-augmented-generation) is used to surface guideline passages and trial summaries, and [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) to show outcomes in similar patients.

## Standards and infrastructure

CDS Hooks defines workflow events such as order selection and order signing at which an external service can return suggestion cards that the clinician accepts with one action [[ref-d07-d09-hl7-cds-hooks]]. Suggested orders are expressed as [FHIR](/standards/hl7-fhir) MedicationRequest or ServiceRequest resources coded with [RxNorm](/standards/rxnorm) and [LOINC](/standards/loinc).

## Regulation, privacy and risk

Under the US FDA [CDS guidance](/regulations/fda-cds-guidance), software that offers a clinician options with a reviewable basis is treated differently from software that issues a specific directive the clinician is expected to follow, particularly in time-critical situations [[ref-d07-d09-fda-cds-guidance]]; FDA's interpretation of this boundary has changed between the 2022 and 2026 versions of the guidance, so the current text should be consulted. Closed-loop systems that both decide and deliver therapy, such as automated insulin delivery, are medical devices (see [continuous glucose monitoring](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring)). Default selections in order sets are powerful and therefore risky: an outdated default propagates to every patient.

## Limitations and challenges

Guidelines address single conditions, while many patients have several; recommendations can conflict. Trial populations under-represent older, sicker and more diverse patients. Patient preferences are rarely captured as data. Maintenance is continuous, because every guideline revision invalidates some content.

## Economics and adoption

Order sets are nearly universal in hospital EHRs because they save ordering time as well as standardize care. Individualized recommendation engines are far less widely adopted and are concentrated in oncology and dosing.

## Practical example

Hypothetical example: A physician at a fictional hospital admits a synthetic patient with heart failure. The admission order set pre-selects monitoring, a diuretic with a dose field left blank, and a prompt noting that one guideline-recommended drug class is not on the home medication list, with the guideline citation. The physician declines that drug because of the patient's low blood pressure, documents the reason, and discusses options with the patient before discharge.
