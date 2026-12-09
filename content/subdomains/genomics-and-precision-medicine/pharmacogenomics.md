---
id: d02-s2
summary: How inherited variation in drug-metabolising enzymes, transporters and immune genes changes drug exposure and risk, and how that knowledge is encoded into prescribing guidance and clinical decision support.
technologyIds:
  - tech-knowledge-graphs
  - tech-semantic-reasoning
  - tech-machine-learning
  - tech-bayesian-modeling
  - tech-bioinformatics
relatedSubdomainIds:
  - d02-s1
  - d02-s4
  - d01-s5
  - d07-s3
  - d25-s1
  - d16-s3
keyTerms:
  - term: Star allele
    definition: A haplotype nomenclature for pharmacogenes, such as CYP2C19*2, naming a defined combination of variants whose functional consequence has been characterised.
  - term: Metaboliser phenotype
    definition: A functional category — poor, intermediate, normal, rapid or ultrarapid — assigned from a person's combined pharmacogene alleles to summarise expected enzyme activity.
  - term: Prodrug
    definition: A drug administered in inactive form that requires metabolic conversion to become active, so reduced enzyme activity causes therapeutic failure rather than toxicity.
  - term: Pre-emptive testing
    definition: Genotyping a panel of pharmacogenes before any specific drug is prescribed, so results are already in the record whenever a relevant prescription is written.
  - term: HLA risk allele
    definition: A variant of a human leukocyte antigen gene associated with severe immune-mediated drug hypersensitivity reactions, used to exclude patients from specific drugs.
referenceIds:
  - ref-d01-d03-relling-2011-cpic
  - ref-d01-d03-cpic-home
  - ref-d01-d03-fda-pgx-associations
  - ref-d01-d03-martin-2019-prs-disparities
reviewStatus: ai-drafted-unreviewed
---
## Overview

Pharmacogenomics studies how inherited genetic variation alters drug response, and is the most operationally mature application of clinical genomics. The reason is practical: for a well-characterised gene-drug pair, the genotype is stable for life, the mechanism is reasonably understood, the affected decision is discrete (choose a different drug, or change the dose), and the decision point is a prescription. Curated guideline sets translate genotype into actionable recommendations [[ref-d01-d03-relling-2011-cpic]], and regulators publish tables of pharmacogenetic associations appearing in approved labelling [[ref-d01-d03-fda-pgx-associations]].

## Plain-language explanation

People process medicines at different speeds. Much of that difference is inherited: the liver enzymes that break drugs down come in variant forms, some fast, some slow, some absent. If you break a drug down unusually slowly, a standard dose builds up and may harm you. If you break it down unusually fast, the same dose may do nothing. And for drugs that must be *activated* by an enzyme, the logic flips — a slow enzyme means the drug never switches on.

A separate mechanism involves the immune system. Certain inherited immune-gene types predispose people to severe rashes or organ injury with particular drugs, so testing before prescribing can avoid a rare but catastrophic reaction.

## How it works

Three mechanism families account for most established associations.

**Pharmacokinetic variation.** Cytochrome P450 enzymes (notably CYP2D6, CYP2C19, CYP2C9), thiopurine methyltransferase, dihydropyrimidine dehydrogenase and UGT1A1 determine clearance. Alleles are named with star nomenclature, assigned activity values, and combined into a diplotype that maps to a metaboliser phenotype. Note the directionality: for an active drug, poor metabolism raises exposure and toxicity risk; for a prodrug such as clopidogrel, poor metabolism reduces active metabolite and causes therapeutic failure.

**Transporter variation.** SLCO1B1 variants reduce hepatic uptake of certain statins, raising systemic exposure and myopathy risk.

**Immune-mediated hypersensitivity.** Specific HLA alleles are strongly associated with severe reactions to particular drugs — a risk-exclusion rather than dose-adjustment logic.

Clinically, results are converted to standardised phenotype terms, stored discretely, and surfaced through decision support at order entry rather than left in a report. Testing may be reactive (ordered when a specific drug is considered) or pre-emptive (a panel genotyped in advance, consulted whenever relevant).

## Workflow and stakeholders

A genotype flows from [diagnostic laboratories](/stakeholders/diagnostic-laboratories) into the record, where it must persist and remain interpretable for decades. [Pharmacists](/stakeholders/pharmacists) commonly own interpretation and intervention; [physicians](/stakeholders/physicians) prescribe; [patients and caregivers](/stakeholders/patients-and-caregivers) should receive a portable result they can present to any future prescriber. The operational chain runs through [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry), [medication safety](/domains/clinical-decision-support/medication-safety) and [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing).

## Data, algorithms and AI

Genotype-to-phenotype translation is rule-based rather than learned: allele definition tables, diplotype-to-phenotype mappings and guideline recommendation tables, curated by consortia [[ref-d01-d03-cpic-home]]. The computational challenges are star-allele calling — difficult for CYP2D6 because of copy-number variation, hybrid genes and a highly homologous pseudogene — and keeping decision support synchronised with guideline updates. Machine learning contributes mainly to discovery of new associations in biobank-scale data and to combined models of genetic plus clinical predictors, where honest reporting of incremental value over clinical factors alone is essential. Knowledge representation uses [knowledge graphs](/technologies/knowledge-graphs) and [semantic reasoning](/technologies/semantic-reasoning).

## Standards and infrastructure

Results are delivered as discrete observations coded in [LOINC](/standards/loinc) and carried by [HL7 FHIR](/standards/hl7-fhir) genomics profiles, with drugs identified via [RxNorm](/standards/rxnorm) so that alerts can fire on the specific ingredient. Decision support artefacts may be shared as computable rules; see [clinical guideline intelligence](/domains/clinical-decision-support/clinical-guideline-intelligence). The architectural requirement is a durable, queryable pharmacogenomic result store separate from scanned documents.

## Regulation, privacy and risk

Pharmacogenetic associations appearing in approved US labelling are published by the FDA [[ref-d01-d03-fda-pgx-associations]]; the status of a given association ranges from informational to required testing, and that distinction matters legally and clinically. Tests are regulated under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or, in Europe, [IVDR](/regulations/eu-ivdr); interpretive software may raise [Software as a Medical Device](/regulations/samd) questions, and decision support transparency expectations arise under [ONC HTI-1](/regulations/onc-hti-1). Data handling engages the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr). The dominant safety risk is alert fatigue causing clinicians to dismiss genuinely important warnings.

## Limitations and challenges

Allele definitions and frequencies derive disproportionately from European-ancestry populations, so panels may omit alleles common in other groups and produce falsely "normal" phenotype assignments [[ref-d01-d03-martin-2019-prs-disparities]]. Genotype explains only part of drug response; age, renal and hepatic function, interacting drugs, adherence and disease state often matter more. Phenoconversion — an interacting drug suppressing an enzyme so that a genetically normal metaboliser behaves as poor — undermines genotype-only reasoning. Evidence of improved outcomes from pre-emptive panel testing is stronger for some gene-drug pairs than others, and should not be generalised across the panel.

## Economics and adoption

The intervention is cheap, one-time and reusable across a lifetime of prescriptions, which makes the economic case plausible; nonetheless reimbursement is inconsistent and varies by indication and payer. Adoption clusters in oncology, psychiatry, cardiology and transplant, where the gene-drug pairs are strongest. The real cost is institutional: decision support build, pharmacist workflow and result maintenance rather than the assay.

## Research directions

Priorities include ancestry-inclusive allele discovery, improved CYP2D6 calling from short reads, rare-variant functional prediction in pharmacogenes, phenoconversion-aware models combining genotype with concurrent medications, prospective trials of pre-emptive panels, and decision support that degrades gracefully as guidelines change.

## Practical example

Hypothetical example: a fictional patient is to start an antiplatelet prodrug after a synthetic cardiac procedure. Pre-emptive panel results already in the invented record assign a CYP2C19 poor metaboliser phenotype. Decision support fires at order entry, noting reduced conversion to active metabolite, and the prescriber selects an alternative agent not dependent on that enzyme. The same stored result later prevents a standard-dose selection for an unrelated drug. All patient details are invented and this is not clinical advice.
