---
id: d02
referenceIds:
  - ref-d01-d03-sanger-1977-chain-termination
  - ref-d01-d03-lander-2001-human-genome
  - ref-d01-d03-nurk-2022-t2t
  - ref-d01-d03-richards-2015-acmg
  - ref-d01-d03-li-2017-amp-somatic
  - ref-d01-d03-karczewski-2020-gnomad
  - ref-d01-d03-relling-2011-cpic
  - ref-d01-d03-martin-2019-prs-disparities
  - ref-d01-d03-jinek-2012-crispr
  - ref-d01-d03-frangoul-2021-crispr-scd
  - ref-d01-d03-clinvar-home
  - ref-d01-d03-cpic-home
  - ref-d01-d03-fda-pgx-associations
  - ref-d01-d03-nhgri-sequencing-costs
  - ref-d01-d03-nhgri-genetic-discrimination
  - ref-d01-d03-cms-clia
  - ref-d01-d03-hts-specs
  - ref-d01-d03-fhir-genomics-reporting
  - ref-d01-d03-ga4gh-home
  - ref-d01-d03-fda-cell-gene-therapy
---
## Executive summary

Genomics and precision medicine covers the reading of DNA and RNA, the interpretation of genetic variation, and the use of that interpretation to make clinical decisions. Its scope runs from the chemistry of sequencing through inherited disorders, somatic mutations in cancer, biomarkers, genetic testing and precision oncology, to the honest limits of genetic prediction.

The central asymmetry of the domain is that measurement has become easy and interpretation has not. Generating a human genome sequence is now a routine laboratory service, and the cost per genome has fallen by orders of magnitude since the first human genome projects [[ref-d01-d03-nhgri-sequencing-costs]]. What a given sequence difference *means* for a given person remains a structured evidence problem with large irreducible uncertainty. A typical human genome differs from the reference at millions of positions; the clinically actionable subset is tiny, and the subset that is confidently classifiable is smaller still [[ref-d01-d03-richards-2015-acmg]].

"Precision medicine" therefore describes a spectrum of maturity rather than a single capability. Pharmacogenomics, where a specific genotype predicts how a specific drug is metabolised, is operationally deployable today through curated guideline sets [[ref-d01-d03-relling-2011-cpic]]. Precision oncology, where tumour genotype selects a targeted therapy, is standard practice for several defined alterations. Common-disease risk prediction from polygenic scores is scientifically real but weakly predictive at the individual level and ancestry-dependent in ways that can widen disparities [[ref-d01-d03-martin-2019-prs-disparities]]. Gene therapy has moved from concept to approved products for a small number of conditions, with the first authorisations of genome-editing-based therapies arriving after trials in haemoglobin disorders [[ref-d01-d03-frangoul-2021-crispr-scd]].

The domain connects to [AI drug discovery and development](/domains/ai-drug-discovery-and-development) through target validation, to [multi-omics and computational biology](/domains/multi-omics-and-computational-biology) through analytical methods, to [medical diagnostics](/domains/medical-diagnostics) through the laboratory, and to [electronic health records](/domains/electronic-health-records) through the unsolved problem of storing genomic results usefully in a chart.

## Plain-language explanation

Your DNA is a very long instruction set written in a four-letter alphabet, copied into almost every cell. Genes are sections of those instructions that specify proteins — the machines that do the body's work. A sequencing machine reads the letters, and software compares your letters to a standard reference, producing a list of differences.

Most differences are harmless. We all carry thousands of them; they are part of why people differ. A few differences break an important instruction badly enough to cause disease, and a few others change how your body handles a medicine. The hard question is always which category a particular difference falls into, and often the honest answer is "we don't know yet".

Cancer adds a second kind of change. Tumours accumulate new mistakes in their DNA during life, which is why cancer genetics is about reading the tumour rather than reading what you inherited. Some of those mistakes create a weakness a specific drug can exploit — which is what "targeted therapy" means.

Two cautions matter. First, carrying a risk variant is rarely a verdict: many people with a variant never develop the condition, a property called penetrance. Second, almost all our interpretive knowledge was built from people of European ancestry, so predictions are less reliable for everyone else — a limitation of the evidence base, not of the patients.

## Historical development

Chain-termination sequencing in the late 1970s made reading DNA practical at the scale of single genes [[ref-d01-d03-sanger-1977-chain-termination]], and underpinned two decades of disease-gene discovery by linkage and positional cloning. The Human Genome Project produced a draft reference sequence in 2001 [[ref-d01-d03-lander-2001-human-genome]], establishing the coordinate system that nearly all clinical genomics still uses.

Massively parallel short-read sequencing in the late 2000s collapsed cost and shifted the bottleneck to analysis and interpretation. Genome-wide association studies mapped common-variant contributions to common disease; population reference databases quantified how often variants occur in large aggregated cohorts, which became the single most useful filter for classifying rare disease variants [[ref-d01-d03-karczewski-2020-gnomad]]. Consensus interpretation frameworks for germline [[ref-d01-d03-richards-2015-acmg]] and somatic [[ref-d01-d03-li-2017-amp-somatic]] variants gave laboratories shared vocabulary.

In parallel, long-read technologies resolved repetitive regions that short reads could not, culminating in a gapless telomere-to-telomere assembly of a human genome [[ref-d01-d03-nurk-2022-t2t]]. Programmable nuclease editing, demonstrated biochemically in 2012 [[ref-d01-d03-jinek-2012-crispr]], moved into clinical trials within a decade.

## Scientific and technical foundations

{{diagram:central-dogma}}

DNA is transcribed to RNA and RNA translated to protein; variation can disrupt any step. The relevant variant classes are single nucleotide variants, small insertions and deletions, copy-number changes, structural rearrangements, repeat expansions and changes to splicing or regulatory sequence. Consequence depends on context: a change in a coding codon may be silent, conservative or truncating; a change deep in an intron may destroy a splice site; a change in a promoter may alter expression without altering protein sequence at all. See [molecular biology](/disciplines#disc-molecular-biology) and [genetics](/disciplines#disc-genetics).

Clinically, inheritance patterns (autosomal dominant, recessive, X-linked, mitochondrial), mosaicism, imprinting, variable expressivity and incomplete penetrance all modulate the relationship between genotype and phenotype. In cancer, the relevant concepts are driver versus passenger mutations, clonal architecture, tumour mutational burden and mechanisms of acquired resistance.

Measurement foundations: base calling from instrument signal, read alignment to a reference, variant calling with probabilistic models of sequencing error, phasing, and the distinction between analytical validity (does the test measure what it claims?), clinical validity (does the measurement predict the outcome?) and clinical utility (does using it improve care?). These three are routinely conflated in marketing and must be separated in evaluation.

## Problems addressed

- **Diagnostic odyssey.** Patients with rare conditions may spend years undiagnosed; exome and genome sequencing can end this when a causal variant is found.
- **Drug response variability.** Standard doses produce toxicity in some patients and no effect in others, partly for genetic reasons addressed by pharmacogenomics [[ref-d01-d03-fda-pgx-associations]].
- **Therapy selection in cancer.** Tumour genotype identifies patients likely to benefit from specific targeted agents or immunotherapy, and identifies resistance mechanisms at progression.
- **Carrier and reproductive risk.** Identifying carriers of recessive conditions informs reproductive decisions.
- **Treating monogenic disease at its cause.** Gene addition, silencing and editing approaches address the underlying defect rather than symptoms [[ref-d01-d03-fda-cell-gene-therapy]].

## How it works

A clinical genomic test proceeds: order placed with a clinical question → specimen collected (blood, saliva, tumour tissue, or plasma for cell-free DNA) → nucleic acid extraction and library preparation → sequencing (targeted panel, exome or genome) → primary analysis producing base calls → alignment and variant calling → annotation against transcripts, population frequencies and databases → filtering to variants plausibly related to the clinical question → classification against explicit criteria → review by a laboratory director → report to the ordering clinician → clinical action, counselling and sometimes re-analysis years later.

The interpretive step is where most of the professional labour lies. Evidence categories include population frequency, computational predictions of effect, functional assay data, segregation in families, de novo occurrence, and prior reports curated in repositories such as ClinVar [[ref-d01-d03-clinvar-home]]. Criteria are combined into five germline categories from pathogenic to benign, with uncertain significance in the middle [[ref-d01-d03-richards-2015-acmg]]; somatic variants are tiered by strength of clinical significance instead [[ref-d01-d03-li-2017-amp-somatic]].

## Healthcare workflow

Genomic testing runs on the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) but stresses it: turnaround is days to weeks, results are narrative as well as structured, and interpretation may change after the encounter ends. In oncology the result feeds a molecular tumour board that matches findings to approved therapies or trials, linking to [clinical trials and research intelligence](/domains/clinical-trials-and-research-intelligence) and [oncology AI](/domains/specialty-medicine/oncology-ai). Pharmacogenomic results ideally persist in the record and fire at prescribing time through [medication safety](/domains/clinical-decision-support/medication-safety) and [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing). Genetic counselling is part of the workflow, not an optional extra, particularly for predictive testing and secondary findings.

## Stakeholders

[Diagnostic laboratories](/stakeholders/diagnostic-laboratories) perform and interpret testing; [academic medical centers](/stakeholders/academic-medical-centers) run molecular tumour boards and rare-disease programmes; [physicians](/stakeholders/physicians) order and act; [pharmacists](/stakeholders/pharmacists) apply pharmacogenomic guidance; [patients and caregivers](/stakeholders/patients-and-caregivers) carry the consequences, including familial ones; [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies) develop targeted therapies and companion diagnostics; the [FDA](/stakeholders/fda) regulates devices and biologics; [CMS](/stakeholders/cms) oversees laboratory certification and much US coverage; the [NIH](/stakeholders/nih) funds cohorts and data resources.

## Data inputs and outputs

Inputs: instrument signal, raw reads, reference assemblies and transcript sets, population frequency databases, variant and disease knowledge bases, phenotype terms, and family history. Outputs: aligned reads, variant call sets, annotated and filtered candidate lists, classified variants with evidence citations, and a clinical report. File formats are community standards — FASTQ, SAM/BAM/CRAM for alignments, VCF for variants [[ref-d01-d03-hts-specs]] — and structured clinical delivery uses genomics-specific profiles of [HL7 FHIR](/standards/hl7-fhir) [[ref-d01-d03-fhir-genomics-reporting]], with laboratory observations coded in [LOINC](/standards/loinc) and conditions in [SNOMED CT](/standards/snomed-ct) or [ICD-10-CM](/standards/icd-10-cm).

## Algorithms and AI applications

Alignment uses indexed string matching; variant calling uses local assembly and probabilistic error models; copy-number and structural variant calling use read depth, discordant pairs and split reads. Machine learning appears in base calling, variant quality recalibration, splice-effect prediction, missense pathogenicity prediction and protein language models that score variant tolerance from evolutionary sequence patterns. Somatic calling adds tumour-normal subtraction and clonality inference. Phenotype-driven prioritisation ranks candidate genes by semantic similarity between a patient's phenotype terms and known disease associations, connecting to [medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies). Survival and response modelling in precision oncology uses [survival analysis](/technologies/survival-analysis) and [causal inference](/technologies/causal-inference). Predicted pathogenicity scores are evidence inputs to classification, not classifications themselves — a distinction that matters clinically.

## Software architecture

A clinical genomics stack has: a laboratory information management system tracking specimens and consent; a scalable batch pipeline (often containerised workflows on cloud or cluster infrastructure) producing versioned call sets; an annotation service pinned to specific database releases; a variant curation application with evidence capture, audit trail and classification history; a reporting engine producing both human-readable and structured output; and an interface layer delivering results to the [EHR platform](/domains/electronic-health-records/ehr-platforms). Version pinning is a clinical safety requirement: the same sample re-analysed with different reference, transcript set or database versions can yield a different report, so every report must record what it was produced with.

## Hardware and physical infrastructure

Sequencing instruments (short-read optical systems, long-read nanopore and single-molecule systems), automated liquid handlers, thermal cyclers, quality-control instruments, and cold storage for specimens and nucleic acids. Compute demand is bursty and storage-heavy: raw data per genome is measured in tens of gigabytes, so retention policy and object storage economics are real design constraints. See [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms) and [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing).

## Interoperability standards

Bioinformatics file formats are maintained as community specifications [[ref-d01-d03-hts-specs]]; variant nomenclature follows HGVS conventions; data-sharing APIs and consent frameworks come from the Global Alliance for Genomics and Health [[ref-d01-d03-ga4gh-home]]. Clinical delivery uses [HL7 FHIR](/standards/hl7-fhir) genomics profiles [[ref-d01-d03-fhir-genomics-reporting]], [LOINC](/standards/loinc) for test and result codes, [SNOMED CT](/standards/snomed-ct) for findings, [RxNorm](/standards/rxnorm) for drug linkage in pharmacogenomics, and [USCDI](/standards/uscdi) for required US data classes. Research aggregation often uses the [OMOP CDM](/standards/omop-cdm). A persistent gap: EHRs generally store genomic reports as documents rather than as queryable discrete data, which limits automated reuse years later.

## Representative companies and institutions

Representative examples, not endorsements: [Illumina](/companies/illumina) in short-read sequencing; [Oxford Nanopore Technologies](/companies/oxford-nanopore-technologies) and [PacBio](/companies/pacbio) in long-read platforms; [10x Genomics](/companies/10x-genomics) in single-cell and spatial sample preparation; [Thermo Fisher Scientific](/companies/thermo-fisher-scientific) and [Roche](/companies/roche) in instruments and diagnostics; [Foundation Medicine](/companies/foundation-medicine), [Tempus](/companies/tempus) and [Guardant Health](/companies/guardant-health) in tumour profiling and liquid biopsy; [Natera](/companies/natera) and [Exact Sciences](/companies/exact-sciences) in molecular testing; [GeneDx](/companies/genedx) in rare-disease diagnostics; [DNAnexus](/companies/dnanexus) in genomic data platforms; [Vertex Pharmaceuticals](/companies/vertex-pharmaceuticals), [CRISPR Therapeutics](/companies/crispr-therapeutics), [Intellia Therapeutics](/companies/intellia-therapeutics) and [Alnylam Pharmaceuticals](/companies/alnylam-pharmaceuticals) in genetic medicines. Product portfolios and regulatory status change; verify specifics before relying on them.

## Public datasets

[ClinVar](/data-sources#ds-clinvar) for submitted variant interpretations, [gnomAD](/data-sources#ds-gnomad) for population allele frequencies and constraint metrics, [Ensembl](/data-sources#ds-ensembl) and [NCBI Gene](/data-sources#ds-ncbi-gene) for gene and transcript annotation, [UniProt](/data-sources#ds-uniprot) for protein features, the [NCI Genomic Data Commons](/data-sources#ds-gdc-tcga) for cancer genomic data, [Human Phenotype Ontology](/data-sources#ds-hpo) and [Mondo](/data-sources#ds-mondo) for phenotype and disease terms, and [Open Targets Platform](/data-sources#ds-open-targets) for target-disease evidence. Individual-level data are usually controlled-access; aggregate frequencies are generally open. Check each resource's terms.

## Regulatory considerations

In the United States, clinical laboratories operate under Clinical Laboratory Improvement Amendments (CLIA) certification administered by CMS [[ref-d01-d03-cms-clia]]; many sequencing tests have historically been offered as laboratory-developed tests, and the oversight framework for them has been contested and subject to change, so status should be checked as of the current year. Test kits and companion diagnostics are devices under [FDA medical device oversight](/regulations/fda-medical-device-oversight), with interpretation software potentially falling under [Software as a Medical Device](/regulations/samd) concepts; in Europe, [IVDR](/regulations/eu-ivdr) governs in vitro diagnostics. Gene and cell therapies are biologics with their own pathway [[ref-d01-d03-fda-cell-gene-therapy]]. Privacy obligations arise under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and, in Europe, [GDPR](/regulations/gdpr), which treats genetic data as a special category. US employment and health-insurance genetic discrimination is addressed, with important exclusions, by the Genetic Information Nondiscrimination Act [[ref-d01-d03-nhgri-genetic-discrimination]]. Research use engages the [Common Rule](/regulations/common-rule); patient access to results engages the [21st Century Cures Act](/regulations/21st-century-cures-act) and information-blocking rules. These are US- and EU-specific.

## Privacy and cybersecurity risks

Genomic data are permanently identifying, cannot be revoked after disclosure, and carry information about relatives who never consented. Re-identification of research participants from aggregate statistics has been demonstrated academically, which is why beacon and summary-statistic services now limit query granularity. Practical defensive controls are conceptual and standard: controlled-access tiers with data use agreements, separation of identifiers from sequence data, encryption at rest and in transit, strict logging of bulk export, and federated analysis so that data need not move (see [federated learning](/domains/healthcare-cloud-and-computing/federated-learning) and [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection)). Direct-to-consumer datasets have distinct exposure paths, including law-enforcement access and corporate transfer in insolvency, that differ from clinical data governance.

## Limitations

Interpretation uncertainty dominates: a large share of reported variants in many genes are of uncertain significance, and reclassification over time is common [[ref-d01-d03-richards-2015-acmg]]. Penetrance estimates derived from affected families overstate risk when applied to unselected populations. Short-read sequencing misses repeat expansions, some structural variants and highly homologous regions. Non-coding and regulatory variant interpretation remains weak. Ancestry bias pervades reference databases, pathogenicity predictors and polygenic scores [[ref-d01-d03-martin-2019-prs-disparities]]. In oncology, tumour heterogeneity and sampling mean a single biopsy may not represent the disease. And a genetic result changes outcomes only when an effective intervention exists — clinical validity without clinical utility is common.

## Implementation challenges

EHR integration is the most cited operational obstacle: results arriving as PDFs cannot drive decision support, and pharmacogenomic results need to remain actionable for decades. Workforce capacity in genetic counselling and molecular pathology is limited. Reimbursement is inconsistent across test types and indications. Re-analysis policy — who revisits an undiagnosed case when knowledge improves, and who pays — is largely unresolved. Consent management for secondary research use, and handling of secondary findings, require institutional policy rather than technology.

## Economic and business considerations

Sequencing costs fell dramatically [[ref-d01-d03-nhgri-sequencing-costs]], shifting spend from measurement to interpretation, curation and data stewardship. Business models include per-test laboratory services, companion diagnostic partnerships tied to therapeutics, platform and consumables sales, and data-asset models in which de-identified molecular-clinical datasets have value for drug development. Gene therapies raise acute payment-design questions because benefit may be durable while cost is incurred once, motivating outcomes-based and instalment arrangements; see [economics](/economics) and [health insurance technology](/domains/health-insurance-technology).

## Research opportunities and future developments

High-value directions include systematic variant-to-function assays to retire uncertain-significance calls at scale; ancestry-diverse cohort building; non-coding variant interpretation; protein and DNA language models evaluated with rigorous clinical benchmarks (see [biomedical foundation models](/technologies/biomedical-foundation-models)); long-read and methylation-aware clinical sequencing; cell-free DNA for early detection with honest attention to overdiagnosis; in vivo editing delivery; and genomic decision support that remains correct as knowledge changes. Methodological work on calibration and uncertainty reporting is as important as new measurement capability.

## Practical example

Hypothetical example: a fictional 7-year-old with an invented syndrome of early-onset hearing loss and renal anomalies undergoes trio exome sequencing. Synthetic results: 4.1 million variants called; filtering to rare, protein-altering variants in genes matching the phenotype terms leaves 11 candidates; a de novo missense change in the invented gene "AURX3" is prioritised because it is absent from population databases, predicted damaging, and the gene's fictional animal model shows a matching phenotype. The laboratory classifies it as likely pathogenic, explicitly noting that de novo status and absence from controls carry the evidence weight while the computational prediction is supporting only. Two years later, in this invented scenario, a functional assay publication reclassifies the variant as pathogenic, and the family is recontacted. All names, genes, numbers and results here are fabricated for illustration and are not medical advice.

## Sections not applicable

- None. All canonical sections apply, though "Hardware and physical infrastructure" concerns laboratory instrumentation rather than therapeutic devices.
