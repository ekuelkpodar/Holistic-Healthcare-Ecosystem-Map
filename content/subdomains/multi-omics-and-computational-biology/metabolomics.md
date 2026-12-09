---
id: d03-s3
summary: Measurement of small-molecule metabolites in cells, tissues and biofluids by mass spectrometry and nuclear magnetic resonance, where the central difficulty is identifying unknown compounds rather than detecting them.
technologyIds:
  - tech-bioinformatics
  - tech-machine-learning
  - tech-deep-learning
  - tech-bayesian-modeling
  - tech-cheminformatics
relatedSubdomainIds:
  - d03-s1
  - d03-s2
  - d04-s3
  - d01-s5
  - d27-s1
  - d06-s4
keyTerms:
  - term: Untargeted metabolomics
    definition: An approach that measures as many features as the instrument can detect without preselecting compounds, maximising discovery potential while leaving many features unidentified.
  - term: Metabolite annotation confidence
    definition: A graded scheme describing how firmly a detected feature has been identified, ranging from a confirmed match against an authentic standard to a bare molecular formula.
  - term: Flux
    definition: The rate at which material moves through a metabolic pathway, which concentration measurements alone cannot determine and which isotope labelling is used to estimate.
  - term: Exposome
    definition: The totality of environmental, dietary and xenobiotic chemical exposures measurable in a person, much of which appears in metabolomic data as non-endogenous features.
  - term: Retention time
    definition: The time a compound takes to pass through a chromatography column, used together with mass and fragmentation pattern as evidence for compound identity.
referenceIds:
  - ref-d01-d03-wishart-2022-hmdb
  - ref-d01-d03-metabolomics-workbench
  - ref-d01-d03-aebersold-2016-proteomics
  - ref-d01-d03-reactome
reviewStatus: ai-drafted-unreviewed
---
## Overview

Metabolomics measures the small molecules — sugars, amino acids, lipids, nucleotides, organic acids, bile acids, drug metabolites and environmental chemicals — present in a biological sample. It sits closest to phenotype among the omics layers, because metabolite concentrations reflect the combined output of gene expression, protein activity, diet, microbiome and environment. That proximity is also its difficulty: metabolite levels change on timescales of minutes and respond to everything.

## Plain-language explanation

If the genome is a blueprint and proteins are the machinery, metabolites are the raw materials, intermediates and waste. Measuring them tells you what chemistry is actually running in a tissue at the moment the sample was taken.

Two things make this hard. First, metabolites are chemically diverse — a fat and a sugar need different handling — so no single method sees everything. Second, and unlike DNA or proteins, metabolites are not built from a known alphabet you can look up. When the instrument reports a molecule of a certain mass, there may be dozens of chemically plausible candidates, and in practice a large share of detected features in an untargeted experiment are never confidently identified at all.

## How it works

Samples are quenched rapidly to stop metabolism, extracted with solvents chosen for the chemical classes of interest, and analysed by liquid or gas chromatography coupled to mass spectrometry, or by nuclear magnetic resonance spectroscopy.

Mass spectrometry offers high sensitivity and broad coverage; the same fundamental instrumentation underpins proteomics [[ref-d01-d03-aebersold-2016-proteomics]], but the inference problem differs because there is no sequence database to search. Identification instead combines accurate mass, isotope pattern, retention time and fragmentation spectra, matched against reference libraries and curated metabolite databases [[ref-d01-d03-wishart-2022-hmdb]]. Confidence is reported in graded levels, with the strongest requiring comparison to an authentic chemical standard run on the same platform.

Nuclear magnetic resonance is less sensitive but highly reproducible and inherently quantitative, making it valuable for biofluid profiling and for structural confirmation.

Targeted assays measure a predefined panel with calibration standards and internal standards, delivering absolute concentrations suitable for clinical use. Untargeted assays detect far more features but yield relative abundances and many unknowns. Isotope tracing — feeding labelled substrates and following label through pathways — is the only way to measure flux rather than concentration, and is interpreted against pathway models [[ref-d01-d03-reactome]].

## Workflow and stakeholders

Research metabolomics runs through core facilities in [academic research institutions](/stakeholders/academic-research-institutions) and [academic medical centers](/stakeholders/academic-medical-centers), with use by [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) for drug metabolism and toxicity work linked to [toxicity and efficacy prediction](/domains/ai-drug-discovery-and-development/toxicity-and-efficacy-prediction). Clinically, targeted metabolite measurement is long-established and high-volume: newborn screening for inborn errors of metabolism, organic acid and acylcarnitine profiling, and therapeutic drug monitoring, all performed by [diagnostic laboratories](/stakeholders/diagnostic-laboratories) within the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) and interpreted alongside [laboratory diagnostics](/domains/medical-diagnostics/laboratory-diagnostics).

## Data, algorithms and AI

Processing involves peak detection, retention-time alignment across runs, isotope and adduct grouping, and feature quantification — each with parameters that materially change results. Annotation uses spectral library matching, in silico fragmentation prediction, molecular formula assignment from accurate mass and isotope patterns, and machine-learned structure prediction from spectra, which has substantially improved candidate ranking for compounds absent from libraries. Statistical analysis must handle batch and instrument drift, which in metabolomics is severe enough that pooled quality-control samples are injected throughout a run to model and correct it. Pathway-level interpretation is weaker than in transcriptomics because metabolite-pathway mappings are incomplete and many metabolites participate in many pathways.

## Standards and infrastructure

Open spectral formats and minimum reporting conventions support reuse, and public deposition goes to dedicated repositories [[ref-d01-d03-metabolomics-workbench]]. Curated compound resources provide structures, spectra and biological context [[ref-d01-d03-wishart-2022-hmdb]]. Clinical results are coded in [LOINC](/standards/loinc) and delivered by [HL7 FHIR](/standards/hl7-fhir); chemical identity in research contexts uses InChI and SMILES. Infrastructure needs careful sample-handling metadata — collection time, fasting state, tube type, freeze-thaw cycles — because all materially affect measurements.

## Regulation, privacy and risk

Research engages the [Common Rule](/regulations/common-rule), [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr) as for other human-sample work. Clinical metabolite assays operate under laboratory regulation — CLIA certification in the United States — with kits subject to [FDA medical device oversight](/regulations/fda-medical-device-oversight) or European [IVDR](/regulations/eu-ivdr); newborn screening programmes additionally sit within state or national public health law, which varies by jurisdiction. A distinctive privacy consideration is that metabolomic profiles can reveal diet, alcohol, tobacco and medication exposure, which may be sensitive independently of genetic information.

## Limitations and challenges

A large fraction of features in untargeted experiments remain unidentified, so discovery often yields statistically robust but chemically anonymous markers. Coverage depends on extraction and platform, so no study sees the whole metabolome. Pre-analytical variability — time to freezing, fasting state, time of day, recent meals — frequently exceeds the disease effect being sought. Instrument drift requires active correction. Absolute quantification needs standards that do not exist for many compounds. And because metabolites are shared endpoints of many processes, associations are especially prone to confounding by diet, medication and microbiome.

## Economics and adoption

Clinical targeted metabolomics is among the most cost-effective and widely deployed molecular testing in existence, newborn screening being the canonical example. Untargeted research metabolomics is comparatively inexpensive per sample but expensive in expert interpretation time, and its translation rate into validated clinical tests has been modest relative to publication volume.

## Research directions

Priorities include large-scale authentic-standard spectral libraries, computational structure elucidation from spectra, single-cell and spatial metabolomics, flux measurement in human tissue, microbiome-host metabolite attribution, exposome characterisation, and harmonised pre-analytical protocols so that cohorts become comparable.

## Practical example

Hypothetical example: in an invented liver inflammation study, plasma from 120 synthetic participants is profiled untargeted, with pooled quality-control samples every ten injections. A fabricated 7,800 features are detected, of which an invented 31% receive a confident annotation. Forty-two features differ between groups; after targeted follow-up with authentic standards, an invented bile acid ratio replicates while three lipid features do not, and the team notes that fasting status was inconsistently recorded in part of the cohort — a limitation reported rather than omitted. All figures are invented.
