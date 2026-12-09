---
id: d06
referenceIds: [ref-d04-d06-nasem-2015-improving-diagnosis, ref-d04-d06-dicom, ref-d04-d06-mckinney-2020-mammography, ref-d04-d06-bossuyt-2015-stard, ref-d04-d06-loinc, ref-d04-d06-tcia, ref-d04-d06-physionet, ref-d04-d06-fda-ivd, ref-d04-d06-cms-clia, ref-d04-d06-fda-ai-devices]
---
## Executive summary

Diagnostics is the part of medicine that turns signals from the body into information for decisions. The signals are physical (X-ray attenuation, radio-frequency emission from hydrogen nuclei, reflected ultrasound), chemical (analyte concentrations in blood), morphological (tissue architecture on a pathology slide) and electrical or mechanical (the electrocardiogram, blood pressure, oxygen saturation). No test is perfect: each has a measurable rate of false positives and false negatives, summarised by sensitivity and specificity, and what a result means for an individual depends on how likely disease was beforehand. Understanding this — the difference between a test's accuracy and a result's predictive value — is the central idea of the domain. Diagnosis itself is an iterative process of information gathering, interpretation and communication, and failures can occur at any step [[ref-d04-d06-nasem-2015-improving-diagnosis]].

## Plain-language explanation

A diagnostic test is a way of looking for clues: a picture of the inside of the body, a measurement from a blood sample, a tracing of the heartbeat. Clues can mislead in two ways. A **false positive** is an alarm with no fire: the test says "disease" in a healthy person. A **false negative** is a fire with no alarm: the test says "fine" in someone who is ill.

How much to trust an alarm depends on how common fires are. If a condition is rare, most alarms will be false even with a good test, simply because there are so many healthy people for the test to be wrong about. That is why doctors consider symptoms and risk factors before ordering tests and why a surprising result is often repeated or confirmed with a different test.

## Historical development

Röntgen's discovery of X-rays in 1895 gave medicine its first view inside the living body. Einthoven's string galvanometer in the early 1900s made the electrocardiogram (ECG) a clinical tool. Diagnostic ultrasound emerged in the 1950s, computed tomography (CT) in the early 1970s and magnetic resonance imaging (MRI) in clinical practice during the 1980s. Laboratory medicine moved from manual chemistry to automated analysers in the mid-twentieth century and later to immunoassays and molecular methods. Digitisation followed: the DICOM standard for images was first published in 1993 [[ref-d04-d06-dicom]], picture archiving systems replaced film, and whole-slide scanners began to digitise pathology. Since the 2010s, deep learning has been applied across all of these modalities.

## Scientific and technical foundations

### How the main modalities generate information

| Modality | Physical principle | Typical strengths | Key constraints |
|---|---|---|---|
| X-ray (radiography) | Differential attenuation of X-rays projected onto a detector | Fast, cheap; bones, chest | Ionising radiation; overlapping structures in 2D |
| CT | X-ray projections from many angles reconstructed into cross-sections; values in Hounsfield units (water 0, air −1000) | Rapid 3D anatomy; trauma, stroke, chest, abdomen | Higher radiation dose; contrast agent risks |
| MRI | Hydrogen nuclei aligned in a strong magnetic field are excited by radio-frequency pulses; tissue-specific relaxation (T1, T2) gives contrast; gradients encode position | Soft-tissue contrast; no ionising radiation | Slow, costly; implants and motion |
| Ultrasound | Piezoelectric transducer emits megahertz-range sound and records echoes; Doppler shift measures flow | Real-time, portable, no radiation | Operator-dependent; limited by bone and gas |
| Pathology slide | Tissue is fixed, embedded, thinly sectioned, stained (commonly haematoxylin and eosin) and examined microscopically | Reference standard for many cancers | Invasive sampling; observer variability |
| Blood tests | Photometric, electrochemical, immunological, cell-counting or nucleic-acid methods quantify analytes | Objective, repeatable, cheap per test | Pre-analytical errors; biological variation |
| Physiological measurements | Sensors record electrical (ECG), optical (pulse oximetry), pressure or flow signals | Continuous and non-invasive | Artefact, calibration, context |

### Measuring test performance

{{diagram:diagnostic-test-matrix}}

Comparing a test with a reference standard yields four counts: true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN).

```
Sensitivity = TP / (TP + FN)   proportion of diseased people the test detects
Specificity = TN / (TN + FP)   proportion of non-diseased people the test clears
PPV         = TP / (TP + FP)   probability of disease given a positive result
NPV         = TN / (TN + FN)   probability of no disease given a negative result
```

Sensitivity and specificity describe the test (for a given threshold and patient spectrum). Predictive values describe a *result in a population* and change with prevalence — the **base-rate effect**. Take a test with 90% sensitivity and 95% specificity applied to 10,000 people:

| Prevalence | TP | FN | FP | TN | PPV | NPV |
|---|---|---|---|---|---|---|
| 1% (screening) | 90 | 10 | 495 | 9,405 | 15% | 99.9% |
| 30% (symptomatic clinic) | 2,700 | 300 | 350 | 6,650 | 89% | 96% |

The same test gives a positive result that is right about one time in seven in the first setting and about nine times in ten in the second. Equivalently, Bayes' rule in odds form: post-test odds = pre-test odds × likelihood ratio, where LR+ = sensitivity / (1 − specificity) — here 18.

For tests with a continuous output, moving the decision threshold trades sensitivity against specificity; the receiver operating characteristic (ROC) curve plots this trade-off and the area under it summarises discrimination. The right threshold depends on the relative harms of missing disease versus false alarms, not on statistics alone.

## Problems addressed

Diagnostics answers: is disease present (detection), what is it (classification), how advanced (staging), what will happen (prognosis), is treatment working (monitoring), and who should be examined further (screening and triage).

## How it works

Diagnosis proceeds as a loop: a clinician forms hypotheses from history and examination, estimates pre-test probability, selects a test, the test is performed and interpreted, the probability is updated, and the loop repeats until uncertainty is low enough to act [[ref-d04-d06-nasem-2015-improving-diagnosis]]. **Diagnostic uncertainty** rarely reaches zero; clinicians act when probability crosses a treatment or rule-out threshold. This reasoning is supported by [differential diagnosis](/domains/clinical-decision-support/differential-diagnosis) tools.

## Healthcare workflow

Two Atlas workflows trace the operational path: the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle) (order → scheduling → acquisition → storage → interpretation → report → follow-up) and the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) (order → collection → transport → analysis → verification → result → action). Both begin with an order in the [electronic health record](/domains/electronic-health-records/computerized-physician-order-entry) and end only when someone acts on the result; "closing the loop" on abnormal results is a recognised safety problem.

## Stakeholders

[Physicians](/stakeholders/physicians) order and interpret; radiologists and pathologists are diagnostic specialists. Radiographers, sonographers and laboratory scientists acquire and analyse. [Imaging centers](/stakeholders/imaging-centers), [diagnostic laboratories](/stakeholders/diagnostic-laboratories) and [hospitals](/stakeholders/hospitals) deliver services. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) and [healthcare AI startups](/stakeholders/healthcare-ai-startups) supply equipment and software. The [FDA](/stakeholders/fda) and [CMS](/stakeholders/cms) regulate in the US. [Patients](/stakeholders/patients-and-caregivers) increasingly see results directly through [patient portals](/domains/electronic-health-records/patient-portals).

## Data inputs and outputs

Inputs: orders with clinical indication, specimens, raw detector data, prior studies. Outputs: images, waveforms, numeric results with units and reference intervals, and narrative reports. Structured outputs feed [clinical decision support](/domains/clinical-decision-support) and [risk prediction](/domains/clinical-decision-support/clinical-risk-prediction).

## Algorithms and AI applications

[Computer vision](/technologies/computer-vision) and [deep learning](/technologies/deep-learning) are applied to image detection, segmentation, triage and quantification ([radiology AI](/domains/medical-diagnostics/radiology-ai), [digital pathology](/domains/medical-diagnostics/digital-pathology)); [medical signal processing](/technologies/medical-signal-processing) to waveforms ([ECG interpretation](/domains/medical-diagnostics/ecg-interpretation)); [multimodal AI](/technologies/multimodal-ai) to combined data ([multimodal diagnostics](/domains/medical-diagnostics/multimodal-diagnostics)). Retrospective studies have reported expert-level performance on specific tasks, for example in mammography screening [[ref-d04-d06-mckinney-2020-mammography]]; such results are demonstrations on particular datasets and do not by themselves show improved patient outcomes in practice. Reporting guidance for diagnostic accuracy studies (STARD) applies equally to AI [[ref-d04-d06-bossuyt-2015-stard]].

## Software architecture

Imaging uses a radiology information system for orders and reports, a picture archiving and communication system (PACS) or vendor-neutral archive for storage, and viewers; laboratories use a laboratory information system connected to analysers through middleware. AI tools typically run as services that receive studies from the archive and return results as structured objects or worklist priorities.

## Hardware and physical infrastructure

Scanners need shielding (lead for X-ray and CT rooms, radio-frequency and magnetic shielding for MRI), stable power and cooling; most clinical MRI magnets are superconducting and cryogenically cooled. Laboratories depend on automated analysers, sample-handling tracks and cold storage ([laboratory automation](/domains/medical-robotics/laboratory-automation)). Point-of-care devices move testing to the bedside.

## Interoperability standards

[DICOM](/standards/dicom) defines image formats and network services [[ref-d04-d06-dicom]]; [HL7 v2](/standards/hl7-v2) carries most orders and results; [HL7 FHIR](/standards/hl7-fhir) represents them as resources such as Observation, DiagnosticReport and ImagingStudy (see the [FHIR explorer](/standards/fhir-explorer)); [LOINC](/standards/loinc) identifies laboratory tests [[ref-d04-d06-loinc]] and [SNOMED CT](/standards/snomed-ct) codes findings.

## Representative companies and institutions

Registry examples (not endorsements): imaging equipment from [GE HealthCare](/companies/ge-healthcare), [Siemens Healthineers](/companies/siemens-healthineers) and [Philips](/companies/philips); in vitro diagnostics from [Roche](/companies/roche), [Abbott](/companies/abbott) and [Danaher](/companies/danaher); reference laboratories [Labcorp](/companies/labcorp) and [Quest Diagnostics](/companies/quest-diagnostics); AI developers such as [Aidoc](/companies/aidoc), [Lunit](/companies/lunit), [Paige](/companies/paige) and [PathAI](/companies/pathai).

## Public datasets

The Cancer Imaging Archive hosts de-identified imaging collections [[ref-d04-d06-tcia]]; PhysioNet hosts physiological signal and clinical datasets, some under credentialed access [[ref-d04-d06-physionet]]. See [data sources](/data-sources).

## Regulatory considerations

In the US, imaging equipment, in vitro diagnostics and diagnostic software are medical devices under [FDA oversight](/regulations/fda-medical-device-oversight) [[ref-d04-d06-fda-ivd]], and clinical laboratories are certified under the Clinical Laboratory Improvement Amendments (CLIA) administered by CMS [[ref-d04-d06-cms-clia]]. The EU applies the [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr). Diagnostic AI is generally [Software as a Medical Device](/regulations/samd); the FDA publishes a list of AI-enabled devices it has authorised [[ref-d04-d06-fda-ai-devices]]. Authorisation indicates that regulatory requirements for a stated intended use were met; it is not proof of benefit in every setting.

## Privacy and cybersecurity risks

Images and reports are protected health information; DICOM headers and burned-in annotations can carry identifiers that must be removed before secondary use. Networked scanners and analysers often run long-lived software and are a focus of [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations

Tests are imperfect and studied in populations that may differ from those where they are used (spectrum bias). Reference standards are themselves fallible. More testing finds more incidental findings and can lead to overdiagnosis — detection of abnormalities that would never have caused harm. Human interpretation varies between and within observers.

## Implementation challenges

Appropriate test selection, result follow-up, integration of AI into existing worklists, monitoring performance after deployment, and workforce shortages in radiology, pathology and laboratory science.

## Economic and business considerations

Diagnostic services are paid per test or bundled into episode payments depending on the system; in the US, billing uses [CPT](/standards/cpt) codes. Capital-intensive scanners favour high utilisation, while low per-test laboratory prices favour scale and automation. Reimbursement for AI interpretation remains limited and varies by payer.

## Research opportunities and future developments

Prospective and randomized evaluation of AI-assisted reading, opportunistic screening from existing scans, liquid biopsy, foundation models spanning images and text, calibrated uncertainty estimates, and point-of-care and [wearable](/domains/wearables-and-remote-monitoring) diagnostics.

## Practical example

Hypothetical example: An invented screening programme tests 10,000 symptom-free adults for a synthetic condition with 1% prevalence using a test with 90% sensitivity and 95% specificity. It returns 585 positives, of which only 90 are true. Rather than treating all 585, the programme sends them for a second, more specific confirmatory test. A fictional participant, "Mr. Sample", tests positive; his clinician explains that the chance he has the condition is about 15%, not 90%, and arranges confirmation.
