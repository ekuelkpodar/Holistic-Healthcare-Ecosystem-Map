---
id: d01-s4
summary: Finding new therapeutic uses for existing approved or shelved drugs by exploiting their known human safety profile, using transcriptional signature matching, knowledge-graph inference, real-world data analysis and mechanistic reasoning.
technologyIds:
  - tech-knowledge-graphs
  - tech-graph-neural-networks
  - tech-causal-inference
  - tech-machine-learning
  - tech-information-retrieval
  - tech-network-science
relatedSubdomainIds:
  - d01-s2
  - d01-s5
  - d03-s2
  - d04-s1
  - d05-s4
  - d19-s2
keyTerms:
  - term: Signature reversal
    definition: The strategy of seeking a compound whose transcriptional effect on cells is the inverse of a disease's expression signature, on the hypothesis that reversing the signature may reverse the pathology.
  - term: Polypharmacology
    definition: The property of a drug acting on several molecular targets, which creates both unexpected side effects and opportunities for use in unrelated diseases.
  - term: Label extension
    definition: Regulatory approval to market an already-approved drug for an additional indication, requiring new evidence of efficacy and safety in that population.
  - term: Off-label use
    definition: Prescribing an approved drug for an indication, population or dose not described in its approved labelling, which is lawful clinical practice in many jurisdictions but is not an approval.
  - term: Confounding by indication
    definition: A bias in observational drug studies in which the reason a drug was prescribed is itself associated with the outcome, producing spurious apparent benefit or harm.
referenceIds:
  - ref-d01-d03-pushpakom-2019-repurposing
  - ref-d01-d03-nelson-2015-genetic-support
  - ref-d01-d03-dailymed
  - ref-d01-d03-open-targets-platform
reviewStatus: ai-drafted-unreviewed
---
## Overview

Drug repurposing seeks new indications for molecules that have already been through human exposure — approved products, discontinued candidates with clean safety records, and compounds that failed on efficacy rather than toxicity. Its appeal is structural: a substantial part of development cost and risk lies in establishing human safety and manufacturability, and a repurposing candidate arrives with much of that work done [[ref-d01-d03-pushpakom-2019-repurposing]]. Its constraint is equally structural: weaker exclusivity reduces the commercial incentive to fund the confirmatory trials that approval still requires.

## Plain-language explanation

Every approved medicine has been given to thousands of people, so a great deal is known about what doses are tolerable and what harms to watch for. If such a drug happens to act on a process involved in a different disease, testing it there can start much further along than testing a brand-new chemical. The catch is twofold. Observing that patients taking a drug seem to fare better in some other condition is weak evidence, because sicker or healthier people take different drugs for different reasons. And because the drug may be inexpensive and widely copied, no company may be willing to pay for the trial that would prove the new use.

## How it works

Several evidence routes are used, usually in combination.

**Mechanistic reasoning.** A target implicated in a new disease already has drugs against it; the inference is direct and is strengthened when human genetic evidence supports the target in the new indication [[ref-d01-d03-nelson-2015-genetic-support]].

**Transcriptional signature matching.** Disease expression signatures are compared against compound perturbation signatures in cell lines, seeking compounds that reverse the disease pattern. This is a hypothesis generator; cell-line transcriptional response is a distant proxy for clinical effect.

**Knowledge-graph inference.** Drugs, targets, pathways, phenotypes and diseases form a heterogeneous graph; link prediction proposes missing drug-disease edges. Evidence aggregation platforms support this kind of traversal [[ref-d01-d03-open-targets-platform]], and the method connects directly to [disease knowledge graphs](/domains/biomedical-knowledge-engineering/disease-knowledge-graphs) and [GraphRAG](/technologies/graphrag).

**Real-world data analysis.** Claims and electronic health record cohorts are examined for outcome differences among patients incidentally exposed to a drug, using designs such as active-comparator new-user cohorts and target-trial emulation to limit bias. See [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics).

**Phenotypic rescreening.** Approved-drug libraries are screened in disease-relevant cellular assays, which requires no mechanistic hypothesis at all.

## Workflow and stakeholders

Hypotheses arise in [academic research institutions](/stakeholders/academic-research-institutions), patient advocacy groups and companies, then require a sponsor to run trials and, for a formal label change, to assemble a submission to the [FDA](/stakeholders/fda) or [European Medicines Agency](/stakeholders/european-medicines-agency). Current labelling for marketed products is published in resources such as DailyMed [[ref-d01-d03-dailymed]]. Where no sponsor emerges, use may remain off-label, which affects reimbursement decisions by [commercial insurers](/stakeholders/commercial-insurers) and [government insurance programs](/stakeholders/government-insurance-programs).

## Data, algorithms and AI

Inputs include drug-target annotations, approved labels and adverse event reports, perturbation expression datasets, ontology-mapped disease terms, literature, and claims or EHR data standardised to the [OMOP CDM](/standards/omop-cdm). Methods include matrix factorisation and graph neural networks for link prediction, signature correlation metrics, propensity-score and instrumental-variable approaches under [causal inference](/technologies/causal-inference), and literature mining with [information retrieval](/technologies/information-retrieval). Validation discipline is the central methodological issue: retrospective models trained on known drug-indication pairs score well while generalising poorly, so prospective and mechanistically grounded evaluation is essential.

## Regulation, privacy and risk

A new indication requires evidence meeting the same standard as any approval under [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) and [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp). Observational analyses using patient data engage the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) in the United States and [GDPR](/regulations/gdpr) in Europe. The clinical risk peculiar to this subdomain is premature adoption: computational or observational signals have historically driven widespread off-label use that randomised trials later failed to support, so communication of evidence strength matters.

## Limitations and challenges

Observational evidence is vulnerable to confounding by indication, immortal time bias and differential surveillance. Cell-line signatures ignore tissue context, pharmacokinetics and dose: a compound may reverse a signature only at concentrations unattainable in patients. Exposure at the approved dose and route may be insufficient for the new target. And the incentive problem is not solvable by better algorithms.

## Economics and adoption

Repurposing shortens timelines and reduces attrition risk, but generic competition, limited patent life and the cost of confirmatory trials constrain private investment; new formulations, combinations or methods-of-use claims are common workarounds, and public or philanthropic funding often fills gaps in rare disease [[ref-d01-d03-pushpakom-2019-repurposing]]. See [economics](/economics).

## Research directions

Priorities include target-trial emulation standards for drug-outcome questions, negative-control calibration of observational pipelines, dose- and exposure-aware signature methods, repurposing for rare diseases with regulatory incentives, and transparent provenance for graph-derived hypotheses.

## Practical example

Hypothetical example: a knowledge graph proposes that the invented approved drug "Zalmirex", licensed for a skin condition, may act on the invented fibrosis target "KNX-7". A synthetic claims analysis of a fabricated cohort suggests lower fibrosis progression among exposed patients, but the effect disappears after active-comparator matching, suggesting confounding. The team nonetheless proceeds to a small mechanistic study measuring target engagement at the approved dose. All entities and results are invented.
