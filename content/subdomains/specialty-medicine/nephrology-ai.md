---
id: d09-s4
summary: Nephrology AI uses longitudinal laboratory data and treatment records to predict acute kidney injury and chronic kidney disease progression, support dialysis management and inform transplantation decisions.
technologyIds: [tech-machine-learning, tech-time-series-forecasting, tech-survival-analysis, tech-deep-learning, tech-optimization-algorithms]
relatedSubdomainIds: [d11-s5, d07-s4, d06-s4, d14-s1, d07-s3, d26-s5, d28-s2]
keyTerms:
  - term: Estimated glomerular filtration rate
    definition: A calculated estimate of how much blood the kidneys filter per minute, abbreviated eGFR, derived from blood creatinine or cystatin C with age and sex.
  - term: Acute kidney injury
    definition: A sudden decline in kidney function over hours to days, defined by a rise in serum creatinine or a fall in urine output.
  - term: Albuminuria
    definition: The presence of the protein albumin in urine, commonly measured as the urine albumin-to-creatinine ratio, indicating kidney damage and predicting progression.
  - term: Kidney replacement therapy
    definition: Treatment that substitutes for failed kidneys, comprising hemodialysis, peritoneal dialysis and kidney transplantation.
  - term: Kidney Failure Risk Equation
    definition: A validated prediction model that estimates the probability of progression to kidney failure from age, sex, eGFR and urine albumin-to-creatinine ratio.
referenceIds:
  - ref-chk-wilson-2015-aki-alerts
  - ref-chk-wilson-2021-aki-alerts
  - ref-chk-selby-2019-aki-programme
  - ref-d07-d09-tomasev-2019-aki
  - ref-d07-d09-tangri-2011-kfre
  - ref-d07-d09-inker-2021-egfr
  - ref-d07-d09-kdigo-guidelines
  - ref-d07-d09-van-calster-2019-calibration
reviewStatus: ai-drafted-unreviewed
---
## Overview

Kidney disease is defined and tracked largely through laboratory numbers, which makes nephrology unusually amenable to prediction from routine data. Chronic kidney disease (CKD) is staged by eGFR and albuminuria and may progress silently for years; acute kidney injury (AKI) develops over hours to days in hospitalized patients; and kidney failure is treated with dialysis or transplantation, both of which generate dense, repetitive treatment data. International definitions and staging come from KDIGO guidelines [[ref-d07-d09-kdigo-guidelines]].

## Plain-language explanation

The kidneys filter waste from the blood. When they start to fail there are often no symptoms, but blood and urine tests show it. Because these tests are repeated over time, a computer can look at the trend and estimate who is likely to get worse, or warn that a hospital patient's kidneys are under strain before the usual test confirms it. For people whose kidneys have failed, a dialysis machine does the filtering several times a week, and data from every session can be used to fine-tune treatment.

## How it works

- **Estimating function**: eGFR equations convert serum creatinine (or cystatin C), age and sex into a filtration estimate. The CKD-EPI equations were refitted in 2021 without a race term [[ref-d07-d09-inker-2021-egfr]]. Because many alerts, drug-dosing rules and referral criteria key on eGFR, a change of equation propagates through [medication safety](/domains/clinical-decision-support/medication-safety) logic.
- **Predicting CKD progression**: the Kidney Failure Risk Equation uses four routinely available variables to estimate the probability of kidney failure over defined horizons and was developed and validated in separate cohorts [[ref-d07-d09-tangri-2011-kfre]]. It is used to time referral and preparation for kidney replacement therapy.
- **Predicting AKI**: models read the stream of laboratory results, vital signs, medications and procedures and output a rolling risk. A deep-learning model developed on US Veterans Affairs records predicted a majority of inpatient AKI episodes up to 48 hours ahead, at the cost of roughly two false alerts for each true one, in a population that was predominantly male [[ref-d07-d09-tomasev-2019-aki]].
- **Dialysis management**: session data (blood pressure, fluid removed, flow rates) support prediction of intradialytic hypotension, fluid-target setting and anemia-drug dosing algorithms.
- **Transplantation**: allocation systems use scores for donor organ quality and recipient benefit; matching is an optimization problem (see [optimization algorithms](/technologies/optimization-algorithms)).

{{diagram:dialysis-circuit}}

## Workflow and stakeholders

CKD is mostly found and followed in [primary care](/stakeholders/primary-care-clinics), with nephrology referral as risk rises. AKI alerts go to inpatient teams and [pharmacists](/stakeholders/pharmacists) who review nephrotoxic drugs. [Dialysis centers](/stakeholders/dialysis-centers), operated by organizations such as [DaVita](/companies/davita) and [Fresenius Medical Care](/companies/fresenius-medical-care), deliver recurring treatment; home modalities connect to [home health automation](/domains/aging-disability-and-long-term-care/home-health-automation). Machine technology is covered under [dialysis technology](/domains/medical-devices/dialysis-technology).

## Data, algorithms and AI

Inputs are time series from the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle). Creatinine is a delayed and imperfect marker: it rises only after function has fallen and is influenced by muscle mass, so labels for AKI are themselves noisy. Irregular sampling is informative because clinicians test more often when worried. As with any [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction), calibration in the local population determines whether a risk threshold means what users think it means [[ref-d07-d09-van-calster-2019-calibration]]. Research datasets include national kidney registries and critical-care databases such as MIMIC-IV.

## Standards and infrastructure

Results are coded with [LOINC](/standards/loinc) and exchanged by [HL7 v2](/standards/hl7-v2) and [FHIR](/standards/hl7-fhir) Observation resources. Dialysis machines export session data to clinic information systems, often through proprietary interfaces. Automated eGFR reporting by laboratories is itself a simple, widely deployed form of decision support (see [laboratory diagnostics](/domains/medical-diagnostics/laboratory-diagnostics)).

## Regulation, privacy and risk

Dialysis machines are medical devices. Software that predicts AKI from record data may or may not be a device depending on its intended use and transparency under the US FDA [CDS guidance](/regulations/fda-cds-guidance). The main clinical risk of AKI alerting is that an alert without an effective response adds burden without benefit; trials of electronic AKI alerts have produced mixed results [[ref-chk-wilson-2015-aki-alerts]] [[ref-chk-wilson-2021-aki-alerts]] [[ref-chk-selby-2019-aki-programme]].

## Limitations and challenges

Few specific treatments exist for AKI, so prediction helps mainly by prompting supportive measures such as reviewing drugs and fluid status. Models trained in one health system, or on populations skewed by sex or ancestry, may not transport. Albuminuria is under-tested in practice, leaving risk equations without a required input. Dialysis data are siloed by provider.

## Economics and adoption

Kidney failure care is costly and, in the US, largely financed through Medicare, which gives payers and providers an interest in slowing progression and in planned, not emergency, dialysis starts. Laboratory-reported eGFR and simple risk equations are widely adopted; machine-learned AKI prediction is less so.

## Research directions

Areas include novel injury biomarkers combined with prediction models, AI analysis of kidney biopsy images, personalized dialysis prescriptions, wearable and portable dialysis systems, and trials linking prediction to specific care bundles.

## Practical example

Hypothetical example: A synthetic patient with diabetes has an eGFR of 38 and a raised urine albumin-to-creatinine ratio recorded at a fictional clinic. The laboratory report automatically displays a kidney failure risk estimate with its inputs. Seeing a risk above the local referral threshold, the primary care clinician refers the patient to nephrology and reviews medications that require dose adjustment.
