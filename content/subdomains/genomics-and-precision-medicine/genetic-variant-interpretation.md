---
id: d02-s3
summary: The structured evidence process by which a sequence difference is classified as pathogenic, benign or uncertain, covering germline and somatic frameworks, the evidence types used, and why uncertainty is the normal result rather than a failure.
technologyIds:
  - tech-machine-learning
  - tech-deep-learning
  - tech-biomedical-foundation-models
  - tech-knowledge-graphs
  - tech-bayesian-modeling
  - tech-semantic-reasoning
relatedSubdomainIds:
  - d02-s1
  - d02-s4
  - d01-s2
  - d19-s1
  - d19-s2
  - d06-s4
keyTerms:
  - term: Constraint metric
    definition: A population-genetics statistic describing whether a gene shows fewer loss-of-function or missense variants than expected by chance, indicating intolerance to disruption.
  - term: Segregation analysis
    definition: Evidence from families showing that a variant is consistently present in affected relatives and absent in unaffected ones, supporting a causal relationship.
  - term: Reclassification
    definition: Formal change of a variant's clinical category as new evidence accumulates, which may convert an uncertain result into actionable information or retract a prior pathogenic call.
  - term: Tier classification
    definition: The somatic variant framework ranking findings by strength of clinical significance for therapy, prognosis or diagnosis in a specific cancer, rather than by disease causation.
  - term: Multiple sequence alignment
    definition: An alignment of homologous protein or DNA sequences across species, whose conservation patterns indicate which positions tolerate change and which do not.
referenceIds:
  - ref-d01-d03-richards-2015-acmg
  - ref-d01-d03-li-2017-amp-somatic
  - ref-d01-d03-karczewski-2020-gnomad
  - ref-d01-d03-clinvar-home
  - ref-d01-d03-martin-2019-prs-disparities
reviewStatus: ai-drafted-unreviewed
---
## Overview

Variant interpretation is the bottleneck of clinical genomics. Sequencing a genome reliably produces millions of differences from the reference; the clinical task is deciding which, if any, explains a patient's condition or changes their management. The work is a formal evidence exercise with published criteria, defined categories and explicit handling of insufficiency — not an algorithmic lookup [[ref-d01-d03-richards-2015-acmg]].

## Plain-language explanation

Everyone's DNA differs from the standard reference in millions of places, and nearly all of those differences are harmless. Interpretation is the process of asking, for one particular difference, whether it is the cause of a person's illness. Investigators weigh clues: how often the change appears in healthy populations, whether it damages the protein's structure, whether it appeared newly in this child rather than being inherited, whether affected relatives share it, and whether laboratory experiments show the protein stops working.

Most of the time the clues are not decisive, so the laboratory reports "uncertain significance". That is an honest statement about the evidence, not an evasion — and acting on an uncertain result as if it were a diagnosis is a known cause of harm.

## How it works

The germline framework combines evidence of varying strength toward either pathogenicity or benignity, then applies combining rules yielding five categories: pathogenic, likely pathogenic, uncertain significance, likely benign and benign [[ref-d01-d03-richards-2015-acmg]].

Evidence types include:

- **Population frequency.** A variant common in a large reference population is unlikely to cause a rare severe disease; aggregated frequency and gene constraint metrics are the strongest single filter [[ref-d01-d03-karczewski-2020-gnomad]].
- **Variant effect.** Predicted protein truncation in a gene where loss of function is a known mechanism carries substantial weight; missense predictions carry supporting weight only.
- **De novo occurrence.** A variant absent in both parents but present in an affected child, with confirmed parentage, is strong evidence.
- **Segregation.** Co-occurrence with disease across multiple affected relatives.
- **Functional data.** Assays showing loss of enzymatic activity, altered splicing or mislocalisation.
- **Prior observations.** Case reports and laboratory submissions aggregated in public repositories [[ref-d01-d03-clinvar-home]], weighted by the quality of underlying evidence rather than by count.

The somatic framework answers a different question and therefore uses different categories: variants are tiered by the strength of evidence that they inform therapy, prognosis or diagnosis for the specific tumour type [[ref-d01-d03-li-2017-amp-somatic]]. A variant can be tier I in one cancer and tier III in another.

Gene-specific expert panels refine the general criteria, because thresholds that are reasonable for a highly constrained gene are wrong for a tolerant one.

## Workflow and stakeholders

Curation is performed by variant scientists and signed out by laboratory directors in [diagnostic laboratories](/stakeholders/diagnostic-laboratories) and [academic medical centers](/stakeholders/academic-medical-centers). Genetic counsellors communicate results, including uncertainty, to [patients and caregivers](/stakeholders/patients-and-caregivers). In oncology, interpretation feeds a molecular tumour board alongside pathology and imaging. Results re-enter care through the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) and the [patient care journey](/workflows/patient-care-journey).

## Data, algorithms and AI

Annotation pipelines map variants to transcripts and predict consequence; the choice of transcript set materially changes the result, so version pinning is a safety issue. Computational predictors include conservation scores, supervised missense classifiers, splice-effect models and protein language models that estimate variant tolerance from evolutionary sequence patterns via [biomedical foundation models](/technologies/biomedical-foundation-models). These scores are *supporting evidence inputs* to a classification framework, not classifications, and many were trained on labels derived from the same databases they are later used to interpret — a circularity that inflates apparent accuracy. Multiplexed assays of variant effect generate experimental measurements for thousands of variants at once and are increasingly used as functional evidence. Phenotype-driven gene prioritisation uses ontology-based semantic similarity, linking to [medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies).

## Standards and infrastructure

Variant naming follows HGVS nomenclature; genomic coordinates require an explicit assembly build; structured results are carried by [HL7 FHIR](/standards/hl7-fhir) genomics profiles with [LOINC](/standards/loinc)-coded observations and conditions coded in [SNOMED CT](/standards/snomed-ct) or [ICD-10-CM](/standards/icd-10-cm). Curation platforms need full audit trails, evidence attachments and classification history so that reclassification is traceable. Data sharing through public repositories is how the field reduces collective uncertainty [[ref-d01-d03-clinvar-home]].

## Regulation, privacy and risk

Laboratories are accredited under CLIA in the United States, and reports are regulated artefacts; interpretive software may raise [Software as a Medical Device](/regulations/samd) considerations, and tests may fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or European [IVDR](/regulations/eu-ivdr). Patient data are protected under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr). The characteristic clinical risks are over-call (acting on insufficient evidence, including prophylactic surgery based on a variant later reclassified) and under-call (missing a causal variant in a region or variant class the assay or framework handles poorly).

## Limitations and challenges

Uncertain significance remains the most common informative result for many genes, and its rate is markedly higher in under-represented ancestries because population frequency data and prior case reports are sparser [[ref-d01-d03-martin-2019-prs-disparities]]. Penetrance estimates from ascertained families overstate risk in unselected populations. Non-coding, regulatory and structural variants lack mature interpretive frameworks. Laboratories can disagree on the same variant, and conflicting submissions in public repositories are visible and sometimes unresolved. Reclassification requires a recontact mechanism that most health systems do not have.

## Economics and adoption

Interpretation is labour-intensive expert work and is now the dominant marginal cost of a genomic test. Economic pressure pushes toward automation of evidence assembly with human sign-off, and toward data sharing because every laboratory benefits from others' submissions. Re-analysis of previously undiagnosed cases has demonstrable diagnostic yield but no established funding mechanism in most systems.

## Research directions

Key directions include saturation functional assays to retire uncertain calls at scale, calibrated probabilistic frameworks replacing categorical rules, ancestry-inclusive reference data, interpretation of regulatory variation, automated evidence extraction from literature with verifiable provenance, and benchmarks that avoid training-label circularity.

## Practical example

Hypothetical example: a de novo missense change in the invented gene "AURX3" is absent from population databases, falls at a position conserved across a fabricated alignment of 60 species, and lies in a gene with an invented high constraint score. Parentage is confirmed, and the phenotype matches the gene's reported association. The laboratory classifies it as likely pathogenic, recording explicitly that de novo status and absence from controls carry the weight while the computational prediction is supporting only. Two years later, in this invented scenario, a published functional assay elevates the call to pathogenic. All details are fabricated and this is not medical advice.
