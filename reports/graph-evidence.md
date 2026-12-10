# Knowledge graph evidence report

Generated 2026-12-10 by `npm run report`. Do not edit by hand.

## Edges by evidence tier

| Tier | Edges | Shown by default | Meaning |
|---|---|---|---|
| factual | 66 | yes | Carries at least one reference that supports the relationship |
| curated | 112 | yes | Hand-written, textbook-level statement; no source attached |
| structural | 261 | yes | Membership in the Atlas's own taxonomy |
| inferred | 5514 | opt-in | Derived mechanically from AI-drafted entity metadata |
| conceptual | 2903 | opt-in | Editorial related-to links and teaching-model flows |
| synthetic | 25 | opt-in | Involves an invented example entity |

The validator rejects any `factual` edge without a `ref-` source.

## External identifier coverage

An identifier is recorded only when the record was looked up in the registry and matched (method in `docs/ONTOLOGY.md`). Empty means "not confirmed", not "does not exist".

| Entity type | Identifier | With identifier | Total | Coverage |
|---|---|---|---|---|
| Disease | MONDO | 11 | 13 | 85% |
| Medication | ChEMBL | 10 | 10 | 100% |
| Medication | RxNorm | 10 | 10 | 100% |
| Gene | HGNC | 8 | 8 | 100% |
| Gene | NCBI Gene | 8 | 8 | 100% |
| Protein | UniProtKB | 9 | 10 | 90% |
| Organization | Wikidata | 121 | 213 | 57% |
| Standard | Official URI | 11 | 24 | 46% |
| Standards body | Wikidata | 16 | 20 | 80% |

## Cited edges (factual)

| Source | Relationship | Target | References |
|---|---|---|---|
| EGFR | RELATED_TO | Epidermal growth factor receptor (EGFR) | ref-sys-uniprot |
| ERBB2 (HER2) | RELATED_TO | HER2 receptor | ref-sys-uniprot |
| PCSK9 | RELATED_TO | PCSK9 protein | ref-sys-uniprot |
| CFTR | RELATED_TO | CFTR channel protein | ref-sys-uniprot |
| ABL1 | RELATED_TO | BCR-ABL fusion protein | ref-sys-rowley-1973-translocation |
| BRCA1 | ASSOCIATED_WITH | Breast cancer | ref-sys-uniprot |
| BRCA2 | ASSOCIATED_WITH | Breast cancer | ref-sys-uniprot |
| ERBB2 (HER2) | ASSOCIATED_WITH | Breast cancer | ref-sys-ncbi-gene |
| EGFR | ASSOCIATED_WITH | Non-small cell lung cancer (NSCLC) | ref-sys-ncbi-gene, ref-sys-uniprot |
| CFTR | ASSOCIATED_WITH | Cystic fibrosis | ref-sys-uniprot |
| PCSK9 | ASSOCIATED_WITH | Familial hypercholesterolaemia | ref-sys-uniprot |
| ABL1 | ASSOCIATED_WITH | Chronic myeloid leukaemia (CML) | ref-sys-uniprot |
| BRCA1 | PARTICIPATES_IN | Homologous recombination DNA repair | ref-sys-reactome |
| BRCA2 | PARTICIPATES_IN | Homologous recombination DNA repair | ref-sys-reactome |
| CYP2C19 | AFFECTS | Clopidogrel | ref-sys-cpic |
| CPIC pharmacogenetic guidelines | RELATED_TO | CYP2C19 | ref-sys-cpic |
| NCBI Gene | MAINTAINS | EGFR | ref-sys-ncbi-gene |
| UniProt | MAINTAINS | Epidermal growth factor receptor (EGFR) | ref-sys-uniprot |
| Reactome | MAINTAINS | MAPK (RAS–RAF–MEK–ERK) signalling | ref-sys-reactome |
| Epidermal growth factor receptor (EGFR) | PARTICIPATES_IN | MAPK (RAS–RAF–MEK–ERK) signalling | ref-sys-reactome |
| Epidermal growth factor receptor (EGFR) | PARTICIPATES_IN | PI3K–AKT signalling | ref-sys-reactome |
| HER2 receptor | PARTICIPATES_IN | MAPK (RAS–RAF–MEK–ERK) signalling | ref-sys-reactome |
| Insulin | TARGETS | Insulin receptor | ref-sys-uniprot |
| Insulin receptor | PARTICIPATES_IN | Insulin signalling | ref-sys-reactome |
| Insulin signalling | RELATED_TO | PI3K–AKT signalling | ref-sys-uniprot |
| HMG-CoA reductase | PARTICIPATES_IN | Cholesterol biosynthesis (mevalonate pathway) | ref-sys-reactome, ref-sys-uniprot |
| Angiotensin-converting enzyme (ACE) | PARTICIPATES_IN | Renin–angiotensin–aldosterone system | ref-sys-uniprot |
| Renin–angiotensin–aldosterone system | AFFECTS | Arterial blood pressure | ref-sys-uniprot |
| PCSK9 protein | AFFECTS | LDL receptor | ref-sys-uniprot |
| LDL receptor | AFFECTS | LDL cholesterol | ref-sys-uniprot |
| Pancreatic beta cell | RELATED_TO | Insulin | ref-sys-uniprot |
| Imatinib | TARGETS | BCR-ABL fusion protein | ref-sys-druker-2001-imatinib |
| Imatinib | TREATS | Chronic myeloid leukaemia (CML) | ref-sys-obrien-2003-iris |
| Trastuzumab | TARGETS | HER2 receptor | ref-tech2-chembl-database |
| Trastuzumab | TREATS | Breast cancer | ref-tech2-chembl-database |
| Osimertinib | TARGETS | Epidermal growth factor receptor (EGFR) | ref-tech2-chembl-database |
| Osimertinib | TREATS | Non-small cell lung cancer (NSCLC) | ref-tech2-chembl-database |
| Atorvastatin | TARGETS | HMG-CoA reductase | ref-tech2-chembl-database |
| Atorvastatin | AFFECTS | LDL cholesterol | ref-sys-uniprot, ref-tech2-chembl-database |
| Atorvastatin | TREATS | Familial hypercholesterolaemia | ref-tech2-chembl-database |
| Evolocumab | TARGETS | PCSK9 protein | ref-tech2-chembl-database |
| Evolocumab | TREATS | Familial hypercholesterolaemia | ref-tech2-chembl-database |
| Metformin | TREATS | Type 2 diabetes mellitus | ref-tech2-chembl-database |
| Insulin glargine | TARGETS | Insulin receptor | ref-tech2-chembl-database |
| Insulin glargine | TREATS | Type 1 diabetes mellitus | ref-tech2-chembl-database |
| Insulin glargine | TREATS | Type 2 diabetes mellitus | ref-tech2-chembl-database |
| Lisinopril | TARGETS | Angiotensin-converting enzyme (ACE) | ref-tech2-chembl-database |
| Lisinopril | TREATS | Hypertension | ref-tech2-chembl-database |
| Lisinopril | TREATS | Heart failure | ref-tech2-chembl-database |
| Ivacaftor | TARGETS | CFTR channel protein | ref-tech2-chembl-database |
| Ivacaftor | TREATS | Cystic fibrosis | ref-tech2-chembl-database |
| DailyMed | MAINTAINS | Lisinopril | ref-sys-dailymed |
| CT scanner | USES_STANDARD | DICOM | ref-sys-dicom |
| FDA medical device oversight | REGULATES | Infusion pump | ref-sys-fda-medical-devices |
| CPIC pharmacogenetic guidelines | APPLIED_IN | Pharmacogenomics | ref-sys-cpic |
| IRIS trial | INVESTIGATES | Imatinib | ref-sys-obrien-2003-iris |
| IRIS trial | INVESTIGATES | Chronic myeloid leukaemia (CML) | ref-sys-obrien-2003-iris |
| Diabetes Control and Complications Trial (DCCT) | INVESTIGATES | Type 1 diabetes mellitus | ref-sys-dcct-1993 |
| Diabetes Control and Complications Trial (DCCT) | RELATED_TO | Glycated haemoglobin (HbA1c) | ref-sys-dcct-1993 |
| National Lung Screening Trial (NLST) | INVESTIGATES | Computed tomography (CT) | ref-sys-nlst-2011 |
| National Lung Screening Trial (NLST) | APPLIED_IN | Preventive screening | ref-sys-nlst-2011 |
| Electronic health record (EHR) system | USES_STANDARD | HL7 FHIR | ref-sys-hl7-fhir |
| Picture archiving and communication system (PACS) | USES_STANDARD | DICOM | ref-sys-dicom |
| HIPAA Security Rule | GOVERNS | Electronic health record (EHR) system | ref-sys-hhs-hipaa |
| CMS | MAINTAINS | Bundled (episode-based) payment | ref-sys-cms-prospective-payment |
| HIPAA Privacy Rule | GOVERNS | Disclosure of protected health information | ref-sys-hhs-hipaa |

## Curated edges with no source attached

These are hand-written, textbook-level statements. They were labelled `factual` in the first build and were downgraded because no source had been confirmed for them. Attaching a confirmed reference promotes an edge back to `factual`.

| Source | Relationship | Target | References |
|---|---|---|---|
| BCR-ABL fusion protein | AFFECTS | MAPK (RAS–RAF–MEK–ERK) signalling | — |
| HER2 status | RELATED_TO | Trastuzumab | — |
| Pharmaceutical manufacturers | MANUFACTURES | Atorvastatin | — |
| FDA | REGULATES | Imatinib | — |
| Pharmaceutical wholesalers and distributors | DISTRIBUTES | Metformin | — |
| Retail and specialty pharmacies | DISTRIBUTES | Insulin glargine | — |
| Chronic myeloid leukaemia (CML) | AFFECTS | Haematopoietic stem cell | — |
| Type 1 diabetes mellitus | AFFECTS | Pancreatic beta cell | — |
| Myocardial infarction | AFFECTS | Cardiomyocyte | — |
| Coronary artery disease | ASSOCIATED_WITH | Myocardial infarction | — |
| Coronary artery disease | AFFECTS | Heart | — |
| Heart failure | AFFECTS | Heart | — |
| Chronic kidney disease (CKD) | AFFECTS | Kidney | — |
| Cystic fibrosis | AFFECTS | Lung | — |
| Cystic fibrosis | AFFECTS | Pancreas | — |
| Non-small cell lung cancer (NSCLC) | AFFECTS | Lung | — |
| Sepsis | AFFECTS | Kidney | — |
| Hypertension | ASSOCIATED_WITH | Chronic kidney disease (CKD) | — |
| LDL cholesterol | ASSOCIATED_WITH | Coronary artery disease | — |
| Familial hypercholesterolaemia | ASSOCIATED_WITH | Coronary artery disease | — |
| Pancreatic beta cell | PART_OF | Pancreas | — |
| Cardiomyocyte | PART_OF | Heart | — |
| Mondo Disease Ontology | RELATED_TO | Cystic fibrosis | — |
| ICD-10-CM | RELATED_TO | Type 2 diabetes mellitus | — |
| Glycated haemoglobin (HbA1c) | DIAGNOSES | Type 2 diabetes mellitus | — |
| Cardiac troponin | DIAGNOSES | Myocardial infarction | — |
| Cardiomyocyte | RELATED_TO | Cardiac troponin | — |
| Estimated glomerular filtration rate (eGFR) | DIAGNOSES | Chronic kidney disease (CKD) | — |
| Estimated glomerular filtration rate (eGFR) | MONITORS | Kidney | — |
| Serum lactate | ASSOCIATED_WITH | Sepsis | — |
| BCR-ABL1 transcript level | MONITORS | Chronic myeloid leukaemia (CML) | — |
| LOINC | RELATED_TO | Glycated haemoglobin (HbA1c) | — |
| Diagnostic laboratories | GENERATES_DATA | Cardiac troponin | — |
| Chest pain | ASSOCIATED_WITH | Myocardial infarction | — |
| Dyspnoea (shortness of breath) | ASSOCIATED_WITH | Heart failure | — |
| Fever | ASSOCIATED_WITH | Sepsis | — |
| Electrocardiography (12-lead ECG) | GENERATES_DATA | Electrocardiogram (ECG) signal | — |
| Electrocardiography (12-lead ECG) | DIAGNOSES | Myocardial infarction | — |
| Percutaneous coronary intervention (PCI) | TREATS | Myocardial infarction | — |
| Haemodialysis | TREATS | Chronic kidney disease (CKD) | — |
| Mammography | DIAGNOSES | Breast cancer | — |
| Pulse oximeter | MONITORS | Peripheral oxygen saturation (SpO2) | — |
| Pulse oximeter | MONITORS | Heart rate | — |
| Continuous glucose monitor (CGM) | MONITORS | Interstitial glucose | — |
| Multiparameter patient monitor | MONITORS | Electrocardiogram (ECG) signal | — |
| Multiparameter patient monitor | MONITORS | Arterial blood pressure | — |
| Electrocardiogram (ECG) signal | RELATED_TO | Heart rate | — |
| Implantable cardiac pacemaker | SUPPORTS | Heart | — |
| Mechanical ventilator | SUPPORTS | Lung | — |
| CT scanner | ENABLES | Computed tomography (CT) | — |
| Haemodialysis machine | ENABLES | Haemodialysis | — |
| Hospitals | OPERATES | Infusion pump | — |
| Imaging centers | OPERATES | CT scanner | — |
| Dialysis centers | OPERATES | Haemodialysis machine | — |
| EU Medical Device Regulation (MDR) | REGULATES | Mechanical ventilator | — |
| IEC 60601 series | GOVERNS | Multiparameter patient monitor | — |
| FDA premarket cybersecurity requirements (FD&C Act section 524B) | GOVERNS | Infusion pump | — |
| Arterial blood pressure | MONITORS | Hypertension | — |
| Surviving Sepsis Campaign guidelines | RELATED_TO | Sepsis | — |
| ADA Standards of Care in Diabetes | RELATED_TO | Type 2 diabetes mellitus | — |
| KDIGO chronic kidney disease guideline | RELATED_TO | Chronic kidney disease (CKD) | — |
| Convolutional neural network (CNN) | ENABLES | Radiology AI | — |
| Convolutional neural network (CNN) | PART_OF | Deep learning | — |
| Transformer architecture | ENABLES | Large language models | — |
| Logistic regression | APPLIED_IN | Clinical risk prediction | — |
| Cox proportional hazards model | PART_OF | Survival analysis | — |
| SEIR compartmental model | ENABLES | Epidemiological modeling | — |
| Discrete-event simulation | APPLIED_IN | Patient flow optimization | — |
| Probabilistic record linkage | ENABLES | Patient identity resolution | — |
| Probabilistic record linkage | ENABLES | Master patient index (MPI) | — |
| Electronic health record (EHR) system | USES_STANDARD | HL7 v2 | — |
| Electronic health record (EHR) system | CONTAINS | Computerized provider order entry (CPOE) | — |
| Electronic health record (EHR) system | EXCHANGES_DATA_WITH | Laboratory information system (LIS) | — |
| Electronic health record (EHR) system | EXCHANGES_DATA_WITH | Radiology information system (RIS) | — |
| Electronic health record (EHR) system | EXCHANGES_DATA_WITH | Pharmacy information system | — |
| Electronic health record (EHR) system | DEPENDS_ON | Master patient index (MPI) | — |
| Radiology information system (RIS) | EXCHANGES_DATA_WITH | Picture archiving and communication system (PACS) | — |
| CT scanner | EXCHANGES_DATA_WITH | Picture archiving and communication system (PACS) | — |
| Laboratory information system (LIS) | USES_STANDARD | HL7 v2 | — |
| Laboratory information system (LIS) | USES_STANDARD | LOINC | — |
| Interface (integration) engine | EXCHANGES_DATA_WITH | Electronic health record (EHR) system | — |
| Interface (integration) engine | USES_STANDARD | HL7 v2 | — |
| Pharmacy information system | USES_STANDARD | NCPDP SCRIPT | — |
| EHR vendors | MAINTAINS | Electronic health record (EHR) system | — |
| Hospitals | OPERATES | Electronic health record (EHR) system | — |
| Commercial insurers | ADJUDICATES | Healthcare claim | — |
| Hospitals | GENERATES_DATA | Healthcare claim | — |
| Claims clearinghouses | DISTRIBUTES | Healthcare claim | — |
| Healthcare claim | USES_STANDARD | X12 837 | — |
| Remittance advice | USES_STANDARD | X12 835 | — |
| Claims adjudication system | CONSUMES_DATA | Healthcare claim | — |
| Claims adjudication system | GENERATES_DATA | Remittance advice | — |
| Remittance advice | RELATED_TO | Claim payment | — |
| Claim payment | REIMBURSES | Hospitals | — |
| Payer–provider contract | GOVERNS | Claim payment | — |
| Health insurance plan | GOVERNS | Healthcare claim | — |
| Commercial insurers | MAINTAINS | Health insurance plan | — |
| Fee-for-service | GOVERNS | Healthcare claim | — |
| Bundled (episode-based) payment | RELATED_TO | Fee-for-service | — |
| CMS administrative simplification | GOVERNS | Healthcare claim | — |
| Pharmacists | PARTICIPATES_IN | Medication reconciliation | — |
| Nurses | PARTICIPATES_IN | Emergency triage | — |
| Prior authorization | USES_STANDARD | X12 278 | — |
| Medical coding | USES_STANDARD | ICD-10-CM | — |
| Medical coding | GENERATES_DATA | Healthcare claim | — |
| Eligibility verification | USES_STANDARD | X12 270/271 | — |
| ClinVar | RELATED_TO | CFTR | — |
| Open Targets Platform | RELATED_TO | PCSK9 | — |
| STRING | RELATED_TO | Insulin receptor | — |
| Human Cell Atlas | RELATED_TO | Pancreatic beta cell | — |
| Commercial insurers | OPERATES | Claims adjudication system | — |
| Hospitals | PARTICIPATES_IN | Payer–provider contract | — |
