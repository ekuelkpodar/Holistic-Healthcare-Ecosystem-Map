---
id: d26-s2
summary: Infectious disease surveillance is the ongoing, systematic collection, analysis and dissemination of data on infections, using case reports, laboratory results, syndromic feeds, genomic sequencing and wastewater to guide public health action.
technologyIds: [tech-natural-language-processing, tech-anomaly-detection, tech-bioinformatics, tech-time-series-forecasting, tech-distributed-systems]
relatedSubdomainIds: [d26-s1, d26-s3, d06-s4, d17-s2, d17-s1, d17-s3, d18-s4, d02-s1, d14-s2]
keyTerms:
  - term: Case definition
    definition: A standard set of clinical, laboratory and epidemiological criteria used to decide whether a person is counted as a confirmed, probable or suspected case of a condition.
  - term: Notifiable disease
    definition: A condition that law or regulation requires clinicians or laboratories to report to public health authorities when diagnosed or detected.
  - term: Electronic laboratory reporting (ELR)
    definition: Automated transmission of reportable laboratory results from a laboratory information system to a public health agency, typically as coded HL7 v2 messages.
  - term: Syndromic surveillance
    definition: Near-real-time monitoring of pre-diagnostic health indicators, such as emergency department chief complaints, to detect unusual patterns before diagnoses are confirmed.
  - term: Wastewater surveillance
    definition: Measurement of pathogen genetic material in sewage to track community infection trends independently of who seeks care or testing.
referenceIds: [ref-d25-d27-cdc-nndss, ref-d25-d27-cdc-nssp, ref-d25-d27-cdc-nwss, ref-d25-d27-who-ihr, ref-d25-d27-cdc-principles-epidemiology]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Surveillance is often described as "information for action". Its purpose is not record-keeping but timely detection of outbreaks, monitoring of trends, guidance for control measures and evaluation of programmes such as vaccination [[ref-d25-d27-cdc-principles-epidemiology]]. Modern systems combine several complementary streams, because each sees a different slice of the "surveillance pyramid" that runs from infections in the community to diagnosed, reported, hospitalized and fatal cases.

## Plain-language explanation

When a laboratory finds certain germs, or a doctor diagnoses certain diseases, the law says the health department must be told. Health departments also watch more general signs, like how many people come to emergency rooms with fever and cough, and even test sewage for traces of viruses. Putting these together shows whether an illness is rising, where, and in whom, so officials can investigate and respond.

## How it works

1. **Detection.** A patient is tested; the [laboratory](/domains/medical-diagnostics/laboratory-diagnostics) identifies a reportable result.
2. **Reporting.** ELR sends the result automatically. Electronic case reporting from the [EHR](/domains/electronic-health-records) adds clinical and demographic detail when trigger codes match a reportable condition.
3. **Processing.** The health department's system matches reports to persons, removes duplicates, applies the case definition and assigns the case for investigation, including contact tracing where relevant.
4. **Notification.** In the US, states voluntarily send de-identified case notifications to the national system [[ref-d25-d27-cdc-nndss]]; countries notify the World Health Organization of events that may constitute a public health emergency of international concern under the International Health Regulations (2005) [[ref-d25-d27-who-ihr]].
5. **Complementary streams.** Syndromic systems receive emergency visit data within about a day [[ref-d25-d27-cdc-nssp]]; sentinel networks sample outpatient illness and virological specimens; pathogen sequencing identifies variants and links cases; wastewater sampling tracks trends at the sewershed level [[ref-d25-d27-cdc-nwss]].

The whole sequence is shown in the [public health surveillance workflow](/workflows/public-health-surveillance).

## Workflow and stakeholders

Reporters are [diagnostic laboratories](/stakeholders/diagnostic-laboratories), [hospitals](/stakeholders/hospitals), [urgent care centers](/stakeholders/urgent-care-centers) and [physicians](/stakeholders/physicians). Local and state health departments investigate; the [CDC](/stakeholders/cdc) aggregates nationally in the US; the [World Health Organization](/stakeholders/world-health-organization) coordinates internationally. [EHR vendors](/stakeholders/ehr-vendors) and [interoperability companies](/stakeholders/healthcare-interoperability-companies) build the reporting interfaces.

## Data, algorithms and AI

[Patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution) links multiple reports for one person. [Natural language processing](/technologies/natural-language-processing) assigns free-text chief complaints to syndrome categories. Aberration-detection algorithms compare current counts with an expected baseline, a form of [anomaly detection](/technologies/anomaly-detection). [Bioinformatics](/technologies/bioinformatics) pipelines assemble genomes, assign lineages and build phylogenies that reveal transmission clusters, connecting this subdomain to [genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing). Event-based surveillance applies text mining to news and reports; such signals require human verification.

## Standards and infrastructure

ELR uses [HL7 v2](/standards/hl7-v2) result messages with [LOINC](/standards/loinc) test codes and [SNOMED CT](/standards/snomed-ct) organism and result codes. Electronic case reports use HL7 clinical document and [FHIR](/standards/hl7-fhir) specifications; syndromic feeds use HL7 v2 admission messages. [Health information exchanges](/domains/healthcare-interoperability/health-information-exchanges) often serve as intermediaries.

## Regulation, privacy and risk

US reporting mandates are set by states and territories, so the list of notifiable conditions varies; the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) permits disclosure to public health authorities. Case data are highly sensitive (for example, sexually transmitted infections and HIV), and stigma or fear of consequences can deter testing. Published data are aggregated and small counts suppressed.

## Limitations and challenges

Under-ascertainment, reporting delay, changes in testing behaviour (including home tests that are never reported), incomplete race, ethnicity and address fields, and incompatible systems across jurisdictions. Wastewater signals indicate trend, not case counts, and depend on shedding and sewer characteristics. Syndromic signals are non-specific.

## Economics and adoption

Reporting imposes costs on providers and laboratories that are rarely reimbursed, so automation is the main route to completeness. Public funding has tended to be disease-specific, producing siloed systems.

## Research directions

Integrated genomic epidemiology, multi-pathogen wastewater panels, automated case classification, and privacy-preserving linkage between surveillance, immunization and clinical data.

## Practical example

Hypothetical example: a fictional laboratory sends a synthetic ELR message for a positive Salmonella culture. The state system matches it to an electronic case report from the clinic, classifies it as confirmed, and sequencing shows the isolate matches eight others across three counties, triggering a joint outbreak investigation.
