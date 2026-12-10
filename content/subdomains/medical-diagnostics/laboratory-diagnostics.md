---
id: d06-s4
summary: Laboratory diagnostics measures chemical, cellular, microbiological and molecular analytes in blood and other specimens, and manages the total testing process from order and collection through analysis to interpreted, actionable results.
technologyIds: [tech-machine-learning, tech-anomaly-detection, tech-robotics, tech-bayesian-modeling, tech-bioinformatics]
relatedSubdomainIds: [d06-s5, d12-s4, d17-s2, d19-s5, d16-s3, d02-s1, d07-s4, d26-s2]
keyTerms:
  - term: Reference interval
    definition: The range of values, usually the central 95 percent, found in a defined healthy reference population, against which a patient's laboratory result is compared.
  - term: Pre-analytical phase
    definition: All steps before a specimen is analysed, including test ordering, patient identification and preparation, collection, labelling, transport and processing.
  - term: Critical value
    definition: A laboratory result so abnormal that it may indicate an immediately life-threatening condition and must be communicated urgently to a responsible clinician.
  - term: Autoverification
    definition: The release of laboratory results by software without manual review when they satisfy predefined rules on quality control, instrument flags, limits and consistency with prior results.
  - term: Point-of-care testing
    definition: Diagnostic testing performed at or near the patient, such as bedside glucose measurement, rather than in a central laboratory.
referenceIds: [ref-d04-d06-plebani-2006-lab-errors, ref-d04-d06-loinc, ref-d04-d06-cms-clia, ref-d04-d06-fda-ivd]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Laboratory results inform a large share of clinical decisions, from diagnosing diabetes and infection to dosing drugs and monitoring organ function. The clinical laboratory comprises several disciplines — clinical chemistry, haematology, coagulation, microbiology, immunology, transfusion medicine and molecular diagnostics — unified by a common process and quality system. Laboratory data are the most structured, numeric and voluminous data in the health record, which makes them central to analytics and AI. This article extends the blood-test content of [medical diagnostics](/domains/medical-diagnostics) and follows the Atlas [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle).

## Plain-language explanation

A blood test starts with a small tube of blood and a question, such as "are the kidneys working?" Machines in the laboratory measure the amount of particular substances or count particular cells. The result is compared with the range usually seen in healthy people. A value outside that range is a prompt to think, not a diagnosis: by definition about one healthy person in twenty falls outside a 95% range for any single test, and results can be thrown off by how the sample was taken, what the person ate, or medicines they use.

## How it works

The **total testing process** has three phases.

- **Pre-analytical**: the right test is ordered ([computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry)); the patient is identified; the specimen is collected into the correct tube, labelled, transported and centrifuged.
- **Analytical**: automated analysers measure analytes — photometry and ion-selective electrodes for chemistry, antibody-based immunoassays for hormones and proteins, impedance and flow cytometry for blood cells, culture and mass spectrometry for microbes, nucleic-acid amplification and sequencing for molecular targets ([genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing)). Calibration and internal quality-control samples are run routinely, and external proficiency testing compares laboratories.
- **Post-analytical**: results are checked (delta checks against prior values, plausibility limits), verified manually or by autoverification, reported with units and reference intervals, and critical values are phoned. The clinician interprets and acts.

Studies of laboratory error have found that most errors arise in the pre- and post-analytical phases rather than in the measurement itself [[ref-d04-d06-plebani-2006-lab-errors]].

## Workflow and stakeholders

Phlebotomists and [nurses](/stakeholders/nurses) collect; medical laboratory scientists run and verify tests; pathologists and clinical scientists direct the laboratory and advise on interpretation; [physicians](/stakeholders/physicians) order and act. Testing occurs in hospital laboratories, independent [diagnostic laboratories](/stakeholders/diagnostic-laboratories) and at the point of care. Registry examples: analyser manufacturers [Roche](/companies/roche), [Abbott](/companies/abbott), [Danaher](/companies/danaher), [Siemens Healthineers](/companies/siemens-healthineers) and [BD](/companies/bd); reference laboratories [Labcorp](/companies/labcorp) and [Quest Diagnostics](/companies/quest-diagnostics) (not endorsements).

## Data, algorithms and AI

Established computational methods are rule-based: autoverification, delta checks, reflex testing and quality-control rules. [Machine learning](/technologies/machine-learning) research addresses detecting mislabelled or contaminated specimens ([anomaly detection](/technologies/anomaly-detection)), predicting results to reduce redundant testing, patient-based real-time quality control, and combining many results into risk scores ([clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction)). Total automation tracks and robotic sample handling are covered under [laboratory automation](/domains/medical-robotics/laboratory-automation).

## Standards and infrastructure

Analysers connect through middleware to the laboratory information system, which exchanges orders and results with the health record mostly via [HL7 v2](/standards/hl7-v2) messages and increasingly [HL7 FHIR](/standards/hl7-fhir) Observation and DiagnosticReport resources. [LOINC](/standards/loinc) provides universal codes for test identity [[ref-d04-d06-loinc]]; [SNOMED CT](/standards/snomed-ct) codes organisms and qualitative findings ([medical terminology systems](/domains/biomedical-knowledge-engineering/medical-terminology-systems)). The same analyte measured by different methods may not be interchangeable, so mapping local codes requires care.

## Regulation, privacy and risk

US-specific: laboratories testing human specimens for clinical purposes must be certified under the Clinical Laboratory Improvement Amendments (CLIA), with requirements scaled to test complexity [[ref-d04-d06-cms-clia]]. Test kits and analysers are in vitro diagnostic devices regulated by the FDA [[ref-d04-d06-fda-ivd]]. Oversight of laboratory-developed tests has been contested: an FDA rule finalised in 2024 to phase in device requirements was vacated by a federal court in 2025, so readers should confirm current status. In the EU the [IVDR](/regulations/eu-ivdr) applies. Results are protected health information; reportable infections are sent to public health authorities ([infectious disease surveillance](/domains/public-health-intelligence/infectious-disease-surveillance)).

## Limitations and challenges

- **Biological and analytical variation** means small changes may not be real.
- **Reference intervals** depend on population, age, sex and method; "abnormal" is statistical, not necessarily pathological.
- **Interference** from haemolysis, lipaemia, drugs or antibodies.
- **Overuse and underuse**: unnecessary panels generate false positives; needed tests are omitted.
- **Result follow-up** failures, especially for tests pending at discharge.
- **Harmonisation**: results from different methods and laboratories are not always comparable.

## Economics and adoption

Per-test costs are low and volumes high, favouring consolidation and automation; in the US, payment follows fee schedules and [CPT](/standards/cpt) coding. Point-of-care testing trades higher unit cost for speed.

## Research directions

Personalised reference intervals based on an individual's own baseline, multi-analyte algorithms, liquid biopsy, decentralised and home sampling, and ML-supported test stewardship.

## Practical example

Hypothetical example: A synthetic sample from fictional patient "Test, A." returns a potassium of 7.1 mmol/L — a critical value. The analyser flags marked haemolysis, and the delta check shows 4.2 mmol/L the previous day. Rules block autoverification; the scientist recognises probable spurious elevation from ruptured red cells, phones the ward, and requests a fresh sample, which reads 4.4 mmol/L. An emergency treatment for a problem the patient did not have is avoided.
