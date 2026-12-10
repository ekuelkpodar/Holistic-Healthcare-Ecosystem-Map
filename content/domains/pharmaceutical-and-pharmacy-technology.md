---
id: d25
referenceIds:
  - ref-d25-d27-ncpdp-standards
  - ref-d25-d27-dea-diversion-epcs
  - ref-d25-d27-fda-dscsa
  - ref-d25-d27-fda-cgmp
  - ref-d25-d27-ich-guidelines
  - ref-d25-d27-openfda-faers
  - ref-d25-d27-fda-sentinel
  - ref-d25-d27-who-umc-vigibase
  - ref-d25-d27-bates-1995-ade
  - ref-d25-d27-osterberg-2005-adherence
  - ref-d25-d27-ahrq-match-med-rec
  - ref-d25-d27-ftc-2024-pbm-report
---
## Executive summary

Pharmaceutical and pharmacy technology covers the systems that move a medicine from a manufacturing plant to a patient and then watch what happens afterwards. The chain has seven linked stages: manufacturing under quality regulation, wholesale distribution with package-level traceability, prescribing, benefit adjudication by a pharmacy benefit manager (PBM), dispensing by a pharmacist, medication reconciliation whenever a patient moves between care settings, and post-market drug safety surveillance (pharmacovigilance). Each stage has its own software, standards and regulators, and most medication harm and waste arises at the hand-offs between them. This domain sits downstream of [drug discovery](/domains/ai-drug-discovery-and-development) and [clinical trials](/domains/clinical-trials-and-research-intelligence), and is tightly coupled to [electronic health records](/domains/electronic-health-records), [health insurance technology](/domains/health-insurance-technology) and the [healthcare supply chain](/domains/healthcare-supply-chain).

## Plain-language explanation

A medicine takes a long trip before it reaches you. A factory makes it and tests every batch. A wholesaler stores it and trucks it to pharmacies and hospitals. Your clinician decides you need it and sends the prescription to the pharmacy by computer rather than on paper. Before the pharmacist hands it over, the pharmacy's computer asks your drug plan, in a few seconds, whether the medicine is covered and what you owe. The pharmacist checks that the dose makes sense and that it will not clash with your other medicines. Later, if you go into or leave hospital, someone should compare the list of what you actually take with what has been ordered, because mix-ups at those moments are common. Finally, regulators and manufacturers keep collecting reports of side effects for as long as the medicine is sold, because rare problems only show up after very many people have used it.

## Historical development

Paper prescriptions, handwritten medication administration records and manual stock counts dominated until the late twentieth century. Pharmacies computerized early because third-party drug coverage required a claim for each fill; in the United States the National Council for Prescription Drug Programs (NCPDP) standardized real-time pharmacy claims, and later the SCRIPT standard for prescriptions themselves [[ref-d25-d27-ncpdp-standards]]. Hospital studies in the 1990s quantified medication harm: a prospective study of 4,031 adult admissions at two tertiary hospitals found 6.5 adverse drug events per 100 admissions, 28% of them preventable, with errors concentrated at the ordering and administration stages [[ref-d25-d27-bates-1995-ade]]. That evidence drove [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry), barcode medication administration and automated dispensing cabinets. In the US, the Drug Enforcement Administration permitted electronic prescribing of controlled substances in 2010 under rules requiring identity proofing and two-factor authentication [[ref-d25-d27-dea-diversion-epcs]], and the Drug Supply Chain Security Act (DSCSA) of 2013 set a phased path toward electronic, package-level tracing of prescription drugs [[ref-d25-d27-fda-dscsa]]. Pharmacovigilance grew out of the thalidomide disaster of the early 1960s, which prompted national spontaneous-reporting schemes and the World Health Organization (WHO) Programme for International Drug Monitoring.

## Scientific and technical foundations

The domain rests on [pharmacology](/disciplines) (dose–response, pharmacokinetics, drug interactions), pharmaceutical engineering (unit operations, process control, sterility assurance), epidemiology (signal detection and causal inference from observational data) and transaction-processing engineering. Three representational ideas recur. First, a medicine must be identified unambiguously at several levels of abstraction: ingredient, clinical drug (ingredient + strength + dose form), branded product and package. [RxNorm](/standards/rxnorm) normalizes the clinical levels; the National Drug Code (NDC) identifies US packages; serialized identifiers distinguish individual saleable units. Second, a prescription is a structured order: drug, strength, quantity, days' supply, patient instructions (the "sig"), refills and prescriber identity. Third, safety is statistical: no pre-approval trial is large enough to detect a reaction occurring in 1 in 10,000 patients, so surveillance after approval is a design requirement, not an afterthought.

## Problems addressed

- Illegible, incomplete or forged paper prescriptions.
- Prescribing without knowledge of the patient's formulary, cost or other medicines.
- Dispensing and administration errors (wrong drug, dose, patient, route or time).
- Unintended discrepancies at admission, transfer and discharge.
- Counterfeit, diverted or recalled product in the supply chain.
- [Non-adherence](/domains/pharmaceutical-and-pharmacy-technology/medication-adherence) to long-term therapy [[ref-d25-d27-osterberg-2005-adherence]].
- Rare or delayed adverse reactions undetected at approval.

## How it works

{{diagram:prescription-flow}}

**Manufacturing.** Active ingredients are made by chemical synthesis or, for biologics, in living cells, then formulated into dosage forms. Current good manufacturing practice (cGMP) requires validated processes, controlled materials, batch records and independent quality release [[ref-d25-d27-fda-cgmp]]. See [pharmaceutical manufacturing](/domains/pharmaceutical-and-pharmacy-technology/pharmaceutical-manufacturing).

**Distribution.** Manufacturers ship to wholesalers, which supply pharmacies and hospitals; trading partners exchange transaction data and verify product identifiers so a suspect package can be traced and quarantined [[ref-d25-d27-fda-dscsa]]. Temperature-sensitive products add [cold-chain monitoring](/domains/healthcare-supply-chain/cold-chain-monitoring).

**Prescribing.** Inside the EHR, the prescriber selects a drug; [medication-safety decision support](/domains/clinical-decision-support/medication-safety) screens for allergy, interaction, duplication and dose-range problems; eligibility, formulary and real-time benefit checks show coverage and patient cost; the signed order is transmitted as an [NCPDP SCRIPT](/standards/ncpdp-script) NewRx message through a routing network.

**Benefit adjudication.** The pharmacy system submits a claim to the PBM using the NCPDP Telecommunication standard. Within seconds the PBM checks eligibility, formulary tier, [prior authorization](/domains/health-insurance-technology/prior-authorization), quantity limits and drug utilization review edits, and returns a paid or rejected response with the patient's cost share.

**Dispensing.** The pharmacist performs clinical verification; technicians or robots count and label; barcode scanning confirms that the stock bottle matches the prescription; the patient is counselled. In hospitals the equivalent loop is order → pharmacist verification → automated dispensing cabinet → bedside barcode scan → electronic medication administration record.

**Reconciliation.** At each transition a clinician builds the best possible medication history from the patient, pharmacy fill data and prior records, compares it with current orders, and resolves each discrepancy as intended or unintended [[ref-d25-d27-ahrq-match-med-rec]].

**Surveillance.** Suspected adverse reactions are reported, coded, pooled and mined for signals, complemented by active analysis of claims and EHR data. See [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance).

## Healthcare workflow

The Atlas models the outpatient path in the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle) workflow, and the upstream physical path in the [healthcare supply chain](/workflows/healthcare-supply-chain) workflow. The financial path differs from medical claims: pharmacy claims are adjudicated in real time at the counter rather than batched as in the [insurance claims lifecycle](/workflows/insurance-claims-lifecycle). Inpatient medication use is embedded in the [patient care journey](/workflows/patient-care-journey), with pharmacy operating as a clinical service that verifies every order.

## Stakeholders

- [Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [contract development and manufacturing organizations](/stakeholders/contract-development-and-manufacturing-organizations) make product and hold primary safety-reporting duties.
- [Wholesalers and distributors](/stakeholders/pharmaceutical-wholesalers-and-distributors) hold inventory and provide logistics and credit.
- [Pharmacists](/stakeholders/pharmacists) and [retail and specialty pharmacies](/stakeholders/retail-and-specialty-pharmacies) verify, dispense and counsel.
- [Pharmacy benefit managers](/stakeholders/pharmacy-benefit-managers) design formularies, negotiate manufacturer rebates, contract pharmacy networks and adjudicate claims for insurers and [employers](/stakeholders/employers).
- [Physicians](/stakeholders/physicians) and other prescribers, [nurses](/stakeholders/nurses) who administer, and [patients and caregivers](/stakeholders/patients-and-caregivers).
- Regulators: in the US the [FDA](/stakeholders/fda) (approval, manufacturing quality, safety), the Drug Enforcement Administration (controlled substances) and state boards of pharmacy; in the EU the [European Medicines Agency](/stakeholders/european-medicines-agency) with national authorities.

## Data inputs and outputs

Inputs include prescriptions, patient demographics, allergies and problem lists, laboratory values (for renal dosing, for example), formulary and benefit files, product master data and adverse event reports. Outputs include dispensing records, pharmacy claims, medication administration records, medication history, batch and serialization records, and safety signals. Pharmacy claims are among the most complete longitudinal healthcare datasets because each fill generates a timestamped, coded transaction; this makes them valuable for adherence measurement and [real-world evidence](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics), with the caveat that a fill shows possession, not ingestion.

## Algorithms and AI applications

Established methods are mostly rule-based or statistical: interaction and dose-range tables, claim-edit rules, and disproportionality statistics for signal detection. [Machine learning](/technologies/machine-learning) is used to rank interaction alerts by likely relevance, predict non-adherence, forecast demand and detect controlled-substance diversion through [anomaly detection](/technologies/anomaly-detection). [Natural language processing](/technologies/natural-language-processing) extracts adverse events from narratives and literature and converts free-text sigs into structured instructions. [Computer vision](/technologies/computer-vision) checks pill identity in dispensing automation and inspects vials on filling lines. Evidence that these newer applications improve patient outcomes, as opposed to process metrics, remains limited and uneven.

## Software architecture

Core systems are the pharmacy management system (prescription intake, verification queues, labelling, inventory, claim submission), the EHR medication module, the PBM adjudication engine (a low-latency rules engine over eligibility, formulary and pricing tables), e-prescribing routing networks, manufacturing execution and quality systems, and safety databases for case processing. They communicate through message switches rather than shared databases, so the architecture is a set of [distributed systems](/technologies/distributed-systems) joined by standard transactions.

## Hardware and physical infrastructure

Automated dispensing cabinets, carousel and robotic storage, pill counters, IV compounding robots and workflow systems, barcode scanners, [smart infusion pumps](/domains/medical-devices/smart-infusion-systems), cleanrooms and isolators, bioreactors, tablet presses, serialization and aggregation lines, and temperature-controlled warehouses and vehicles. [Laboratory and pharmacy automation](/domains/medical-robotics/laboratory-automation) overlaps with this equipment.

## Interoperability standards

- [NCPDP SCRIPT](/standards/ncpdp-script) for prescriptions, renewals, changes, cancellations and medication history; NCPDP Telecommunication for claims; NCPDP Formulary and Benefit and Real-Time Prescription Benefit for coverage information [[ref-d25-d27-ncpdp-standards]]. Use of specific versions is mandated only in particular US programs, notably Medicare Part D.
- [RxNorm](/standards/rxnorm) for clinical drug concepts and [HL7 FHIR](/standards/hl7-fhir) MedicationRequest, MedicationDispense and MedicationStatement resources for EHR and app exchange; [HL7 v2](/standards/hl7-v2) pharmacy order and dispense messages inside hospitals.
- GS1 identifiers and EPCIS event messages for supply-chain tracing; ICH E2B(R3) for individual case safety reports [[ref-d25-d27-ich-guidelines]].

## Representative companies and institutions

Representative examples, not endorsements: [Surescripts](/companies/surescripts) (US e-prescribing network); [CVS Health](/companies/cvs-health), [Walgreens](/companies/walgreens) and [Amazon Pharmacy](/companies/amazon-pharmacy) (pharmacies); [Express Scripts](/companies/express-scripts) and [Optum](/companies/optum) (PBM services); [McKesson](/companies/mckesson), [Cardinal Health](/companies/cardinal-health) and [Cencora](/companies/cencora) (wholesale distribution); [Omnicell](/companies/omnicell), [BD](/companies/bd) and [Swisslog Healthcare](/companies/swisslog-healthcare) (medication automation); [Pfizer](/companies/pfizer) and [Novo Nordisk](/companies/novo-nordisk) (manufacturers); [GoodRx](/companies/goodrx) and [Mark Cuban Cost Plus Drug Company](/companies/mark-cuban-cost-plus-drug-company) (price-transparency models).

## Public datasets

[FDA drug databases](/data-sources) such as Drugs@FDA, the Orange Book, the NDC Directory and FAERS (also served through openFDA [[ref-d25-d27-openfda-faers]]); DailyMed structured product labels; Medicare Part D prescriber and spending public use files; and VigiBase, the WHO global database, whose access is more restricted [[ref-d25-d27-who-umc-vigibase]]. Spontaneous-report data cannot be used to calculate incidence because the number of exposed patients is unknown.

## Regulatory considerations

Jurisdiction matters. In the US, the Federal Food, Drug, and Cosmetic Act and FDA regulations govern approval, cGMP (21 CFR Parts 210 and 211) and post-market reporting; DSCSA governs tracing; the Controlled Substances Act and DEA rules govern scheduled drugs; states license pharmacies and pharmacists; and CMS rules set e-prescribing standards for Medicare Part D. [HIPAA](/regulations/hipaa-privacy-rule) names NCPDP standards for retail pharmacy transactions under [administrative simplification](/regulations/cms-administrative-simplification). In the EU, medicines law, good pharmacovigilance practices and the Falsified Medicines Directive apply. Dosing or interaction software may fall under [FDA clinical decision support guidance](/regulations/fda-cds-guidance) depending on its function. PBM business practices have drawn regulatory scrutiny, including a 2024 interim staff report by the US Federal Trade Commission [[ref-d25-d27-ftc-2024-pbm-report]].

## Privacy and cybersecurity risks

Prescription histories reveal sensitive conditions (HIV, mental health, reproductive care, substance use treatment). Routing networks, PBM switches and wholesaler ordering systems are concentration points: an outage at one intermediary can halt dispensing across many pharmacies, a pattern explored in [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience). Controlled-substance credentials are targets for fraud, which is why two-factor signing is required in the US. Manufacturing control systems need the same segmentation discipline as other operational technology.

## Limitations

Decision-support alerts are overridden at high rates because many are clinically irrelevant. Medication lists are frequently inaccurate because no system sees over-the-counter products, samples, cash purchases or what the patient actually takes. Drug identity mapping (NDC ↔ RxNorm ↔ local formulary codes) is laborious and error-prone. Spontaneous reporting suffers from under-reporting and bias. Price and rebate data are confidential, limiting independent analysis.

## Implementation challenges

Free-text sigs and notes fields undermine structured data; prescription cancellations do not always reach the pharmacy; standards version transitions require synchronized upgrades across thousands of trading partners; serialization demands master-data quality that smaller firms struggle to maintain; and pharmacy workload limits time for clinical services.

## Economic and business considerations

Drug money and drug product flow along different paths. Product moves manufacturer → wholesaler → pharmacy → patient. Money moves from plan sponsors through PBMs to pharmacies, while manufacturers pay rebates back to PBMs and plans in exchange for formulary position, so the list price and the net price diverge. Pharmacies earn the margin between acquisition cost and PBM reimbursement; wholesalers operate on thin margins at very high volume. These incentives are explained further under [economics](/economics) and in [health insurance technology](/domains/health-insurance-technology). Specific market-share or rebate figures are deliberately not quoted here.

## Research opportunities and future developments

Structured and codified sigs; FHIR-based medication lists shared across settings; context-aware alerting that uses laboratory and [pharmacogenomic](/domains/genomics-and-precision-medicine/pharmacogenomics) data; continuous manufacturing with real-time release; [causal inference](/technologies/causal-inference) on linked claims–EHR data for safety and effectiveness; and language-model assistance for case intake and literature screening, which requires rigorous validation before regulated use.

## Practical example

Hypothetical example: a synthetic patient, "Maria Okafor", 67, is discharged from a fictional hospital after a heart-failure admission. The discharging clinician reconciles her home list against inpatient orders and finds she was taking two brands of the same diuretic; one is stopped. A new prescription is sent as a NewRx to her community pharmacy, and a CancelRx is sent for the duplicate. The real-time benefit check shows a lower copay for a therapeutically equivalent formulary alternative, which the prescriber selects. At the pharmacy the claim pays in two seconds; the pharmacist's interaction screen flags the combination with her potassium supplement, and the pharmacist confirms that monitoring is planned. Three weeks later she reports dizziness; her clinician submits a voluntary adverse event report. No single step is remarkable; the safety comes from each hand-off carrying structured, checkable data.

## Sections not applicable

None; all canonical sections apply to this domain.
