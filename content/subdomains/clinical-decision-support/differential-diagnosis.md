---
id: d07-s1
summary: Differential diagnosis support helps clinicians generate, rank and test a list of candidate explanations for a patient's presentation, without replacing the clinician's own diagnostic reasoning.
technologyIds: [tech-bayesian-modeling, tech-knowledge-graphs, tech-large-language-models, tech-semantic-reasoning, tech-uncertainty-quantification]
relatedSubdomainIds: [d07-s4, d07-s5, d06-s5, d10-s4, d19-s2, d02-s3]
keyTerms:
  - term: Differential diagnosis
    definition: The ordered list of conditions that could plausibly explain a patient's symptoms, signs and test results, refined as new information arrives.
  - term: Pre-test probability
    definition: The estimated probability that a patient has a condition before a particular test result is known, based on prevalence and clinical findings.
  - term: Likelihood ratio
    definition: The ratio of how often a finding occurs in people with a condition to how often it occurs in people without it; it converts pre-test odds into post-test odds.
  - term: Premature closure
    definition: A cognitive error in which a clinician accepts a diagnosis before it has been adequately verified and stops considering alternatives.
  - term: Diagnostic error
    definition: A failure to establish an accurate and timely explanation of a patient's health problem or to communicate that explanation to the patient.
referenceIds:
  - ref-d07-d09-nasem-2015-improving-diagnosis
  - ref-d07-d09-singh-2014-diagnostic-errors
  - ref-d07-d09-shortliffe-2018-cds-ai
  - ref-d07-d09-fda-cds-guidance
reviewStatus: ai-drafted-unreviewed
---
## Overview

Diagnosis is an iterative process of gathering information, forming hypotheses and testing them. A differential diagnosis is the working list of hypotheses. Decision support for this task aims to widen the list when something has been overlooked, order it by probability and severity, and suggest the findings or tests that would best discriminate between candidates. The US National Academies defined diagnostic error as the failure to establish an accurate and timely explanation of the patient's health problem or to communicate it to the patient, and concluded that most people will experience at least one in their lifetime [[ref-d07-d09-nasem-2015-improving-diagnosis]]. One estimate from 2014 put outpatient diagnostic errors at about 5% of US adults per year [[ref-d07-d09-singh-2014-diagnostic-errors]].

## Plain-language explanation

When someone arrives with chest pain, the cause could be a strained muscle, acid reflux, a blood clot in the lung or a heart attack. A clinician keeps several possibilities open and narrows them down with questions, examination and tests. A differential diagnosis tool is like a well-read colleague who says, "Have you also considered this?" It does not announce the answer; it offers possibilities and the reasons for them.

## How it works

Three generations of approach coexist:

- **Knowledge-based generators** hold curated disease–finding relationships. The clinician enters findings; the system scores each disease by how well the findings match and how common it is.
- **Probabilistic systems** apply Bayes' theorem: starting from a [pre-test probability](/glossary), each finding multiplies the odds by its likelihood ratio. [Bayesian networks](/technologies/bayesian-modeling) relax the unrealistic assumption that findings are independent.
- **Language-model systems** read free-text histories and produce a ranked list with explanations. They are flexible but may generate plausible-sounding yet unsupported reasoning, so grounding in retrieved sources is important.

A well-designed tool also flags "cannot-miss" conditions that are unlikely but dangerous, because ranking purely by probability would bury them.

## Workflow and stakeholders

Use is typically clinician-initiated: a [physician](/stakeholders/physicians) facing an atypical case opens the tool from the chart, reviews the list and decides which tests to order. In [emergency triage](/domains/emergency-and-critical-care-technology/emergency-triage) and consumer [symptom assessment](/domains/virtual-healthcare/symptom-assessment) the same engines are used with different thresholds and far less information. Rare-disease services combine phenotype matching with [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation).

## Data, algorithms and AI

Inputs are symptoms, signs, laboratory and imaging results, ideally coded with [SNOMED CT](/standards/snomed-ct) or, for rare disease, the Human Phenotype Ontology. [Disease knowledge graphs](/domains/biomedical-knowledge-engineering/disease-knowledge-graphs) link phenotypes, diseases and genes and support similarity ranking. [Multimodal diagnostics](/domains/medical-diagnostics/multimodal-diagnostics) add images and signals. Evaluation usually asks whether the correct diagnosis appears in the top few suggestions on a set of cases; performance on published case vignettes tends to overstate performance on real, messy, incomplete records.

## Standards and infrastructure

Tools are embedded through [SMART on FHIR](/standards/smart-on-fhir) apps that read Condition, Observation and MedicationRequest resources from the [EHR](/domains/electronic-health-records). Disease identifiers from Mondo and phenotype terms from HPO allow knowledge bases to be shared.

## Regulation, privacy and risk

In the US, a tool that lists possibilities for a clinician and shows its reasoning may meet the non-device criteria in FDA's [CDS guidance](/regulations/fda-cds-guidance), whereas software that analyzes an image or signal, or that a clinician cannot independently review, does not [[ref-d07-d09-fda-cds-guidance]]. Patient-facing symptom tools are assessed differently. The main clinical risks are anchoring on a wrong suggestion and over-testing prompted by long lists.

## Limitations and challenges

Diagnostic tools depend on what has been entered; subtle examination findings and context are often missing. Evidence that they reduce diagnostic error in routine practice is limited, and adoption has historically been low because data entry is slow and the list is rarely surprising in common cases [[ref-d07-d09-shortliffe-2018-cds-ai]].

## Research directions

Current work focuses on calibrated confidence, automatic extraction of findings from notes, prospective trials measuring time-to-correct-diagnosis, and designs that prompt reflection rather than supply an answer.

## Practical example

Hypothetical example: A synthetic 34-year-old patient presents to a fictional clinic with fatigue, joint pain and a facial rash. The clinician's initial impression is a viral illness. A differential tool, given the coded findings, lists viral syndrome first but also highlights an autoimmune condition, citing the combination of rash and joint symptoms. The clinician orders an additional antibody test, which later guides referral. The tool widened the differential; the clinician chose the test and interpreted the result.
