---
id: d28-s2
summary: Home health automation covers the software and connected devices that plan, deliver, verify, document and bill for nursing, therapy and personal care provided in a person's home.
technologyIds: [tech-optimization-algorithms, tech-operations-research, tech-natural-language-processing, tech-machine-learning, tech-time-series-forecasting, tech-large-language-models]
relatedSubdomainIds: [d28-s1, d28-s5, d28-s4, d10-s2, d10-s1, d21-s3, d23-s1, d24-s4, d16-s1, d13-s3]
keyTerms:
  - term: OASIS
    definition: The Outcome and Assessment Information Set, a standardized patient assessment that US Medicare-certified home health agencies complete at defined time points.
  - term: Electronic visit verification (EVV)
    definition: A system that electronically records the worker, client, service, location, date and start and end times of a home care visit to confirm it took place.
  - term: Plan of care
    definition: The physician- or practitioner-approved document that specifies the home health services, frequency, goals and orders for a patient.
  - term: Homebound status
    definition: A US Medicare eligibility concept meaning that leaving home requires considerable effort or assistance, making home delivery of skilled care appropriate.
  - term: Hospital at home
    definition: A care model that delivers hospital-level acute treatment in the patient's residence using visiting clinicians, remote monitoring and virtual rounds.
referenceIds:
  - ref-d28-d30-cms-oasis
  - ref-d28-d30-medicaid-evv
  - ref-d28-d30-medicaid-hcbs
  - ref-d28-d30-pacio-project
  - ref-d28-d30-medicare-care-compare
reviewStatus: ai-drafted-unreviewed
---
## Overview

Home-based care has two broad branches. **Home health** is skilled, usually short-term clinical care (nursing, physical, occupational and speech therapy) ordered by a clinician, often after a hospital stay. **Home care** or personal care is non-medical help with bathing, dressing, meals and housekeeping, often long-term. Both are delivered by a mobile workforce to one patient at a time, which makes logistics, documentation and verification harder than in a building full of patients. Home health automation is the tooling that makes this manageable.

## Plain-language explanation

Imagine running a hospital where every patient's room is in a different street, the nurses drive between them, and nobody can look in from the corridor. Someone must decide who visits whom and when, make sure the visit really happened, record what was done, spot patients who are getting worse between visits, and send the bill. Software now does much of this: it builds the schedule, guides the nurse through the assessment on a tablet, checks in the aide by phone when they arrive, and pulls readings from a blood pressure cuff the patient uses between visits.

## How it works

The core is an agency management system combining an electronic record with operations:

- **Intake and eligibility.** Referrals arrive from hospitals or clinics; coverage is checked (see [insurance eligibility](/domains/health-insurance-technology/insurance-eligibility)).
- **Assessment.** At start of care a clinician completes the OASIS instrument on a mobile device; built-in logic checks consistency and derives payment grouping inputs [[ref-d28-d30-cms-oasis]].
- **Scheduling and routing.** Visits are assigned by matching skills, continuity, patient preferences, geography and travel time, a variant of the vehicle-routing problem addressed with [optimization algorithms](/technologies/optimization-algorithms) and [operations research](/technologies/operations-research).
- **Point-of-care documentation.** Offline-capable apps record visit notes, wound photos, medications and patient signatures.
- **Verification.** For US Medicaid personal care and home health services, EVV captures who, what, when and where [[ref-d28-d30-medicaid-evv]].
- **Between-visit monitoring.** Connected scales, cuffs and pulse oximeters feed threshold or trend alerts to a triage nurse.
- **Billing.** Claims are generated from verified visits and assessment data (see [medical billing](/domains/revenue-cycle-management/medical-billing)).

{{diagram:data-pipeline}}

## Workflow and stakeholders

[Home health agencies](/stakeholders/home-health-agencies) employ nurses, therapists and aides; referring [physicians](/stakeholders/physicians) sign orders; schedulers and clinical managers coordinate; [government insurance programs](/stakeholders/government-insurance-programs) and [managed care organizations](/stakeholders/managed-care-organizations) pay; state Medicaid agencies operate or designate EVV systems and aggregate visit data. [Patients and family caregivers](/stakeholders/patients-and-caregivers) are present for every visit and do most of the care between visits.

## Data, algorithms and AI

Models trained on assessment and visit data are used to estimate rehospitalization risk, recommend visit frequency, and predict missed visits or staff attrition; published validation is mostly retrospective. [Natural language processing](/technologies/natural-language-processing) and [large language models](/technologies/large-language-models) are being applied to draft visit narratives and to suggest assessment responses from referral documents; such drafts need clinician review because assessment answers affect both care and payment. Anomaly detection on EVV and claims data supports [fraud detection](/domains/health-insurance-technology/fraud-detection), for example overlapping visits by one worker.

## Standards and infrastructure

Referral and discharge information increasingly moves as [C-CDA](/standards/c-cda) documents or [HL7 FHIR](/standards/hl7-fhir) resources, and PACIO implementation guides describe how to represent functional and cognitive status [[ref-d28-d30-pacio-project]]; in practice fax remains common. Mobile apps must tolerate poor connectivity and synchronize safely later. Claims use [X12 837](/standards/x12-837).

## Regulation, privacy and risk

US Medicare-certified agencies must meet federal conditions of participation and report OASIS data; EVV was mandated by the [21st Century Cures Act](/regulations/21st-century-cures-act), with states choosing implementation models. Home- and community-based services are governed by state Medicaid programmes [[ref-d28-d30-medicaid-hcbs]]. Location tracking of workers and clients raises privacy and labour concerns, and disability advocates have criticized intrusive EVV designs. Devices carried into homes hold protected health information and need the safeguards described in [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations and challenges

- Workforce shortages limit what scheduling optimization can achieve.
- Documentation burden is high and can crowd out patient time.
- Data from referring hospitals is often incomplete, so medication reconciliation at the first visit is error-prone.
- Models trained on one agency's population may not transfer.

## Economics and adoption

Payment design drives software features. Medicare pays home health in fixed-length periods with case-mix adjustment from assessment and claims data, so accurate coding matters; Medicaid personal care is typically paid per unit of time, so visit verification matters. Public quality ratings on Care Compare affect referrals [[ref-d28-d30-medicare-care-compare]]. Travel time is unpaid overhead, creating a direct return on better routing.

## Research directions

Hospital-at-home logistics, integration of [virtual nursing](/domains/virtual-healthcare/virtual-nursing) with in-person visits, fair and privacy-respecting visit verification, and prospective evaluation of predictive visit planning.

## Practical example

Hypothetical example: a fictional agency receives a referral for an invented patient with heart failure. The system schedules a start-of-care visit within the required window, the nurse completes the assessment offline in a rural home and it syncs later. A connected scale shows a rise of two kilograms in three days; a rule flags it, a triage nurse calls, and a visit planned for Friday is moved to tomorrow. All details are synthetic.
