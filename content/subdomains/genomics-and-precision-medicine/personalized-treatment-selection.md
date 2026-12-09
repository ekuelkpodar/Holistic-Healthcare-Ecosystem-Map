---
id: d02-s4
summary: How molecular, clinical and phenotypic information is combined to choose among treatment options for an individual patient — most maturely in precision oncology — and the evidence standards that separate validated biomarkers from plausible hypotheses.
technologyIds:
  - tech-machine-learning
  - tech-causal-inference
  - tech-survival-analysis
  - tech-knowledge-graphs
  - tech-multimodal-ai
  - tech-bayesian-modeling
relatedSubdomainIds:
  - d02-s2
  - d02-s3
  - d09-s1
  - d07-s2
  - d05-s1
  - d05-s4
keyTerms:
  - term: Predictive biomarker
    definition: A measurable characteristic that indicates whether a patient is likely to benefit from a specific treatment, as distinct from a prognostic marker that indicates outcome regardless of treatment.
  - term: Molecular tumour board
    definition: A multidisciplinary meeting in which oncologists, pathologists, geneticists and pharmacists review a tumour's molecular profile to recommend therapy or trial enrolment.
  - term: Tumour-agnostic indication
    definition: An approval allowing a drug to be used based on a molecular alteration regardless of the cancer's tissue of origin, such as for mismatch repair deficiency.
  - term: Treatment effect heterogeneity
    definition: Variation in how much individual patients benefit from the same treatment, which average trial results conceal and which personalised selection attempts to exploit.
  - term: Target trial emulation
    definition: A framework for analysing observational data by explicitly specifying the randomised trial one would have run, to reduce bias when comparing treatment strategies.
referenceIds:
  - ref-d01-d03-li-2017-amp-somatic
  - ref-d01-d03-relling-2011-cpic
  - ref-d01-d03-martin-2019-prs-disparities
  - ref-d01-d03-gdc-home
  - ref-d01-d03-wong-2019-trial-success
reviewStatus: ai-drafted-unreviewed
---
## Overview

Personalised treatment selection is the clinical payoff the rest of [genomics and precision medicine](/domains/genomics-and-precision-medicine) is meant to deliver: using an individual's molecular and clinical profile to choose among available therapies. Its maturity is highly uneven. Where a validated predictive biomarker exists — a tumour alteration matched to a drug, or a pharmacogene matched to a dose — selection is standard practice. Where selection rests on model-predicted benefit without prospective validation, it remains research.

## Plain-language explanation

Clinical trials tell us what happens to patients *on average*. But averages hide variation: in a trial where a drug helps modestly overall, some patients may benefit greatly and others not at all. Personalised selection tries to tell those groups apart in advance.

The clearest success is in cancer. Tumours are driven by specific molecular faults, and some faults have matching drugs. Testing the tumour finds the fault and points to the drug — and sometimes the fault matters more than where the cancer started, so a drug may be approved for the fault rather than the organ. Outside that setting, "personalised" often means a prediction rather than a proven match, and the distinction matters enormously for what a patient should expect.

## How it works

**Biomarker-matched therapy.** A tumour profile is generated, variants are tiered by clinical significance for that tumour type [[ref-d01-d03-li-2017-amp-somatic]], and findings are matched to approved indications, off-label options with evidence, or clinical trials. Matching is a knowledge problem: the rules change as approvals and evidence change, so a curated, versioned knowledge base is required rather than a static table.

**Resistance-aware sequencing of therapies.** At progression, re-profiling can identify an acquired resistance mechanism and redirect treatment, making selection iterative rather than one-time.

**Dose and drug individualisation by pharmacogenomics.** A durable genotype adjusts a prescribing decision at the point of order [[ref-d01-d03-relling-2011-cpic]]; see [pharmacogenomics](/domains/genomics-and-precision-medicine/pharmacogenomics).

**Model-predicted benefit.** Multimodal models combining molecular, imaging, pathology and clinical features estimate individualised treatment effect. This is methodologically harder than prognosis, because predicting *benefit* requires counterfactual reasoning: how this patient would fare under each option. Observational data support such estimates only with careful design, and even well-fit models of outcome can be useless for choosing treatment.

## Workflow and stakeholders

In oncology the pathway is: biopsy or liquid biopsy → molecular profiling → variant interpretation → molecular tumour board → treatment decision or trial referral → monitoring → re-profiling at progression. It involves [academic medical centers](/stakeholders/academic-medical-centers), [specialty clinics](/stakeholders/specialty-clinics), [diagnostic laboratories](/stakeholders/diagnostic-laboratories), [physicians](/stakeholders/physicians), [pharmacists](/stakeholders/pharmacists) and [patients and caregivers](/stakeholders/patients-and-caregivers). Access to matched therapy often depends on payer coverage and on trial availability, connecting to [prior authorization](/domains/health-insurance-technology/prior-authorization) and [patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching).

## Data, algorithms and AI

Inputs include somatic and germline variants, copy number, fusions, mutational signatures, expression, immunohistochemistry, imaging and longitudinal clinical course. Public cancer molecular-clinical resources support method development [[ref-d01-d03-gdc-home]]. Methods include rule-based knowledge matching, [survival analysis](/technologies/survival-analysis) for time-to-event outcomes, causal machine learning for individualised treatment effects under [causal inference](/technologies/causal-inference), and [multimodal AI](/technologies/multimodal-ai) for combining pathology, imaging and molecular data (see [multimodal diagnostics](/domains/medical-diagnostics/multimodal-diagnostics)). Validation must be prospective or at minimum externally replicated, and selection models should be evaluated on decision quality — would following the model have changed outcomes? — rather than on discrimination alone.

## Standards and infrastructure

Structured results flow via [HL7 FHIR](/standards/hl7-fhir) genomics profiles with [LOINC](/standards/loinc) observations, conditions in [SNOMED CT](/standards/snomed-ct) and [ICD-10-CM](/standards/icd-10-cm), and drugs in [RxNorm](/standards/rxnorm); research-scale cohorts are often normalised to the [OMOP CDM](/standards/omop-cdm) for comparative analyses. Practically, the binding constraint is that molecular reports usually arrive as documents, so tumour board workflow and longitudinal analysis depend on re-abstraction rather than on queryable data.

## Regulation, privacy and risk

Companion diagnostics are regulated devices under [FDA medical device oversight](/regulations/fda-medical-device-oversight), European equivalents under [IVDR](/regulations/eu-ivdr), and software that recommends treatment may fall within [Software as a Medical Device](/regulations/samd) or the [FDA clinical decision support guidance](/regulations/fda-cds-guidance) depending on its claims and the clinician's ability to review the basis. Transparency expectations for decision support in certified health IT arise under [ONC HTI-1](/regulations/onc-hti-1), and risk management frameworks such as the [NIST AI Risk Management Framework](/regulations/nist-ai-rmf) and the [EU AI Act](/regulations/eu-ai-act) are increasingly relevant. Patient data engage the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr).

## Limitations and challenges

Matched therapy benefits a minority of profiled patients in many series, because most alterations are not actionable and trials are not always accessible. Tumour heterogeneity means one biopsy may misrepresent the disease. Evidence for off-label matching is often single-arm and small. Model-based selection faces confounding, calibration drift and equity failures when training populations differ from deployment populations [[ref-d01-d03-martin-2019-prs-disparities]]. And the dominant constraint is upstream: there must be an effective therapy to select, which is why therapeutic attrition [[ref-d01-d03-wong-2019-trial-success]] limits what selection can achieve.

## Economics and adoption

Profiling is widely adopted in advanced solid tumours and increasingly reimbursed for defined indications; coverage of broad panels and of off-label matched therapy is more variable. Value arguments rest on avoiding ineffective expensive therapy and on reducing toxicity, but also raise cost through increased testing and use of high-priced targeted agents; see [economics](/economics).

## Research directions

Priorities include pragmatic randomised evaluation of molecularly guided strategies, causal methods for individualised treatment effects, serial liquid biopsy for adaptive selection, computable and versioned therapy-matching knowledge bases, equity-aware validation, and making molecular results discrete so that selection logic can run automatically rather than manually.

## Practical example

Hypothetical example: a fictional patient with an invented metastatic carcinoma has tumour profiling showing a fabricated fusion in the invented gene "AURX3" plus high microsatellite instability. The invented molecular tumour board notes that the fusion has no matched agent but an open trial exists, while the instability finding supports an approved tumour-agnostic immunotherapy option. The board recommends the approved therapy first and records the trial as a subsequent option, documenting explicitly that the fusion's significance is uncertain. All details are invented and this is not medical advice.
