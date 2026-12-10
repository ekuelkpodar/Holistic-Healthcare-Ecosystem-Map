---
id: d16
referenceIds:
  - ref-d16-d18-weed-1968-pomr
  - ref-d16-d18-iom-1997-computer-based-patient-record
  - ref-d16-d18-bates-1998-cpoe
  - ref-d16-d18-koppel-2005-cpoe-errors
  - ref-d16-d18-sittig-2010-sociotechnical
  - ref-d16-d18-onc-safer-guides
  - ref-d16-d18-onc-certification-program
  - ref-d16-d18-onc-cures-final-rule
  - ref-d16-d18-hhs-security-rule
  - ref-d16-d18-hl7-fhir-spec
  - ref-d16-d18-onc-uscdi
---
## Executive summary

An electronic health record (EHR) is the system in which healthcare information is created, stored, accessed and exchanged during care. It is a transactional application as well as a record: clinicians use it to register patients, schedule visits, write notes, place medication and laboratory orders, review results, maintain allergy and problem lists, and communicate with each other and with patients. Because nearly every other health IT system reads from or writes to it, the EHR is the hub of the digital layer described across this Atlas, feeding [healthcare interoperability](/domains/healthcare-interoperability), [data engineering](/domains/healthcare-data-engineering), [clinical decision support](/domains/clinical-decision-support) and the [revenue cycle](/domains/revenue-cycle-management). The same centrality makes implementation, migration, downtime and usability direct patient-safety concerns.

## Plain-language explanation

Think of the paper chart that used to hang at the end of a hospital bed, plus the prescription pad, the appointment book, the laboratory request slip and the sign-out sheet. An EHR combines all of these into one piece of software. When a patient arrives, a registrar confirms who they are and opens a visit. A nurse records vital signs and allergies. A physician reads earlier notes, types or dictates a new one, and orders a blood test and a medication. The laboratory and pharmacy see those orders on their own screens, and the results come back into the same record. Every time someone opens the chart, the system writes down who looked and when. Patients can see much of this through a [patient portal](/domains/electronic-health-records/patient-portals).

## Historical development

Lawrence Weed argued in 1968 that records should be organized around a patient's problems so that they could guide reasoning and be audited, an idea that shaped later computer-based records [[ref-d16-d18-weed-1968-pomr]]. Academic and government sites built pioneering systems from the 1960s onward, and an Institute of Medicine report first published in 1991 called the computer-based patient record an essential technology for healthcare [[ref-d16-d18-iom-1997-computer-based-patient-record]]. Adoption in the United States remained limited until the [HITECH Act](/regulations/hitech-act) of 2009 tied Medicare and Medicaid incentive payments to "meaningful use" of certified EHR technology. The [21st Century Cures Act](/regulations/21st-century-cures-act) of 2016 shifted US policy emphasis from adoption to data access, standardized application programming interfaces (APIs) and the prohibition of [information blocking](/regulations/information-blocking) [[ref-d16-d18-onc-cures-final-rule]].

## Scientific and technical foundations

EHRs rest on a few durable modeling ideas. A **patient identity** anchors everything, and a **master patient index** links the identifiers used by different departments (see [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution)). An **encounter** (visit, admission, telephone call) provides the context to which orders, notes, results and charges attach. Clinical facts are stored either as discrete coded data, such as a diagnosis in [SNOMED CT](/standards/snomed-ct) or [ICD-10-CM](/standards/icd-10-cm), a laboratory test in [LOINC](/standards/loinc) and a drug in [RxNorm](/standards/rxnorm), or as narrative text. Most stores are append-oriented: a signed note is amended by addendum rather than overwritten, so the legal record of what was known at each moment is preserved. Sociotechnical research treats the EHR as one component of a complex adaptive system that also includes people, workflow, organizational policy and external rules, and argues that safety and effectiveness are properties of the whole [[ref-d16-d18-sittig-2010-sociotechnical]].

## Problems addressed

Paper records are available in one place to one reader, are often illegible, cannot check a dose against an allergy, and cannot be searched across a population. EHRs address availability, legibility, order checking, results routing and the ability to measure care. They also create the structured data needed for billing, quality reporting, [public health surveillance](/domains/public-health-intelligence) and research.

## How it works

The core functional modules are:

| Function | What it does | Typical downstream system |
|---|---|---|
| Registration and scheduling | Captures demographics and insurance, books appointments, creates encounters | Master patient index, eligibility checks, billing |
| Clinical documentation | Notes, flowsheets, assessments, templates and dictation | [Coding](/domains/revenue-cycle-management/automated-medical-coding), quality measurement |
| Order entry | Medication, laboratory, imaging, nursing and referral orders with decision support | Pharmacy, laboratory and radiology information systems |
| Results review | Laboratory values, imaging reports, pathology, with abnormal flags and inbox routing | Clinician inbox, patient portal |
| Lists | Allergies and intolerances, problems and diagnoses, medications, immunizations | Decision support, summaries of care |
| Medication administration | Electronic administration record, often with barcode scanning | Pharmacy, [smart infusion systems](/domains/medical-devices/smart-infusion-systems) |
| Audit and access control | Role-based permissions, "break-the-glass" access, logging of every view and change | Privacy office, security monitoring |

A medication order illustrates the closed loop. The prescriber selects a drug, dose, route and frequency in [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry). The system checks allergies, interactions and dose ranges, the pharmacist verifies the order, the nurse scans the patient's wristband and the medication at the bedside, and the administration is recorded. Laboratory orders follow a parallel path described in the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle), and outpatient prescriptions leave the organization through the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle).

## Healthcare workflow

In the [patient care journey](/workflows/patient-care-journey) the EHR is touched at every stage: scheduling and pre-registration, check-in, rooming and triage, history and examination, ordering, results, treatment, discharge or check-out with instructions, and follow-up messaging. In inpatient settings it also structures handoffs, medication reconciliation at admission and discharge, and bed and transfer events that feed [hospital operations](/domains/hospital-operations-intelligence). Documentation quality at each step determines what coders and payers later see.

## Stakeholders

[Physicians](/stakeholders/physicians), [nurses](/stakeholders/nurses) and [pharmacists](/stakeholders/pharmacists) are the primary users. [Hospitals](/stakeholders/hospitals) and clinics buy, configure and govern the system, usually through clinical informatics committees. [EHR vendors](/stakeholders/ehr-vendors) build and host the software. [Patients and caregivers](/stakeholders/patients-and-caregivers) are both the subjects of the record and, through portals, its users. In the US, [ASTP/ONC](/stakeholders/astp-onc) runs the certification program and [CMS](/stakeholders/cms) links certified technology to payment programs.

## Data inputs and outputs

Inputs include typed and dictated text, structured form entries, device-integrated vital signs, inbound laboratory and radiology results, scanned documents, patient-entered questionnaires and records received from other organizations. Outputs include orders, prescriptions, charges, clinical summaries, quality measures, public health reports, audit trails and API responses. A **clinical data repository** consolidates current patient-level data for care, while analytic copies flow to [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses).

## Algorithms and AI applications

Rule-based decision support, such as interaction checks, dose-range checks, reminders and order sets, has been embedded in EHRs for decades. Predictive models for deterioration or readmission are deployed in some systems; their performance depends on local validation (see [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction)). [Natural language processing](/technologies/natural-language-processing) extracts coded concepts from notes, and [large language models](/technologies/large-language-models) are being used for draft notes, inbox replies and chart summarization, as covered in [clinical documentation](/domains/clinical-documentation). These generative uses are recent, and evidence about their effect on accuracy, clinician workload and patient outcomes is still accumulating.

## Software architecture

Large EHRs are typically built around a central transactional database with tightly integrated application modules, surrounded by an integration layer. Events leave through [HL7 v2](/standards/hl7-v2) interfaces via an interface engine; summaries are exchanged as [C-CDA](/standards/c-cda) documents; and third-party applications connect through [HL7 FHIR](/standards/hl7-fhir) APIs secured with [SMART on FHIR](/standards/smart-on-fhir) [[ref-d16-d18-hl7-fhir-spec]]. Deployment models range from on-premises data centers to vendor-hosted and public-cloud environments (see [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms)). A reporting replica isolates analytic queries from the production database.

{{diagram:ehr-architecture}}

## Hardware and physical infrastructure

Clinical use depends on workstations, mobile carts, handheld devices, barcode scanners, label and wristband printers, badge readers for fast sign-on, and reliable wired and wireless networks. Redundant data centers, backup power and tested restore procedures determine how the system behaves in a failure; the [infrastructure cascade simulation](/simulations/infrastructure-cascade) illustrates these dependencies.

## Interoperability standards

EHRs implement the standards described in [healthcare interoperability](/domains/healthcare-interoperability): HL7 v2 for departmental messaging, C-CDA for transitions of care, FHIR and SMART for APIs, [NCPDP SCRIPT](/standards/ncpdp-script) for e-prescribing and [DICOM](/standards/dicom) links to imaging. In the US, the [USCDI](/standards/uscdi) data element list defines a baseline of content that certified products are expected to exchange [[ref-d16-d18-onc-uscdi]].

## Representative companies and institutions

Representative vendors, listed as examples rather than endorsements, include [Epic Systems](/companies/epic-systems), [Oracle Health](/companies/oracle-health), [MEDITECH](/companies/meditech), [athenahealth](/companies/athenahealth), [eClinicalWorks](/companies/eclinicalworks), [NextGen Healthcare](/companies/nextgen-healthcare), [Veradigm](/companies/veradigm) and [Netsmart](/companies/netsmart). Products differ in target setting, from large hospital systems to small ambulatory practices and behavioral health or post-acute care.

## Public datasets

Real EHR data are protected, so public resources are either de-identified under controlled access or synthetic. [MIMIC-IV](/data-sources#ds-mimic-iv) contains de-identified critical-care records for credentialed researchers, and [Synthea](/data-sources#ds-synthea) generates fully synthetic patient histories suitable for testing (see [synthetic healthcare data](/domains/healthcare-data-engineering/synthetic-healthcare-data)).

## Regulatory considerations

The following points are US-specific. The ONC Health IT Certification Program is voluntary for developers, but its criteria are referenced by federal payment programs, which gives them wide practical reach [[ref-d16-d18-onc-certification-program]]. The Cures Act Final Rule added a standardized FHIR API criterion and information-blocking provisions, and the later [HTI-1 rule](/regulations/onc-hti-1) added transparency requirements for decision support interventions [[ref-d16-d18-onc-cures-final-rule]]. EHRs themselves are generally not regulated as medical devices, although some software functions can be, as discussed under the [FDA clinical decision support guidance](/regulations/fda-cds-guidance). Other jurisdictions have their own frameworks, for example the [European Health Data Space](/regulations/ehds).

## Privacy and cybersecurity risks

EHRs concentrate sensitive data and are operationally critical, which makes them targets for both snooping by insiders and extortion by outsiders. The [HIPAA Security Rule](/regulations/hipaa-security-rule) (US) requires administrative, physical and technical safeguards, including access controls and audit controls [[ref-d16-d18-hhs-security-rule]]. Defensive practice includes least-privilege roles, multifactor authentication, audit-log review, network segmentation and offline backups; see [ransomware defense](/domains/healthcare-cybersecurity/ransomware-defense) and [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations

EHRs can introduce new hazards. Computerized order entry reduced non-intercepted serious medication errors by 55% in one before-after hospital study [[ref-d16-d18-bates-1998-cpoe]], yet a later study at another hospital identified 22 types of medication error risk facilitated by the system itself, such as fragmented displays and inflexible order formats [[ref-d16-d18-koppel-2005-cpoe-errors]]. Other recognized problems are alert fatigue, copy-and-paste propagation of outdated text, wrong-patient selection, note bloat and documentation burden. Data are shaped by billing and workflow incentives, which limits their reliability for secondary use.

## Implementation challenges

**Implementation** requires thousands of configuration decisions (order sets, note templates, security roles, charge mapping), interface builds to laboratory, pharmacy, imaging and billing systems, device integration, training and at-the-elbow support at go-live. **Migration** from a legacy system requires choosing which data to convert as discrete elements (commonly problems, allergies, medications, immunizations and recent results) and which to archive, then validating patient matching and mappings before cutover. **Downtime**, whether planned for upgrades or unplanned, requires read-only copies, paper forms, clear communication and controlled back-entry; the SAFER Guides provide self-assessment checklists covering contingency planning, order entry, patient identification and related areas [[ref-d16-d18-onc-safer-guides]]. **Vendor integration** adds ongoing work: each third-party application must be connected, tested after every upgrade and governed.

## Economic and business considerations

EHR programs involve licence or subscription fees, implementation labor, infrastructure, ongoing optimization staff and temporary productivity loss during go-live. Switching costs are high because workflows, interfaces and historical data are bound to the product, which gives the market strong lock-in characteristics. Benefits are realized mainly through downstream effects on charge capture, quality programs and coordination rather than through the software alone. See [economics](/economics) for the payment context.

## Research opportunities and future developments

Active areas include measuring and reducing documentation burden, evaluating generative AI drafting tools in routine use, designing alerts that are specific enough to be heeded, making audit-log data useful for workflow research, and making records computable enough to support [longitudinal patient records](/domains/electronic-health-records/longitudinal-patient-records) across organizations.

## Practical example

Hypothetical example: A synthetic 120-bed community hospital, "Riverbend General", replaces its legacy system. Six months before go-live, pharmacists and nurses review every converted order set. The migration team converts allergies, active medications, problems and two years of laboratory results as discrete data and archives older documents as viewable files. In a dress rehearsal, the team discovers that potassium results from the laboratory interface arrive with a local code that the new system does not map, so the results would not trigger the hypokalemia alert; the mapping is corrected before cutover. On go-live night the old system becomes read-only, staff work from printed medication administration records for four hours, and orders written on paper during the gap are entered and verified by a second person. All names and details here are invented.
