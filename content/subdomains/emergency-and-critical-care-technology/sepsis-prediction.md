---
id: d14-s4
summary: Sepsis prediction uses screening scores and machine-learning models on electronic health record data to flag patients who may be developing sepsis so that treatment can start sooner; real-world evidence is mixed, with both disappointing external validations and promising but non-randomised outcome studies.
technologyIds: [tech-machine-learning, tech-time-series-forecasting, tech-survival-analysis, tech-causal-inference, tech-uncertainty-quantification, tech-deep-learning]
relatedSubdomainIds: [d14-s1, d14-s5, d14-s2, d07-s4, d07-s5, d06-s4, d30-s3, d16-s1, d09-s4]
keyTerms:
  - term: Sepsis-3
    definition: The 2016 international consensus definition of sepsis as life-threatening organ dysfunction caused by a dysregulated host response to infection, identified clinically by an acute increase of two or more SOFA points.
  - term: qSOFA
    definition: A quick bedside score assigning one point each for respiratory rate of 22 or more per minute, altered mentation and systolic blood pressure of 100 mmHg or less, intended to flag patients with suspected infection at risk of poor outcomes.
  - term: External validation
    definition: Evaluation of a prediction model on data from a different institution, time period or population than the one used to develop it, to test whether performance generalises.
  - term: Calibration
    definition: The agreement between predicted probabilities and observed event frequencies; a well-calibrated model that predicts 20% risk is correct for about 20 in 100 such patients.
  - term: Label leakage
    definition: A flaw in model development in which input features contain information that is a consequence of the outcome or of clinicians already suspecting it, inflating apparent performance.
referenceIds:
  - ref-chk-wong-2026-sepsis-model-validation
  - ref-d13-d15-singer-2016-sepsis-3
  - ref-d13-d15-evans-2021-surviving-sepsis
  - ref-d13-d15-wong-2021-epic-sepsis
  - ref-d13-d15-adams-2022-trews
  - ref-d13-d15-henry-2022-trews-adoption
  - ref-d13-d15-cms-sep-1
  - ref-d13-d15-cdc-sepsis-core-elements
  - ref-d13-d15-physionet
reviewStatus: ai-drafted-unreviewed
---
## Overview

Sepsis is a leading cause of in-hospital death, and observational evidence links earlier recognition and treatment to better outcomes. That makes early detection an obvious target for automation, and sepsis alerts are among the most widely deployed predictive tools in hospitals. They are also among the most debated. This article explains how sepsis prediction works, why it is harder than it looks, and what the evidence does and does not show.

## Plain-language explanation

Sepsis happens when the body's response to an infection spirals and starts damaging its own organs. It can develop over hours, and early signs (a fast heart rate, quick breathing, confusion, a temperature) look like many other, less dangerous problems. Hospitals use computer alerts that watch each patient's vital signs and blood tests and warn staff when the pattern looks like sepsis might be starting. The idea is sound, but in practice these alerts have a mixed record: some fire too often on patients who are fine, and miss patients who are truly septic, while others appear to help when clinicians engage with them promptly.

## How it works

**Definitions.** Under Sepsis-3, sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection, operationalised as an acute rise of at least two points in the Sequential Organ Failure Assessment (SOFA) score; septic shock additionally requires vasopressors to maintain mean arterial pressure and an elevated lactate despite fluid resuscitation [[ref-d13-d15-singer-2016-sepsis-3]].

**Screening scores.** Rule-based tools include the older systemic inflammatory response syndrome (SIRS) criteria, qSOFA, and general early warning scores such as NEWS. The 2021 Surviving Sepsis Campaign guidelines recommend against using qSOFA as a single screening tool compared with SIRS, NEWS or MEWS, because of its limited sensitivity [[ref-d13-d15-evans-2021-surviving-sepsis]].

**Predictive models.** [Machine learning](/technologies/machine-learning) models ingest vital signs, laboratory results, demographics, comorbidities and sometimes orders and notes from the [EHR](/domains/electronic-health-records/ehr-platforms), recompute a risk score at regular intervals, and raise an alert when it crosses a threshold. The alert may interrupt the clinician, populate a worklist, or go to a dedicated sepsis nurse who screens before escalating.

## Workflow and stakeholders

An alert prompts bedside assessment by a [nurse](/stakeholders/nurses) or [physician](/stakeholders/physicians); if sepsis is suspected, the team obtains cultures and lactate through the [laboratory workflow](/workflows/laboratory-testing-lifecycle), starts antimicrobials and fluids according to local protocol, and reassesses. [Pharmacists](/stakeholders/pharmacists) support antimicrobial selection and stewardship. Hospital sepsis committees own the programme: the US Centers for Disease Control and Prevention's Hospital Sepsis Program Core Elements describe leadership, accountability, tracking and education structures for this [[ref-d13-d15-cdc-sepsis-core-elements]]. In the US, the CMS SEP-1 quality measure tracks adherence to a time-bound bundle of sepsis care steps, which shapes hospital incentives around alerting [[ref-d13-d15-cms-sep-1]].

## Data, algorithms and AI

Three methodological problems dominate.

1. **No gold-standard label or onset time.** Sepsis is a syndrome defined by consensus criteria applied retrospectively. Models are trained against proxies such as billing codes, surveillance definitions or the time of culture and antibiotic orders, and different labels yield different "performance".
2. **Label leakage and trivial prediction.** If features include clinician actions that reflect suspicion (ordering cultures, lactate or antibiotics), the model partly learns that the clinician already knows. Useful prediction means flagging patients before clinicians act.
3. **Low prevalence.** With sepsis present in a small share of patient-hours, even good discrimination yields a low positive predictive value and many false alerts.

Evaluation should therefore report discrimination, [calibration](/technologies/uncertainty-quantification), lead time before clinical recognition, alerts per true case, and performance across patient subgroups.

**What the evidence shows.** An external validation of the proprietary Epic Sepsis Model at one academic health system (38,455 hospitalisations) found a hospitalisation-level area under the ROC curve of 0.63, which the authors characterised as poor discrimination; the model did not identify 67% of patients with sepsis while alerting on 18% of all hospitalisations, and only 7% of all patients with sepsis were both flagged by the model and had not already received timely antibiotics [[ref-d13-d15-wong-2021-epic-sepsis]]. That study evaluated one model version at one health system; the vendor has reportedly revised the model since [[ref-chk-wong-2026-sepsis-model-validation]], and performance should be judged on current local validation. In contrast, a prospective study of the TREWS system across five hospitals found that, among 6,877 sepsis patients flagged before antibiotics, those whose alert was confirmed by a provider within three hours had lower adjusted in-hospital mortality (relative reduction 18.7%) than those whose alert was not [[ref-d13-d15-adams-2022-trews]]; a companion analysis reported that 89% of alerts were evaluated and that timely confirmation was associated with earlier antibiotic orders [[ref-d13-d15-henry-2022-trews-adoption]]. These comparisons are observational: patients whose alerts were acted on quickly may differ in unmeasured ways. Randomised evidence for sepsis alert systems remains limited.

## Standards and infrastructure

Models run inside the EHR or as external services receiving [HL7 v2](/standards/hl7-v2) feeds or [HL7 FHIR](/standards/hl7-fhir) resources, with laboratory data coded in [LOINC](/standards/loinc). Open development data include ICU databases and the PhysioNet/Computing in Cardiology Challenge 2019 on early sepsis prediction [[ref-d13-d15-physionet]].

## Regulation, privacy and risk

In the US, whether sepsis software is a regulated device depends on its function; the FDA's [clinical decision support guidance](/regulations/fda-cds-guidance) indicates that software giving time-critical alerts, or whose basis clinicians cannot independently review, generally does not qualify for the non-device exemption. In 2024 the FDA granted a De Novo authorisation to an AI-based sepsis risk tool, reported as the first such authorisation; many EHR-embedded scores have been deployed without premarket review. Harms from over-alerting include unnecessary broad-spectrum antibiotics, fluid overload and [alarm fatigue](/domains/emergency-and-critical-care-technology). Governance is covered under [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) and the [NIST AI Risk Management Framework](/regulations/nist-ai-rmf).

## Limitations and challenges

Beyond the evidence gaps above: performance drifts as documentation practices and populations change; proprietary models limit independent scrutiny; alerts often fire after clinicians have already recognised illness; and sepsis is biologically heterogeneous, so a single score may not suit all patients.

## Economics and adoption

Hospitals adopt sepsis tools because of mortality, length-of-stay costs and quality-measure reporting. EHR-bundled models have low marginal cost, which has driven wide deployment ahead of evidence; specialised vendors such as [Bayesian Health](/companies/bayesian-health) and EHR vendors such as [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health) are representative suppliers.

## Research directions

Priorities are randomised or stepped-wedge trials, host-response biomarkers combined with clinical data, sepsis subtypes that may respond differently to treatment, uncertainty-aware alerts that abstain when data are sparse, and continuous post-deployment monitoring.

## Practical example

Hypothetical example: The fictional Northfield Hospital validates a sepsis model on a year of its own data before go-live. It finds 11 alerts per true case at the vendor's default threshold. The sepsis committee raises the threshold, routes alerts to a sepsis nurse instead of interrupting physicians, and tracks alert volume, time-to-antibiotics and antibiotic use monthly. All figures are invented.
