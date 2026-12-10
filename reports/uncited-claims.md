# Uncited claims report

Generated 2026-12-10 by `npm run check:claims`. Do not edit by hand, and do not edit articles just to shorten this list.

## What this is

A worklist for human reviewers. It lists every sentence (or table row) in the domain and subdomain articles that contains a **number**, a **date** or a **regulatory statement** and has no `[[ref-id]]` citation in the same sentence.

It is a set of text heuristics (`lib/claims.ts`), not a fact checker:

- A listed sentence is not known to be wrong. It is a sentence whose claim cannot be traced to a source from the text alone.
- Citations are matched per sentence. A sentence supported by a citation in a neighbouring sentence is still listed.
- *Number* ignores digits inside names (HbA1c, ICD-10, 21 CFR Part 11, ISO 13485, Phase 3). *Date* means a year or a month with a day or year. *Regulatory* means the sentence names a regulator or law, or uses words of legal effect (approved, cleared, required to, final rule, guidance…). Common words such as "approved" produce false positives.
- Sentences in a `Practical example` section are hypothetical by design and are counted separately; they are listed with the tag *hypothetical*.

## Totals

| Measure | Count |
|---|---|
| Articles scanned | 180 |
| Sentences and table rows scanned | 9,779 |
| Claim sentences that carry a citation | 386 |
| **Claim sentences with no citation** (outside hypothetical examples) | **798** |
| … containing a number | 92 |
| … containing a date | 90 |
| … containing a regulatory statement | 661 |
| Uncited sentences inside hypothetical examples | 194 |

A sentence can fall into more than one kind, so the three kinds add up to more than the total.

## By article

| Id | Article | Uncited claims | Cited claims | Sentences |
|---|---|---|---|---|
| d01 | AI drug discovery and development | 11 | 4 | 123 |
| d01-s1 | AI drug discovery and development › Molecular generation and design | 3 | 0 | 37 |
| d01-s2 | AI drug discovery and development › Drug-target identification | 1 | 1 | 39 |
| d01-s3 | AI drug discovery and development › Virtual drug screening | 1 | 0 | 39 |
| d01-s4 | AI drug discovery and development › Drug repurposing | 10 | 0 | 42 |
| d01-s5 | AI drug discovery and development › Toxicity and efficacy prediction | 5 | 0 | 45 |
| d02 | Genomics and precision medicine | 10 | 6 | 117 |
| d02-s1 | Genomics and precision medicine › Genomic sequencing | 3 | 0 | 40 |
| d02-s2 | Genomics and precision medicine › Pharmacogenomics | 3 | 2 | 48 |
| d02-s3 | Genomics and precision medicine › Genetic variant interpretation | 5 | 0 | 54 |
| d02-s4 | Genomics and precision medicine › Personalized treatment selection | 6 | 1 | 46 |
| d02-s5 | Genomics and precision medicine › Gene therapy informatics | 5 | 3 | 49 |
| d03 | Multi-omics and computational biology | 5 | 2 | 119 |
| d03-s1 | Multi-omics and computational biology › Proteomics | 3 | 0 | 43 |
| d03-s2 | Multi-omics and computational biology › Transcriptomics | 3 | 0 | 39 |
| d03-s3 | Multi-omics and computational biology › Metabolomics | 2 | 0 | 43 |
| d03-s4 | Multi-omics and computational biology › Epigenomics | 4 | 0 | 51 |
| d03-s5 | Multi-omics and computational biology › Single-cell and spatial biology | 3 | 0 | 51 |
| d04 | Systems biology and network medicine | 5 | 4 | 110 |
| d04-s1 | Systems biology and network medicine › Disease interaction networks | 1 | 1 | 38 |
| d04-s2 | Systems biology and network medicine › Protein interaction networks | 1 | 1 | 41 |
| d04-s3 | Systems biology and network medicine › Biological pathway modeling | 1 | 0 | 43 |
| d04-s4 | Systems biology and network medicine › Computational disease modeling | 3 | 1 | 37 |
| d04-s5 | Systems biology and network medicine › Mechanistic biological simulations | 2 | 1 | 39 |
| d05 | Clinical trials and research intelligence | 17 | 5 | 92 |
| d05-s1 | Clinical trials and research intelligence › Patient recruitment and matching | 3 | 1 | 48 |
| d05-s2 | Clinical trials and research intelligence › Clinical trial design | 5 | 0 | 46 |
| d05-s3 | Clinical trials and research intelligence › Synthetic control arms | 4 | 2 | 38 |
| d05-s4 | Clinical trials and research intelligence › Real-world evidence analytics | 4 | 1 | 37 |
| d05-s5 | Clinical trials and research intelligence › Decentralized clinical trials | 2 | 3 | 39 |
| d06 | Medical diagnostics | 12 | 4 | 84 |
| d06-s1 | Medical diagnostics › Radiology AI | 3 | 2 | 46 |
| d06-s2 | Medical diagnostics › Digital pathology | 3 | 1 | 41 |
| d06-s3 | Medical diagnostics › ECG interpretation | 3 | 1 | 43 |
| d06-s4 | Medical diagnostics › Laboratory diagnostics | 3 | 2 | 42 |
| d06-s5 | Medical diagnostics › Multimodal diagnostics | 3 | 0 | 44 |
| d07 | Clinical decision support | 10 | 8 | 111 |
| d07-s1 | Clinical decision support › Differential diagnosis | 0 | 2 | 37 |
| d07-s2 | Clinical decision support › Treatment recommendations | 1 | 1 | 34 |
| d07-s3 | Clinical decision support › Medication safety | 2 | 1 | 38 |
| d07-s4 | Clinical decision support › Clinical risk prediction | 3 | 2 | 40 |
| d07-s5 | Clinical decision support › Clinical guideline intelligence | 0 | 1 | 36 |
| d08 | Clinical documentation | 4 | 9 | 98 |
| d08-s1 | Clinical documentation › Ambient AI scribes | 1 | 4 | 43 |
| d08-s2 | Clinical documentation › Medical transcription | 0 | 2 | 43 |
| d08-s3 | Clinical documentation › Automated clinical notes | 2 | 2 | 44 |
| d08-s4 | Clinical documentation › Clinical summarization | 1 | 3 | 46 |
| d08-s5 | Clinical documentation › Documentation quality | 0 | 1 | 44 |
| d09 | Specialty medicine | 5 | 2 | 100 |
| d09-s1 | Specialty medicine › Oncology AI | 2 | 0 | 39 |
| d09-s2 | Specialty medicine › Cardiovascular AI | 2 | 1 | 40 |
| d09-s3 | Specialty medicine › Neurological AI | 3 | 2 | 39 |
| d09-s4 | Specialty medicine › Nephrology AI | 1 | 2 | 41 |
| d09-s5 | Specialty medicine › Ophthalmology AI | 1 | 5 | 40 |
| d10 | Virtual healthcare | 12 | 9 | 98 |
| d10-s1 | Virtual healthcare › Telemedicine | 0 | 3 | 34 |
| d10-s2 | Virtual healthcare › Virtual nursing | 1 | 1 | 32 |
| d10-s3 | Virtual healthcare › Remote consultations | 3 | 0 | 33 |
| d10-s4 | Virtual healthcare › Symptom assessment | 2 | 3 | 44 |
| d10-s5 | Virtual healthcare › Digital therapeutics | 7 | 2 | 37 |
| d11 | Medical devices | 13 | 8 | 92 |
| d11-s1 | Medical devices › AI-enabled medical devices | 9 | 4 | 39 |
| d11-s2 | Medical devices › Embedded medical software | 3 | 1 | 37 |
| d11-s3 | Medical devices › Implantable devices | 2 | 2 | 37 |
| d11-s4 | Medical devices › Smart infusion systems | 2 | 3 | 41 |
| d11-s5 | Medical devices › Dialysis technology | 3 | 1 | 44 |
| d12 | Medical robotics | 16 | 4 | 94 |
| d12-s1 | Medical robotics › Robotic surgery | 0 | 4 | 39 |
| d12-s2 | Medical robotics › Rehabilitation robotics | 0 | 3 | 37 |
| d12-s3 | Medical robotics › Hospital delivery robots | 2 | 0 | 45 |
| d12-s4 | Medical robotics › Laboratory automation | 0 | 2 | 43 |
| d12-s5 | Medical robotics › Assistive robotics | 0 | 1 | 35 |
| d13 | Wearables and remote monitoring | 17 | 1 | 132 |
| d13-s1 | Wearables and remote monitoring › Biosensors | 2 | 0 | 48 |
| d13-s2 | Wearables and remote monitoring › Continuous glucose monitoring | 2 | 4 | 45 |
| d13-s3 | Wearables and remote monitoring › Cardiac monitoring | 4 | 2 | 49 |
| d13-s4 | Wearables and remote monitoring › Sleep analytics | 4 | 2 | 50 |
| d13-s5 | Wearables and remote monitoring › Fall detection | 0 | 1 | 44 |
| d14 | Emergency and critical care technology | 7 | 5 | 107 |
| d14-s1 | Emergency and critical care technology › ICU intelligence | 2 | 1 | 45 |
| d14-s2 | Emergency and critical care technology › Emergency triage | 1 | 1 | 44 |
| d14-s3 | Emergency and critical care technology › Ambulance systems | 4 | 0 | 47 |
| d14-s4 | Emergency and critical care technology › Sepsis prediction | 3 | 5 | 50 |
| d14-s5 | Emergency and critical care technology › Continuous vital-sign analytics | 2 | 2 | 47 |
| d15 | Healthcare digital twins | 7 | 5 | 112 |
| d15-s1 | Healthcare digital twins › Patient digital twins | 4 | 2 | 51 |
| d15-s2 | Healthcare digital twins › Organ simulation | 2 | 3 | 54 |
| d15-s3 | Healthcare digital twins › Hospital simulation | 2 | 1 | 49 |
| d15-s4 | Healthcare digital twins › Surgical simulation | 1 | 3 | 49 |
| d15-s5 | Healthcare digital twins › Medical device simulation | 9 | 3 | 60 |
| d16 | Electronic health records | 3 | 8 | 92 |
| d16-s1 | Electronic health records › EHR platforms | 1 | 1 | 36 |
| d16-s2 | Electronic health records › Electronic medical records | 2 | 2 | 33 |
| d16-s3 | Electronic health records › Computerized physician order entry | 2 | 2 | 41 |
| d16-s4 | Electronic health records › Patient portals | 2 | 4 | 33 |
| d16-s5 | Electronic health records › Longitudinal patient records | 2 | 0 | 45 |
| d17 | Healthcare interoperability | 14 | 6 | 96 |
| d17-s1 | Healthcare interoperability › HL7 FHIR | 5 | 2 | 42 |
| d17-s2 | Healthcare interoperability › HL7 v2 | 0 | 2 | 36 |
| d17-s3 | Healthcare interoperability › Health information exchanges | 2 | 2 | 46 |
| d17-s4 | Healthcare interoperability › DICOM | 2 | 1 | 45 |
| d17-s5 | Healthcare interoperability › Healthcare API infrastructure | 3 | 2 | 47 |
| d18 | Healthcare data engineering | 3 | 2 | 108 |
| d18-s1 | Healthcare data engineering › Clinical data warehouses | 1 | 1 | 34 |
| d18-s2 | Healthcare data engineering › Healthcare data lakes | 1 | 1 | 40 |
| d18-s3 | Healthcare data engineering › ETL pipelines | 2 | 0 | 48 |
| d18-s4 | Healthcare data engineering › Patient identity resolution | 2 | 2 | 47 |
| d18-s5 | Healthcare data engineering › Synthetic healthcare data | 2 | 1 | 47 |
| d19 | Biomedical knowledge engineering | 6 | 3 | 114 |
| d19-s1 | Biomedical knowledge engineering › Medical ontologies | 2 | 1 | 42 |
| d19-s2 | Biomedical knowledge engineering › Disease knowledge graphs | 1 | 0 | 48 |
| d19-s3 | Biomedical knowledge engineering › Semantic search | 2 | 0 | 43 |
| d19-s4 | Biomedical knowledge engineering › GraphRAG | 4 | 0 | 45 |
| d19-s5 | Biomedical knowledge engineering › Medical terminology systems | 3 | 0 | 43 |
| d20 | Healthcare cloud and computing | 7 | 4 | 106 |
| d20-s1 | Healthcare cloud and computing › Healthcare cloud platforms | 1 | 3 | 42 |
| d20-s2 | Healthcare cloud and computing › Edge computing | 3 | 0 | 53 |
| d20-s3 | Healthcare cloud and computing › Distributed systems | 0 | 1 | 52 |
| d20-s4 | Healthcare cloud and computing › High-performance computing | 2 | 0 | 48 |
| d20-s5 | Healthcare cloud and computing › Federated learning | 2 | 0 | 50 |
| d21 | Hospital operations intelligence | 13 | 3 | 119 |
| d21-s1 | Hospital operations intelligence › Bed management | 0 | 2 | 42 |
| d21-s2 | Hospital operations intelligence › Patient flow optimization | 2 | 0 | 51 |
| d21-s3 | Hospital operations intelligence › Workforce scheduling | 2 | 0 | 49 |
| d21-s4 | Hospital operations intelligence › Capacity forecasting | 0 | 0 | 44 |
| d21-s5 | Hospital operations intelligence › Resource allocation | 1 | 1 | 58 |
| d22 | Healthcare supply chain | 9 | 5 | 100 |
| d22-s1 | Healthcare supply chain › Pharmaceutical logistics | 2 | 3 | 37 |
| d22-s2 | Healthcare supply chain › Medical equipment procurement | 4 | 2 | 39 |
| d22-s3 | Healthcare supply chain › Inventory forecasting | 2 | 1 | 48 |
| d22-s4 | Healthcare supply chain › Supplier intelligence | 6 | 2 | 38 |
| d22-s5 | Healthcare supply chain › Cold-chain monitoring | 4 | 1 | 44 |
| d23 | Revenue cycle management | 16 | 8 | 121 |
| d23-s1 | Revenue cycle management › Medical billing | 1 | 3 | 49 |
| d23-s2 | Revenue cycle management › Automated medical coding | 3 | 1 | 48 |
| d23-s3 | Revenue cycle management › Claims processing | 6 | 2 | 58 |
| d23-s4 | Revenue cycle management › Denial management | 7 | 1 | 53 |
| d23-s5 | Revenue cycle management › Payment reconciliation | 2 | 4 | 59 |
| d24 | Health insurance technology | 26 | 5 | 94 |
| d24-s1 | Health insurance technology › Insurance eligibility | 3 | 3 | 51 |
| d24-s2 | Health insurance technology › Prior authorization | 15 | 3 | 55 |
| d24-s3 | Health insurance technology › Actuarial modeling | 7 | 2 | 49 |
| d24-s4 | Health insurance technology › Fraud detection | 6 | 1 | 56 |
| d24-s5 | Health insurance technology › Risk adjustment | 4 | 3 | 53 |
| d25 | Pharmaceutical and pharmacy technology | 13 | 4 | 110 |
| d25-s1 | Pharmaceutical and pharmacy technology › Electronic prescribing | 3 | 0 | 36 |
| d25-s2 | Pharmaceutical and pharmacy technology › Pharmacy management | 3 | 0 | 37 |
| d25-s3 | Pharmaceutical and pharmacy technology › Medication adherence | 3 | 1 | 42 |
| d25-s4 | Pharmaceutical and pharmacy technology › Pharmacovigilance | 9 | 2 | 41 |
| d25-s5 | Pharmaceutical and pharmacy technology › Pharmaceutical manufacturing | 4 | 0 | 43 |
| d26 | Public health intelligence | 5 | 3 | 90 |
| d26-s1 | Public health intelligence › Epidemiological modeling | 2 | 0 | 32 |
| d26-s2 | Public health intelligence › Infectious disease surveillance | 1 | 2 | 40 |
| d26-s3 | Public health intelligence › Outbreak prediction | 2 | 1 | 40 |
| d26-s4 | Public health intelligence › Environmental health | 3 | 2 | 36 |
| d26-s5 | Public health intelligence › Population risk assessment | 2 | 0 | 43 |
| d27 | Consumer and preventive health | 10 | 6 | 76 |
| d27-s1 | Consumer and preventive health › Personalized nutrition | 2 | 3 | 38 |
| d27-s2 | Consumer and preventive health › Fitness intelligence | 3 | 2 | 41 |
| d27-s3 | Consumer and preventive health › Mental health technology | 3 | 3 | 37 |
| d27-s4 | Consumer and preventive health › Preventive screening | 3 | 0 | 40 |
| d27-s5 | Consumer and preventive health › Health coaching | 1 | 2 | 43 |
| d28 | Aging, disability and long-term care | 10 | 4 | 98 |
| d28-s1 | Aging, disability and long-term care › Senior care technology | 3 | 1 | 46 |
| d28-s2 | Aging, disability and long-term care › Home health automation | 2 | 0 | 48 |
| d28-s3 | Aging, disability and long-term care › Assisted living systems | 1 | 0 | 46 |
| d28-s4 | Aging, disability and long-term care › Palliative care technology | 2 | 0 | 49 |
| d28-s5 | Aging, disability and long-term care › Caregiver coordination | 3 | 2 | 52 |
| d29 | Healthcare cybersecurity | 12 | 8 | 104 |
| d29-s1 | Healthcare cybersecurity › Medical device security | 5 | 2 | 49 |
| d29-s2 | Healthcare cybersecurity › Ransomware defense | 3 | 4 | 52 |
| d29-s3 | Healthcare cybersecurity › Clinical network security | 1 | 4 | 54 |
| d29-s4 | Healthcare cybersecurity › Patient data protection | 8 | 3 | 57 |
| d29-s5 | Healthcare cybersecurity › Infrastructure resilience | 1 | 2 | 52 |
| d30 | Healthcare regulatory intelligence | 43 | 8 | 105 |
| d30-s1 | Healthcare regulatory intelligence › HIPAA compliance | 17 | 5 | 52 |
| d30-s2 | Healthcare regulatory intelligence › FDA regulatory intelligence | 23 | 6 | 54 |
| d30-s3 | Healthcare regulatory intelligence › Clinical AI governance | 14 | 5 | 68 |
| d30-s4 | Healthcare regulatory intelligence › Healthcare auditing | 6 | 2 | 67 |
| d30-s5 | Healthcare regulatory intelligence › Patient safety monitoring | 5 | 3 | 54 |

## Sentences

### d01 · AI drug discovery and development

`content/domains/ai-drug-discovery-and-development.md` · 11 uncited claims (+4 in the hypothetical example)

**Historical development**

- [date] Computer-aided drug design grew in the 1970s and 1980s as protein crystal structures became available and force-field methods made energy calculations tractable; molecular docking programs for rigid and then flexible ligands followed.
- [date] High-throughput screening industrialised empirical discovery in the 1990s: robotic plates testing large compound collections against one assay.
- [date] Machine learning entered as a better QSAR engine, then as representation learning on molecular graphs, and from the late 2010s as generative modelling.

**Scientific and technical foundations**

- [regulatory] Concentration at the site of action over time, determined by absorption, plasma protein binding, tissue distribution, metabolism (largely cytochrome P450 enzymes) and renal or biliary clearance.

**Stakeholders**

- [regulatory] [Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies) fund and own programmes; [drug discovery laboratories](/stakeholders/drug-discovery-laboratories) and [contract research organizations](/stakeholders/contract-research-organ…

**Public datasets**

- [regulatory] [ChEMBL](/data-sources#ds-chembl) for curated bioactivities, [PubChem](/data-sources#ds-pubchem) for compounds and screens, [Protein Data Bank](/data-sources#ds-pdb) for experimental structures, [AlphaFold Protein Structure Database](/data-sources#ds-alphafold-db) for predicted models, [UniProt](/data-sources#ds-uni…

**Regulatory considerations**

- [number, regulatory] Human studies in the United States require an [Investigational New Drug application and compliance with 21 CFR Parts 50, 56 and 312](/regulations/fda-clinical-trial-requirements); research involving human subjects may also fall under the [Common Rule](/regulations/common-rule); trial conduct follows [ICH E6 Good Cli…
- [regulatory] A companion diagnostic developed alongside a therapy is regulated as a device under [FDA medical device oversight](/regulations/fda-medical-device-oversight).
- [regulatory] European trials and data handling engage [GDPR](/regulations/gdpr), and AI systems used in regulated contexts may engage the [EU AI Act](/regulations/eu-ai-act) depending on use.
- [regulatory] Regulators assess the product's evidence, not the discovery method; computational results typically support prioritisation and study design rather than substituting for required studies.

**Privacy and cybersecurity risks**

- [regulatory] Standard defensive controls include strict segmentation between research and corporate networks, least-privilege access to compound registries, logging of bulk exports, and supply-chain review of scientific software — conceptually aligned with the [NIST Cybersecurity Framework](/regulations/nist-csf) and discussed f…

**Practical example**

- [number, *hypothetical*] No experimental structure exists, so the group uses a predicted model, identifies a pocket adjacent to the hinge region, and docks a make-on-demand library of synthetic size "~400 million" entries, retaining the top 0.01% by score.
- [number, *hypothetical*] Clustering yields 60 diverse scaffolds; chemists order 48, of which 31 are delivered.
- [number, *hypothetical*] Biochemical assay confirms 5 compounds with measurable inhibition — a hit rate the team records honestly alongside the 43 inactives, and feeds both into retraining.
- [number, *hypothetical*] The resulting lead shows adequate microsomal stability in a synthetic assay but fails a hypothetical 14-day rodent toxicology study with liver findings, and the programme returns to the second scaffold.

### d01-s1 · AI drug discovery and development › Molecular generation and design

`content/subdomains/ai-drug-discovery-and-development/molecular-generation-and-design.md` · 3 uncited claims (+2 in the hypothetical example)

**Overview**

- [regulatory] The field covers small molecules, peptides, antibodies and de novo proteins, and it is inseparable from the property predictors that score the output and the synthetic chemistry that must realise it.

**How it works**

- [regulatory] Reinforcement learning rewards a generator for producing molecules that score well on surrogate predictors, with a penalty keeping it near realistic chemistry so it does not collapse into degenerate structures that fool the scorer.

**Economics and adoption**

- [regulatory] Adoption is widespread for analogue enumeration and idea generation in lead optimisation, and more selective for fully de novo programmes.

**Practical example**

- [number, regulatory, *hypothetical*] A pocket-conditioned 3D generator proposes 12,000 analogues; filters for synthetic accessibility and predicted clearance reduce this to 310; chemists synthesise 24.
- [number, *hypothetical*] In this invented scenario 9 retain potency, 4 of those improve the predicted liability, and 1 is selected for profiling — with all numbers fabricated for illustration.

### d01-s2 · AI drug discovery and development › Drug-target identification

`content/subdomains/ai-drug-discovery-and-development/drug-target-identification.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] Target work on human samples engages consent and governance: in the United States the [Common Rule](/regulations/common-rule) may apply to human-subjects research, and genomic data handling engages the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) when data derive from covered entities, or [GDPR](/regulation…

### d01-s3 · AI drug discovery and development › Virtual drug screening

`content/subdomains/ai-drug-discovery-and-development/virtual-drug-screening.md` · 1 uncited claim (+3 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Regulatory relevance begins when results feed nonclinical packages supporting an investigational application under [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements).

**Practical example**

- [number, *hypothetical*] Hypothetical example: against the invented target "KNX-7", a team docks an enumerated library of synthetic size "~400 million".
- [number, *hypothetical*] A surrogate model pre-ranks the library, the top 2% is docked fully, and clustering of the best-scoring 40,000 poses yields 60 scaffolds.
- [number, *hypothetical*] Chemists order 48; 31 arrive; 5 show measurable inhibition in an invented biochemical assay, two of which are later shown to be aggregators and discarded.

### d01-s4 · AI drug discovery and development › Drug repurposing

`content/subdomains/ai-drug-discovery-and-development/drug-repurposing.md` · 10 uncited claims (+2 in the hypothetical example)

**Overview**

- [regulatory] Drug repurposing seeks new indications for molecules that have already been through human exposure — approved products, discontinued candidates with clean safety records, and compounds that failed on efficacy rather than toxicity.
- [regulatory] Its constraint is equally structural: weaker exclusivity reduces the commercial incentive to fund the confirmatory trials that approval still requires.

**Plain-language explanation**

- [regulatory] Every approved medicine has been given to thousands of people, so a great deal is known about what doses are tolerable and what harms to watch for.

**How it works**

- [regulatory] Approved-drug libraries are screened in disease-relevant cellular assays, which requires no mechanistic hypothesis at all.

**Workflow and stakeholders**

- [regulatory] Hypotheses arise in [academic research institutions](/stakeholders/academic-research-institutions), patient advocacy groups and companies, then require a sponsor to run trials and, for a formal label change, to assemble a submission to the [FDA](/stakeholders/fda) or [European Medicines Agency](/stakeholders/europea…

**Data, algorithms and AI**

- [regulatory] Inputs include drug-target annotations, approved labels and adverse event reports, perturbation expression datasets, ontology-mapped disease terms, literature, and claims or EHR data standardised to the [OMOP CDM](/standards/omop-cdm).

**Regulation, privacy and risk**

- [regulatory] A new indication requires evidence meeting the same standard as any approval under [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) and [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp).
- [regulatory] Observational analyses using patient data engage the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) in the United States and [GDPR](/regulations/gdpr) in Europe.

**Limitations and challenges**

- [regulatory] Exposure at the approved dose and route may be insufficient for the new target.

**Research directions**

- [regulatory] Priorities include target-trial emulation standards for drug-outcome questions, negative-control calibration of observational pipelines, dose- and exposure-aware signature methods, repurposing for rare diseases with regulatory incentives, and transparent provenance for graph-derived hypotheses.

**Practical example**

- [regulatory, *hypothetical*] Hypothetical example: a knowledge graph proposes that the invented approved drug "Zalmirex", licensed for a skin condition, may act on the invented fibrosis target "KNX-7".
- [regulatory, *hypothetical*] The team nonetheless proceeds to a small mechanistic study measuring target engagement at the approved dose.

### d01-s5 · AI drug discovery and development › Toxicity and efficacy prediction

`content/subdomains/ai-drug-discovery-and-development/toxicity-and-efficacy-prediction.md` · 5 uncited claims (+1 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] [Contract research organizations](/stakeholders/contract-research-organizations) perform the confirmatory in vitro and animal studies; safety pharmacologists and toxicologists interpret discrepancies; regulators review the resulting nonclinical package.
- [regulatory] Post-approval, the same endpoints reappear as signals in [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance).

**Standards and infrastructure**

- [regulatory] Nonclinical safety expectations follow international guidance from the ICH framework, and study conduct follows good laboratory practice where required; submission datasets use [CDISC](/standards/cdisc) standards for nonclinical and clinical data.

**Regulation, privacy and risk**

- [regulatory] Computational predictions are generally used to prioritise and to design studies rather than to replace them; required nonclinical testing before human exposure is set out under [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements), with international alignment through ICH.
- [date, regulatory] Regulatory interest in reducing animal testing is active in several jurisdictions, but accepted alternatives are endpoint-specific, so claims that in silico methods substitute for toxicology studies should be treated as jurisdiction- and context-dependent as of 2026.

**Practical example**

- [number, regulatory, *hypothetical*] An invented microsomal assay confirms rapid clearance; a fabricated patch-clamp measurement puts the hERG margin at roughly 20-fold over the projected efficacious exposure.

### d02 · Genomics and precision medicine

`content/domains/genomics-and-precision-medicine.md` · 10 uncited claims (+3 in the hypothetical example)

**Historical development**

- [date] Massively parallel short-read sequencing in the late 2000s collapsed cost and shifted the bottleneck to analysis and interpretation.

**Scientific and technical foundations**

- [regulatory] The relevant variant classes are single nucleotide variants, small insertions and deletions, copy-number changes, structural rearrangements, repeat expansions and changes to splicing or regulatory sequence.

**Healthcare workflow**

- [regulatory] In oncology the result feeds a molecular tumour board that matches findings to approved therapies or trials, linking to [clinical trials and research intelligence](/domains/clinical-trials-and-research-intelligence) and [oncology AI](/domains/specialty-medicine/oncology-ai).

**Stakeholders**

- [regulatory] [Diagnostic laboratories](/stakeholders/diagnostic-laboratories) perform and interpret testing; [academic medical centers](/stakeholders/academic-medical-centers) run molecular tumour boards and rare-disease programmes; [physicians](/stakeholders/physicians) order and act; [pharmacists](/stakeholders/pharmacists) ap…

**Representative companies and institutions**

- [regulatory] Product portfolios and regulatory status change; verify specifics before relying on them.

**Regulatory considerations**

- [regulatory] Test kits and companion diagnostics are devices under [FDA medical device oversight](/regulations/fda-medical-device-oversight), with interpretation software potentially falling under [Software as a Medical Device](/regulations/samd) concepts; in Europe, [IVDR](/regulations/eu-ivdr) governs in vitro diagnostics.
- [regulatory] Privacy obligations arise under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and, in Europe, [GDPR](/regulations/gdpr), which treats genetic data as a special category.
- [regulatory] Research use engages the [Common Rule](/regulations/common-rule); patient access to results engages the [21st Century Cures Act](/regulations/21st-century-cures-act) and information-blocking rules.

**Privacy and cybersecurity risks**

- [regulatory] Direct-to-consumer datasets have distinct exposure paths, including law-enforcement access and corporate transfer in insolvency, that differ from clinical data governance.

**Limitations**

- [regulatory] Non-coding and regulatory variant interpretation remains weak.

**Practical example**

- [number, *hypothetical*] Hypothetical example: a fictional 7-year-old with an invented syndrome of early-onset hearing loss and renal anomalies undergoes trio exome sequencing.
- [number, regulatory, *hypothetical*] Synthetic results: 4.1 million variants called; filtering to rare, protein-altering variants in genes matching the phenotype terms leaves 11 candidates; a de novo missense change in the invented gene "AURX3" is prioritised because it is absent from population databases, predicted damaging, and the gene's fictional a…
- [regulatory, *hypothetical*] The laboratory classifies it as likely pathogenic, explicitly noting that de novo status and absence from controls carry the evidence weight while the computational prediction is supporting only.

### d02-s1 · Genomics and precision medicine › Genomic sequencing

`content/subdomains/genomics-and-precision-medicine/genomic-sequencing.md` · 3 uncited claims (+2 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] Clinical validation, proficiency testing and ongoing quality control are regulatory obligations, not optional engineering practice; results pass to [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation) before reaching a clinician.

**Regulation, privacy and risk**

- [regulatory] US clinical laboratories require CLIA certification; test kits and companion diagnostics fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight), and European in vitro diagnostics under [IVDR](/regulations/eu-ivdr).
- [regulatory] Patient data handling engages the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr).

**Practical example**

- [number, *hypothetical*] Quality control shows one sample with an invented contamination estimate of 4%, triggering re-extraction rather than reporting.
- [number, *hypothetical*] After realignment, the pipeline calls a fabricated 4.1 million variants in the proband, which annotation and filtering reduce to 11 phenotype-relevant candidates passed to curation.

### d02-s2 · Genomics and precision medicine › Pharmacogenomics

`content/subdomains/genomics-and-precision-medicine/pharmacogenomics.md` · 3 uncited claims

**How it works**

- [regulatory] Cytochrome P450 enzymes (notably CYP2D6, CYP2C19, CYP2C9), thiopurine methyltransferase, dihydropyrimidine dehydrogenase and UGT1A1 determine clearance.

**Regulation, privacy and risk**

- [regulatory] Tests are regulated under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or, in Europe, [IVDR](/regulations/eu-ivdr); interpretive software may raise [Software as a Medical Device](/regulations/samd) questions, and decision support transparency expectations arise under [ONC HTI-1](/regulat…
- [regulatory] Data handling engages the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr).

### d02-s3 · Genomics and precision medicine › Genetic variant interpretation

`content/subdomains/genomics-and-precision-medicine/genetic-variant-interpretation.md` · 5 uncited claims (+2 in the hypothetical example)

**How it works**

- [regulatory] **De novo occurrence.**

**Regulation, privacy and risk**

- [regulatory] Laboratories are accredited under CLIA in the United States, and reports are regulated artefacts; interpretive software may raise [Software as a Medical Device](/regulations/samd) considerations, and tests may fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or European [IVDR](/re…
- [regulatory] Patient data are protected under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr).

**Limitations and challenges**

- [regulatory] Non-coding, regulatory and structural variants lack mature interpretive frameworks.

**Research directions**

- [regulatory] Key directions include saturation functional assays to retire uncertain calls at scale, calibrated probabilistic frameworks replacing categorical rules, ancestry-inclusive reference data, interpretation of regulatory variation, automated evidence extraction from literature with verifiable provenance, and benchmarks …

**Practical example**

- [number, regulatory, *hypothetical*] Hypothetical example: a de novo missense change in the invented gene "AURX3" is absent from population databases, falls at a position conserved across a fabricated alignment of 60 species, and lies in a gene with an invented high constraint score.
- [regulatory, *hypothetical*] The laboratory classifies it as likely pathogenic, recording explicitly that de novo status and absence from controls carry the weight while the computational prediction is supporting only.

### d02-s4 · Genomics and precision medicine › Personalized treatment selection

`content/subdomains/genomics-and-precision-medicine/personalized-treatment-selection.md` · 6 uncited claims (+2 in the hypothetical example)

**Plain-language explanation**

- [regulatory] Testing the tumour finds the fault and points to the drug — and sometimes the fault matters more than where the cancer started, so a drug may be approved for the fault rather than the organ.

**How it works**

- [regulatory] Matching is a knowledge problem: the rules change as approvals and evidence change, so a curated, versioned knowledge base is required rather than a static table.

**Workflow and stakeholders**

- [regulatory] Access to matched therapy often depends on payer coverage and on trial availability, connecting to [prior authorization](/domains/health-insurance-technology/prior-authorization) and [patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching).

**Regulation, privacy and risk**

- [regulatory] Companion diagnostics are regulated devices under [FDA medical device oversight](/regulations/fda-medical-device-oversight), European equivalents under [IVDR](/regulations/eu-ivdr), and software that recommends treatment may fall within [Software as a Medical Device](/regulations/samd) or the [FDA clinical decision …
- [regulatory] Transparency expectations for decision support in certified health IT arise under [ONC HTI-1](/regulations/onc-hti-1), and risk management frameworks such as the [NIST AI Risk Management Framework](/regulations/nist-ai-rmf) and the [EU AI Act](/regulations/eu-ai-act) are increasingly relevant.
- [regulatory] Patient data engage the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr).

**Practical example**

- [regulatory, *hypothetical*] The invented molecular tumour board notes that the fusion has no matched agent but an open trial exists, while the instability finding supports an approved tumour-agnostic immunotherapy option.
- [regulatory, *hypothetical*] The board recommends the approved therapy first and records the trial as a subsequent option, documenting explicitly that the fusion's significance is uncertain.

### d02-s5 · Genomics and precision medicine › Gene therapy informatics

`content/subdomains/genomics-and-precision-medicine/gene-therapy-informatics.md` · 5 uncited claims (+2 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] [Biotechnology companies](/stakeholders/biotechnology-companies) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) sponsor; [contract development and manufacturing organizations](/stakeholders/contract-development-and-manufacturing-organizations) produce vectors and cell products; [acade…

**Regulation, privacy and risk**

- [regulatory] Data protection obligations arise under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr).
- [regulatory] Germline editing in humans is prohibited or heavily restricted across jurisdictions and is ethically distinct from somatic therapy; this article addresses somatic applications only.

**Economics and adoption**

- [regulatory] Approved products exist for a small number of conditions, typically severe monogenic diseases and some cancers.

**Research directions**

- [regulatory] Active directions include non-viral and tissue-targeted delivery, in vivo editing to avoid ex vivo manufacturing, base and prime editing to reduce double-strand-break risk, patient-variant-aware guide design, scalable unbiased off-target assays, personalised one-patient therapies with adapted regulatory pathways, an…

**Practical example**

- [regulatory, *hypothetical*] Hypothetical example: for an invented recessive disorder caused by variants in the fictional gene "AURX3", a team designs guides targeting an invented regulatory element.
- [number, *hypothetical*] The selected guide is tested in edited cells with an invented on-target editing rate of 82% and no detected off-target events above the assay's stated limit — a limit the team reports explicitly rather than claiming absence of off-target activity.

### d03 · Multi-omics and computational biology

`content/domains/multi-omics-and-computational-biology.md` · 5 uncited claims (+2 in the hypothetical example)

**Historical development**

- [date] Microarrays in the mid-1990s made genome-scale expression measurement possible, establishing both the promise and the reproducibility problems of high-dimensional biology.

**Scientific and technical foundations**

- [regulatory] The layers are connected by regulated processes with their own kinetics, which is why their correlation is moderate.

**Problems addressed**

- [regulatory] Identifying which pathways, cell types or regulatory programmes differ in disease.

**Regulatory considerations**

- [regulatory] Most multi-omics work is research, governed by human-subjects rules — in the United States the [Common Rule](/regulations/common-rule), with data protection under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) when data originate from covered entities, and in Europe [GDPR](/regulations/gdpr) plus emerging…
- [regulatory] When an omics signature becomes a clinical test, it enters device territory: US laboratory-developed tests operate under CLIA certification with an oversight framework that has changed over time, assay kits fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight), interpretive software ma…

**Practical example**

- [number, *hypothetical*] Hypothetical example: a fictional consortium studies an invented inflammatory liver condition in 60 synthetic patients and 60 controls.
- [number, *hypothetical*] Single-cell RNA sequencing of invented biopsy material yields a fabricated 240,000 cells; principal component analysis shows the first component correlates with batch rather than disease, so the team models batch explicitly rather than regressing it out blindly.

### d03-s1 · Multi-omics and computational biology › Proteomics

`content/subdomains/multi-omics-and-computational-biology/proteomics.md` · 3 uncited claims (+2 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Research proteomics on human samples engages the [Common Rule](/regulations/common-rule) in the United States and [GDPR](/regulations/gdpr) in Europe, with [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) obligations where specimens and data come from covered entities.
- [regulatory] Clinical protein assays fall within laboratory regulation — CLIA certification in the United States — and kits or interpretive software may engage [FDA medical device oversight](/regulations/fda-medical-device-oversight), [Software as a Medical Device](/regulations/samd) concepts or European [IVDR](/regulations/eu-i…

**Limitations and challenges**

- [regulatory] Coverage of the proteome is incomplete, and membrane and low-abundance regulatory proteins are systematically under-represented.

**Practical example**

- [number, *hypothetical*] Hypothetical example: in an invented study of liver inflammation, plasma from 120 synthetic participants is analysed by data-independent acquisition.
- [number, *hypothetical*] A fabricated 4,100 proteins are quantified, of which 38 differ by invented adjusted significance between groups.

### d03-s2 · Multi-omics and computational biology › Transcriptomics

`content/subdomains/multi-omics-and-computational-biology/transcriptomics.md` · 3 uncited claims (+3 in the hypothetical example)

**Overview**

- [regulatory] Transcriptomics measures which RNA molecules are present and in what quantity, providing a readout of the regulatory state of cells and tissues.

**Regulation, privacy and risk**

- [regulatory] Research use engages the [Common Rule](/regulations/common-rule), the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) where specimens derive from covered entities, and [GDPR](/regulations/gdpr) in Europe.
- [regulatory] Clinical expression tests fall under laboratory regulation and potentially [FDA medical device oversight](/regulations/fda-medical-device-oversight) or [IVDR](/regulations/eu-ivdr).

**Practical example**

- [number, *hypothetical*] Hypothetical example: in an invented study of liver inflammation, 120 synthetic biopsy samples are sequenced with cases and controls deliberately interleaved across six batches and two reference samples repeated per batch.
- [number, *hypothetical*] A fabricated 18,400 genes are quantified; the first principal component correlates with batch, so batch is modelled explicitly.
- [number, *hypothetical*] In this invented scenario 412 genes meet the chosen adjusted significance threshold, enrichment points to an invented inflammatory pathway, and deconvolution suggests much of the signal reflects a shift in macrophage proportion rather than per-cell expression change — a distinction the team reports prominently.

### d03-s3 · Multi-omics and computational biology › Metabolomics

`content/subdomains/multi-omics-and-computational-biology/metabolomics.md` · 2 uncited claims (+2 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Research engages the [Common Rule](/regulations/common-rule), [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr) as for other human-sample work.
- [regulatory] Clinical metabolite assays operate under laboratory regulation — CLIA certification in the United States — with kits subject to [FDA medical device oversight](/regulations/fda-medical-device-oversight) or European [IVDR](/regulations/eu-ivdr); newborn screening programmes additionally sit within state or national pu…

**Practical example**

- [number, *hypothetical*] Hypothetical example: in an invented liver inflammation study, plasma from 120 synthetic participants is profiled untargeted, with pooled quality-control samples every ten injections.
- [number, *hypothetical*] A fabricated 7,800 features are detected, of which an invented 31% receive a confident annotation.

### d03-s4 · Multi-omics and computational biology › Epigenomics

`content/subdomains/multi-omics-and-computational-biology/epigenomics.md` · 4 uncited claims (+3 in the hypothetical example)

**Overview**

- [regulatory] Epigenomics measures the regulatory annotations layered on top of DNA sequence: methylation of cytosines, chemical modifications of histone proteins, physical accessibility of chromatin, and the three-dimensional folding that brings distant elements together.

**How it works**

- [regulatory] Computationally, the common tasks are peak calling, differential methylation or accessibility testing, chromatin state segmentation combining multiple marks into interpretable state labels, motif enrichment to infer which transcription factors drive a set of regions, and linking regulatory elements to target genes —…

**Regulation, privacy and risk**

- [regulatory] Human-sample research engages the [Common Rule](/regulations/common-rule), [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr).
- [regulatory] Clinical methylation classifiers fall under laboratory regulation and may raise [Software as a Medical Device](/regulations/samd) questions where the classification algorithm is the test, with device oversight under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or [IVDR](/regulations/eu-i…

**Practical example**

- [number, *hypothetical*] Hypothetical example: in an invented study, methylation arrays are run on 120 synthetic liver biopsies with cases and controls balanced across chips and positions.
- [number, *hypothetical*] A fabricated 850,000 CpG sites are measured; 1,240 show invented differential methylation, but reference-based deconvolution attributes most of the signal to an increased immune cell fraction.
- [number, *hypothetical*] After adjusting for estimated composition, an invented 90 sites remain, concentrated in enhancers of a fabricated inflammatory gene.

### d03-s5 · Multi-omics and computational biology › Single-cell and spatial biology

`content/subdomains/multi-omics-and-computational-biology/single-cell-and-spatial-biology.md` · 3 uncited claims (+3 in the hypothetical example)

**Data, algorithms and AI**

- [regulatory] Label transfer from reference atlases is increasingly preferred over de novo annotation because it is reproducible.

**Regulation, privacy and risk**

- [regulatory] Human-sample research engages the [Common Rule](/regulations/common-rule), [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr).
- [regulatory] Any clinical deployment of a single-cell or spatial classifier would raise [Software as a Medical Device](/regulations/samd) and device considerations under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or [IVDR](/regulations/eu-ivdr).

**Practical example**

- [number, *hypothetical*] Hypothetical example: an invented liver inflammation study profiles 60 synthetic cases and 60 controls, randomised across six batches, yielding a fabricated 240,000 cells.
- [number, *hypothetical*] Quality filtering removes an invented 9% of cells, doublet estimation a further 5%.
- [number, *hypothetical*] After integration, 24 clusters are annotated by transfer from a reference atlas.

### d04 · Systems biology and network medicine

`content/domains/systems-biology-and-network-medicine.md` · 5 uncited claims (+3 in the hypothetical example)

**Scientific and technical foundations**

- [regulatory] A biological network is a set of nodes (genes, proteins, metabolites, diseases, drugs) and edges (physical binding, phosphorylation, regulation, co-expression, shared genes).
- [regulatory] Edge semantics matter: a physical protein–protein interaction, a signed and directed regulatory edge, and a correlation edge support very different inferences.

**Stakeholders**

- [regulatory] Regulators such as the [FDA](/stakeholders/fda) review modelling evidence submitted in applications.

**Interoperability standards**

- [regulatory] These are voluntary community standards, not regulatory mandates.

**Regulatory considerations**

- [regulatory] Research use of networks is not itself regulated.

**Practical example**

- [number, *hypothetical*] A genetic study yields 40 associated genes.
- [number, *hypothetical*] The team maps them onto a protein association network, finds that 22 form a connected module (more than expected under degree-preserving randomisation), and runs random walk with restart.
- [number, *hypothetical*] A kinase that was not among the 40 seeds ranks third.

### d04-s1 · Systems biology and network medicine › Disease interaction networks

`content/subdomains/systems-biology-and-network-medicine/disease-interaction-networks.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] Comorbidity networks derive from patient records, so in the US the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) de-identification requirements and data-use agreements apply, and rare disease combinations can make individuals re-identifiable in small cells.

### d04-s2 · Systems biology and network medicine › Protein interaction networks

`content/subdomains/systems-biology-and-network-medicine/protein-interaction-networks.md` · 1 uncited claim (+1 in the hypothetical example)

**Limitations and challenges**

- [regulatory] A binding edge does not say which protein regulates which, whether the effect is activating, or how fast.

**Practical example**

- [number, *hypothetical*] Random walk with restart ranks the scaffold first, and it remains significant against 1,000 degree-matched random seed sets.

### d04-s3 · Systems biology and network medicine › Biological pathway modeling

`content/subdomains/systems-biology-and-network-medicine/biological-pathway-modeling.md` · 1 uncited claim

**Research directions**

- [regulatory] Active areas include cell-type-specific pathway activity inferred from single-cell data, automated yet auditable curation, large-scale logic models trained on perturbation screens, and coupling signalling models to metabolism and gene regulation.

### d04-s4 · Systems biology and network medicine › Computational disease modeling

`content/subdomains/systems-biology-and-network-medicine/computational-disease-modeling.md` · 3 uncited claims (+1 in the hypothetical example)

**Overview**

- [regulatory] *Mechanistic* models encode known biology — tumour growth with immune interaction, glucose–insulin regulation, viral dynamics within a host.

**Workflow and stakeholders**

- [regulatory] Regulators including the [FDA](/stakeholders/fda) and [European Medicines Agency](/stakeholders/european-medicines-agency) assess modelling evidence within submissions.

**Regulation, privacy and risk**

- [regulatory] Software that uses a disease model to drive patient-specific recommendations may itself be regulated as [Software as a Medical Device](/regulations/samd).

**Practical example**

- [number, *hypothetical*] Simulating a cytokine-blocking drug in 500 virtual patients suggests a short high-dose course could switch some patients back to quiescence.

### d04-s5 · Systems biology and network medicine › Mechanistic biological simulations

`content/subdomains/systems-biology-and-network-medicine/mechanistic-biological-simulations.md` · 2 uncited claims (+1 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] The [FDA](/stakeholders/fda) reviews simulation evidence in submissions.

**Regulation, privacy and risk**

- [regulatory] This is guidance, not statute, and applies to regulatory submissions rather than research.

**Practical example**

- [regulatory, *hypothetical*] They build a reaction–diffusion model of release, tissue binding and clearance, verify the solver against an analytical solution for a simplified geometry, run a sensitivity analysis showing that tissue binding rate dominates the result, and validate against fictional bench measurements.

### d05 · Clinical trials and research intelligence

`content/domains/clinical-trials-and-research-intelligence.md` · 17 uncited claims (+2 in the hypothetical example)

**Executive summary**

- [regulatory] Trials proceed through phases of increasing size, are overseen by ethics committees and regulators, and culminate in a regulatory submission.

**Historical development**

- [number, date] Controlled comparison has old roots — James Lind's 1747 scurvy experiment is the usual example — but the modern randomized controlled trial dates from the UK Medical Research Council's 1948 streptomycin trial in tuberculosis.
- [date] The 1962 Kefauver–Harris Amendments required US drug sponsors to demonstrate effectiveness, not only safety.

**Scientific and technical foundations**

- [number] Sample size follows from the significance level (commonly two-sided 0.05), the desired power (commonly 80–90%), outcome variability and the smallest effect worth detecting.

**How it works**

- [number] 1 · 20–100 healthy volunteers or patients · Safety, tolerability, dose range, pharmacokinetics
- [number] 2 · Up to several hundred patients · Preliminary efficacy, side effects, dose selection
- [number] 3 · 300–3,000 patients · Confirmatory efficacy and monitoring of adverse reactions
- [number, regulatory] 4 · Several thousand, after approval · Long-term safety and effectiveness in practice

**Healthcare workflow**

- [regulatory] **Authorisation and ethics**: in the US, an Investigational New Drug (IND) application to the FDA and institutional review board (IRB) approval; elsewhere, national authorities and ethics committees.
- [regulatory] **Regulatory submission**: in the US a New Drug Application or Biologics License Application, organised in the ICH Common Technical Document format, followed by post-marketing commitments and [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance).

**Stakeholders**

- [regulatory] **Sponsor** — the [pharmaceutical manufacturer](/stakeholders/pharmaceutical-manufacturers), [biotechnology company](/stakeholders/biotechnology-companies), device firm, academic group or public funder such as the [NIH](/stakeholders/nih) that initiates, finances and bears regulatory responsibility for the trial.
- [regulatory] **Regulators** — the [FDA](/stakeholders/fda), [European Medicines Agency](/stakeholders/european-medicines-agency) and national authorities.

**Software architecture**

- [regulatory] Regulated systems need audit trails, access control and validation.

**Regulatory considerations**

- [regulatory] In the US, [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) cover INDs, informed consent and IRBs; the [Common Rule](/regulations/common-rule) governs federally funded human research.
- [regulatory] [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp) is an international guideline adopted by regulators in ICH regions.
- [regulatory] The EU has its own Clinical Trials Regulation.

**Privacy and cybersecurity risks**

- [regulatory] Coded (pseudonymised) records, role-based access and audit trails are standard; in the US the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) governs research use of records by covered entities, and [GDPR](/regulations/gdpr) applies in the EU.

**Practical example**

- [number, *hypothetical*] The Phase 3 protocol randomizes 600 adults 1:1 to AX-17 or matching placebo, stratified by disease severity, double-blind, with a primary endpoint of symptom score at week 24 and 90% power for a pre-specified difference.
- [number, *hypothetical*] A CRO monitors 40 sites; a data monitoring committee reviews one interim analysis and recommends continuing.

### d05-s1 · Clinical trials and research intelligence › Patient recruitment and matching

`content/subdomains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching.md` · 3 uncited claims (+2 in the hypothetical example)

**How it works**

- [regulatory] A member of the care team or approved research staff contacts the patient; protocol-specified screening tests confirm eligibility.

**Regulation, privacy and risk**

- [regulatory] [GDPR](/regulations/gdpr) imposes its own lawful-basis requirements in the EU.
- [date, regulatory] US legislation in 2022 introduced diversity action plan requirements for certain trials; implementation has been evolving and current FDA status should be checked.

**Practical example**

- [number, *hypothetical*] Of 4,000 invented patients with the diagnosis, it shortlists 60, marking "brain metastases: unknown" for 12 whose imaging is older than the protocol window.
- [number, *hypothetical*] A coordinator reviews the list, the treating oncologist introduces the study to 30 patients, 14 consent, and 9 pass screening.

### d05-s2 · Clinical trials and research intelligence › Clinical trial design

`content/subdomains/clinical-trials-and-research-intelligence/clinical-trial-design.md` · 5 uncited claims (+1 in the hypothetical example)

**How it works**

- [number] Factorial · Two interventions tested at once in a 2×2 layout · Independent interventions

**Workflow and stakeholders**

- [regulatory] Sponsors may seek scientific advice from the [FDA](/stakeholders/fda) or [European Medicines Agency](/stakeholders/european-medicines-agency).

**Regulation, privacy and risk**

- [regulatory] [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp) and, in the US, [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) frame design obligations.
- [regulatory] These are a mix of binding regulation and guidance; regulators accept alternative approaches if justified.
- [regulatory] See [FDA regulatory intelligence](/domains/healthcare-regulatory-intelligence/fda-regulatory-intelligence).

**Practical example**

- [number, *hypothetical*] Simulation of 10,000 synthetic trials shows that a design with one interim analysis, dropping doses that meet a futility rule, reaches the same power with fewer expected participants than a fixed four-arm design, while keeping Type I error at the planned level.

### d05-s3 · Clinical trials and research intelligence › Synthetic control arms

`content/subdomains/clinical-trials-and-research-intelligence/synthetic-control-arms.md` · 4 uncited claims (+3 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] Sponsors ([pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), [biotechnology companies](/stakeholders/biotechnology-companies)) propose the design, usually after discussion with the [FDA](/stakeholders/fda) or [European Medicines Agency](/stakeholders/european-medicines-agency).

**Regulation, privacy and risk**

- [regulatory] Regulators evaluate external controls case by case.
- [regulatory] Patient-level external data carry privacy obligations under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr), and data-sharing agreements govern reuse of prior trial data.

**Economics and adoption**

- [regulatory] The appeal is fewer participants assigned to control, faster enrolment and feasibility in rare diseases; the cost is weaker evidence and greater regulatory and payer uncertainty.

**Practical example**

- [number, *hypothetical*] Hypothetical example: An invented sponsor runs a single-arm trial of fictional "RV-9" in 45 patients with a synthetic ultra-rare enzyme disorder.
- [number, *hypothetical*] A natural-history registry holds 120 untreated patients.
- [number, *hypothetical*] After applying the trial's criteria and aligning time zero to diagnosis-plus-six-months, 70 remain.

### d05-s4 · Clinical trials and research intelligence › Real-world evidence analytics

`content/subdomains/clinical-trials-and-research-intelligence/real-world-evidence-analytics.md` · 4 uncited claims (+2 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] The [FDA](/stakeholders/fda) and [European Medicines Agency](/stakeholders/european-medicines-agency) run and review RWE studies, particularly for [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance).

**Regulation, privacy and risk**

- [regulatory] US-specific: the [21st Century Cures Act](/regulations/21st-century-cures-act) underlies the FDA RWE programme; the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) governs de-identification and research use.
- [regulatory] In the EU, [GDPR](/regulations/gdpr) and the [European Health Data Space](/regulations/ehds) shape secondary use.
- [regulatory] Regulatory acceptance depends on the question, the data's relevance and reliability, and the design; RWE has been used most routinely for safety and less often as primary evidence of effectiveness.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic analysis asks whether invented drug A or drug B leads to fewer hospitalisations in adults over 75, a group under-represented in the original trials.
- [number, *hypothetical*] Using a fictional claims-plus-records database, analysts emulate a target trial: new users of either drug, follow-up from first dispensing, propensity-score weighting on 80 covariates.

### d05-s5 · Clinical trials and research intelligence › Decentralized clinical trials

`content/subdomains/clinical-trials-and-research-intelligence/decentralized-clinical-trials.md` · 2 uncited claims

**Standards and infrastructure**

- [regulatory] Regulated electronic records and signatures need audit trails and access controls.

**Regulation, privacy and risk**

- [regulatory] Data collected at home pass through consumer devices and networks, raising [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection) concerns under the [HIPAA Security Rule](/regulations/hipaa-security-rule) where applicable and [GDPR](/regulations/gdpr) in the EU.

### d06 · Medical diagnostics

`content/domains/medical-diagnostics.md` · 12 uncited claims (+4 in the hypothetical example)

**Historical development**

- [date] Röntgen's discovery of X-rays in 1895 gave medicine its first view inside the living body.
- [date] Einthoven's string galvanometer in the early 1900s made the electrocardiogram (ECG) a clinical tool.
- [date] Diagnostic ultrasound emerged in the 1950s, computed tomography (CT) in the early 1970s and magnetic resonance imaging (MRI) in clinical practice during the 1980s.
- [date] Since the 2010s, deep learning has been applied across all of these modalities.

**How the main modalities generate information**

- [number] CT · X-ray projections from many angles reconstructed into cross-sections; values in Hounsfield units (water 0, air −1000) · Rapid 3D anatomy; trauma, stroke, chest, abdomen · Higher radiation dose; contrast agent risks

**Measuring test performance**

- [number] Take a test with 90% sensitivity and 95% specificity applied to 10,000 people:
- [number] 1% (screening) · 90 · 10 · 495 · 9,405 · 15% · 99.9%
- [number] 30% (symptomatic clinic) · 2,700 · 300 · 350 · 6,650 · 89% · 96%
- [number] Equivalently, Bayes' rule in odds form: post-test odds = pre-test odds × likelihood ratio, where LR+ = sensitivity / (1 − specificity) — here 18.

**Stakeholders**

- [regulatory] The [FDA](/stakeholders/fda) and [CMS](/stakeholders/cms) regulate in the US.

**Regulatory considerations**

- [regulatory] The EU applies the [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr).
- [regulatory] Authorisation indicates that regulatory requirements for a stated intended use were met; it is not proof of benefit in every setting.

**Practical example**

- [number, *hypothetical*] Hypothetical example: An invented screening programme tests 10,000 symptom-free adults for a synthetic condition with 1% prevalence using a test with 90% sensitivity and 95% specificity.
- [number, *hypothetical*] It returns 585 positives, of which only 90 are true.
- [number, *hypothetical*] Rather than treating all 585, the programme sends them for a second, more specific confirmatory test.
- [number, *hypothetical*] Sample", tests positive; his clinician explains that the chance he has the condition is about 15%, not 90%, and arranges confirmation.

### d06-s1 · Medical diagnostics › Radiology AI

`content/subdomains/medical-diagnostics/radiology-ai.md` · 3 uncited claims (+2 in the hypothetical example)

**Regulation, privacy and risk**

- [number, regulatory] In the US most diagnostic radiology AI is [Software as a Medical Device](/regulations/samd) under [FDA oversight](/regulations/fda-medical-device-oversight), commonly cleared through the 510(k) pathway for a specific intended use, modality and population.
- [regulatory] The EU applies the [MDR](/regulations/eu-mdr) and the [AI Act](/regulations/eu-ai-act).
- [regulatory] Clearance is not evidence of improved outcomes.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic hospital deploys an invented triage tool for intracranial bleeding on head CT with 92% sensitivity and 94% specificity.
- [number, *hypothetical*] Bleeds are present in about 8% of its head CTs, so roughly 57% of flags are true.

### d06-s2 · Medical diagnostics › Digital pathology

`content/subdomains/medical-diagnostics/digital-pathology.md` · 3 uncited claims

**How it works**

- [number] **Scanning**: a whole-slide scanner captures the slide at the equivalent of 20× or 40× objective magnification, producing a gigapixel image stored as a tiled pyramid.

**Regulation, privacy and risk**

- [date, regulatory] In the US, whole-slide imaging systems for primary diagnosis and pathology AI are medical devices under [FDA oversight](/regulations/fda-medical-device-oversight); the FDA first permitted marketing of a whole-slide imaging system for primary diagnosis in 2017 and of an AI tool to assist in detecting prostate cancer …
- [regulatory] In the EU the [IVDR](/regulations/eu-ivdr) applies.

### d06-s3 · Medical diagnostics › ECG interpretation

`content/subdomains/medical-diagnostics/ecg-interpretation.md` · 3 uncited claims (+2 in the hypothetical example)

**How it works**

- [number] A standard 12-lead ECG uses ten electrodes; monitors, patches and consumer devices use fewer leads.

**Regulation, privacy and risk**

- [regulatory] Electrocardiographs and interpretive software are medical devices: in the US under [FDA oversight](/regulations/fda-medical-device-oversight), with safety and performance standards in the [IEC 60601 series](/regulations/iec-60601); in the EU under the [MDR](/regulations/eu-mdr).
- [number, regulatory] Consumer ECG features have been authorised for specific uses and populations and are not substitutes for diagnostic 12-lead recordings.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A fictional 68-year-old, "Ms.
- [number, *hypothetical*] Example", has a routine 12-lead ECG.

### d06-s4 · Medical diagnostics › Laboratory diagnostics

`content/subdomains/medical-diagnostics/laboratory-diagnostics.md` · 3 uncited claims (+3 in the hypothetical example)

**Plain-language explanation**

- [number] A value outside that range is a prompt to think, not a diagnosis: by definition about one healthy person in twenty falls outside a 95% range for any single test, and results can be thrown off by how the sample was taken, what the person ate, or medicines they use.

**Regulation, privacy and risk**

- [date, regulatory] Oversight of laboratory-developed tests has been contested: an FDA rule finalised in 2024 to phase in device requirements was vacated by a federal court in 2025, so readers should confirm current status.
- [regulatory] In the EU the [IVDR](/regulations/eu-ivdr) applies.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic sample from fictional patient "Test, A." returns a potassium of 7.1 mmol/L — a critical value.
- [number, *hypothetical*] The analyser flags marked haemolysis, and the delta check shows 4.2 mmol/L the previous day.
- [number, *hypothetical*] Rules block autoverification; the scientist recognises probable spurious elevation from ruptured red cells, phones the ward, and requests a fresh sample, which reads 4.4 mmol/L.

### d06-s5 · Medical diagnostics › Multimodal diagnostics

`content/subdomains/medical-diagnostics/multimodal-diagnostics.md` · 3 uncited claims (+1 in the hypothetical example)

**Data, algorithms and AI**

- [date] As of 2025, most multimodal diagnostic models are research prototypes evaluated retrospectively; evidence from prospective clinical use is limited.

**Regulation, privacy and risk**

- [regulatory] A multimodal diagnostic algorithm is generally [Software as a Medical Device](/regulations/samd); regulators assess it for a defined intended use, and each input source becomes part of that specification.
- [regulatory] Under the [EU AI Act](/regulations/eu-ai-act), AI that is a medical device requiring third-party conformity assessment is treated as high-risk.

**Practical example**

- [number, *hypothetical*] Imaging alone gives a 30% malignancy estimate; the combined model gives 62%, with a wide uncertainty interval because one biomarker is missing.

### d07 · Clinical decision support

`content/domains/clinical-decision-support.md` · 10 uncited claims (+1 in the hypothetical example)

**Historical development**

- [date] Statistical scoring of abdominal pain and rule-based expert systems for infection therapy were research projects in the 1970s; they performed well in controlled tests but were rarely used, largely because they sat outside clinical workflow.
- [date] The 2010s added data-driven predictive models, and the 2020s added generative tools for knowledge retrieval and summarization.

**Regulatory considerations**

- [regulatory] In the United States, the 21st Century Cures Act excluded certain CDS software from the statutory definition of a medical device.
- [regulatory] Software failing any criterion may be a device subject to [FDA oversight](/regulations/fda-medical-device-oversight) as [software as a medical device](/regulations/samd).
- [date, regulatory] FDA finalized this guidance in 2022 and issued a revised final version in January 2026; readers should consult the current text, because the agency's interpretation of the criteria has changed between versions.
- [regulatory] This is a US certification requirement on health IT developers, not an approval of any model.
- [regulatory] In the European Union, the [Medical Device Regulation](/regulations/eu-mdr) and the [AI Act](/regulations/eu-ai-act) apply different tests.

**Why decision support is not autonomous medical practice**

- [regulatory] The fourth FDA criterion captures the principle in regulatory language, but the reasons are broader.
- [regulatory] Systems that do act without clinician interpretation, such as autonomous screening devices discussed under [ophthalmology AI](/domains/specialty-medicine/ophthalmology-ai), are regulated as medical devices with prospective clinical evidence, which is exactly the point: autonomy is a different product category with a…

**Privacy and cybersecurity risks**

- [regulatory] CDS services receive protected health information, so external services need appropriate agreements and safeguards under the US [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [Security Rule](/regulations/hipaa-security-rule).

**Practical example**

- [number, *hypothetical*] Hypothetical example: At the fictional Lakemont Community Hospital, a physician orders an antibiotic for a synthetic patient, "Patient A", aged 81.

### d07-s1 · Clinical decision support › Differential diagnosis

`content/subdomains/clinical-decision-support/differential-diagnosis.md` · 0 uncited claims (+1 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic 34-year-old patient presents to a fictional clinic with fatigue, joint pain and a facial rash.

### d07-s2 · Clinical decision support › Treatment recommendations

`content/subdomains/clinical-decision-support/treatment-recommendations.md` · 1 uncited claim

**Workflow and stakeholders**

- [regulatory] [Physicians](/stakeholders/physicians) and advanced practitioners use it, [pharmacists](/stakeholders/pharmacists) verify the resulting orders, and payers' coverage rules influence which options are practical, linking treatment CDS to [prior authorization](/domains/health-insurance-technology/prior-authorization).

### d07-s3 · Clinical decision support › Medication safety

`content/subdomains/clinical-decision-support/medication-safety.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] Infusion pumps and their dose-error-reduction software are regulated medical devices under [FDA oversight](/regulations/fda-medical-device-oversight).
- [regulatory] Post-market signals feed [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance), and internal events feed [patient safety monitoring](/domains/healthcare-regulatory-intelligence/patient-safety-monitoring).

### d07-s4 · Clinical decision support › Clinical risk prediction

`content/subdomains/clinical-decision-support/clinical-risk-prediction.md` · 3 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [number] A weather forecast that says "70% chance of rain" does not tell you whether to carry an umbrella, but it helps you decide.

**Regulation, privacy and risk**

- [regulatory] Whether a model is a medical device depends on its inputs, intended use and transparency under the FDA [CDS guidance](/regulations/fda-cds-guidance) and [SaMD](/regulations/samd) framework.
- [regulatory] Local [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) is expected regardless of regulatory status.

**Practical example**

- [number, *hypothetical*] Ranking is acceptable, but predicted risks are about twice the observed rates, so the planned 30% threshold would flag far too many patients.

### d08 · Clinical documentation

`content/domains/clinical-documentation.md` · 4 uncited claims

**Historical development**

- [regulatory] Widespread [electronic health record](/domains/electronic-health-records) adoption, accelerated in the United States by the [HITECH Act](/regulations/hitech-act), brought templates, structured fields and copy-forward, and also brought longer notes and more after-hours work.
- [date] Front-end speech recognition, human and virtual scribes, and since about 2023 ambient AI scribes built on large language models are successive responses to that burden.

**Stakeholders**

- [regulatory] [EHR vendors](/stakeholders/ehr-vendors) host it, [healthcare AI startups](/stakeholders/healthcare-ai-startups) build drafting tools, and [CMS](/stakeholders/cms) and accreditors set requirements.

**Interoperability standards**

- [regulatory] [USCDI](/standards/uscdi) names clinical note types that certified US health IT must be able to exchange.

### d08-s1 · Clinical documentation › Ambient AI scribes

`content/subdomains/clinical-documentation/ambient-ai-scribes.md` · 1 uncited claim

**Limitations and challenges**

- [date] Published evaluations as of the mid-2020s are mostly observational studies of clinician-reported burden rather than controlled measurements of note accuracy or patient outcomes.

### d08-s3 · Clinical documentation › Automated clinical notes

`content/subdomains/clinical-documentation/automated-clinical-notes.md` · 2 uncited claims (+1 in the hypothetical example)

**Overview**

- [regulatory] The outputs include SOAP notes, discharge summaries, referral and prior-authorization letters, replies to patient portal messages and after-visit instructions.

**Economics and adoption**

- [date] Value is usually claimed in clinician time; independent evidence on accuracy and downstream effects is still developing as of the mid-2020s.

**Practical example**

- [number, *hypothetical*] The draft lists an antibiotic as a discharge medication, citing the day-3 order, but the drug was stopped on day 6.

### d08-s4 · Clinical documentation › Clinical summarization

`content/subdomains/clinical-documentation/clinical-summarization.md` · 1 uncited claim (+1 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] [Physicians](/stakeholders/physicians) use summaries before visits and at admission; [nurses](/stakeholders/nurses) use them at shift change; care managers and prior-authorization staff use them to locate supporting facts.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic patient is transferred to a fictional hospital with 180 pages of outside records.

### d09 · Specialty medicine

`content/domains/specialty-medicine.md` · 5 uncited claims (+2 in the hypothetical example)

**Historical development**

- [date] The ophthalmoscope (1850s), X-rays (1895) and the electrocardiograph (early 1900s) each created a body of interpretive expertise.
- [date] The mid-twentieth century added dialysis, cardiac catheterization, radiotherapy with linear accelerators and cancer chemotherapy; the 1970s and 1980s added CT and magnetic resonance imaging (MRI).

**Regulatory considerations**

- [number, regulatory] In the US it is reviewed under [FDA medical device oversight](/regulations/fda-medical-device-oversight) through 510(k), De Novo or premarket approval pathways, and it falls outside the non-device category described in the [CDS guidance](/regulations/fda-cds-guidance).
- [regulatory] Authorization for one intended use (for example, triage notification) does not cover another (diagnosis).
- [regulatory] In the European Union the [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr) apply.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic patient, "Patient C", aged 58 with diabetes, attends a fictional primary care clinic.
- [regulatory, *hypothetical*] A retinal camera with an authorized autonomous screening algorithm reports "more than mild diabetic retinopathy detected: refer".

### d09-s1 · Specialty medicine › Oncology AI

`content/subdomains/specialty-medicine/oncology-ai.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] Detection and diagnostic software is regulated as a medical device ([FDA oversight](/regulations/fda-medical-device-oversight) in the US; [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr) in the EU).
- [regulatory] Tumor sequencing tests used to select therapy may be regulated as in vitro diagnostics.

### d09-s2 · Specialty medicine › Cardiovascular AI

`content/subdomains/specialty-medicine/cardiovascular-ai.md` · 2 uncited claims

**How it works**

- [regulatory] **Echocardiography**: [computer vision](/technologies/computer-vision) identifies the view, traces chamber borders frame by frame and computes volumes and ejection fraction; guidance software helps less experienced operators acquire usable images.

**Regulation, privacy and risk**

- [regulatory] ECG and imaging analysis software is a medical device because it processes physiological signals and images ([FDA oversight](/regulations/fda-medical-device-oversight); see also the exclusion criteria in the [CDS guidance](/regulations/fda-cds-guidance)).

### d09-s3 · Specialty medicine › Neurological AI

`content/subdomains/specialty-medicine/neurological-ai.md` · 3 uncited claims

**Regulation, privacy and risk**

- [regulatory] See [FDA medical device oversight](/regulations/fda-medical-device-oversight).
- [number] The triage framing has consequences: a negative result must not delay normal reading, because sensitivity is below 100% and distal or posterior occlusions are more often missed.

**Economics and adoption**

- [date] Stroke triage software spread quickly among stroke networks, helped in the US by a temporary Medicare add-on payment for one such technology beginning in 2020.

### d09-s4 · Specialty medicine › Nephrology AI

`content/subdomains/specialty-medicine/nephrology-ai.md` · 1 uncited claim (+1 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Software that predicts AKI from record data may or may not be a device depending on its intended use and transparency under the US FDA [CDS guidance](/regulations/fda-cds-guidance).

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic patient with diabetes has an eGFR of 38 and a raised urine albumin-to-creatinine ratio recorded at a fictional clinic.

### d09-s5 · Specialty medicine › Ophthalmology AI

`content/subdomains/specialty-medicine/ophthalmology-ai.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] Indications are narrow: authorized systems screen for specified conditions in specified populations with specified cameras and do not exclude other eye disease.

### d10 · Virtual healthcare

`content/domains/virtual-healthcare.md` · 12 uncited claims (+2 in the hypothetical example)

**Executive summary**

- [regulatory] A recurring source of confusion is that three legally and clinically different things all appear as "health apps": general wellness products, clinical services delivered through software, and regulated medical software.

**Historical development**

- [date] Telephone advice is as old as the telephone, and closed-circuit television links for psychiatry and remote clinics were trialled from the 1950s and 1960s.

**Wellness apps, clinical services and regulated medical software**

- [regulatory] The regulated party is the *professional and the organization*: licensure, standard of care, prescribing rules, documentation and payer requirements apply.
- [regulatory] **Regulated medical software** is software whose intended use is to diagnose, treat, mitigate or prevent disease.
- [regulatory] The same heart-rate algorithm can sit in a wellness tracker ("see your resting heart rate") or a regulated device ("detects atrial fibrillation").
- [regulatory] A single product can also combine all three: a wellness coaching feature, a telehealth visit, and a regulated dosing calculator.

**Stakeholders**

- [regulatory] [Commercial insurers](/stakeholders/commercial-insurers), [employers](/stakeholders/employers) and [government insurance programs](/stakeholders/government-insurance-programs) decide what is paid for; the [FDA](/stakeholders/fda) regulates the device-software portion.

**Regulatory considerations**

- [date, regulatory] Remote prescribing of controlled substances is governed by federal law and Drug Enforcement Administration rules whose telemedicine provisions have been under temporary flexibilities and revision since 2020.
- [regulatory] **Software:** device-software functions fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight); some decision-support functions are excluded by statute (see [FDA CDS guidance](/regulations/fda-cds-guidance)).
- [regulatory] In the European Union, the [Medical Device Regulation](/regulations/eu-mdr) classifies much diagnostic and therapeutic decision software as class IIa or higher.

**Privacy and cybersecurity risks**

- [regulatory] In the United States, telehealth delivered by covered entities falls under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [Security Rule](/regulations/hipaa-security-rule); many consumer wellness apps are *not* covered by HIPAA at all, so their data handling depends on consumer-protection law and the …
- [regulatory] In the EU, [GDPR](/regulations/gdpr) treats health data as a special category.

**Practical example**

- [number, *hypothetical*] Hypothetical example: "Maria", a synthetic 58-year-old in a rural county, wakes with a painful rash on one side of her torso.
- [regulatory, *hypothetical*] The same app also contains a sleep-coaching module — a reminder that one product can mix wellness content, a clinical service and regulated software.

### d10-s1 · Virtual healthcare › Telemedicine

`content/subdomains/virtual-healthcare/telemedicine.md` · 0 uncited claims (+1 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] Hypothetical example: a synthetic patient, "Devon", books a 15-minute video follow-up for newly started blood pressure medication.

### d10-s2 · Virtual healthcare › Virtual nursing

`content/subdomains/virtual-healthcare/virtual-nursing.md` · 1 uncited claim (+1 in the hypothetical example)

**Data, algorithms and AI**

- [regulatory] [Computer vision](/technologies/computer-vision) models are marketed for detecting bed exits or patient movement; such functions vary in validation and, depending on claims, may be regulated device software.

**Practical example**

- [number, *hypothetical*] Hypothetical example: on a synthetic 30-bed surgical unit, a virtual nurse completes the admission history for a new patient by video while the bedside nurse performs the physical assessment.

### d10-s3 · Virtual healthcare › Remote consultations

`content/subdomains/virtual-healthcare/remote-consultations.md` · 3 uncited claims

**Plain-language explanation**

- [number] A small hospital may not have a stroke specialist on site at 3 a.m.

**Data, algorithms and AI**

- [regulatory] Automated tools can flag suspected findings on scans and notify the remote specialist in parallel with the radiologist (see [radiology AI](/domains/medical-diagnostics/radiology-ai) and [neurological AI](/domains/specialty-medicine/neurological-ai)); several such triage functions have received FDA marketing authoriz…

**Regulation, privacy and risk**

- [regulatory] Sharing records across organizations must satisfy the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) (US) or equivalent law.

### d10-s4 · Virtual healthcare › Symptom assessment

`content/subdomains/virtual-healthcare/symptom-assessment.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] Regulatory status depends on intended use.
- [regulatory] Symptom data entered into consumer apps may fall outside HIPAA (US), making privacy terms important.

### d10-s5 · Virtual healthcare › Digital therapeutics

`content/subdomains/virtual-healthcare/digital-therapeutics.md` · 7 uncited claims

**Overview**

- [regulatory] Digital therapeutics (DTx) are the clearest case of *regulated medical software* within [virtual healthcare](/domains/virtual-healthcare).

**Plain-language explanation**

- [regulatory] Unlike ordinary wellness apps, these products are tested in clinical trials and reviewed by regulators for a specific medical condition, and some require a prescription.

**Data, algorithms and AI**

- [regulatory] Generative conversational agents for therapy are being studied but are distinct from products authorized on the basis of fixed, validated content.

**Regulation, privacy and risk**

- [regulatory] Behavioural health data are highly sensitive; privacy obligations depend on whether the developer is a HIPAA-covered entity or business associate (US) and on [GDPR](/regulations/gdpr) in the EU.

**Limitations and challenges**

- [regulatory] Authorization does not guarantee coverage.

**Economics and adoption**

- [date] Reimbursement has been the main barrier in the United States: products fit poorly into either pharmacy or medical benefit structures, and as of the mid-2020s several early DTx companies had restructured or exited.
- [date] Medicare introduced limited payment codes for digital mental health treatment devices used under a clinician's care beginning in 2025.

### d11 · Medical devices

`content/domains/medical-devices.md` · 13 uncited claims (+1 in the hypothetical example)

**Executive summary**

- [regulatory] The category runs from tongue depressors to pacemakers; this article concentrates on electromechanical and software-driven devices, where engineering disciplines — sensors, actuators, embedded computing, firmware, human factors and safety engineering — meet a regulatory system that scales scrutiny to risk.
- [regulatory] It explains the engineering life cycle, the main regulatory pathways, and, at a conceptual level, how three workhorse systems operate: the haemodialysis machine, the infusion pump and the physiological monitor.

**Historical development**

- [date] Electrocardiography, X-ray imaging and the first practical dialysis machines emerged in the first half of the twentieth century; implantable pacemakers followed in the late 1950s.
- [date, regulatory] In the United States, the Medical Device Amendments of 1976 created the risk-based classification and premarket review system still in use.

**The engineering life cycle**

- [regulatory] The [medical device lifecycle](/workflows/medical-device-lifecycle) continues through manufacturing, distribution, clinical use, maintenance, post-market surveillance and retirement.

**Stakeholders**

- [regulatory] [Medical device manufacturers](/stakeholders/medical-device-manufacturers) design and support devices; the [FDA](/stakeholders/fda) and counterpart authorities regulate them; [hospitals](/stakeholders/hospitals), [dialysis centers](/stakeholders/dialysis-centers) and [home health agencies](/stakeholders/home-health-…

**Public datasets**

- [number, regulatory] [FDA device databases](/data-sources#ds-fda-device-databases) (510(k), PMA, MAUDE adverse events, GUDID) and [openFDA](/data-sources#ds-openfda) support regulatory and safety research; the [FDA AI-enabled device list](/data-sources#ds-fda-ai-device-list) tracks AI devices; [PhysioNet](/data-sources#ds-physionet) and…

**Regulatory considerations**

- [number, regulatory] Most Class II devices reach the market through *510(k) clearance*, by showing substantial equivalence to a legally marketed predicate; novel low-to-moderate-risk devices use the *De Novo* classification pathway; high-risk Class III devices require *premarket approval (PMA)* with clinical evidence.
- [regulatory] "Cleared", "granted" and "approved" are therefore distinct terms.
- [regulatory] The EU's [Medical Device Regulation](/regulations/eu-mdr) uses conformity assessment by notified bodies.
- [regulatory] See [FDA medical device oversight](/regulations/fda-medical-device-oversight).

**Limitations**

- [number, regulatory] Sensors measure proxies and are vulnerable to artefact; calibration may not generalize across patient populations; alarms trade sensitivity against fatigue; premarket testing cannot anticipate every use condition; and the 510(k) pathway establishes equivalence to a predicate rather than independent proof of clinical…

**Research opportunities and future developments**

- [regulatory] Closed-loop physiological control, wearable and home versions of hospital therapies, equitable sensor design, alarm intelligence, cybersecurity by design, in-silico evidence, and regulatory approaches for adaptive AI such as [predetermined change control plans](/regulations/fda-pccp).

**Practical example**

- [regulatory, *hypothetical*] Using the device inventory keyed by UDI, they identify affected pumps on each unit, schedule the validated update during low-use hours, verify each pump afterwards and document completion — the post-market end of the device life cycle in action.

### d11-s1 · Medical devices › AI-enabled medical devices

`content/subdomains/medical-devices/ai-enabled-medical-devices.md` · 9 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [regulatory] Because the behaviour comes from data, the questions a regulator and a hospital ask are different: what data was it trained on, how was it tested, and does it work for patients like ours?

**How it works**

- [regulatory] This fixes the regulatory risk level.
- [regulatory] Functions are often described by role: *triage* (prioritize a worklist), *detection* (mark suspicious regions), *diagnosis* (output a classification), *quantification* (measure), *acquisition guidance*, and *closed-loop control*.

**Workflow and stakeholders**

- [regulatory] [Medical device manufacturers](/stakeholders/medical-device-manufacturers) and [healthcare AI startups](/stakeholders/healthcare-ai-startups) develop devices; the [FDA](/stakeholders/fda) and other authorities review them; [hospitals](/stakeholders/hospitals) and [imaging centers](/stakeholders/imaging-centers) eval…

**Data, algorithms and AI**

- [regulatory] Most authorized devices use [deep learning](/technologies/deep-learning) on images or signals ([radiology AI](/domains/medical-diagnostics/radiology-ai), [ECG interpretation](/domains/medical-diagnostics/ecg-interpretation)).

**Regulation, privacy and risk**

- [number, regulatory] AI devices use the same US pathways as other devices — 510(k), De Novo or premarket approval — and "FDA-cleared" describes the pathway, not proof of improved patient outcomes.
- [regulatory] In the EU, the [AI Act](/regulations/eu-ai-act) applies alongside the [Medical Device Regulation](/regulations/eu-mdr).

**Limitations and challenges**

- [regulatory] Premarket evidence is often retrospective; prospective outcome evidence is less common.

**Research directions**

- [regulatory] Post-market performance monitoring, robust and equitable models, calibrated uncertainty, evaluation of generative and foundation models as device components, and human–AI interaction design.

**Practical example**

- [regulatory, *hypothetical*] Hypothetical example: a synthetic hospital evaluates a cleared chest X-ray triage tool.

### d11-s2 · Medical devices › Embedded medical software

`content/subdomains/medical-devices/embedded-medical-software.md` · 3 uncited claims

**Overview**

- [regulatory] This embedded software is a component of the device and is regulated with it.

**Data, algorithms and AI**

- [regulatory] Devices log events and service data that support post-market analysis and predictive maintenance.

**Standards and infrastructure**

- [regulatory] These are voluntary consensus standards that regulators recognize as a means of showing conformity.

### d11-s3 · Medical devices › Implantable devices

`content/subdomains/medical-devices/implantable-devices.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] The EU [Medical Device Regulation](/regulations/eu-mdr) places most implants in its highest risk classes and requires implant cards.

**Limitations and challenges**

- [regulatory] Battery depletion requires replacement procedures; leads can fracture or become infected; premarket trials cannot observe decades of performance; and data are held in vendor-specific systems.

### d11-s4 · Medical devices › Smart infusion systems

`content/subdomains/medical-devices/smart-infusion-systems.md` · 2 uncited claims

**Overview**

- [regulatory] This article explains the concepts only; it is not guidance on operating or servicing any pump.

**Regulation, privacy and risk**

- [regulatory] Infusion pumps are regulated devices, generally Class II in the United States.

### d11-s5 · Medical devices › Dialysis technology

`content/subdomains/medical-devices/dialysis-technology.md` · 3 uncited claims

**Overview**

- [regulatory] When kidneys fail, dialysis takes over removal of waste solutes, excess fluid and the regulation of electrolytes and acid–base balance.
- [regulatory] This article explains concepts only and is not operating, servicing or clinical guidance.

**Data, algorithms and AI**

- [regulatory] Online clearance monitoring estimates delivered dose, and optical sensors track relative blood volume as fluid is removed.

### d12 · Medical robotics

`content/domains/medical-robotics.md` · 16 uncited claims (+1 in the hypothetical example)

**Historical development**

- [date] In 1985 an industrial robot arm was used to hold a guide for a computed tomography-directed brain biopsy, generally cited as the first robotic surgical procedure.
- [date, regulatory] Early 1990s systems for prostate resection and for milling bone in hip replacement executed surgeon-approved plans on tissue that could be fixed rigidly in place.
- [date, regulatory] Voice-controlled endoscope holders followed, and in 2000 the US Food and Drug Administration (FDA) cleared the first widely adopted teleoperated system for general laparoscopic surgery.
- [date] A transatlantic remote cholecystectomy in 2001 demonstrated long-distance telesurgery.

**Robot-assisted versus autonomous procedures**

- [number] 0 · No autonomy · Robot follows the operator's commands (teleoperation, including motion scaling and tremor filtering)
- [number, regulatory] 1 · Robot assistance · Robot provides guidance or constraints, such as virtual fixtures, while the human controls continuously
- [number] 2 · Task autonomy · Robot performs a specific, operator-initiated task
- [number] 3 · Conditional autonomy · Robot generates task strategies; a human selects or approves one
- [number] 4 · High autonomy · Robot makes medical decisions under the supervision of a qualified clinician
- [number] 5 · Full autonomy · Robot performs an entire procedure with no human needed
- [number] **Robot-assisted** procedures occupy levels 0–1.
- [regulatory] These work because the tissue is rigid or well characterized and the plan is approved by a clinician beforehand.

**Stakeholders**

- [regulatory] [Medical robotics companies](/stakeholders/medical-robotics-companies) and [medical device manufacturers](/stakeholders/medical-device-manufacturers) build systems; [hospitals](/stakeholders/hospitals) and [ambulatory surgical centers](/stakeholders/ambulatory-surgical-centers) buy and credential their use; [physici…

**Regulatory considerations**

- [regulatory] Clearance addresses the device, not surgeon training or credentialing, which hospitals and professional bodies govern.
- [regulatory] See [FDA medical device oversight](/regulations/fda-medical-device-oversight) and [EU MDR](/regulations/eu-mdr).

**Research opportunities and future developments**

- [regulatory] Regulatory science for higher autonomy levels is itself an open research area.

**Practical example**

- [regulatory, *hypothetical*] In the next theatre, an orthopaedic system mills bone within a plan the surgeon approved, stopping at the planned boundary (level 2, task autonomy).

### d12-s1 · Medical robotics › Robotic surgery

`content/subdomains/medical-robotics/robotic-surgery.md` · 0 uncited claims (+1 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] Hypothetical example: in a synthetic robot-assisted hernia repair, the surgeon docks three arms, operates from the console for 50 minutes, and the system logs instrument use.

### d12-s2 · Medical robotics › Rehabilitation robotics

`content/subdomains/medical-robotics/rehabilitation-robotics.md` · 0 uncited claims (+1 in the hypothetical example)

**Practical example**

- [number, regulatory, *hypothetical*] The therapist reduces robotic guidance from 80% to 40% over three weeks as the device's logs show the patient generating more of each step herself.

### d12-s3 · Medical robotics › Hospital delivery robots

`content/subdomains/medical-robotics/hospital-delivery-robots.md` · 2 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [regulatory] A locked compartment opens only for an authorized person.

**How it works**

- [regulatory] Certified safety scanners define protective fields that slow and stop the robot; bumpers and emergency stop buttons add layers.

**Practical example**

- [number, *hypothetical*] Hypothetical example: at 02:00 in a synthetic hospital, the pharmacy loads a first dose of an antibiotic into a robot's locked drawer.

### d12-s4 · Medical robotics › Laboratory automation

`content/subdomains/medical-robotics/laboratory-automation.md` · 0 uncited claims (+2 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] The line registers it at 10:02, centrifuges it, routes it to a chemistry analyser, and middleware autoverifies the results at 10:31.
- [number, *hypothetical*] At 11:15 the physician adds a troponin; the archive retrieves the stored tube automatically and no new blood draw is needed.

### d13 · Wearables and remote monitoring

`content/domains/wearables-and-remote-monitoring.md` · 17 uncited claims (+2 in the hypothetical example)

**Executive summary**

- [regulatory] The domain spans regulated medical devices such as [continuous glucose monitors](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring) and ambulatory [cardiac monitors](/domains/wearables-and-remote-monitoring/cardiac-monitoring), consumer products such as smartwatches and rings, and the remote pat…

**Plain-language explanation**

- [number] But bodies change minute by minute, and many problems (an irregular heartbeat that comes and goes, blood sugar that dips at 3 a.m., a fall when nobody is home) happen between visits.
- [regulatory] Some are medical devices that regulators have reviewed for a specific purpose, such as measuring glucose to guide insulin dosing.

**Historical development**

- [date] Ambulatory monitoring began with the Holter monitor, a portable electrocardiogram (ECG) recorder introduced into practice around the 1960s, and with home blood pressure cuffs and finger-stick glucose meters.
- [date] Pulse oximetry became routine in operating rooms and hospitals in the 1980s.
- [date] Implanted pacemakers and defibrillators gained wireless telemetry and remote follow-up in the 2000s.
- [date] In the United States, Medicare began paying separately for remote physiologic monitoring services in the late 2010s, and the COVID-19 pandemic accelerated adoption of home monitoring alongside [telemedicine](/domains/virtual-healthcare/telemedicine).

**Scientific and technical foundations**

- [number] Accuracy is always relative to a reference method: laboratory glucose analysers, arterial blood gas co-oximetry, 12-lead ECG, polysomnography.

**How it works**

- [number] A cloud platform stores the stream, computes trends and applies alert logic: simple thresholds (glucose below a set value), rate-of-change rules, persistence requirements ("above limit for 15 minutes") or learned risk scores.

**Stakeholders**

- [regulatory] The [FDA](/stakeholders/fda) and its international counterparts regulate medical-grade products.

**Algorithms and AI applications**

- [number] [Machine learning](/technologies/machine-learning) is now common for rhythm classification, sleep staging from motion and heart rate, glucose prediction 30–60 minutes ahead, and deterioration risk scores.

**Public datasets**

- [regulatory] The FDA's public list of AI-enabled devices and its device databases document which monitoring products have been authorised.

**Regulatory considerations**

- [regulatory] In the United States, the FDA regulates wearables that diagnose, treat or monitor disease ([FDA medical device oversight](/regulations/fda-medical-device-oversight)), while low-risk general wellness products fall outside active oversight under FDA policy.
- [regulatory] In the European Union the [Medical Device Regulation](/regulations/eu-mdr) applies.
- [regulatory] Authorisation of a feature for one purpose (for example, notifying of possible atrial fibrillation) does not validate it for others.

**Privacy and cybersecurity risks**

- [regulatory] In the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) covers data held by providers, plans and their business associates, but data held solely by a consumer wearable company generally falls outside HIPAA and under consumer-protection law; in the EU, the [GDPR](/regulations/gdpr) treats health data as …
- [regulatory] Defensive practice is described under [medical device security](/domains/healthcare-cybersecurity/medical-device-security) and the FDA's [device cybersecurity](/regulations/fda-device-cybersecurity) expectations.

**Practical example**

- [number, *hypothetical*] A", a synthetic 67-year-old with heart failure, in a monitoring programme.
- [number, *hypothetical*] On day 12 the dashboard shows a flagged gain; a nurse calls, confirms increased ankle swelling and that readings were taken correctly, and messages the physician, who adjusts a diuretic dose under the clinic's protocol and schedules a follow-up call.

### d13-s1 · Wearables and remote monitoring › Biosensors

`content/subdomains/wearables-and-remote-monitoring/biosensors.md` · 2 uncited claims (+2 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Sensors intended for diagnosis or monitoring of disease are regulated as medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [EU MDR](/regulations/eu-mdr)), with [risk management](/regulations/iso-14971) covering hazards such as skin irritation, inaccurate readings and battery…

**Economics and adoption**

- [regulatory] Commodity optical and inertial components have made multi-sensor wearables inexpensive to build; the cost and time lie in clinical validation, regulatory submissions and manufacturing quality systems.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A fictional start-up tests a wrist oximeter on 40 synthetic "study volunteers" during controlled desaturation.
- [regulatory, *hypothetical*] The team adds a signal-quality gate that withholds readings during motion and broadens its calibration cohort before any regulatory submission.

### d13-s2 · Wearables and remote monitoring › Continuous glucose monitoring

`content/subdomains/wearables-and-remote-monitoring/continuous-glucose-monitoring.md` · 2 uncited claims (+2 in the hypothetical example)

**Data, algorithms and AI**

- [number] Core metrics are standardised by international consensus: time in range (70–180 mg/dL), time below range, time above range, mean glucose, coefficient of variation and the glucose management indicator.

**Standards and infrastructure**

- [regulatory] Interoperability between sensors, algorithms and pumps from different manufacturers is enabled in the US by FDA device categories for interoperable components.

**Practical example**

- [number, *hypothetical*] B", a synthetic 34-year-old with type 1 diabetes, reviews her two-week report with a fictional clinic.
- [number, *hypothetical*] It shows 62% time in range with a recurring dip between 2 and 4 a.m.

### d13-s3 · Wearables and remote monitoring › Cardiac monitoring

`content/subdomains/wearables-and-remote-monitoring/cardiac-monitoring.md` · 4 uncited claims (+2 in the hypothetical example)

**How it works**

- [regulatory] The pulse-based screen and the ECG confirmation are distinct functions with distinct regulatory authorisations.

**Workflow and stakeholders**

- [regulatory] After the wear period (or continuously, for telemetry) recordings are analysed by algorithms and reviewed by certified technicians at the manufacturer or an independent diagnostic testing facility, who prepare a report.

**Regulation, privacy and risk**

- [regulatory] Diagnostic ECG monitors and arrhythmia-detection software are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [software as a medical device](/regulations/samd)).
- [regulatory] Smartwatch arrhythmia features have been authorised with specific labelling, for example excluding people already diagnosed with atrial fibrillation or below a stated age, and they are not substitutes for diagnostic monitoring.

**Practical example**

- [number, *hypothetical*] C", a synthetic 58-year-old with palpitations about once a week, has a normal clinic ECG.
- [number, *hypothetical*] A fictional cardiology practice mails a 14-day patch.

### d13-s4 · Wearables and remote monitoring › Sleep analytics

`content/subdomains/wearables-and-remote-monitoring/sleep-analytics.md` · 4 uncited claims (+1 in the hypothetical example)

**Overview**

- [regulatory] They share sensors and algorithms but differ in validation, regulation and appropriate use.

**How it works**

- [number] By common convention an AHI of 5–15 events per hour is graded mild, 15–30 moderate and 30 or more severe in adults.

**Workflow and stakeholders**

- [regulatory] A [primary care clinician](/stakeholders/primary-care-clinics) or sleep specialist screens for symptoms, orders a home test or laboratory study, and a board-certified sleep physician interprets it.

**Regulation, privacy and risk**

- [regulatory] Diagnostic home sleep tests and therapy devices are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight)).

**Practical example**

- [number, *hypothetical*] D", a synthetic 49-year-old, notices her watch reports frequent overnight breathing disturbances.

### d13-s5 · Wearables and remote monitoring › Fall detection

`content/subdomains/wearables-and-remote-monitoring/fall-detection.md` · 0 uncited claims (+1 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] E", a synthetic 82-year-old living alone, wears a wrist device with fall detection.

### d14 · Emergency and critical care technology

`content/domains/emergency-and-critical-care-technology.md` · 7 uncited claims (+1 in the hypothetical example)

**Historical development**

- [date] Modern intensive care traces to the 1952 Copenhagen polio epidemic, when patients were ventilated by hand through tracheostomies and gathered in one ward, and to the coronary care units of the 1960s that introduced continuous ECG monitoring and defibrillation.
- [date] Organised EMS systems and formal ED triage developed from the 1960s and 1970s.
- [date] Severity scoring systems such as APACHE and the Sequential Organ Failure Assessment (SOFA) appeared in the 1980s and 1990s, rapid response teams and early warning scores in the 2000s, and electronic health record (EHR)-embedded prediction models and tele-ICU services in the 2010s.

**How it works**

- [number] Prehospital 12-lead ECGs and stroke assessments can be transmitted ahead so the hospital activates specialist teams before arrival.

**Stakeholders**

- [regulatory] Regulators and accreditors include the [FDA](/stakeholders/fda) and [CMS](/stakeholders/cms) in the US.

**Regulatory considerations**

- [regulatory] Monitors, ventilators, pumps and defibrillators are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [EU MDR](/regulations/eu-mdr)) built under quality systems ([ISO 13485](/regulations/iso-13485)) and risk management ([ISO 14971](/regulations/iso-14971)).
- [regulatory] Predictive software may be a device depending on function; the FDA's [clinical decision support guidance](/regulations/fda-cds-guidance) treats software that provides time-critical alerts or that clinicians cannot independently review differently from transparent reference tools.

**Practical example**

- [number, *hypothetical*] Hypothetical example: At the fictional Lakeshore General Hospital, a synthetic 71-year-old ward patient, "Ms.

### d14-s1 · Emergency and critical care technology › ICU intelligence

`content/subdomains/emergency-and-critical-care-technology/icu-intelligence.md` · 2 uncited claims (+1 in the hypothetical example)

**Data, algorithms and AI**

- [regulatory] Research on [reinforcement learning](/technologies/reinforcement-learning) for fluid and vasopressor strategies learns from retrospective data and is confounded by the reasons clinicians chose treatments; such policies are hypotheses requiring prospective trials, not validated guidance.

**Regulation, privacy and risk**

- [regulatory] Monitors and life-support devices are regulated medical devices; software that analyses physiological signals or issues time-critical alerts generally falls under device oversight ([FDA CDS guidance](/regulations/fda-cds-guidance), [SaMD](/regulations/samd)).

**Practical example**

- [number, *hypothetical*] Hypothetical example: In a fictional 20-bed ICU, the morning dashboard flags a synthetic patient, "Mr.

### d14-s2 · Emergency and critical care technology › Emergency triage

`content/subdomains/emergency-and-critical-care-technology/emergency-triage.md` · 1 uncited claim (+2 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Triage decision-support software may be regulated as a medical device depending on its function and transparency ([FDA CDS guidance](/regulations/fda-cds-guidance)).

**Practical example**

- [number, *hypothetical*] Hypothetical example: At a fictional ED on a busy evening, a synthetic 64-year-old, "Mr.
- [number, *hypothetical*] A synthetic 23-year-old with an ankle injury and normal vital signs is assigned level 4 and directed to a fast-track area.

### d14-s3 · Emergency and critical care technology › Ambulance systems

`content/subdomains/emergency-and-critical-care-technology/ambulance-systems.md` · 4 uncited claims

**Regulation, privacy and risk**

- [regulatory] EMS is regulated mainly at state or regional level for licensing, scope of practice and protocols.
- [regulatory] Monitor-defibrillators and ventilators are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight)).
- [regulatory] In the US, EMS agencies that bill electronically are covered entities under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule).
- [regulatory] Dispatch centres are critical infrastructure; cyber incidents affecting CAD systems force manual dispatch and slow response, so continuity planning under frameworks such as the [NIST Cybersecurity Framework](/regulations/nist-csf) is essential.

### d14-s4 · Emergency and critical care technology › Sepsis prediction

`content/subdomains/emergency-and-critical-care-technology/sepsis-prediction.md` · 3 uncited claims (+1 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] In the US, whether sepsis software is a regulated device depends on its function; the FDA's [clinical decision support guidance](/regulations/fda-cds-guidance) indicates that software giving time-critical alerts, or whose basis clinicians cannot independently review, generally does not qualify for the non-device exe…
- [date, regulatory] In 2024 the FDA granted a De Novo authorisation to an AI-based sepsis risk tool, reported as the first such authorisation; many EHR-embedded scores have been deployed without premarket review.
- [regulatory] Governance is covered under [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) and the [NIST AI Risk Management Framework](/regulations/nist-ai-rmf).

**Practical example**

- [number, *hypothetical*] It finds 11 alerts per true case at the vendor's default threshold.

### d14-s5 · Emergency and critical care technology › Continuous vital-sign analytics

`content/subdomains/emergency-and-critical-care-technology/continuous-vital-sign-analytics.md` · 2 uncited claims

**Data, algorithms and AI**

- [regulatory] For waveform-based prediction, a few products have regulatory authorisation (for example, software predicting hypotension from arterial pressure waveforms), but trial results on patient outcomes are inconsistent.

**Regulation, privacy and risk**

- [regulatory] Physiological monitors and software that analyses their signals to drive alarms are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices)).

### d15 · Healthcare digital twins

`content/domains/healthcare-digital-twins.md` · 7 uncited claims (+1 in the hypothetical example)

**Executive summary**

- [regulatory] A small number of patient-specific simulations are in authorised clinical use, and simulation is well established in device engineering and hospital planning.

**Historical development**

- [date] Mathematical physiology long predates the term: quantitative models of nerve excitation and cardiac cells date from the 1950s and 1960s, pharmacokinetic compartment models matured in the following decades, and [discrete-event simulation](/domains/healthcare-digital-twins/hospital-simulation) has been applied to clin…
- [date] The "digital twin" concept arose in manufacturing and aerospace product-lifecycle engineering in the early 2000s and was adopted in medicine in the 2010s, building on programmes such as the Virtual Physiological Human.

**How it works**

- [number] Steps 7 and 8 distinguish a twin from a one-off simulation.

**Stakeholders**

- [regulatory] The [FDA](/stakeholders/fda), the [European Medicines Agency](/stakeholders/european-medicines-agency) and standards bodies define how credibility is judged.

**Regulatory considerations**

- [regulatory] Software that produces patient-specific output for diagnosis or treatment is generally a medical device ([software as a medical device](/regulations/samd); [FDA medical device oversight](/regulations/fda-medical-device-oversight); [EU MDR](/regulations/eu-mdr)).

**Privacy and cybersecurity risks**

- [regulatory] A detailed patient model is built from identifiable imaging and physiological data and is subject to the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) in the US and the [GDPR](/regulations/gdpr) in the EU.

**Practical example**

- [number, *hypothetical*] Following a V&V 40-style process, the team states the question of interest (will the stent survive a specified number of loading cycles?), defines the context of use (the model supplements, not replaces, bench fatigue tests), rates model influence as medium and decision consequence as high, and therefore sets demand…

### d15-s1 · Healthcare digital twins › Patient digital twins

`content/subdomains/healthcare-digital-twins/patient-digital-twins.md` · 4 uncited claims (+1 in the hypothetical example)

**Overview**

- [number] It helps to sort claims into three tiers: (1) established, narrowly scoped personalised models in clinical use; (2) research prototypes with early clinical evaluation; and (3) conceptual visions of comprehensive whole-person twins, which do not currently exist.

**Data, algorithms and AI**

- [regulatory] Image-derived coronary flow simulation has regulatory authorisation.

**Regulation, privacy and risk**

- [regulatory] Patient-specific predictive software for diagnosis or treatment is generally regulated as a medical device ([SaMD](/regulations/samd)).
- [regulatory] Twins that learn continuously raise the question of how to validate a model that keeps changing; [predetermined change control plans](/regulations/fda-pccp) are one regulatory mechanism for planned updates.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A research group at the fictional Harlow University builds a glucose–insulin model for a synthetic volunteer, "Participant 12", from two weeks of sensor data.

### d15-s2 · Healthcare digital twins › Organ simulation

`content/subdomains/healthcare-digital-twins/organ-simulation.md` · 2 uncited claims (+2 in the hypothetical example)

**Workflow and stakeholders**

- [regulatory] For authorised clinical services, a [physician](/stakeholders/physicians) orders the analysis, the scan travels from the [imaging workflow](/workflows/medical-imaging-lifecycle) to the vendor or in-house platform, trained analysts check segmentation, and a report with computed indices returns to the cardiologist or …

**Regulation, privacy and risk**

- [regulatory] Software producing patient-specific diagnostic indices is regulated as a medical device ([SaMD](/regulations/samd); [FDA medical device oversight](/regulations/fda-medical-device-oversight)), and developers follow software lifecycle ([IEC 62304](/regulations/iec-62304)) and risk management ([ISO 14971](/regulations/…

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic 59-year-old with chest pain, "Mr.
- [regulatory, *hypothetical*] The case is invented and is not treatment guidance.

### d15-s3 · Healthcare digital twins › Hospital simulation

`content/subdomains/healthcare-digital-twins/hospital-simulation.md` · 2 uncited claims

**How it works**

- [number] The key insight is nonlinearity: a ward running at 95% average occupancy has far less ability to absorb random surges than one at 85%, so small changes in demand or length of stay cause large changes in waits and in the chance that no bed is free.

**Regulation, privacy and risk**

- [regulatory] They do use patient-level event data, so the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) (US) or [GDPR](/regulations/gdpr) (EU) governs access, with de-identification where possible.

### d15-s4 · Healthcare digital twins › Surgical simulation

`content/subdomains/healthcare-digital-twins/surgical-simulation.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] Software that produces a patient-specific surgical plan, guide or implant design is typically regulated as a device ([SaMD](/regulations/samd); [FDA medical device oversight](/regulations/fda-medical-device-oversight)), as are patient-matched 3D-printed guides.

### d15-s5 · Healthcare digital twins › Medical device simulation

`content/subdomains/healthcare-digital-twins/medical-device-simulation.md` · 9 uncited claims

**Overview**

- [regulatory] What has changed is that simulation results are increasingly offered to regulators as evidence, alongside bench, animal and clinical data.

**Workflow and stakeholders**

- [regulatory] Within the [medical device lifecycle](/workflows/medical-device-lifecycle), simulation engineers at [medical device manufacturers](/stakeholders/medical-device-manufacturers) work with test laboratories that generate validation data, with regulatory affairs staff who document the credibility case, and with reviewers…
- [regulatory] Simulation informs design inputs, worst-case selection for bench testing (choosing which sizes to test physically), risk analysis under [ISO 14971](/regulations/iso-14971), and post-market investigation of failures.
- [regulatory] Design controls sit within the manufacturer's quality system ([FDA QMSR](/regulations/fda-qmsr); [ISO 13485](/regulations/iso-13485)).

**Standards and infrastructure**

- [number] Beyond V&V 40, relevant frameworks are the software lifecycle standard [IEC 62304](/regulations/iec-62304) when simulation software is part of a device, and electrical safety testing under [IEC 60601](/regulations/iec-60601), which simulation can inform but does not replace.

**Regulation, privacy and risk**

- [regulatory] In the United States, modelling evidence is reviewed within the ordinary premarket pathways ([FDA medical device oversight](/regulations/fda-medical-device-oversight)); the credibility guidance is non-binding and US-specific.
- [regulatory] In the EU, modelling can contribute to the technical documentation required by the [MDR](/regulations/eu-mdr).
- [number] ASME V&V 40 is a voluntary consensus standard.

**Limitations and challenges**

- [regulatory] Regulators' familiarity with modelling varies by product area.

### d16 · Electronic health records

`content/domains/electronic-health-records.md` · 3 uncited claims (+1 in the hypothetical example)

**Historical development**

- [date, regulatory] Adoption in the United States remained limited until the [HITECH Act](/regulations/hitech-act) of 2009 tied Medicare and Medicaid incentive payments to "meaningful use" of certified EHR technology.

**Stakeholders**

- [regulatory] In the US, [ASTP/ONC](/stakeholders/astp-onc) runs the certification program and [CMS](/stakeholders/cms) links certified technology to payment programs.

**Regulatory considerations**

- [regulatory] EHRs themselves are generally not regulated as medical devices, although some software functions can be, as discussed under the [FDA clinical decision support guidance](/regulations/fda-cds-guidance).

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic 120-bed community hospital, "Riverbend General", replaces its legacy system.

### d16-s1 · Electronic health records › EHR platforms

`content/subdomains/electronic-health-records/ehr-platforms.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] Certification is voluntary for developers but is required for participation in certain federal programs.

### d16-s2 · Electronic health records › Electronic medical records

`content/subdomains/electronic-health-records/electronic-medical-records.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] Audit logs record each view and change and are reviewed for inappropriate access; see [HIPAA compliance](/domains/healthcare-regulatory-intelligence/hipaa-compliance).
- [regulatory] Other jurisdictions apply different regimes, such as the [GDPR](/regulations/gdpr) in the European Union.

### d16-s3 · Electronic health records › Computerized physician order entry

`content/subdomains/electronic-health-records/computerized-physician-order-entry.md` · 2 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [number] Instead of scribbling "amoxicillin 500 three times a day" on a paper chart for someone else to decipher, the clinician picks the medicine from a list on screen.

**Regulation, privacy and risk**

- [regulatory] Whether a decision-support function within order entry falls under medical device oversight in the US depends on criteria discussed in the [FDA clinical decision support guidance](/regulations/fda-cds-guidance).

**Practical example**

- [regulatory, *hypothetical*] Hypothetical example: A prescriber orders an anticoagulant for a synthetic patient whose most recent creatinine clearance is low.

### d16-s4 · Electronic health records › Patient portals

`content/subdomains/electronic-health-records/patient-portals.md` · 2 uncited claims (+1 in the hypothetical example)

**Standards and infrastructure**

- [regulatory] Patient-facing APIs use [HL7 FHIR](/standards/hl7-fhir) with [SMART on FHIR](/standards/smart-on-fhir) authorization, and the content they return in the US is profiled against [USCDI](/standards/uscdi) data elements.

**Regulation, privacy and risk**

- [regulatory] Privacy risks are specific and practical: proxy accounts for adolescents must respect confidential services under applicable state law; shared family devices and email accounts can expose information; and once data are transferred to a consumer app that is not a HIPAA-covered entity, HIPAA protections generally no l…

**Practical example**

- [regulatory, *hypothetical*] She approves the request on the portal's authorization screen, and the app retrieves her data through the FHIR API.

### d16-s5 · Electronic health records › Longitudinal patient records

`content/subdomains/electronic-health-records/longitudinal-patient-records.md` · 2 uncited claims

**How it works**

- [date] Rivera, born 1970" at one site is the same person as "Alex Rivera" at another.

**Regulation, privacy and risk**

- [regulatory] In the US, some categories of information, such as certain substance use disorder treatment records, are subject to rules stricter than the general [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule), and states differ on consent models for exchange.

### d17 · Healthcare interoperability

`content/domains/healthcare-interoperability.md` · 14 uncited claims

**Executive summary**

- [regulatory] Around them sit [SMART on FHIR](/standards/smart-on-fhir) for app authorization, the US [USCDI](/standards/uscdi) content baseline, interface engines, terminology services, master patient indexes, health information exchanges and, in the United States, the TEFCA network framework.

**Historical development**

- [date] Health Level Seven (HL7) published its version 2 messaging standard in the late 1980s to connect departmental systems inside hospitals.
- [date, regulatory] The Clinical Document Architecture followed in the 2000s, and its US implementation guides were consolidated into C-CDA in the early 2010s to support summary exchange under the [HITECH Act](/regulations/hitech-act) incentive programs.
- [date] FHIR (Fast Healthcare Interoperability Resources) began as a draft in the early 2010s, applying web conventions to health data; Release 4, published in 2019, was the first to include normative content.
- [date, regulatory] The US [21st Century Cures Act](/regulations/21st-century-cures-act) of 2016 then made standardized APIs and the prohibition of [information blocking](/regulations/information-blocking) matters of federal policy.

**How it works**

- [number] SMART App Launch layers OAuth 2.0 on FHIR.

**Healthcare workflow**

- [number] Orders and results travel as v2 messages ([laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle)); images move by [DICOM](/standards/dicom) ([medical imaging lifecycle](/workflows/medical-imaging-lifecycle)); prescriptions use [NCPDP SCRIPT](/standards/ncpdp-script) ([electronic prescription lifecyc…

**Stakeholders**

- [regulatory] [ASTP/ONC](/stakeholders/astp-onc), [CMS](/stakeholders/cms) and the [CDC](/stakeholders/cdc) set US policy and public health requirements.

**Algorithms and AI applications**

- [regulatory] Agents built on [large language models](/technologies/large-language-models) are being explored as clients of FHIR APIs, which makes scoped authorization and auditability more important rather than less.

**Regulatory considerations**

- [regulatory] This is a condition of certification for developers who participate in the voluntary program, not a general mandate on all software; which versions of FHIR, US Core and USCDI are required changes through rulemaking such as [HTI-1](/regulations/onc-hti-1), so current requirements should be checked at the source.
- [date] The first QHINs were designated in December 2023.
- [regulatory] In the European Union, the [European Health Data Space](/regulations/ehds) regulation sets a separate framework.

**Privacy and cybersecurity risks**

- [regulatory] Controls include transport encryption, mutual authentication, least-privilege scopes, audit logging of disclosures and monitoring of interface traffic; see [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security) and the [HIPAA Security Rule](/regulations/hipaa-security-rule) (US).

**Research opportunities and future developments**

- [regulatory] Active areas include FHIR subscriptions for event notification, [Bulk Data export](/domains/healthcare-interoperability/hl7-fhir) for population-level access, payer–provider exchange for [prior authorization](/domains/health-insurance-technology/prior-authorization), privacy-preserving record linkage, and evaluation…

### d17-s1 · Healthcare interoperability › HL7 FHIR

`content/subdomains/healthcare-interoperability/hl7-fhir.md` · 5 uncited claims

**How it works**

- [regulatory] **Authorization.**

**Workflow and stakeholders**

- [regulatory] Payers use FHIR for patient access and for [prior authorization](/domains/health-insurance-technology/prior-authorization) exchange.

**Standards and infrastructure**

- [date] FHIR is published in numbered releases, with R4 widely deployed and R5 published in 2023; servers on different releases are not automatically compatible.

**Regulation, privacy and risk**

- [regulatory] This binds developers of certified health IT under a voluntary certification program; it does not make FHIR legally required for all health software, and the specific versions named are updated by rulemaking.
- [regulatory] API security depends on correct scope enforcement, token lifetimes and client registration practices.

### d17-s3 · Healthcare interoperability › Health information exchanges

`content/subdomains/healthcare-interoperability/health-information-exchanges.md` · 2 uncited claims

**Regulation, privacy and risk**

- [date] The first QHINs were designated in December 2023.

**Economics and adoption**

- [regulatory] Benefits of exchange, such as avoided duplicate testing, often accrue to payers and patients rather than to the provider that bears the cost of connecting, a misalignment that public funding and regulation have tried to offset.

### d17-s4 · Healthcare interoperability › DICOM

`content/subdomains/healthcare-interoperability/dicom.md` · 2 uncited claims

**Overview**

- [date] It grew out of a joint effort of the American College of Radiology and the National Electrical Manufacturers Association in the 1980s and was published under the DICOM name in 1993.

**How it works**

- [number] For example, tag (0010,0010) is Patient's Name, (0010,0020) is Patient ID and (0008,0060) is Modality.

### d17-s5 · Healthcare interoperability › Healthcare API infrastructure

`content/subdomains/healthcare-interoperability/healthcare-api-infrastructure.md` · 3 uncited claims

**Plain-language explanation**

- [regulatory] It makes sure a message leaving one building reaches the right door of another, in a language the receiver understands, and that only authorized visitors get in.

**How it works**

- [regulatory] **Authorization server and API gateway.**

**Standards and infrastructure**

- [number, regulatory] The component standards are [HL7 FHIR](/standards/hl7-fhir), [SMART on FHIR](/standards/smart-on-fhir), [HL7 v2](/standards/hl7-v2), [C-CDA](/standards/c-cda), [DICOM](/domains/healthcare-interoperability/dicom) and, for administrative traffic, X12 transactions such as [278](/standards/x12-278) for [prior authorizat…

### d18 · Healthcare data engineering

`content/domains/healthcare-data-engineering.md` · 3 uncited claims

**Historical development**

- [date] Early clinical data warehouses were built by individual academic centers from the 1990s onward.

**Data inputs and outputs**

- [regulatory] Outputs: conformed tables, feature sets for models, quality reports, de-identified research extracts, regulatory and public health submissions, and metadata describing all of these.

**Regulatory considerations**

- [regulatory] In the European Union, the [GDPR](/regulations/gdpr) applies a different concept of anonymization and treats pseudonymized data as personal data, and the [European Health Data Space](/regulations/ehds) regulation addresses secondary use.

### d18-s1 · Healthcare data engineering › Clinical data warehouses

`content/subdomains/healthcare-data-engineering/clinical-data-warehouses.md` · 1 uncited claim

**Workflow and stakeholders**

- [regulatory] For research, an honest-broker service commonly fulfils approved requests, returning de-identified extracts or cohort counts.

### d18-s2 · Healthcare data engineering › Healthcare data lakes

`content/subdomains/healthcare-data-engineering/healthcare-data-lakes.md` · 1 uncited claim

**How it works**

- [regulatory] Open table formats add transaction logs to the files, giving atomic writes, schema enforcement and "time travel" to earlier versions; this combination of lake storage with warehouse guarantees is the lakehouse pattern.

### d18-s3 · Healthcare data engineering › ETL pipelines

`content/subdomains/healthcare-data-engineering/etl-pipelines.md` · 2 uncited claims

**Data, algorithms and AI**

- [regulatory] Mapping tools use lexical similarity to propose candidate concepts for human approval.

**Regulation, privacy and risk**

- [regulatory] Where outputs feed regulatory submissions, payment or clinical decision support, undocumented transformation logic is an audit and safety risk.

### d18-s4 · Healthcare data engineering › Patient identity resolution

`content/subdomains/healthcare-data-engineering/patient-identity-resolution.md` · 2 uncited claims

**Plain-language explanation**

- [number, date] Testpatient, born 1 January 1980, 12 Elm Street" and another has "Alexander Testpatient, 01/01/1980, 12 Elm St Apt 2".

**How it works**

- [number] For each field, an m-probability (agreement given a true match) and a u-probability (agreement given a non-match) yield an agreement weight of log(m/u) and a disagreement weight of log((1−m)/(1−u)).

### d18-s5 · Healthcare data engineering › Synthetic healthcare data

`content/subdomains/healthcare-data-engineering/synthetic-healthcare-data.md` · 2 uncited claims

**Overview**

- [regulatory] Real patient data are difficult to share: access requires agreements, approvals and secure environments.

**Research directions**

- [regulatory] Open problems include standard benchmarks for fidelity, utility and privacy; generators for longitudinal, multimodal records; methods that preserve subgroup properties; and practical guidance on choosing privacy parameters.

### d19 · Biomedical knowledge engineering

`content/domains/biomedical-knowledge-engineering.md` · 6 uncited claims

**Historical development**

- [date] The W3C published RDF, OWL and SPARQL over the same period, and in the 2010s the term "knowledge graph" became the common name for large networks of typed entities and relationships.

**Stakeholders**

- [regulatory] In the US, [ASTP/ONC](/stakeholders/astp-onc) names specific vocabularies in certification criteria and in [USCDI](/standards/uscdi).

**Regulatory considerations**

- [regulatory] Vocabulary choice is sometimes regulated.
- [regulatory] In the US, HIPAA administrative simplification names code sets for claims, and ONC certification criteria reference SNOMED CT, LOINC and RxNorm for specified data elements; these are US-specific requirements, and other jurisdictions adopt different editions and extensions.
- [regulatory] Software that uses a knowledge base to drive patient-specific recommendations may fall under [FDA clinical decision support guidance](/regulations/fda-cds-guidance) depending on its function.

**Privacy and cybersecurity risks**

- [regulatory] Linking increases re-identification risk because rare combinations of phenotypes and diagnoses can single out individuals, so patient-level graphs need the same controls as any protected health information under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr).

### d19-s1 · Biomedical knowledge engineering › Medical ontologies

`content/subdomains/biomedical-knowledge-engineering/medical-ontologies.md` · 2 uncited claims

**How it works**

- [number] OWL 2 defines profiles that trade expressiveness for speed; the EL profile supports very large ontologies with polynomial-time classification and is widely used in biomedicine.

**Data, algorithms and AI**

- [regulatory] Language models are increasingly used to draft definitions and suggest term placements, with human curators retaining approval.

### d19-s2 · Biomedical knowledge engineering › Disease knowledge graphs

`content/subdomains/biomedical-knowledge-engineering/disease-knowledge-graphs.md` · 1 uncited claim (+1 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Graphs that include patient-level nodes are a different matter, because linking many attributes raises re-identification risk and brings the data under rules such as the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) in the US.

**Practical example**

- [regulatory, *hypothetical*] Hypothetical example: a synthetic biotech team investigating an invented inflammatory condition loads a public-source graph and asks for all approved drugs whose targets lie within two interaction steps of genes linked to the condition.

### d19-s3 · Biomedical knowledge engineering › Semantic search

`content/subdomains/biomedical-knowledge-engineering/semantic-search.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] Search over clinical notes processes protected health information and falls under the access controls and audit requirements of the [HIPAA Security Rule](/regulations/hipaa-security-rule) in the US.
- [regulatory] Search results must respect the user's authorisation: a query should not reveal the existence of records the user may not open.

### d19-s4 · Biomedical knowledge engineering › GraphRAG

`content/subdomains/biomedical-knowledge-engineering/graphrag.md` · 4 uncited claims

**Overview**

- [date] It is an emerging technique: published demonstrations exist, but evidence of benefit in clinical use is limited as of 2026.

**How it works**

- [regulatory] Biomedical questions are often multi-hop: "which approved drugs act on proteins in the pathway disrupted in this disease?"

**Regulation, privacy and risk**

- [regulatory] A question-answering tool used by clinicians for patient-specific decisions may meet the definition of a medical device depending on its function and jurisdiction; in the US, the relevant analysis runs through [FDA clinical decision support guidance](/regulations/fda-cds-guidance).
- [regulatory] Governance expectations for transparency and monitoring are discussed under [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) and in the [NIST AI Risk Management Framework](/regulations/nist-ai-rmf).

### d19-s5 · Biomedical knowledge engineering › Medical terminology systems

`content/subdomains/biomedical-knowledge-engineering/medical-terminology-systems.md` · 3 uncited claims

**Plain-language explanation**

- [number] Every hospital computer system needs a way to write down "blood sugar test" or "amoxicillin 500 mg capsule" so that another computer understands exactly the same thing.

**Standards and infrastructure**

- [regulatory] In the US, [USCDI](/standards/uscdi) and ONC certification criteria name specific terminologies for specific data elements; other countries make different selections.

**Economics and adoption**

- [regulatory] Adoption is driven largely by regulation and exchange requirements rather than by direct return.

### d20 · Healthcare cloud and computing

`content/domains/healthcare-cloud-and-computing.md` · 7 uncited claims

**Historical development**

- [regulatory] Healthcare adoption lagged other sectors because of regulatory caution, legacy software and concern about control over patient data, then accelerated as cloud providers agreed to sign the contracts that US privacy law requires and as analytics and AI workloads outgrew local capacity.

**Scientific and technical foundations**

- [regulatory] NIST defines cloud computing by five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service.
- [number] Availability is the fraction of time a service is usable; "three nines" (99.9%) allows roughly 8.8 hours of downtime per year and "four nines" (99.99%) roughly 53 minutes.

**Stakeholders**

- [regulatory] Regulators such as [HHS](/stakeholders/hhs) set security and privacy requirements.

**Interoperability standards**

- [regulatory] Cloud platforms commonly offer managed services that speak [HL7 FHIR](/standards/hl7-fhir), [HL7 v2](/standards/hl7-v2) and DICOM, with [SMART on FHIR](/standards/smart-on-fhir) for application authorisation.
- [regulatory] Infrastructure itself is governed more by security frameworks than by data standards, notably [ISO/IEC 27001](/regulations/iso-27001) and the [NIST Cybersecurity Framework](/regulations/nist-csf).

**Regulatory considerations**

- [regulatory] In the European Union, [GDPR](/regulations/gdpr) governs processing and cross-border transfer of personal data.

### d20-s1 · Healthcare cloud and computing › Healthcare cloud platforms

`content/subdomains/healthcare-cloud-and-computing/healthcare-cloud-platforms.md` · 1 uncited claim (+1 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Under [GDPR](/regulations/gdpr), controllers must have a lawful basis, a processing agreement and a valid mechanism for any transfer outside the European Economic Area.

**Practical example**

- [regulatory, *hypothetical*] The team creates a dedicated account inside its landing zone, confirms a business associate agreement covers the services involved, and loads de-identified DICOM studies into a managed imaging store.

### d20-s2 · Healthcare cloud and computing › Edge computing

`content/subdomains/healthcare-cloud-and-computing/edge-computing.md` · 3 uncited claims

**Regulation, privacy and risk**

- [regulatory] Software inside a medical device, or software that is itself a device, falls under device regulation: in the US, [FDA medical device oversight](/regulations/fda-medical-device-oversight), with lifecycle processes commonly following [IEC 62304](/regulations/iec-62304).
- [regulatory] FDA's [premarket cybersecurity requirements](/regulations/fda-device-cybersecurity) apply to qualifying connected devices.
- [regulatory] An update to an embedded algorithm may require regulatory assessment before release, which slows the fix cycle relative to cloud software.

### d20-s4 · Healthcare cloud and computing › High-performance computing

`content/subdomains/healthcare-cloud-and-computing/high-performance-computing.md` · 2 uncited claims

**Workflow and stakeholders**

- [regulatory] A project typically obtains data access approval, stages data, develops on a small sample, scales out, and archives results with provenance.

**Regulation, privacy and risk**

- [regulatory] In the US, the [Common Rule](/regulations/common-rule) and the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) may apply depending on the data and institution; in the EU, [GDPR](/regulations/gdpr) treats genetic and health data as special categories.

### d20-s5 · Healthcare cloud and computing › Federated learning

`content/subdomains/healthcare-cloud-and-computing/federated-learning.md` · 2 uncited claims

**Workflow and stakeholders**

- [regulatory] Each site obtains ethical and privacy approval, extracts and harmonises data to a common definition, installs the federation software on local hardware and designates staff to monitor training.

**Regulation, privacy and risk**

- [regulatory] Under [GDPR](/regulations/gdpr) and the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule), each site continues to process patient data locally and needs a lawful basis for doing so.

### d21 · Hospital operations intelligence

`content/domains/hospital-operations-intelligence.md` · 13 uncited claims (+2 in the hypothetical example)

**Plain-language explanation**

- [number] A motorway at 95% of its capacity does not carry 95% of its traffic smoothly; it jams, because cars do not arrive evenly spaced.

**Historical development**

- [date] The introduction of prospective payment for inpatient stays in the US in the 1980s rewarded shorter lengths of stay and sharpened attention to throughput.

**Scientific and technical foundations**

- [number] For the simplest model, a single server with random arrivals and random service times, the average wait in the queue equals the average service time multiplied by ρ / (1 − ρ), where ρ is utilisation.
- [number] 50% · 1
- [number] 80% · 4
- [number] 90% · 9
- [number] 95% · 19
- [number] Waiting does not rise in proportion to utilisation; it accelerates as utilisation approaches 100%.

**Stakeholders**

- [regulatory] [Skilled nursing facilities](/stakeholders/skilled-nursing-facilities), [rehabilitation centers](/stakeholders/rehabilitation-centers) and [home health agencies](/stakeholders/home-health-agencies) determine how quickly patients can leave, and payers influence discharge through authorisation requirements.

**Public datasets**

- [regulatory] AHRQ's Healthcare Cost and Utilization Project and CMS public files, listed under [data sources](/data-sources), support aggregate analysis of utilisation and length of stay.

**Regulatory considerations**

- [regulatory] Some jurisdictions set minimum nurse staffing levels by law.
- [regulatory] Operational software that only schedules or reports is generally not regulated as a medical device, but tools that influence individual clinical decisions may be; see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

**Privacy and cybersecurity risks**

- [regulatory] Operational systems process identifiable patient location and status data and fall under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [HIPAA Security Rule](/regulations/hipaa-security-rule) in the US.

**Practical example**

- [number, *hypothetical*] Hypothetical example: "Northgate Synthetic Hospital", a fictional 300-bed facility, notices that ED boarding peaks on Tuesday and Wednesday afternoons.
- [number, *hypothetical*] Analysis of ADT data shows surgical admissions concentrated early in the week and most discharges occurring after 3 pm.

### d21-s1 · Hospital operations intelligence › Bed management

`content/subdomains/hospital-operations-intelligence/bed-management.md` · 0 uncited claims (+1 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] Hypothetical example: at 10 am the bed board of a fictional hospital shows fourteen admitted patients waiting in the ED and nine confirmed discharges, with a prediction model listing eleven more inpatients as likely to leave today.

### d21-s2 · Hospital operations intelligence › Patient flow optimization

`content/subdomains/hospital-operations-intelligence/patient-flow-optimization.md` · 2 uncited claims

**How it works**

- [number] In the basic single-server model the average queueing delay is proportional to ρ / (1 − ρ), where ρ is utilisation: at 50% utilisation the average wait equals one service time, at 80% four, at 90% nine and at 95% nineteen.
- [number] The curve is flat at low utilisation and nearly vertical close to 100%, so a unit that is "only" a few points busier can have far longer waits.

### d21-s3 · Hospital operations intelligence › Workforce scheduling

`content/subdomains/hospital-operations-intelligence/workforce-scheduling.md` · 2 uncited claims (+1 in the hypothetical example)

**How it works**

- [regulatory] *Soft constraints* are preferences, such as requested days off and equitable distribution of weekends, which the solver satisfies as far as possible by minimising weighted penalties.

**Regulation, privacy and risk**

- [regulatory] Some places mandate minimum nurse-to-patient ratios by law; others require staffing committees or public reporting; working-time laws and collective agreements limit shift length and rest.

**Practical example**

- [number, *hypothetical*] Hypothetical example: a fictional 28-bed medical unit needs five nurses on day shifts and four at night.

### d21-s4 · Hospital operations intelligence › Capacity forecasting

`content/subdomains/hospital-operations-intelligence/capacity-forecasting.md` · 0 uncited claims (+2 in the hypothetical example)

**Practical example**

- [number, *hypothetical*] Hypothetical example: a fictional hospital produces a daily 6 am forecast of midnight census for each unit.
- [number, *hypothetical*] For the medical floor it reports a median of 52 occupied beds out of 56 and a one-in-five chance of exceeding 56.

### d21-s5 · Hospital operations intelligence › Resource allocation

`content/subdomains/hospital-operations-intelligence/resource-allocation.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] This article describes methods and is not guidance on clinical prioritisation.

### d22 · Healthcare supply chain

`content/domains/healthcare-supply-chain.md` · 9 uncited claims (+4 in the hypothetical example)

**Executive summary**

- [regulatory] It differs from most commercial supply chains in three ways: the cost of a stock-out can be patient harm rather than a lost sale; products are regulated, often sterile, temperature-sensitive or expiry-dated; and the person who chooses a product (a clinician), the organization that buys it (a hospital), and the party…

**Historical development**

- [date] From the 1980s onward, hospitals adopted just-in-time and "stockless" ideas borrowed from manufacturing, cutting on-site inventory and relying on frequent distributor deliveries.

**Healthcare workflow**

- [number] A typical hospital cycle is: (1) a value-analysis committee approves a product; (2) the item is contracted, often via a GPO, and added to the ERP item master; (3) consumption on a unit triggers a requisition, by cycle count, bin scan or cabinet transaction; (4) the ERP issues a purchase order by EDI; (5) the distrib…

**Stakeholders**

- [regulatory] The [FDA](/stakeholders/fda) regulates product quality and tracks shortages; [HHS](/stakeholders/hhs) runs national preparedness programs.

**Algorithms and AI applications**

- [regulatory] [Knowledge graphs](/technologies/knowledge-graphs) map supplier tiers; [natural language processing](/technologies/natural-language-processing) extracts risk signals from regulatory and news text.

**Public datasets**

- [regulatory] FDA shortage, recall, drug-listing and device data are available through openFDA and FDA databases (including the NDC directory and the Global UDI Database); DailyMed provides drug labeling.

**Regulatory considerations**

- [regulatory] In the US, FDA regulates manufacturing quality (current good manufacturing practice for drugs; the Quality Management System Regulation for devices, see [FDA QMSR](/regulations/fda-qmsr)), requires manufacturers to notify it of certain supply interruptions, and administers DSCSA and UDI.
- [regulatory] In the EU, the [Medical Device Regulation](/regulations/eu-mdr) imposes its own UDI and economic-operator duties.
- [regulatory] FDA can expedite reviews or exercise enforcement discretion during shortages, but it cannot compel a company to manufacture a product.

**Practical example**

- [number, *hypothetical*] Hypothetical example: "Lakeshore General", an invented 300-bed hospital, uses about 40 one-litre saline bags per day with a daily standard deviation of 8 and a distributor lead time of 2 days.
- [number, *hypothetical*] For a 99% cycle service level (z ≈ 2.33), safety stock ≈ 2.33 × 8 × √2 ≈ 26 bags and the reorder point ≈ 40 × 2 + 26 = 106 bags.
- [number, *hypothetical*] A plant outage then stretches lead time to 10 days and the distributor places the hospital on 80% allocation.
- [number, *hypothetical*] Recomputing gives safety stock ≈ 59 and a reorder point near 460 bags, which is more than the storeroom holds, and allocation means that orders will not be filled in full anyway.

### d22-s1 · Healthcare supply chain › Pharmaceutical logistics

`content/subdomains/healthcare-supply-chain/pharmaceutical-logistics.md` · 2 uncited claims (+2 in the hypothetical example)

**How it works**

- [regulatory] Reverse logistics handles returns, expired stock, recalls and regulated waste.

**Regulation, privacy and risk**

- [regulatory] Controlled substances are additionally regulated by the Drug Enforcement Administration.

**Practical example**

- [number, *hypothetical*] Hypothetical example: An invented health system, "Three Rivers Health", receives a wholesaler notice that a synthetic generic injectable, "examplicillin 1 g vials", is on allocation at 50% of historical purchases.
- [number, *hypothetical*] The pharmacy buyer checks on-hand stock across four hospitals, the forecasting tool estimates 11 days of supply at current use, and the shortage team approves a restriction limiting the drug to two indications, switches the default in order sets to an alternative, and moves stock from a low-use site.

### d22-s2 · Healthcare supply chain › Medical equipment procurement

`content/subdomains/healthcare-supply-chain/medical-equipment-procurement.md` · 4 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [regulatory] The hospital has to confirm the device is legally marketed, that clinicians can use it safely, that it fits the building's power, space and network, that it connects to existing records systems, that parts and service will be available for a decade or more, and that the price is fair compared with what similar hospi…

**Data, algorithms and AI**

- [regulatory] These are operational tools, not regulated medical devices.

**Regulation, privacy and risk**

- [regulatory] Buyers check regulatory status in the relevant jurisdiction: US marketing authorization under [FDA medical device oversight](/regulations/fda-medical-device-oversight), or CE marking under the [EU MDR](/regulations/eu-mdr).
- [regulatory] Cybersecurity due diligence has become standard: purchasers request a software bill of materials and security documentation, consistent with US [premarket cybersecurity requirements](/regulations/fda-device-cybersecurity) for manufacturers; see [medical device security](/domains/healthcare-cybersecurity/medical-devi…

**Practical example**

- [number, *hypothetical*] Hypothetical example: An invented hospital, "Cedar Hollow Medical Center", must replace 400 ageing infusion pumps.

### d22-s3 · Healthcare supply chain › Inventory forecasting

`content/subdomains/healthcare-supply-chain/inventory-forecasting.md` · 2 uncited claims (+4 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Inventory forecasting is an operational function and is not generally regulated as a medical device.
- [regulatory] Patient-level inputs fall under privacy law (in the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule)); most models need only aggregated counts.

**Practical example**

- [number, *hypothetical*] Hypothetical example: At an invented community hospital, a specialty chest-drain kit is used 0, 0, 3, 0, 1, 0, 0, 2 times over eight weeks.
- [number, *hypothetical*] A moving average predicts 0.75 per week and suggests holding two.
- [number, *hypothetical*] A Croston-style analysis shows non-zero demand about every 2.7 weeks with average size 2 and a supplier lead time of three weeks.
- [number, *hypothetical*] Because the item is rated clinically critical, the analyst sets the reorder point at 6 rather than 2, accepting higher holding cost for a low-cost, life-saving item.

### d22-s4 · Healthcare supply chain › Supplier intelligence

`content/subdomains/healthcare-supply-chain/supplier-intelligence.md` · 6 uncited claims (+3 in the hypothetical example)

**How it works**

- [regulatory] First, link purchased items to manufacturers and, where discoverable, manufacturing sites, using labeling, regulatory registrations and supplier disclosures.
- [regulatory] Mitigation options are dual sourcing, buffer stock, contractual supply commitments, and pre-approved clinical alternatives.

**Data, algorithms and AI**

- [regulatory] Public sources include FDA establishment registrations, drug listings, recall and enforcement reports and inspection classifications (much of it accessible through openFDA), customs and trade statistics, hazard maps, and company filings.
- [regulatory] Analytically, the supplier network is naturally a graph: [knowledge graphs](/technologies/knowledge-graphs) link products, firms, sites and materials, as in [disease knowledge graphs](/domains/biomedical-knowledge-engineering/disease-knowledge-graphs) but for commerce; [network science](/technologies/network-science…

**Standards and infrastructure**

- [regulatory] Entity resolution is the core technical hurdle: the same company appears under many names and identifiers (FDA establishment identifiers, D-U-N-S numbers, GS1 location numbers, labeler codes).

**Regulation, privacy and risk**

- [date, regulatory] In the US, manufacturers of certain drugs must notify FDA of discontinuances and meaningful supply interruptions, and legislation passed in 2020 added requirements such as risk-management plans and reporting of manufacturing volumes; details and scope should be checked against current FDA sources.

**Practical example**

- [number, *hypothetical*] Hypothetical example: An invented health system reviews 150 critical drugs.
- [number, *hypothetical*] For a synthetic injectable sold by three labelers, the analyst assigns purchase shares of 60%, 30% and 10%, giving an HHI of 0.36 + 0.09 + 0.01 = 0.46, already concentrated.
- [number, *hypothetical*] Labeling and registration data then suggest that two of the three labelers use the same contract manufacturing site, so effective shares are 90% and 10% and the site-level HHI is 0.82.

### d22-s5 · Healthcare supply chain › Cold-chain monitoring

`content/subdomains/healthcare-supply-chain/cold-chain-monitoring.md` · 4 uncited claims (+1 in the hypothetical example)

**How it works**

- [number] Common ones are refrigerated (2 °C to 8 °C), frozen, ultra-cold (dry-ice range, used for some mRNA vaccines), and cryogenic (liquid-nitrogen vapor phase, used for many cell therapies).

**Workflow and stakeholders**

- [regulatory] Public health agencies such as the [CDC](/stakeholders/cdc) and the [World Health Organization](/stakeholders/world-health-organization) issue storage and handling guidance for immunization programs.

**Regulation, privacy and risk**

- [regulatory] Electronic records used for regulated decisions need audit trails and access control.

**Economics and adoption**

- [regulatory] Continuous monitoring is well established in regulated distribution and increasingly standard in clinics.

**Practical example**

- [number, *hypothetical*] Hypothetical example: At an invented clinic, a vaccine refrigerator's logger shows a rise to 11 °C for 95 minutes overnight after a door was left ajar.

### d23 · Revenue cycle management

`content/domains/revenue-cycle-management.md` · 16 uncited claims (+4 in the hypothetical example)

**Executive summary**

- [regulatory] **This article describes the United States**, where care is financed by many public and private payers, each with its own coverage rules and contracts; the code sets, transactions and regulations named here (ICD-10-CM, CPT, HCPCS, MS-DRGs, X12, HIPAA, Medicare and Medicaid) are US-specific unless stated otherwise.

**Plain-language explanation**

- [regulatory] If any detail is wrong, such as a misspelled name, a missing approval, or a code that does not match, the claim bounces back and someone has to fix it.

**Historical development**

- [date, regulatory] Paper claim forms (the professional CMS-1500 and the institutional UB-04, which remain the conceptual templates) dominated until the 1990s.
- [number, date] The US moved from ICD-9-CM to ICD-10-CM and ICD-10-PCS on 1 October 2015.

**How it works**

- [number] The provider sends an [X12 270](/standards/x12-270-271) inquiry and receives a 271 response with coverage status, plan, copayment, deductible and coinsurance information.
- [regulatory] **Authorization.**
- [regulatory] If the plan requires [prior authorization](/domains/health-insurance-technology/prior-authorization), it is requested, by portal, fax or the [X12 278](/standards/x12-278) transaction.
- [regulatory] The payer verifies eligibility on the date of service, checks coverage, authorization, coding edits, duplicates and medical policy, prices each line at the contracted allowed amount, and applies patient cost sharing.

**Healthcare workflow**

- [number] Operationally the cycle is divided into **front end** (patient access: steps 1–3), **mid-cycle** (clinical documentation integrity, coding, charge capture: steps 4–5) and **back end** (patient financial services: steps 6–11).

**Stakeholders**

- [regulatory] [CMS](/stakeholders/cms) sets Medicare rules and enforces transaction standards.

**Data inputs and outputs**

- [regulatory] Inputs: demographics, coverage, orders, clinical notes, charges, codes, authorizations, payer contracts and fee schedules.

**Interoperability standards**

- [regulatory] [HL7 FHIR](/standards/hl7-fhir) defines Claim, ClaimResponse, Coverage and ExplanationOfBenefit resources, used so far mainly for patient-access and prior-authorization APIs rather than core claim submission; see [healthcare interoperability](/domains/healthcare-interoperability).

**Public datasets**

- [regulatory] CMS publishes Medicare fee schedules, MS-DRG tables, provider utilization and payment files, and the NPPES provider registry.
- [regulatory] Commercial claims and contract rates are largely proprietary, although US price-transparency rules now require hospitals and plans to post negotiated rates.

**Regulatory considerations**

- [regulatory] [HIPAA administrative simplification](/regulations/cms-administrative-simplification) mandates transactions and code sets; the [HIPAA Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules govern the protected health information in claims.

**Research opportunities and future developments**

- [regulatory] Real-time adjudication at the point of care, FHIR-based prior authorization, machine-readable payer policy, rigorous evaluation of autonomous coding accuracy and bias, and measurement of total system administrative cost.

**Practical example**

- [number, *hypothetical*] Registration captures the plan; a 270/271 check shows active coverage with a $30 copayment.
- [number, *hypothetical*] The 837P claim, billed at $180, is first **rejected** by the clearinghouse because the subscriber ID is missing a digit; staff correct and resubmit.
- [number, *hypothetical*] The payer adjudicates: allowed amount $110, copayment $30, payment $80, contractual adjustment $70.
- [number, *hypothetical*] The 835 arrives with the deposit; the poster applies it and the account closes at zero.

### d23-s1 · Revenue cycle management › Medical billing

`content/subdomains/revenue-cycle-management/medical-billing.md` · 1 uncited claim (+4 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Billing data are protected health information under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule).

**Practical example**

- [number, *hypothetical*] Hypothetical example: "Alex Demo", an invented patient with a plan that has a $1,000 deductible (of which $900 is already met) and 20% coinsurance, has an outpatient procedure at a fictional in-network surgery center.
- [number, *hypothetical*] The center bills $4,000; the plan's allowed amount is $2,500.
- [number, *hypothetical*] The contractual adjustment is $1,500.
- [number, *hypothetical*] Alex owes the remaining $100 of deductible plus 20% of the next $2,400 ($480), for $580; the plan pays $1,920.

### d23-s2 · Revenue cycle management › Automated medical coding

`content/subdomains/revenue-cycle-management/automated-medical-coding.md` · 3 uncited claims

**Standards and infrastructure**

- [number, date] Codes are updated on fixed schedules (ICD-10-CM chiefly each 1 October), so models and rules need versioned maintenance.

**Regulation, privacy and risk**

- [regulatory] Coding software used for billing is administrative and is generally not regulated as a medical device.
- [regulatory] Chart data are protected under HIPAA.

### d23-s3 · Revenue cycle management › Claims processing

`content/subdomains/revenue-cycle-management/claims-processing.md` · 6 uncited claims (+3 in the hypothetical example)

**Plain-language explanation**

- [regulatory] Was approval needed?

**How it works**

- [number] Acknowledgements come back in layers: a 999 reports whether the file was syntactically acceptable; a 277CA claim acknowledgement reports, claim by claim, whether the payer accepted it into its adjudication system.
- [regulatory] Accepted claims pass through the payer's sequence: member match and eligibility on the service date; provider network status; duplicate check; benefit and coverage rules; authorization match; clinical and coding edits; pricing against the contract or fee schedule; application of deductible, copayment and coinsurance…

**Workflow and stakeholders**

- [regulatory] Medicare fee-for-service claims are processed by regional Medicare Administrative Contractors on behalf of [CMS](/stakeholders/cms).

**Data, algorithms and AI**

- [regulatory] Automated payer review that leads to denial without individual clinical assessment has attracted regulatory and legal scrutiny in the US; how it is governed is an evolving policy area.

**Regulation, privacy and risk**

- [regulatory] Claims are protected health information under the [HIPAA Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules; clearinghouses are themselves HIPAA covered entities.

**Practical example**

- [number, *hypothetical*] Hypothetical example: The fictional "Northgate Orthopedics" submits a batch of 200 claims.
- [number, *hypothetical*] The 999 accepts the file.
- [number, regulatory, *hypothetical*] Of the 197 accepted, 180 auto-adjudicate and pay within two weeks, 12 pend for records, and 5 are denied for missing authorization.

### d23-s4 · Revenue cycle management › Denial management

`content/subdomains/revenue-cycle-management/denial-management.md` · 7 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [regulatory] The reasons range from clerical (the claim arrived twice, or too late) to substantive (the insurer says the treatment needed approval first, or was not medically necessary).

**How it works**

- [regulatory] Common root-cause families are: registration and eligibility (coverage terminated, wrong payer); authorization (missing or mismatched); coding and bundling; medical necessity and level of care; missing documentation; duplicate; timely filing; and non-covered service.

**Workflow and stakeholders**

- [regulatory] Patient-access leaders own eligibility and authorization fixes.

**Data, algorithms and AI**

- [number, regulatory] Inputs are 835 remittances, claim history, authorization records, clinical documentation and payer policy documents.

**Standards and infrastructure**

- [number, regulatory] Besides the 835, the [X12 276/277](/standards/x12-276-277) status transactions and [X12 278](/standards/x12-278) authorization transactions supply context.

**Regulation, privacy and risk**

- [regulatory] Appeal timeframes and rights derive from Medicare regulations, federal law governing employer plans and marketplace plans, and state insurance law, so they differ by coverage type.
- [regulatory] Appeals contain detailed clinical records and must be handled under HIPAA.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A fictional hospital's 835 shows an inpatient claim for invented patient "Casey Trial" denied in full with a reason indicating that the payer considers the stay not medically necessary at an inpatient level.

### d23-s5 · Revenue cycle management › Payment reconciliation

`content/subdomains/revenue-cycle-management/payment-reconciliation.md` · 2 uncited claims (+4 in the hypothetical example)

**How it works**

- [regulatory] Overpayments create credit balances that must be resolved; overpayments from US federal programs carry statutory reporting and return obligations.

**Regulation, privacy and risk**

- [regulatory] Remittances contain protected health information and banking details, so the [HIPAA Security Rule](/regulations/hipaa-security-rule) and financial controls both apply.

**Practical example**

- [number, *hypothetical*] Hypothetical example: The fictional "Harborview Clinic" receives an EFT of $18,450 and an 835 with the same trace number covering 96 claims.
- [number, *hypothetical*] Auto-posting applies 90 claims.
- [number, *hypothetical*] Of the six exceptions, four are denials routed to the denial queue, one is a $600 recoupment of a prior overpayment that the poster traces to an account from three months earlier, and one is a claim paid at $72 where the contract model expected $95.
- [number, *hypothetical*] The $23 variance matches a pattern on the same code across 40 claims, so the contract analyst files a bulk underpayment dispute.

### d24 · Health insurance technology

`content/domains/health-insurance-technology.md` · 26 uncited claims (+3 in the hypothetical example)

**Plain-language explanation**

- [regulatory] And for some expensive services they require approval beforehand.

**Historical development**

- [date] Organized health insurance in the US grew from hospital prepayment plans in the 1930s; wartime wage controls and favorable tax treatment then tied coverage to employment.
- [date] Medicare and Medicaid were enacted in 1965.
- [date] The Health Maintenance Organization Act of 1973 encouraged prepaid managed care, which expanded through the 1980s and 1990s.
- [date] Medicare added private plan options and, from 2006, outpatient drug coverage (Part D).
- [date] The Affordable Care Act of 2010 reformed the individual market, created marketplaces and allowed states to expand Medicaid.

**Scientific and technical foundations**

- [regulatory] Mandates, subsidies, open-enrollment periods and [risk adjustment](/domains/health-insurance-technology/risk-adjustment) address the first; cost sharing, networks and utilization management address the second.

**Problems addressed**

- [regulatory] Payer technology addresses the administrative problems this creates: accurate eligibility, correct and timely payment, control of improper payments, and regulatory reporting.

**How it works**

- [number] **Employer-sponsored insurance** covers the largest share of people under 65.
- [number] **Medicare** is the federal program for people 65 and over and certain younger people with disabilities or end-stage kidney disease.
- [regulatory] **Other countries** organize financing differently, for example tax-funded national health services, single public insurers, or regulated competing non-profit funds; cost-sharing vocabulary and the role of private insurance differ accordingly.
- [regulatory] Payers build networks by contracting with providers at negotiated rates, credentialing them, and maintaining directories; regulators set network adequacy standards.
- [regulatory] Core functions are enrollment and premium billing; [eligibility](/domains/health-insurance-technology/insurance-eligibility) responses; [prior authorization](/domains/health-insurance-technology/prior-authorization) and other utilization management; claim adjudication (see [claims processing](/domains/revenue-cycle-…

**Healthcare workflow**

- [regulatory] At the point of care the provider checks eligibility, obtains any authorization, delivers care and submits a claim.

**Stakeholders**

- [regulatory] [CMS](/stakeholders/cms) runs Medicare, oversees Medicaid and the federal marketplace; state insurance departments and Medicaid agencies regulate locally.

**Data inputs and outputs**

- [regulatory] Inputs: enrollment files, provider rosters and contracts, benefit configurations, claims, authorizations, pharmacy transactions, clinical data obtained for quality and risk adjustment.
- [regulatory] Outputs: eligibility responses, authorization decisions, payments and remittances, explanations of benefits, premium rates, reserves, risk scores, quality measures, and regulatory submissions.

**Algorithms and AI applications**

- [regulatory] [Machine learning](/technologies/machine-learning) is used for cost prediction, care-management targeting, authorization triage and member outreach; [anomaly detection](/technologies/anomaly-detection) and [network science](/technologies/network-science) for fraud; [natural language processing](/technologies/natural…

**Public datasets**

- [regulatory] CMS publishes Medicare enrollment, spending and plan data and public use files; AHRQ's Medical Expenditure Panel Survey describes coverage and spending for US households; OECD, WHO and World Bank indicators allow cross-country comparison of financing.

**Regulatory considerations**

- [regulatory] See [CMS interoperability and prior authorization rules](/regulations/cms-interoperability-rules).
- [regulatory] In the EU, health insurers processing personal data fall under the [GDPR](/regulations/gdpr).

**Privacy and cybersecurity risks**

- [regulatory] Health plans are HIPAA covered entities subject to the [Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules.

**Limitations**

- [regulatory] Coverage does not guarantee access: narrow networks, cost sharing and authorization requirements can deter needed as well as unneeded care, because patients are generally poor judges of which services are clinically valuable.

**Implementation challenges**

- [regulatory] Legacy core systems, benefit-configuration errors, inaccurate provider directories, frequent regulatory change, and integrating clinical data for authorization and quality.

**Economic and business considerations**

- [date] Vertical integration of insurers with pharmacy benefit managers, pharmacies and provider groups is a notable structural trend as of the mid-2020s.

**Research opportunities and future developments**

- [regulatory] Automated, transparent prior authorization; fairness auditing of payer algorithms; risk-adjustment designs less sensitive to coding; real-time benefit and price information at the point of care; and evaluation of value-based payment.

**Practical example**

- [number, *hypothetical*] Hypothetical example: "Riley Example", an invented employee, is enrolled in a synthetic PPO with a $1,500 deductible, 20% coinsurance and a $4,000 out-of-pocket maximum.
- [number, *hypothetical*] Riley has in-network surgery with an allowed amount of $20,000.
- [number, *hypothetical*] Riley pays the $1,500 deductible, then 20% of the remaining $18,500 ($3,700), but the total of $5,200 exceeds the maximum, so Riley's liability is capped at $4,000 and the plan pays $16,000.

### d24-s1 · Health insurance technology › Insurance eligibility

`content/subdomains/health-insurance-technology/insurance-eligibility.md` · 3 uncited claims (+3 in the hypothetical example)

**Data, algorithms and AI**

- [number] Beyond that, "insurance discovery" tools use probabilistic matching and [machine learning](/technologies/machine-learning) to find unreported coverage for patients registered as self-pay; rules and models normalize inconsistent 271 responses into usable estimates; and [agentic AI](/technologies/agentic-ai) or roboti…

**Regulation, privacy and risk**

- [regulatory] Eligibility exchanges disclose protected health information and are permitted under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) for payment purposes.

**Limitations and challenges**

- [number] A 271 is a snapshot, not a guarantee of payment: coverage can be terminated retroactively, and benefit detail returned varies widely by payer.

**Practical example**

- [number, *hypothetical*] Hypothetical example: The fictional "Elm Park Family Practice" runs a batch 270 two days before invented patient "Morgan Placeholder's" visit.
- [number, *hypothetical*] The 271 shows the commercial plan on file terminated last month.
- [number, *hypothetical*] Staff phone Morgan, who has changed jobs; the new plan's ID is entered and a real-time 270 returns active coverage, a $25 primary-care copayment, and $400 remaining on a $1,000 deductible.

### d24-s2 · Health insurance technology › Prior authorization

`content/subdomains/health-insurance-technology/prior-authorization.md` · 15 uncited claims (+2 in the hypothetical example)

**Overview**

- [regulatory] Prior authorization (also called preauthorization or precertification) is a requirement that a provider obtain a health plan's approval before delivering a specified service, drug or item, as a condition of coverage.

**How it works**

- [regulatory] **Determine whether authorization is required.**
- [regulatory] Channels are payer or vendor web portals, telephone, fax, the [X12 278](/standards/x12-278) transaction, or, for prescriptions, electronic prior authorization within [NCPDP SCRIPT](/standards/ncpdp-script) (see [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing)).
- [regulatory] Others go to nurse reviewers; under typical accreditation and regulatory requirements, a denial on medical-necessity grounds must be made by an appropriately qualified clinician, commonly a physician medical director.
- [regulatory] Outcomes are approved, approved as modified, pended for information, or denied (an adverse determination).
- [regulatory] An approval yields an authorization number with a validity window and approved units.
- [regulatory] At adjudication the claim is matched to the authorization; mismatches in code, provider, date or units cause denials handled in [denial management](/domains/revenue-cycle-management/denial-management).

**Workflow and stakeholders**

- [regulatory] Practice staff and hospital authorization teams prepare requests; [physicians](/stakeholders/physicians) supply clinical justification and join peer-to-peer calls.

**Data, algorithms and AI**

- [regulatory] US regulators have stated that Medicare Advantage coverage decisions must be based on the individual patient's circumstances rather than on an algorithm's output alone, and several states have legislated on the topic; this is an evolving area and current rules should be checked.
- [regulatory] Evidence on the accuracy and fairness of AI in authorization is limited and largely unpublished.

**Regulation, privacy and risk**

- [date, regulatory] The CMS Interoperability and Prior Authorization final rule (2024) applies to Medicare Advantage organizations, state Medicaid and CHIP programs and their managed care plans, and issuers on the federally facilitated exchanges.
- [regulatory] See [CMS interoperability and prior authorization rules](/regulations/cms-interoperability-rules).

**Economics and adoption**

- [regulatory] Payers argue that authorization lowers spending and improves safety; providers point to staff cost and delay.
- [regulatory] Some payers have reduced the list of services requiring authorization or introduced gold carding; durability and impact of such programs remain to be evaluated.

**Research directions**

- [regulatory] Computable, shareable coverage criteria; measurement of authorization's effect on outcomes and total cost; real-time decisions at order entry; and auditing of automated decision support for bias, connecting to [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

**Practical example**

- [regulatory, *hypothetical*] On order signing, a Coverage Requirements Discovery call returns that the synthetic plan requires authorization.
- [regulatory, *hypothetical*] The Prior Authorization Support submission returns an approval with an authorization number within a minute, and the number is attached to the scheduled order and later to the claim.

### d24-s3 · Health insurance technology › Actuarial modeling

`content/subdomains/health-insurance-technology/actuarial-modeling.md` · 7 uncited claims (+3 in the hypothetical example)

**Overview**

- [regulatory] This subdomain of [health insurance technology](/domains/health-insurance-technology) is conceptually international, but the regulatory details given are **US-specific**.

**How it works**

- [regulatory] Stochastic and scenario models estimate the probability that claims exceed premiums, informing margins, reinsurance or stop-loss purchase, and regulatory risk-based capital.

**Workflow and stakeholders**

- [regulatory] Actuaries at [commercial insurers](/stakeholders/commercial-insurers), [managed care organizations](/stakeholders/managed-care-organizations) and consulting firms prepare rate filings, Medicare Advantage bids and Medicaid capitation rates; government actuaries at [CMS](/stakeholders/cms) project program spending.
- [regulatory] State regulators review rate filings.

**Standards and infrastructure**

- [regulatory] Reproducibility and documented data lineage matter because filings are certified by a named actuary.

**Regulation, privacy and risk**

- [regulatory] Modeling uses identifiable claims data and falls under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) for US plans.

**Economics and adoption**

- [regulatory] Adoption of machine-learning methods is gradual, tempered by regulatory expectations of explainability.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic plan has paid $900,000 to date for services incurred in March.
- [number, *hypothetical*] Historical triangles suggest March is 90% complete, so estimated ultimate cost is $900,000 ÷ 0.90 = $1,000,000 and the IBNR reserve for March is $100,000.
- [number, *hypothetical*] For pricing, base claims are $400 PMPM; with 7% annual trend over one year and a 2% benefit reduction, projected claims are $400 × 1.07 × 0.98 ≈ $419 PMPM; at an 85% target loss ratio the premium is about $493 PMPM.

### d24-s4 · Health insurance technology › Fraud detection

`content/subdomains/health-insurance-technology/fraud-detection.md` · 6 uncited claims (+1 in the hypothetical example)

**How it works**

- [regulatory] *Investigation and enforcement*: the special investigations unit develops cases, recovers funds, and refers to law enforcement.

**Workflow and stakeholders**

- [regulatory] Data scientists and clinical coders produce leads; investigators, often with nursing or law-enforcement backgrounds, triage them; medical directors assess necessity; legal teams manage recovery.
- [regulatory] In US public programs, [CMS](/stakeholders/cms) program-integrity contractors, the HHS Office of Inspector General, state Medicaid Fraud Control Units and the Department of Justice share responsibility.

**Regulation, privacy and risk**

- [regulatory] Federal law also directed CMS to apply predictive analytics to Medicare fee-for-service claims.
- [regulatory] Use of claims for integrity purposes is a permitted healthcare-operations use under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule).
- [regulatory] Algorithmic governance frameworks such as the [NIST AI RMF](/regulations/nist-ai-rmf) are relevant on a voluntary basis.

**Practical example**

- [number, *hypothetical*] Hypothetical example: A synthetic payer's peer-comparison model flags the invented "Clinic Q": 92% of its office visits are billed at the highest complexity level, against a specialty median of 18%, and its claims imply more than 30 hours of face-to-face time on several single days.

### d24-s5 · Health insurance technology › Risk adjustment

`content/subdomains/health-insurance-technology/risk-adjustment.md` · 4 uncited claims (+5 in the hypothetical example)

**Plain-language explanation**

- [number] One happens to enroll mostly healthy 30-year-olds; the other enrolls many people with diabetes and heart failure.

**Workflow and stakeholders**

- [regulatory] Plans collect diagnoses from claims and encounter data, supplement them with chart review, and submit them to [CMS](/stakeholders/cms).

**Standards and infrastructure**

- [regulatory] CMS publishes the model software, code-to-category mappings and coefficients annually.

**Regulation, privacy and risk**

- [regulatory] Chart retrieval for risk adjustment involves protected health information handled under HIPAA.

**Practical example**

- [number, *hypothetical*] Hypothetical example: An invented Medicare Advantage enrollee, a 72-year-old woman, has documented diabetes with a complication and heart failure.
- [number, *hypothetical*] Using made-up coefficients for illustration (demographic factor 0.40, diabetes with complication 0.30, heart failure 0.35), her risk score is 1.05.
- [number, *hypothetical*] With a synthetic monthly base rate of $1,000, the plan's payment is about $1,050 for her.
- [number, *hypothetical*] If the heart-failure diagnosis is not re-documented in the following year, the score falls to 0.70 and payment to about $700, although her health is unchanged.
- [regulatory, *hypothetical*] Real coefficients differ and are published by CMS.

### d25 · Pharmaceutical and pharmacy technology

`content/domains/pharmaceutical-and-pharmacy-technology.md` · 13 uncited claims (+1 in the hypothetical example)

**Executive summary**

- [regulatory] The chain has seven linked stages: manufacturing under quality regulation, wholesale distribution with package-level traceability, prescribing, benefit adjudication by a pharmacy benefit manager (PBM), dispensing by a pharmacist, medication reconciliation whenever a patient moves between care settings, and post-mark…
- [regulatory] Each stage has its own software, standards and regulators, and most medication harm and waste arises at the hand-offs between them.

**Plain-language explanation**

- [regulatory] Finally, regulators and manufacturers keep collecting reports of side effects for as long as the medicine is sold, because rare problems only show up after very many people have used it.

**Historical development**

- [date] Pharmacovigilance grew out of the thalidomide disaster of the early 1960s, which prompted national spontaneous-reporting schemes and the World Health Organization (WHO) Programme for International Drug Monitoring.

**Scientific and technical foundations**

- [number, regulatory] Third, safety is statistical: no pre-approval trial is large enough to detect a reaction occurring in 1 in 10,000 patients, so surveillance after approval is a design requirement, not an afterthought.

**Problems addressed**

- [regulatory] Rare or delayed adverse reactions undetected at approval.

**How it works**

- [regulatory] Within seconds the PBM checks eligibility, formulary tier, [prior authorization](/domains/health-insurance-technology/prior-authorization), quantity limits and drug utilization review edits, and returns a paid or rejected response with the patient's cost share.

**Stakeholders**

- [regulatory] Regulators: in the US the [FDA](/stakeholders/fda) (approval, manufacturing quality, safety), the Drug Enforcement Administration (controlled substances) and state boards of pharmacy; in the EU the [European Medicines Agency](/stakeholders/european-medicines-agency) with national authorities.

**Interoperability standards**

- [regulatory] Use of specific versions is mandated only in particular US programs, notably Medicare Part D.

**Regulatory considerations**

- [regulatory] In the US, the Federal Food, Drug, and Cosmetic Act and FDA regulations govern approval, cGMP (21 CFR Parts 210 and 211) and post-market reporting; DSCSA governs tracing; the Controlled Substances Act and DEA rules govern scheduled drugs; states license pharmacies and pharmacists; and CMS rules set e-prescribing sta…
- [regulatory] [HIPAA](/regulations/hipaa-privacy-rule) names NCPDP standards for retail pharmacy transactions under [administrative simplification](/regulations/cms-administrative-simplification).
- [regulatory] Dosing or interaction software may fall under [FDA clinical decision support guidance](/regulations/fda-cds-guidance) depending on its function.

**Research opportunities and future developments**

- [regulatory] Structured and codified sigs; FHIR-based medication lists shared across settings; context-aware alerting that uses laboratory and [pharmacogenomic](/domains/genomics-and-precision-medicine/pharmacogenomics) data; continuous manufacturing with real-time release; [causal inference](/technologies/causal-inference) on l…

**Practical example**

- [number, *hypothetical*] Hypothetical example: a synthetic patient, "Maria Okafor", 67, is discharged from a fictional hospital after a heart-failure admission.

### d25-s1 · Pharmaceutical and pharmacy technology › Electronic prescribing

`content/subdomains/pharmaceutical-and-pharmacy-technology/electronic-prescribing.md` · 3 uncited claims

**Workflow and stakeholders**

- [regulatory] Electronic [prior authorization](/domains/health-insurance-technology/prior-authorization) can be triggered from the same workflow when a drug needs plan approval.

**Regulation, privacy and risk**

- [regulatory] In the US, CMS names specific SCRIPT versions for Medicare Part D e-prescribing and federal law requires most Part D controlled-substance prescriptions to be sent electronically, while many states have their own e-prescribing mandates; version requirements and compliance dates change, so they should be confirmed aga…
- [regulatory] Medication history retrieval is governed by the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule).

### d25-s2 · Pharmaceutical and pharmacy technology › Pharmacy management

`content/subdomains/pharmaceutical-and-pharmacy-technology/pharmacy-management.md` · 3 uncited claims (+1 in the hypothetical example)

**How it works**

- [regulatory] The response sets the patient's cost share or returns a reject code (prior authorization required, refill too soon, non-formulary).

**Regulation, privacy and risk**

- [regulatory] US pharmacies are licensed by state boards; controlled-substance records follow DEA rules; sterile compounding follows United States Pharmacopeia chapters enforced by states and accreditors.
- [regulatory] Dispensing records are protected health information under [HIPAA](/regulations/hipaa-privacy-rule).

**Practical example**

- [number, *hypothetical*] Hypothetical example: at a fictional 300-bed hospital, a pharmacist reviewing a newly admitted synthetic patient finds the fill history shows an anticoagulant not on the admission orders.

### d25-s3 · Pharmaceutical and pharmacy technology › Medication adherence

`content/subdomains/pharmaceutical-and-pharmacy-technology/medication-adherence.md` · 3 uncited claims (+2 in the hypothetical example)

**Regulation, privacy and risk**

- [regulatory] Adherence outreach uses protected health information and, in the US, must fit [HIPAA](/regulations/hipaa-privacy-rule) rules on treatment communications versus marketing, particularly when manufacturers fund it.
- [regulatory] Apps that only remind are generally low risk, whereas software that adjusts dosing may be regulated as a [medical device](/regulations/samd).

**Limitations and challenges**

- [number] A fill is not ingestion; cash purchases and samples are invisible to claims; a PDC of 0.8 is a convention, not a clinically validated threshold for every drug.

**Practical example**

- [number, *hypothetical*] Hypothetical example: a synthetic health plan computes statin PDC for its members and finds one member at 0.55 with two late refills.
- [number, *hypothetical*] The prescriber changes the statin and dose; six months later the member's PDC is 0.92.

### d25-s4 · Pharmaceutical and pharmacy technology › Pharmacovigilance

`content/subdomains/pharmaceutical-and-pharmacy-technology/pharmacovigilance.md` · 9 uncited claims (+1 in the hypothetical example)

**Overview**

- [regulatory] Pre-approval trials enrol a few thousand selected patients for limited periods, so they cannot reliably reveal reactions that are rare, delayed, or specific to groups excluded from trials (pregnancy, frailty, multiple co-medications).
- [regulatory] It combines passive collection of spontaneous reports with active analysis of [real-world data](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) and feeds regulatory actions such as label changes, risk-management programmes, restrictions or withdrawal.

**Plain-language explanation**

- [regulatory] When a new medicine is approved, we know its common side effects but not the rare ones.

**How it works**

- [regulatory] Manufacturers must forward qualifying cases to regulators within fixed timelines.
- [number] For a 2×2 table of reports:

**Workflow and stakeholders**

- [regulatory] The [FDA](/stakeholders/fda), the [European Medicines Agency](/stakeholders/european-medicines-agency) and other authorities run national systems; the [WHO](/stakeholders/world-health-organization) programme pools reports internationally.

**Data, algorithms and AI**

- [regulatory] Automated case processing is an area of active adoption, but regulators expect validated, auditable systems with human oversight.

**Regulation, privacy and risk**

- [regulatory] Reporting obligations are legal requirements for marketing authorization holders (in the US under FDA regulations; in the EU under good pharmacovigilance practices).
- [regulatory] Reports contain health data and are exchanged with patient identities minimized; the [GDPR](/regulations/gdpr) and [HIPAA](/regulations/hipaa-privacy-rule) shape what can be shared.

**Practical example**

- [number, regulatory, *hypothetical*] Hypothetical example: analysts at a fictional regulator see that reports of a specific liver injury term with a synthetic drug "Examplavir" have a PRR of 4 with 30 cases.

### d25-s5 · Pharmaceutical and pharmacy technology › Pharmaceutical manufacturing

`content/subdomains/pharmaceutical-and-pharmacy-technology/pharmaceutical-manufacturing.md` · 4 uncited claims

**Plain-language explanation**

- [regulatory] Factories are inspected by regulators.

**Workflow and stakeholders**

- [regulatory] Regulators such as the [FDA](/stakeholders/fda) and [European Medicines Agency](/stakeholders/european-medicines-agency) review the chemistry, manufacturing and controls section of applications and inspect facilities.

**Regulation, privacy and risk**

- [regulatory] In the US, cGMP is codified in 21 CFR Parts 210 and 211 and electronic records and signatures in 21 CFR Part 11; the EU applies its own GMP guidelines and annexes.

**Limitations and challenges**

- [regulatory] Post-approval process changes need regulatory filings, discouraging modernization.

### d26 · Public health intelligence

`content/domains/public-health-intelligence.md` · 5 uncited claims (+2 in the hypothetical example)

**Historical development**

- [date] In 1854 John Snow mapped cholera deaths around the Broad Street pump, an early use of spatial data to infer a mode of transmission.

**Transmission models**

- [number] An epidemic can grow only if R0 > 1.

**Problems addressed**

- [regulatory] Evaluating vaccines, screening programmes, regulations and other interventions.

**Stakeholders**

- [regulatory] Local, state and [national health authorities](/stakeholders/national-and-regional-healthcare-authorities); in the US the [CDC](/stakeholders/cdc) and [HHS](/stakeholders/hhs); the [World Health Organization](/stakeholders/world-health-organization); reporting [hospitals](/stakeholders/hospitals), [clinics](/stakeho…

**Regulatory considerations**

- [regulatory] The [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) permits disclosures to public health authorities without individual authorization.

**Practical example**

- [number, *hypothetical*] Epidemiologists build a line list of 42 invented cases, plot an epidemic curve suggesting a point source, and run a case-control study that finds a strong association with one catered event.
- [regulatory, *hypothetical*] The department issues guidance, and incidence returns to baseline within two incubation periods.

### d26-s1 · Public health intelligence › Epidemiological modeling

`content/subdomains/public-health-intelligence/epidemiological-modeling.md` · 2 uncited claims (+2 in the hypothetical example)

**How it works**

- [number] β is the transmission rate (contacts per unit time × probability of transmission per contact), 1/σ the mean latent period and 1/γ the mean infectious period.

**Regulation, privacy and risk**

- [regulatory] Models are not regulated products, but their outputs influence consequential decisions, so transparency about assumptions is an ethical requirement.

**Practical example**

- [number, *hypothetical*] Hypothetical example: for an invented respiratory infection with a 5-day infectious period (γ = 0.2 per day) and β = 0.5 per day, R0 = 2.5, the herd immunity threshold is 1 − 1/2.5 = 60%, and the final-size equation gives about 89% infected if nothing changes.
- [number, *hypothetical*] Halving contacts gives R0 = 1.25 and a final size near 37%, with a far lower and later peak.

### d26-s2 · Public health intelligence › Infectious disease surveillance

`content/subdomains/public-health-intelligence/infectious-disease-surveillance.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] US reporting mandates are set by states and territories, so the list of notifiable conditions varies; the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) permits disclosure to public health authorities.

### d26-s3 · Public health intelligence › Outbreak prediction

`content/subdomains/public-health-intelligence/outbreak-prediction.md` · 2 uncited claims (+2 in the hypothetical example)

**How it works**

- [number] Collaborative hubs collect quantile forecasts from many teams in a common format and publish an ensemble; forecasts are scored with proper scoring rules such as the weighted interval score and checked for calibration (do 90% intervals contain the truth about 90% of the time?).

**Regulation, privacy and risk**

- [regulatory] Forecasts are not regulated, but [uncertainty quantification](/technologies/uncertainty-quantification) and clear statements of assumptions are professional obligations.

**Practical example**

- [number, *hypothetical*] Hypothetical example: a fictional state's ensemble gives a median of 400 synthetic influenza admissions next week with a 90% interval of 280 to 560.
- [number, *hypothetical*] A hospital coalition plans to the upper bound, opening surge beds, and afterwards compares the observed value of 450 with the interval to track calibration.

### d26-s4 · Public health intelligence › Environmental health

`content/subdomains/public-health-intelligence/environmental-health.md` · 3 uncited claims

**Data, algorithms and AI**

- [regulatory] [Causal inference](/technologies/causal-inference) methods, including natural experiments around regulations or plant closures, address confounding by socioeconomic factors.

**Regulation, privacy and risk**

- [regulatory] Environmental limits are set under environmental rather than health-care law (in the US, statutes such as the Clean Air Act and Safe Drinking Water Act administered by the Environmental Protection Agency); WHO guidelines are advisory, not binding.

**Economics and adoption**

- [regulatory] Benefits of pollution control accrue to health systems and society while costs fall on emitters, a classic externality that makes regulation, not markets, the main mechanism.

### d26-s5 · Public health intelligence › Population risk assessment

`content/subdomains/public-health-intelligence/population-risk-assessment.md` · 2 uncited claims (+3 in the hypothetical example)

**How it works**

- [number] PAFs for different factors overlap and do not sum to 100%.

**Regulation, privacy and risk**

- [regulatory] Population analytics by US covered entities fall under [HIPAA](/regulations/hipaa-privacy-rule) health care operations provisions; public release requires de-identification and small-cell suppression.

**Practical example**

- [number, *hypothetical*] Hypothetical example: in an invented city, 20% of adults have a risk factor with a relative risk of 3 for a disease.
- [number, *hypothetical*] PAF = 0.2 × 2 / (1 + 0.2 × 2) ≈ 29%.
- [number, *hypothetical*] Planners estimate that even a perfect programme reaching only the highest-risk 2% would avert fewer cases than a modest city-wide reduction in exposure, and fund both.

### d27 · Consumer and preventive health

`content/domains/consumer-and-preventive-health.md` · 10 uncited claims (+1 in the hypothetical example)

**Executive summary**

- [regulatory] Many consumer "wellness" products make claims that have never been tested against health outcomes and, by regulatory design, do not have to be.

**Historical development**

- [date] The USPSTF was convened in 1984 to review evidence for clinical preventive services.
- [date] Consumer health technology developed separately: pedometers and home blood-pressure cuffs, then websites, then smartphone apps and sensor-equipped wearables in the 2010s.

**Scientific and technical foundations**

- [regulatory] Who assessed it? · The vendor · Independent systematic review or regulator

**Stakeholders**

- [regulatory] [Patients and caregivers](/stakeholders/patients-and-caregivers) as consumers; [digital health companies](/stakeholders/digital-health-companies); [employers](/stakeholders/employers) and [commercial insurers](/stakeholders/commercial-insurers) that purchase programmes; [primary care clinics](/stakeholders/primary-c…

**Regulatory considerations**

- [regulatory] A product that claims to diagnose, treat or prevent a specific disease is a device subject to [FDA oversight](/regulations/fda-medical-device-oversight), possibly as [software as a medical device](/regulations/samd).
- [regulatory] Dietary supplements may carry structure–function claims without FDA pre-approval.
- [regulatory] Elsewhere, the [EU Medical Device Regulation](/regulations/eu-mdr) and national rules apply.

**Privacy and cybersecurity risks**

- [regulatory] Most consumer health apps are not HIPAA covered entities, so [HIPAA](/regulations/hipaa-privacy-rule) does not protect their data unless they act for a provider or plan.

**Economic and business considerations**

- [regulatory] Revenue models include consumer subscriptions, device sales, employer and health-plan contracts (sometimes with outcomes-based terms) and, for regulated products, insurance reimbursement.

**Practical example**

- [number, *hypothetical*] Hypothetical example: "Sam Rivera", a synthetic 52-year-old, receives a reminder from a fictional health-plan app that colorectal cancer screening is recommended at their age and is covered without cost sharing.

### d27-s1 · Consumer and preventive health › Personalized nutrition

`content/subdomains/consumer-and-preventive-health/personalized-nutrition.md` · 2 uncited claims

**Regulation, privacy and risk**

- [date, regulatory] Over-the-counter glucose sensors for people not using insulin have been cleared by the FDA since 2024, which establishes measurement performance, not the benefit of any diet based on the readings.
- [regulatory] Genetic and microbiome data are sensitive and largely outside [HIPAA](/regulations/hipaa-privacy-rule) when held by consumer companies.

### d27-s2 · Consumer and preventive health › Fitness intelligence

`content/subdomains/consumer-and-preventive-health/fitness-intelligence.md` · 3 uncited claims

**How it works**

- [regulatory] **Guidance.**

**Regulation, privacy and risk**

- [regulatory] Specific features that detect or diagnose a condition, such as irregular-rhythm notifications or ECG apps, are regulated device functions with their own clearances.
- [regulatory] Location and activity data can reveal home addresses and routines; most of this data sits outside [HIPAA](/regulations/hipaa-privacy-rule).

### d27-s3 · Consumer and preventive health › Mental health technology

`content/subdomains/consumer-and-preventive-health/mental-health-technology.md` · 3 uncited claims (+1 in the hypothetical example)

**Overview**

- [regulatory] The field has four layers: remote delivery of conventional care by licensed clinicians ([telemedicine](/domains/virtual-healthcare/telemedicine)); structured digital programmes, some regulated as [digital therapeutics](/domains/virtual-healthcare/digital-therapeutics); self-help and mindfulness apps positioned as we…
- [regulatory] The evidence, regulation and risk of each layer differ sharply, and marketing often blurs them.

**Workflow and stakeholders**

- [regulatory] Licensed therapists, psychiatrists and coaches deliver services; [patients and caregivers](/stakeholders/patients-and-caregivers) choose among options with little independent guidance on quality.

**Practical example**

- [number, *hypothetical*] Hypothetical example: a synthetic employee completes a PHQ-9 in a benefits app and scores 14.

### d27-s4 · Consumer and preventive health › Preventive screening

`content/subdomains/consumer-and-preventive-health/preventive-screening.md` · 3 uncited claims (+3 in the hypothetical example)

**How it works**

- [number] So about 85 of every 100 positives in this example are false, which is why positives go on to confirmatory diagnosis.

**Data, algorithms and AI**

- [date] Blood-based multi-cancer detection tests using sequencing and [machine learning](/technologies/machine-learning) are under evaluation; as of 2025 their effect on cancer mortality had not been established in completed randomized trials.

**Regulation, privacy and risk**

- [regulatory] In the US, tests are regulated by the FDA as devices or offered as laboratory-developed tests, and the Affordable Care Act links coverage without cost sharing for most private plans to USPSTF A and B grades.

**Practical example**

- [number, *hypothetical*] Hypothetical example: a fictional clinic's registry shows that 300 synthetic patients are overdue for cervical screening.
- [regulatory, *hypothetical*] Outreach through the portal offers appointments and, where locally approved, self-collection.
- [number, *hypothetical*] Of 200 screened, 12 have abnormal results; a tracking list ensures all 12 complete follow-up.

### d27-s5 · Consumer and preventive health › Health coaching

`content/subdomains/consumer-and-preventive-health/health-coaching.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] When a programme is delivered for a health plan or provider in the US, [HIPAA](/regulations/hipaa-privacy-rule) applies; direct-to-consumer services fall under consumer-protection law.

### d28 · Aging, disability and long-term care

`content/domains/aging-disability-and-long-term-care.md` · 10 uncited claims (+1 in the hypothetical example)

**Historical development**

- [date] In the United States the creation of Medicare and Medicaid in 1965 unintentionally built a nursing home industry, because Medicaid became the main public payer for long-stay institutional care.
- [date] The modern hospice movement, which grew from work in the United Kingdom in the 1960s, was adopted into US Medicare as a hospice benefit in the 1980s.
- [date] US incentive payments for electronic health records in the 2010s largely excluded long-term and post-acute providers, which is one reason these settings still exchange a great deal of information by fax and telephone.

**Stakeholders**

- [regulatory] [Government insurance programs](/stakeholders/government-insurance-programs) and [managed care organizations](/stakeholders/managed-care-organizations) pay, and [CMS](/stakeholders/cms) and state agencies license, survey and publish quality ratings.

**Public datasets**

- [regulatory] CMS open data (see [/data-sources](/data-sources)) publishes provider-level nursing home, home health and hospice quality, staffing and inspection data, and Medicare public use files describe utilization.

**Regulatory considerations**

- [regulatory] Monitoring products that make medical claims may fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight), while general wellness or safety products may not.
- [regulatory] The [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) applies to covered providers.

**Privacy and cybersecurity risks**

- [regulatory] Family access must be scoped to what the person has authorized.
- [regulatory] Consumer devices sold directly to families may sit outside HIPAA entirely.

**Economic and business considerations**

- [regulatory] In the US, Medicare pays for time-limited post-acute care and hospice, Medicaid is the main public payer for long-term custodial care and home- and community-based services, and assisted living is largely paid privately.

**Practical example**

- [number, *hypothetical*] A", an invented 84-year-old, is discharged after a hip fracture repair to a fictional SNF.

### d28-s1 · Aging, disability and long-term care › Senior care technology

`content/subdomains/aging-disability-and-long-term-care/senior-care-technology.md` · 3 uncited claims (+1 in the hypothetical example)

**Plain-language explanation**

- [number] Think of the things that make living alone risky at 85: falling with nobody around, forgetting medicines, not eating properly, getting lost, becoming lonely.

**Regulation, privacy and risk**

- [regulatory] Whether a product is a regulated medical device depends on its intended use: a pendant that calls for help is treated differently from software that claims to diagnose a condition (see [FDA medical device oversight](/regulations/fda-medical-device-oversight)).
- [regulatory] Products sold directly to consumers may not be covered by the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule).

**Practical example**

- [number, *hypothetical*] B", an invented 79-year-old living alone, has motion sensors in four rooms and wears a fall-detecting watch.

### d28-s2 · Aging, disability and long-term care › Home health automation

`content/subdomains/aging-disability-and-long-term-care/home-health-automation.md` · 2 uncited claims

**Regulation, privacy and risk**

- [regulatory] US Medicare-certified agencies must meet federal conditions of participation and report OASIS data; EVV was mandated by the [21st Century Cures Act](/regulations/21st-century-cures-act), with states choosing implementation models.

**Economics and adoption**

- [regulatory] Medicare pays home health in fixed-length periods with case-mix adjustment from assessment and claims data, so accurate coding matters; Medicaid personal care is typically paid per unit of time, so visit verification matters.

### d28-s3 · Aging, disability and long-term care › Assisted living systems

`content/subdomains/aging-disability-and-long-term-care/assisted-living-systems.md` · 1 uncited claim

**Overview**

- [regulatory] The distinction matters for technology because, in the United States, nursing homes are federally certified and must use a federal assessment instrument, whereas assisted living is licensed by each state under differing rules.

### d28-s4 · Aging, disability and long-term care › Palliative care technology

`content/subdomains/aging-disability-and-long-term-care/palliative-care-technology.md` · 2 uncited claims

**Plain-language explanation**

- [number] But tools help: a reminder that prompts a doctor to have the conversation, a place in the record where everyone can find the person's wishes at 3 a.m., a phone app where a patient reports pain so a nurse can adjust medicines, and video visits so a frail person does not have to travel.

**Regulation, privacy and risk**

- [regulatory] Hospices certified by Medicare must meet conditions of participation and report quality data.

### d28-s5 · Aging, disability and long-term care › Caregiver coordination

`content/subdomains/aging-disability-and-long-term-care/caregiver-coordination.md` · 3 uncited claims

**How it works**

- [regulatory] Goals, tasks, contacts and schedules visible to authorized family members and professionals.

**Standards and infrastructure**

- [regulatory] [HL7 FHIR](/standards/hl7-fhir) includes CarePlan, CareTeam and RelatedPerson resources that can represent shared plans and caregivers, and [SMART on FHIR](/standards/smart-on-fhir) lets third-party apps connect to records with patient authorization.

**Regulation, privacy and risk**

- [regulatory] Consumer coordination apps not offered on behalf of a covered entity may fall outside HIPAA.

### d29 · Healthcare cybersecurity

`content/domains/healthcare-cybersecurity.md` · 12 uncited claims (+2 in the hypothetical example)

**Historical development**

- [date] Subsequent years saw repeated, publicly reported disruptions of hospitals and of shared service providers, including a 2024 incident at a large US claims clearinghouse that interrupted payment flows for many providers.

**Scientific and technical foundations**

- [regulatory] Confidentiality (only authorized disclosure), integrity (data and device behaviour are correct and unaltered) and availability (systems work when needed).

**How it works**

- [regulatory] Respond · Incident command, containment, communication, regulatory notification

**Data inputs and outputs**

- [regulatory] Outputs: risk registers, alerts, incident records, access reviews, regulatory notifications and board reports.

**Software architecture**

- [number, regulatory] Application integration uses standards-based authorization such as [SMART on FHIR](/standards/smart-on-fhir), built on OAuth 2.0, for [API access](/domains/healthcare-interoperability/healthcare-api-infrastructure).

**Interoperability standards**

- [regulatory] [HL7 FHIR](/standards/hl7-fhir) APIs rely on TLS and OAuth-based authorization.

**Representative companies and institutions**

- [number, regulatory] Public institutions include NIST, CISA and the HHS 405(d) programme.

**Public datasets**

- [number, regulatory] The HHS Office for Civil Rights publishes a list of reported breaches affecting 500 or more individuals, and FDA publishes device recalls and safety communications (see [FDA device databases](/data-sources)).

**Regulatory considerations**

- [date, regulatory] As of 2025, HHS had proposed revisions to the Security Rule and federal critical-infrastructure incident-reporting rules were in development; readers should check current status.
- [regulatory] The [NIST CSF](/regulations/nist-csf) and HHS performance goals are voluntary.
- [regulatory] In the EU, the [GDPR](/regulations/gdpr) governs personal data.

**Implementation challenges**

- [number] Incomplete inventories, competition for capital with clinical needs, shortages of skilled staff, clinical resistance to friction, maintenance windows that conflict with 24-hour operations, vendor-controlled systems that the hospital may not modify, and mergers that join dissimilar networks.

**Practical example**

- [number, *hypothetical*] Hypothetical example: at 02:10 the fictional "Lakeside Regional Hospital" detects unusual behaviour on several office workstations.
- [regulatory, *hypothetical*] Over the next days systems are rebuilt and restored from isolated backups in a clinically agreed order (pharmacy and laboratory first), paper records are back-entered and checked, and regulators are notified as required.

### d29-s1 · Healthcare cybersecurity › Medical device security

`content/subdomains/healthcare-cybersecurity/medical-device-security.md` · 5 uncited claims (+1 in the hypothetical example)

**How it works**

- [regulatory] A post-market plan: monitoring for vulnerabilities, coordinated disclosure, and timely patches.

**Workflow and stakeholders**

- [regulatory] [FDA](/stakeholders/fda) reviews premarket submissions and issues safety communications; security researchers and information-sharing organizations feed coordinated disclosure.

**Regulation, privacy and risk**

- [regulatory] In the EU, the [MDR](/regulations/eu-mdr) includes IT security among general safety requirements.
- [regulatory] Providers' obligations for protected health information on devices arise under the [HIPAA Security Rule](/regulations/hipaa-security-rule).
- [regulatory] Guidance is not itself binding law; statutes and regulations are.

**Practical example**

- [number, *hypothetical*] HTM uses its inventory to find 140 affected units, security confirms they sit in a restricted segment and tightens the permitted connections further, and units in intensive care are scheduled first for patching during planned maintenance.

### d29-s2 · Healthcare cybersecurity › Ransomware defense

`content/subdomains/healthcare-cybersecurity/ransomware-defense.md` · 3 uncited claims

**How it works**

- [regulatory] The organization activates incident command, isolates affected zones, engages forensic, legal and insurance partners, notifies law enforcement and regulators as required, and communicates with staff, patients and neighbouring hospitals.

**Workflow and stakeholders**

- [regulatory] Stakeholders include [hospital](/stakeholders/hospitals) executives, security and IT teams, emergency management, [nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians), [cybersecurity vendors](/stakeholders/healthcare-cybersecurity-vendors), insurers, [HHS](/stakeholders/hhs) and law enforcement.

**Regulation, privacy and risk**

- [regulatory] The [HIPAA Security Rule](/regulations/hipaa-security-rule) requires contingency planning, including data backup, disaster recovery and emergency-mode operation plans.

### d29-s3 · Healthcare cybersecurity › Clinical network security

`content/subdomains/healthcare-cybersecurity/clinical-network-security.md` · 1 uncited claim

**Standards and infrastructure**

- [regulatory] Imaging traffic uses [DICOM](/standards/dicom); application integration increasingly uses [HL7 FHIR](/standards/hl7-fhir) APIs secured with TLS and OAuth-based authorization via [SMART on FHIR](/standards/smart-on-fhir) (see [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastr…

### d29-s4 · Healthcare cybersecurity › Patient data protection

`content/subdomains/healthcare-cybersecurity/patient-data-protection.md` · 8 uncited claims

**Overview**

- [regulatory] It joins security engineering with privacy law, which in the United States centres on HIPAA and is discussed further under [HIPAA compliance](/domains/healthcare-regulatory-intelligence/hipaa-compliance).

**How it works**

- [regulatory] Disclosures to partners occur under agreements and through authorized interfaces; apps obtain scoped, patient-authorized access.

**Workflow and stakeholders**

- [regulatory] Vendors that handle data for a provider act as business associates in US terms.
- [regulatory] Regulators, in the US the [HHS](/stakeholders/hhs) Office for Civil Rights, investigate complaints and breaches.

**Standards and infrastructure**

- [regulatory] [HL7 FHIR](/standards/hl7-fhir) defines security labels, Consent, AuditEvent and Provenance resources; [SMART on FHIR](/standards/smart-on-fhir) provides scoped authorization for apps.

**Regulation, privacy and risk**

- [regulatory] HIPAA covers specific entity types; health data held by many consumer apps fall under other laws.
- [regulatory] The EU's [GDPR](/regulations/gdpr) treats health data as a special category.

**Economics and adoption**

- [regulatory] Breach costs include notification, credit monitoring, investigation, penalties and loss of trust.

### d29-s5 · Healthcare cybersecurity › Infrastructure resilience

`content/subdomains/healthcare-cybersecurity/infrastructure-resilience.md` · 1 uncited claim

**Regulation, privacy and risk**

- [regulatory] Supplier dependence is a growing regulatory and board concern because an outage at one widely used vendor can affect many organizations at once; [supplier intelligence](/domains/healthcare-supply-chain/supplier-intelligence) and contractual resilience terms address it in part.

### d30 · Healthcare regulatory intelligence

`content/domains/healthcare-regulatory-intelligence.md` · 43 uncited claims (+4 in the hypothetical example)

**Executive summary**

- [regulatory] Healthcare is among the most heavily regulated sectors, and the rules come from many sources with different legal force.
- [regulatory] Healthcare regulatory intelligence is the discipline of knowing which requirements apply to an organization or product, tracking how they change, translating them into concrete controls and evidence, and closing the loop through auditing, reporting and surveillance.
- [regulatory] This article maps the main areas (privacy, medical device and drug oversight, research ethics, clinical quality, AI transparency, risk management, regulatory reporting and post-market surveillance) and, above all, distinguishes statutes, regulations, guidance, standards, voluntary frameworks and institutional policies.
- [regulatory] Detailed entries for individual instruments are on the [regulations](/regulations) pages.

**Plain-language explanation**

- [regulatory] Some are detailed regulations written by government agencies to carry out those laws.
- [regulatory] Regulatory intelligence is the job of keeping track of all of this, noticing when something changes, and making sure the organization actually does what is required and can prove it.

**Historical development**

- [regulatory] Modern health regulation grew largely in response to harm.
- [date] In the United States, drug safety and efficacy requirements were strengthened after mid-twentieth-century tragedies, and the Medical Device Amendments of 1976 created today's risk-based device classes.
- [date, regulatory] Privacy and transaction standards came with HIPAA in 1996 and the [HITECH Act](/regulations/hitech-act) in 2009.
- [date, regulatory] The [21st Century Cures Act](/regulations/21st-century-cures-act) of 2016 addressed software, interoperability and [information blocking](/regulations/information-blocking).

**Scientific and technical foundations**

- [regulatory] Statute · Legislature · Binding · HIPAA, HITECH Act, Cures Act; EU regulations such as the MDR and GDPR are directly applicable legislation
- [regulatory] Regulation (rule) · Government agency under statutory authority · Binding · [HIPAA Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules, [QMSR](/regulations/fda-qmsr), [HTI-1](/regulations/onc-hti-1)
- [regulatory] Guidance · Agency · Generally non-binding; shows current thinking · [FDA CDS guidance](/regulations/fda-cds-guidance), [PCCP guidance](/regulations/fda-pccp)
- [regulatory] Voluntary framework · Agency or other body · Voluntary · [NIST CSF](/regulations/nist-csf), [NIST AI RMF](/regulations/nist-ai-rmf)
- [regulatory] International forum output · Regulator groups · Not binding until adopted nationally · [IMDRF](/regulations/imdrf), [ICH E6](/regulations/ich-e6-gcp), [WHO guidance](/regulations/who-digital-health)
- [regulatory] Accreditation or certification requirement · Private or public accreditor · Binding on those who seek the status · Hospital accreditation, health IT certification
- [regulatory] Boundaries blur: a regulation can incorporate a standard by reference, accreditation can be a route to meeting public payment conditions, and contracts can make a voluntary framework obligatory between parties.
- [regulatory] Other foundations are **risk-based regulation** (scrutiny proportional to potential harm), the **total product life cycle**, **quality management systems**, and **risk management** as a documented loop of hazard identification, estimation, control and monitoring.

**Problems addressed**

- [regulatory] Regulation responds to information asymmetry, safety externalities, privacy harms and financial conflicts of interest.
- [regulatory] Regulatory intelligence addresses the resulting practical problems: knowing which of thousands of requirements apply; overlapping federal, state and international rules; frequent change; ambiguous text; and the need to demonstrate compliance with evidence.

**How it works**

- [regulatory] Determine what the organization is (provider, payer, manufacturer, software developer, business associate) and what its products are intended to do, since intended use drives classification.

**Healthcare workflow**

- [regulatory] Human-subjects research is reviewed by [institutional review boards](/stakeholders/institutional-review-boards) under the Common Rule and, for regulated products, [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) and good clinical practice; see the [clinical trial lifecycle](/workflows/…
- [regulatory] **Regulatory reporting and post-market surveillance.**

**Stakeholders**

- [regulatory] Regulators and policy bodies include [FDA](/stakeholders/fda), [HHS](/stakeholders/hhs) and its Office for Civil Rights and Office of Inspector General, [CMS](/stakeholders/cms), [ASTP/ONC](/stakeholders/astp-onc), [AHRQ](/stakeholders/ahrq), the [European Medicines Agency](/stakeholders/european-medicines-agency), …
- [regulatory] Regulated parties include [hospitals](/stakeholders/hospitals), [device](/stakeholders/medical-device-manufacturers) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [AI developers](/stakeholders/healthcare-ai-startups).
- [regulatory] Within organizations, compliance officers, regulatory affairs, quality, privacy, legal, internal audit and clinical leaders share the work.

**Data inputs and outputs**

- [regulatory] Inputs: legal and guidance texts, standards, enforcement records, product and process documentation, audit logs, incident and complaint data, adverse-event databases.
- [regulatory] Outputs: obligation registers, gap assessments, policies, technical files and submissions, audit reports, regulatory reports and corrective-action records.

**Algorithms and AI applications**

- [regulatory] [Natural language processing](/technologies/natural-language-processing) classifies and compares regulatory texts and detects changes between versions.
- [regulatory] [Retrieval-augmented generation](/technologies/retrieval-augmented-generation) with [large language models](/technologies/large-language-models) is being explored for question answering over regulations and for drafting impact assessments; outputs can be wrong or outdated and need expert verification with citations …

**Software architecture**

- [regulatory] Governance, risk and compliance platforms hold the obligation-control-evidence model; quality management systems manage documents, training, complaints and corrective actions; regulatory information management systems track product registrations and submissions; audit-log pipelines and safety-event reporting systems…

**Interoperability standards**

- [regulatory] Regulations often name standards: US health IT certification references [HL7 FHIR](/standards/hl7-fhir), [SMART on FHIR](/standards/smart-on-fhir) and [USCDI](/standards/uscdi); HIPAA administrative simplification adopts transaction and code-set standards such as [X12 837](/standards/x12-837) and [ICD-10-CM](/standa…
- [regulatory] Whether a given version is mandated depends on the specific rule.

**Representative companies and institutions**

- [regulatory] Representative, non-exhaustive examples: [Veeva Systems](/companies/veeva-systems) and [IQVIA](/companies/iqvia) provide regulatory and safety software or services to life-sciences companies; [Censinet](/companies/censinet) addresses healthcare third-party risk; [Cotiviti](/companies/cotiviti) works in payment accur…

**Public datasets**

- [regulatory] Public regulatory data include [openFDA](/data-sources) adverse-event, recall and labelling data, FDA device databases and its list of AI-enabled devices, ClinicalTrials.gov, AHRQ quality data and CMS open data.
- [regulatory] The Federal Register and the electronic Code of Federal Regulations are freely accessible.

**Regulatory considerations**

- [regulatory] EU regulations apply across member states alongside national rules, with the [European Health Data Space](/regulations/ehds) adding health-data-specific provisions.
- [date, regulatory] Many rules have staged compliance dates, and proposals may differ from final rules, so statements here are "as of" the mid-2020s and should be checked against current sources.

**Privacy and cybersecurity risks**

- [regulatory] Security obligations appear in privacy law, device law ([FDA device cybersecurity](/regulations/fda-device-cybersecurity)) and standards ([IEC 81001-5-1](/regulations/iec-81001-5-1), [ISO/IEC 27001](/regulations/iso-27001)); see [healthcare cybersecurity](/domains/healthcare-cybersecurity).

**Limitations**

- [regulatory] Guidance can change.

**Economic and business considerations**

- [regulatory] Compliance is a significant fixed cost that favours scale, and regulatory pathways shape product strategy and time to market.
- [regulatory] Regulatory clarity can also enable markets by giving buyers confidence.

**Practical example**

- [regulatory, *hypothetical*] Its regulatory lead works through the layers.
- [regulatory, *hypothetical*] Statute and regulation: the intended use makes the software a medical device, so FDA requirements apply, and because it will handle patient data for hospitals it will be a business associate under HIPAA.
- [regulatory, *hypothetical*] Guidance: the team reads FDA guidance on software and on predetermined change control plans.
- [regulatory, *hypothetical*] Voluntary framework: it uses the NIST AI RMF to organize bias and monitoring work.

**Sections not applicable**

- [regulatory] **Hardware and physical infrastructure**: regulatory intelligence is an information and governance discipline with no distinctive hardware; device hardware rules are covered under [medical devices](/domains/medical-devices).

### d30-s1 · Healthcare regulatory intelligence › HIPAA compliance

`content/subdomains/healthcare-regulatory-intelligence/hipaa-compliance.md` · 17 uncited claims

**Overview**

- [date, regulatory] The Health Insurance Portability and Accountability Act of 1996 (HIPAA) is a US federal statute.
- [regulatory] Its "administrative simplification" provisions led the Department of Health and Human Services (HHS) to issue regulations: the [Privacy Rule](/regulations/hipaa-privacy-rule), the [Security Rule](/regulations/hipaa-security-rule), the [Breach Notification Rule](/regulations/hipaa-breach-notification-rule) (added fol…
- [regulatory] HIPAA is US-specific, and it does not cover all health data: it applies to defined entity types, not to information as such.

**Plain-language explanation**

- [regulatory] HIPAA sets ground rules for how doctors, hospitals, insurers and the companies that work for them handle your health information.
- [regulatory] A fitness app you download yourself is usually not covered by HIPAA, even though it holds health data; other laws may apply to it.

**How it works**

- [regulatory] Covered entities (health plans, clearinghouses and providers that conduct standard electronic transactions) and their business associates, meaning vendors that create, receive, maintain or transmit protected health information (PHI) on their behalf.
- [date, regulatory] As of 2025 HHS had proposed revisions to the Security Rule; readers should check its current status.

**Workflow and stakeholders**

- [regulatory] [EHR vendors](/stakeholders/ehr-vendors), [cloud providers](/stakeholders/healthcare-cloud-providers) and [clearinghouses](/stakeholders/claims-clearinghouses) commonly act as business associates.

**Data, algorithms and AI**

- [regulatory] Use of PHI to train or run AI systems must fit a permitted purpose or be authorized or de-identified, and sending PHI to an external AI service generally requires a BAA; see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

**Standards and infrastructure**

- [regulatory] Patient access increasingly runs through [HL7 FHIR](/standards/hl7-fhir) APIs with [SMART on FHIR](/standards/smart-on-fhir) authorization required by health IT certification and [CMS interoperability rules](/regulations/cms-interoperability-rules).
- [regulatory] Third-party certifications and attestations are market tools; none is an official HIPAA certification, because HHS does not certify compliance.

**Regulation, privacy and risk**

- [regulatory] HIPAA interacts with other law.
- [regulatory] Organizations operating in Europe face the [GDPR](/regulations/gdpr), which differs in scope and concepts.
- [regulatory] Common enforcement themes reported by OCR include absent or outdated risk analyses and failures to give individuals timely access.

**Limitations and challenges**

- [regulatory] Coverage gaps: consumer apps and many data brokers fall outside HIPAA.

**Economics and adoption**

- [regulatory] Costs include staff, tools, training, assessments and breach response; penalties scale with culpability.

**Research directions**

- [regulatory] Quantifying re-identification risk, computable consent and disclosure rules, automated evidence collection, and policy research on protecting health data outside HIPAA's scope.

### d30-s2 · Healthcare regulatory intelligence › FDA regulatory intelligence

`content/subdomains/healthcare-regulatory-intelligence/fda-regulatory-intelligence.md` · 23 uncited claims (+2 in the hypothetical example)

**Overview**

- [regulatory] The US Food and Drug Administration (FDA) regulates drugs, biologics, medical devices (including much medical software), and other products under the Federal Food, Drug, and Cosmetic Act and related statutes.
- [regulatory] Regulatory intelligence in this context means continuously gathering and analysing public information, such as statutes, regulations, guidance, advisory committee materials, authorization decisions, warning letters, recalls and adverse-event data, to answer practical questions: Is this product regulated?
- [regulatory] What evidence did FDA accept for similar products?
- [regulatory] The topic is US-specific; other jurisdictions have their own systems, such as the [EU MDR](/regulations/eu-mdr).
- [regulatory] Nothing here is legal or regulatory advice.

**Plain-language explanation**

- [regulatory] Before a company can sell a new medicine or many kinds of medical device in the United States, it has to show the FDA that the product is safe enough and does what it claims.
- [regulatory] Regulatory intelligence is the homework behind all of this: reading the rules and the agency's explanations, studying how similar products were handled, and watching for changes.

**How it works**

- [regulatory] "Cleared", "granted" and "approved" are distinct terms tied to these pathways, and none is the same as mere commercial availability.
- [regulatory] All manufacturers must follow quality system requirements, now framed by the [Quality Management System Regulation](/regulations/fda-qmsr), which incorporates [ISO 13485](/regulations/iso-13485) by reference.
- [regulatory] See [FDA medical device oversight](/regulations/fda-medical-device-oversight).
- [regulatory] Development proceeds under an investigational new drug application through clinical phases to a new drug application or biologics license application; see [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) and the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle).
- [regulatory] **Post-market.**

**Workflow and stakeholders**

- [regulatory] Regulatory affairs professionals at [device](/stakeholders/medical-device-manufacturers), [pharmaceutical](/stakeholders/pharmaceutical-manufacturers) and [biotechnology](/stakeholders/biotechnology-companies) companies and [AI developers](/stakeholders/healthcare-ai-startups) work with quality, clinical, engineerin…

**Data, algorithms and AI**

- [regulatory] Public sources include openFDA application programming interfaces for adverse events, recalls and labelling, device classification and clearance databases, drug approval databases and structured product labels (see [/data-sources](/data-sources)).
- [regulatory] [Information retrieval](/technologies/information-retrieval) and [natural language processing](/technologies/natural-language-processing) are used to search precedents and compare guidance versions; [retrieval-augmented generation](/technologies/retrieval-augmented-generation) is being tested for drafting summaries,…

**Standards and infrastructure**

- [regulatory] FDA recognizes consensus standards that sponsors may use to support submissions, including [ISO 14971](/regulations/iso-14971) for risk management, [IEC 62304](/regulations/iec-62304) for software life cycle, [IEC 62366-1](/regulations/iec-62366-1) for usability and [IEC 60601](/regulations/iec-60601) for electrical…

**Regulation, privacy and risk**

- [regulatory] Guidance documents state FDA's current thinking and are generally not binding on the agency or the public, although departing from them requires justification; statutes and regulations are binding.
- [regulatory] Policies of enforcement discretion can change.
- [regulatory] Other frameworks may apply at the same time, such as the [Common Rule](/regulations/common-rule) for research, the [HIPAA rules](/regulations/hipaa-privacy-rule) for data and [ICH E6](/regulations/ich-e6-gcp) good clinical practice.
- [regulatory] International alignment is pursued through the [IMDRF](/regulations/imdrf) but is incomplete.

**Limitations and challenges**

- [regulatory] Guidance evolves; a cached interpretation can be out of date.

**Economics and adoption**

- [regulatory] Pathway choice affects evidence cost, time to market and reimbursement prospects; authorization does not guarantee payer coverage (see [/economics](/economics)).

**Research directions**

- [regulatory] Structured, machine-readable guidance; evaluation of language models on regulatory question answering; real-world evidence methods for regulatory decisions (see [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics)); and post-market performance monitoring f…

**Practical example**

- [number, regulatory, *hypothetical*] Hypothetical example: a fictional company developing imaging-triage software searches FDA's public databases for similar authorized products, reads their decision summaries to see what performance studies were described, and concludes that a 510(k) with a specific predicate is plausible.
- [regulatory, *hypothetical*] All details are synthetic and not regulatory advice.

### d30-s3 · Healthcare regulatory intelligence › Clinical AI governance

`content/subdomains/healthcare-regulatory-intelligence/clinical-ai-governance.md` · 14 uncited claims

**Overview**

- [regulatory] AI systems in healthcare range from regulated [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices) that read images, through risk scores embedded in the record, to [ambient scribes](/domains/clinical-documentation/ambient-ai-scribes) and administrative automation.
- [regulatory] Governance is therefore layered: external requirements (law, regulation, guidance), voluntary frameworks and standards, and an organization's own committees and policies.

**How it works**

- [regulatory] *Statute and regulation.*
- [regulatory] Privacy law ([HIPAA](/regulations/hipaa-privacy-rule)) and federal non-discrimination rules also apply to AI use.
- [regulatory] *Guidance.*
- [regulatory] Each organization's own rules on procurement, approval, permitted uses of generative AI, and monitoring.
- [regulatory] Examine intended use, training data, external validation, subgroup performance, regulatory status and vendor transparency documents.
- [regulatory] *Approval with conditions.*

**Workflow and stakeholders**

- [regulatory] Regulators such as [FDA](/stakeholders/fda) and [ASTP/ONC](/stakeholders/astp-onc) set external requirements.

**Data, algorithms and AI**

- [regulatory] Monitoring needs outcome labels, which may arrive late or be altered by the intervention itself, so [causal inference](/technologies/causal-inference) thinking is required to interpret post-deployment performance.

**Standards and infrastructure**

- [regulatory] Useful artefacts include model cards, data documentation, and the transparency attributes surfaced through certified health IT.

**Regulation, privacy and risk**

- [regulatory] Whether a tool is a regulated device depends on intended use and function, and the same model can be regulated in one use and not in another.
- [regulatory] Regulatory authorization shows that a product met requirements for its stated use; it does not establish that it improves outcomes in every setting.
- [date, regulatory] Compliance dates and proposals in this area are changing quickly, so statements here are as of the mid-2020s.

### d30-s4 · Healthcare regulatory intelligence › Healthcare auditing

`content/subdomains/healthcare-regulatory-intelligence/healthcare-auditing.md` · 6 uncited claims

**Overview**

- [regulatory] Each has a different criterion (a regulation, a standard, a contract or an internal policy), a different auditor and different consequences.

**How it works**

- [regulatory] Choose topics by risk, such as high-volume services, new regulations, prior findings or data outliers, and define criteria and scope.
- [regulatory] Manufacturers undergo internal audits, supplier audits, certification audits to [ISO 13485](/regulations/iso-13485) and regulatory inspections under the [QMSR](/regulations/fda-qmsr).

**Workflow and stakeholders**

- [regulatory] External auditors include payers and their contractors, [CMS](/stakeholders/cms), [HHS](/stakeholders/hhs) components, [FDA](/stakeholders/fda), state agencies, accreditors, certification bodies and independent accounting firms.

**Standards and infrastructure**

- [regulatory] Independent attestations and certifications are voluntary market instruments rather than regulatory approvals.

**Economics and adoption**

- [regulatory] Internal auditing is a cost centre justified by avoided repayments, penalties and harm.

### d30-s5 · Healthcare regulatory intelligence › Patient safety monitoring

`content/subdomains/healthcare-regulatory-intelligence/patient-safety-monitoring.md` · 5 uncited claims

**Overview**

- [regulatory] It has two linked arenas: monitoring of care delivery inside provider organizations, and post-market surveillance of medical products by manufacturers and regulators.

**How it works**

- [regulatory] *Mandatory reporting* of defined serious events to states or regulators, which varies by jurisdiction.
- [regulatory] See [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance) and [FDA regulatory intelligence](/domains/healthcare-regulatory-intelligence/fda-regulatory-intelligence).

**Workflow and stakeholders**

- [regulatory] [AHRQ](/stakeholders/ahrq), [FDA](/stakeholders/fda), [CMS](/stakeholders/cms), the [CDC](/stakeholders/cdc) (for healthcare-associated infections), accreditors and [manufacturers](/stakeholders/medical-device-manufacturers) complete the loop.

**Regulation, privacy and risk**

- [regulatory] Reporting obligations mix instrument types: statutes and regulations (device reporting, state mandatory reporting laws), accreditation standards (review of sentinel events), voluntary programmes (Patient Safety Organizations) and institutional policy (internal reporting expectations).
