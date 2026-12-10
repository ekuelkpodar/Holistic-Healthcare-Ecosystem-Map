---
id: d13-s2
summary: Continuous glucose monitoring uses a small electrochemical sensor in the tissue under the skin to estimate glucose every few minutes, providing trends, alarms and the feedback signal for automated insulin delivery.
technologyIds: [tech-medical-signal-processing, tech-time-series-forecasting, tech-optimization-algorithms, tech-digital-twins, tech-edge-ai]
relatedSubdomainIds: [d13-s1, d11-s4, d11-s1, d11-s2, d15-s1, d27-s1, d25-s3, d29-s1]
keyTerms:
  - term: Interstitial fluid
    definition: The fluid surrounding cells in tissue; continuous glucose sensors measure glucose here rather than in blood, which introduces a physiological time lag.
  - term: Mean absolute relative difference (MARD)
    definition: The average of the absolute percentage differences between sensor glucose readings and paired reference values; a lower MARD indicates better overall accuracy.
  - term: Time in range (TIR)
    definition: The percentage of time a person's sensor glucose lies within a target interval, conventionally 70–180 mg/dL (3.9–10.0 mmol/L) for most adults with diabetes.
  - term: Automated insulin delivery (AID)
    definition: A system in which a control algorithm adjusts insulin pump delivery based on continuous glucose sensor readings; also called hybrid closed-loop when the user still announces meals.
  - term: Ambulatory glucose profile (AGP)
    definition: A standardised one-page report that overlays many days of glucose data onto a single 24-hour graph with percentile bands and summary metrics.
referenceIds:
  - ref-chk-fda-2024-first-otc-cgm
  - ref-d13-d15-battelino-2019-time-in-range
  - ref-d13-d15-brown-2019-closed-loop
  - ref-d13-d15-fda-icgm-special-controls
  - ref-d13-d15-kovatchev-2009-in-silico
reviewStatus: ai-drafted-unreviewed
---
## Overview

Continuous glucose monitoring (CGM) replaces occasional finger-stick measurements with a stream of glucose estimates, typically every one to five minutes, from a sensor worn for days to weeks. It is the most mature example of a wearable chemical [biosensor](/domains/wearables-and-remote-monitoring/biosensors) and the foundation of automated insulin delivery. CGM changed diabetes management from reacting to isolated numbers to managing trends and time spent in target ranges.

## Plain-language explanation

People with diabetes need to know their blood sugar to decide on food, activity and insulin. Pricking a finger gives one number at one moment. A CGM is a small patch with a hair-thin filament that sits just under the skin and checks sugar levels around the clock, sending readings to a phone or receiver. It shows not only the current level but an arrow for whether it is rising or falling, and it can sound an alarm when levels are heading too low or too high. Some insulin pumps read the CGM and adjust insulin automatically.

## How it works

Most CGMs are enzymatic electrochemical sensors. Glucose in interstitial fluid diffuses through a membrane to an electrode coated with glucose oxidase; the reaction generates a current proportional to glucose concentration. A transmitter converts current to a glucose estimate using calibration parameters, which in modern devices are set at the factory rather than by finger-stick. At least one implantable system instead uses a fluorescence-based sensor placed under the skin by a clinician.

Because the sensor sits in interstitial fluid, readings lag blood glucose by several minutes, and the lag matters most when glucose is changing quickly. The first hours after insertion and pressure on the sensor during sleep ("compression lows") are known sources of error.

{{diagram:cgm-loop}}

In an automated insulin delivery (AID) system, the CGM reading feeds a control algorithm (variants of proportional-integral-derivative control, model predictive control or fuzzy logic) that modulates basal insulin and may give correction doses through a [smart infusion pump](/domains/medical-devices/smart-infusion-systems). Users still announce meals in current "hybrid" systems.

## Workflow and stakeholders

A clinician prescribes the sensor; the [patient](/stakeholders/patients-and-caregivers) applies it, pairs it and sets alerts. Data flow to a vendor cloud where endocrinology teams and [primary care clinics](/stakeholders/primary-care-clinics) review the ambulatory glucose profile before or during visits, increasingly by [telemedicine](/domains/virtual-healthcare/telemedicine). Parents and caregivers can follow readings remotely. [Pharmacists](/stakeholders/pharmacists) and suppliers dispense sensors, and insurers set coverage criteria.

## Data, algorithms and AI

Signal processing removes noise and compensates for sensor drift. Core metrics are standardised by international consensus: time in range (70–180 mg/dL), time below range, time above range, mean glucose, coefficient of variation and the glucose management indicator. For most adults with type 1 or type 2 diabetes the consensus target is more than 70% time in range with less than 4% below 70 mg/dL [[ref-d13-d15-battelino-2019-time-in-range]]. Predictive low-glucose alerts use [time-series forecasting](/technologies/time-series-forecasting). In a six-month randomised trial of 168 people with type 1 diabetes, a closed-loop system raised mean time in range from 61% to 71%, while the control group stayed at 59% [[ref-d13-d15-brown-2019-closed-loop]]. Control algorithms were first tested on simulated patient cohorts: the FDA accepted a type 1 diabetes simulator as a substitute for animal trials in preclinical testing of closed-loop control [[ref-d13-d15-kovatchev-2009-in-silico]], an early instance of the ideas in [patient digital twins](/domains/healthcare-digital-twins/patient-digital-twins).

## Standards and infrastructure

Sensors transmit by Bluetooth Low Energy to phones, receivers and pumps. Clinical systems receive data through vendor APIs, and glucose values can be represented as [HL7 FHIR](/standards/hl7-fhir) Observations coded in [LOINC](/standards/loinc). Interoperability between sensors, algorithms and pumps from different manufacturers is enabled in the US by FDA device categories for interoperable components.

## Regulation, privacy and risk

In the United States, "integrated" CGMs (iCGMs) are Class II devices under special controls that specify accuracy performance across glucose ranges and require reliable, secure data transmission to connected devices [[ref-d13-d15-fda-icgm-special-controls]]. The FDA cleared the first over-the-counter CGM in 2024 [[ref-chk-fda-2024-first-otc-cgm]]. Because AID systems deliver a drug with a narrow safety margin, cybersecurity ([device cybersecurity](/regulations/fda-device-cybersecurity)) and [software lifecycle](/regulations/iec-62304) controls are safety issues, not only privacy issues.

## Limitations and challenges

Accuracy is lower in the hypoglycaemic range and during rapid change. Some sensors are affected by interfering substances, which vary by product and are listed in labelling. Skin reactions to adhesives, alarm fatigue from frequent alerts, cost and unequal access all limit benefit. Evidence for people with diabetes on insulin is strong; evidence that CGM improves outcomes for people without diabetes is limited.

## Economics and adoption

CGM follows a consumables model with recurring sensor purchases. Coverage has broadened over time from intensively insulin-treated type 1 diabetes toward wider groups of people with type 2 diabetes, with criteria varying by payer and country. Representative manufacturers include [Dexcom](/companies/dexcom), [Abbott](/companies/abbott) and [Medtronic](/companies/medtronic); AID pumps come from [Tandem Diabetes Care](/companies/tandem-diabetes-care), [Insulet](/companies/insulet) and Medtronic.

## Research directions

Work continues on fully closed-loop systems without meal announcements, dual-hormone delivery, longer-lived sensors, multi-analyte sensing (for example ketones), and non-invasive optical glucose measurement, which remains unproven despite decades of effort.

## Practical example

Hypothetical example: "Ms. B", a synthetic 34-year-old with type 1 diabetes, reviews her two-week report with a fictional clinic. It shows 62% time in range with a recurring dip between 2 and 4 a.m. Her clinician uses the overnight pattern to revisit pump settings under the clinic's protocol; the following report is used to check whether time below range has fallen. The details are invented for illustration.
