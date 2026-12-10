---
id: d09
referenceIds:
  - ref-chk-repici-2020-colonoscopy-cade
  - ref-chk-hassan-2023-colonoscopy-cade-meta
  - ref-d07-d09-mckinney-2020-breast
  - ref-d07-d09-campanella-2019-pathology
  - ref-d07-d09-attia-2019-ecg-af
  - ref-d07-d09-hannun-2019-arrhythmia
  - ref-d07-d09-tomasev-2019-aki
  - ref-d07-d09-tangri-2011-kfre
  - ref-d07-d09-inker-2021-egfr
  - ref-d07-d09-gulshan-2016-retinopathy
  - ref-d07-d09-abramoff-2018-pivotal
  - ref-d07-d09-esteva-2017-skin
  - ref-d07-d09-fda-ai-device-list
  - ref-d07-d09-nci-gdc
  - ref-d07-d09-tcia
  - ref-d07-d09-physionet
  - ref-d07-d09-adni
  - ref-d07-d09-nci-seer
  - ref-d07-d09-kdigo-guidelines
---
## Executive summary

Medicine is organized into specialties because organ systems and disease groups differ in their biology, their diagnostic instruments, their treatments and the tempo of their decisions. An oncologist plans therapy over weeks from pathology and genomic reports; a stroke neurologist has minutes and a computed tomography (CT) scan; a nephrologist follows a laboratory trend for years. Technology in specialty care follows those differences. Each specialty has characteristic data types (whole-slide images, electrocardiograms, retinal photographs), characteristic treatment systems (linear accelerators, implantable cardiac devices, dialysis machines) and characteristic datasets. This article surveys five baseline specialties (oncology, cardiovascular medicine, neurology, nephrology and ophthalmology) and then discusses seven related specialties. Across all of them the same pattern holds: narrow, well-defined perception tasks on standardized data are where artificial intelligence (AI) has the strongest evidence, and whole-patient management remains clinician-led.

## Plain-language explanation

A general practitioner is like a general contractor who understands the whole house. Specialists are the electricians, plumbers and roofers: each knows one system in depth and owns specialized tools for it. A heart specialist reads electrical tracings and ultrasound movies of the heart; an eye specialist photographs the back of the eye; a cancer specialist studies tissue under a microscope and reads the tumor's genetic code.

Computers are now being taught to help with many of those specialized tools, such as spotting an irregular heartbeat in a tracing or early diabetic damage in an eye photograph. These helpers tend to do one narrow job. They do not replace the specialist, who must put that one result together with everything else known about the person.

## Historical development

Specialization grew with instruments. The ophthalmoscope (1850s), X-rays (1895) and the electrocardiograph (early 1900s) each created a body of interpretive expertise. The mid-twentieth century added dialysis, cardiac catheterization, radiotherapy with linear accelerators and cancer chemotherapy; the 1970s and 1980s added CT and magnetic resonance imaging (MRI). Digitization of images and signals from the 1990s made computational analysis possible, and deep learning from about 2012 onward produced the first algorithms to match specialist readers on specific image-interpretation tasks, for example diabetic retinopathy grading from retinal photographs [[ref-d07-d09-gulshan-2016-retinopathy]] and skin lesion classification [[ref-d07-d09-esteva-2017-skin]]. Radiology and cardiovascular applications account for most of the AI-enabled devices on the US Food and Drug Administration's public list [[ref-d07-d09-fda-ai-device-list]].

## Problems addressed

Specialty technology addresses limited specialist supply and long waits, variation between readers interpreting the same image or tracing, late detection of progressive disease, time-critical emergencies where minutes change outcomes, increasingly complex treatment selection, and the workload of chronic disease follow-up.

## How it works

Specialty workflows share a skeleton: referral or screening, specialty diagnostics, staging or risk stratification, treatment selection, treatment delivery, and surveillance. What differs is the content of each step.

| Specialty | Signature diagnostics | Signature treatment systems | Characteristic data |
|---|---|---|---|
| Oncology | Biopsy pathology, CT/MRI/PET, tumor sequencing | Surgery, radiotherapy, systemic and cellular therapy | Whole-slide images, variant reports, staging |
| Cardiovascular | ECG, echocardiography, cardiac CT, catheterization | Stents, valves, ablation, pacemakers and defibrillators | Waveforms, ultrasound video, device telemetry |
| Neurology | CT/MRI, EEG, nerve conduction | Thrombolysis, thrombectomy, neurostimulation | Brain images, EEG signals, disability scales |
| Nephrology | Creatinine and eGFR, urine albumin, biopsy | Dialysis, transplantation | Longitudinal labs, dialysis session data |
| Ophthalmology | Fundus photography, OCT, visual fields | Laser, intravitreal injection, cataract surgery | Retinal images, OCT volumes |

AI enters mainly at the diagnostic and stratification steps, as detection (is something there?), triage (which case first?), quantification (how big, how much?) and prognosis (what happens next?).

## Healthcare workflow

- **Oncology**: an abnormal screen or symptom leads to imaging and biopsy; pathology and molecular testing define the cancer; a multidisciplinary tumor board agrees a plan; treatment and response assessment follow. See [oncology AI](/domains/specialty-medicine/oncology-ai).
- **Cardiovascular**: chest pain or palpitations prompt an electrocardiogram (ECG) and imaging; risk scores and findings determine medical therapy, catheter intervention or device implantation; remote monitoring continues afterwards. See [cardiovascular AI](/domains/specialty-medicine/cardiovascular-ai).
- **Neurology**: in suspected stroke, emergency imaging determines eligibility for clot-dissolving drugs or mechanical clot removal; in epilepsy, dementia and movement disorders the course is long and monitoring-based. See [neurological AI](/domains/specialty-medicine/neurological-ai).
- **Nephrology**: chronic kidney disease is staged by estimated glomerular filtration rate (eGFR) and albuminuria, followed over years, and may end in dialysis or transplantation. See [nephrology AI](/domains/specialty-medicine/nephrology-ai).
- **Ophthalmology**: imaging-rich clinics screen for and treat retinal disease, glaucoma and cataract. See [ophthalmology AI](/domains/specialty-medicine/ophthalmology-ai).

These paths sit within the general [patient care journey](/workflows/patient-care-journey) and rely on the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle) and [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle).

## Stakeholders

[Specialty clinics](/stakeholders/specialty-clinics), [academic medical centers](/stakeholders/academic-medical-centers), [imaging centers](/stakeholders/imaging-centers), [diagnostic laboratories](/stakeholders/diagnostic-laboratories) and [dialysis centers](/stakeholders/dialysis-centers) deliver care. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) supply treatment systems. Specialty societies write the guidelines that define standard practice, and [primary care clinics](/stakeholders/primary-care-clinics) control referral.

## Data inputs and outputs

Inputs are images, waveforms, laboratory trends, genomic variants, device telemetry and specialty-specific structured assessments such as cancer stage or stroke severity scales. Outputs include detections with locations, measurements (ejection fraction, tumor volume, retinal layer thickness), risk estimates, triage priorities and structured reports. Much specialty data lives outside the core EHR in departmental systems, which complicates integration.

## Algorithms and AI applications

[Computer vision](/technologies/computer-vision) dominates. Convolutional and transformer networks classify and segment radiology, pathology and retinal images; a system evaluated on mammograms from two countries performed comparably to radiologists in a retrospective study [[ref-d07-d09-mckinney-2020-breast]], and weakly supervised learning on tens of thousands of slides showed that pathology models could be trained from diagnoses alone without pixel-level annotation [[ref-d07-d09-campanella-2019-pathology]]. [Medical signal processing](/technologies/medical-signal-processing) and deep learning on ECGs classify rhythms [[ref-d07-d09-hannun-2019-arrhythmia]] and can detect patterns invisible to human readers, such as a signature of atrial fibrillation in a normal-rhythm tracing [[ref-d07-d09-attia-2019-ecg-af]]. [Survival analysis](/technologies/survival-analysis) and [time-series forecasting](/technologies/time-series-forecasting) support prognosis, for example kidney failure risk [[ref-d07-d09-tangri-2011-kfre]] and inpatient acute kidney injury [[ref-d07-d09-tomasev-2019-aki]]. [Biomedical foundation models](/technologies/biomedical-foundation-models) and [multimodal AI](/technologies/multimodal-ai) are active research directions.

Most of these results come from retrospective studies. Prospective trials in the intended setting are rarer; the pivotal trial of an autonomous diabetic retinopathy system in primary care is a notable example [[ref-d07-d09-abramoff-2018-pivotal]].

## Software architecture

Specialty AI is usually deployed as a service attached to a departmental system: the picture archiving and communication system in radiology, the image management system in pathology, the ECG management system in cardiology. A router sends eligible studies to the algorithm, and results return as annotations, structured reports or worklist priorities. Summaries reach the [EHR](/domains/electronic-health-records) through interfaces.

## Hardware and physical infrastructure

Specialties are defined by their equipment: CT, MRI and PET scanners; whole-slide scanners; linear accelerators; catheterization laboratories; echocardiography machines; EEG systems; fundus cameras and optical coherence tomography (OCT) devices; and dialysis machines.

{{diagram:dialysis-circuit}}

See [medical devices](/domains/medical-devices), [medical robotics](/domains/medical-robotics) and [wearables and remote monitoring](/domains/wearables-and-remote-monitoring).

## Interoperability standards

[DICOM](/standards/dicom) carries radiology, cardiology, ophthalmic and, increasingly, pathology images. [HL7 v2](/standards/hl7-v2) and [FHIR](/standards/hl7-fhir) carry orders, results and reports; [LOINC](/standards/loinc) codes laboratory tests and [SNOMED CT](/standards/snomed-ct) codes findings. Genomic results and cancer staging remain inconsistently structured across systems.

## Representative companies and institutions

Representative examples: in oncology, [Tempus](/companies/tempus), [Foundation Medicine](/companies/foundation-medicine), [Paige](/companies/paige) and [Flatiron Health](/companies/flatiron-health); in cardiovascular care, [HeartFlow](/companies/heartflow), [iRhythm Technologies](/companies/irhythm-technologies) and [Medtronic](/companies/medtronic); in neurology, [Viz.ai](/companies/viz-ai) and [Aidoc](/companies/aidoc); in nephrology, [Fresenius Medical Care](/companies/fresenius-medical-care) and [DaVita](/companies/davita); and imaging manufacturers such as [Siemens Healthineers](/companies/siemens-healthineers) and [GE HealthCare](/companies/ge-healthcare).

## Public datasets

Disease-specific resources include the NCI Genomic Data Commons, which hosts The Cancer Genome Atlas [[ref-d07-d09-nci-gdc]]; The Cancer Imaging Archive [[ref-d07-d09-tcia]]; the SEER cancer registry program [[ref-d07-d09-nci-seer]]; PhysioNet ECG and critical-care collections [[ref-d07-d09-physionet]]; and the Alzheimer's Disease Neuroimaging Initiative [[ref-d07-d09-adni]]. Access conditions vary from open download to controlled, credentialed access; see [data sources](/data-sources).

## Regulatory considerations

Software that analyzes medical images or physiological signals to detect or diagnose disease is generally a medical device. In the US it is reviewed under [FDA medical device oversight](/regulations/fda-medical-device-oversight) through 510(k), De Novo or premarket approval pathways, and it falls outside the non-device category described in the [CDS guidance](/regulations/fda-cds-guidance). Authorization for one intended use (for example, triage notification) does not cover another (diagnosis). In the European Union the [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr) apply. See [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices).

## Privacy and cybersecurity risks

Specialty data can be identifying in itself: facial features can be reconstructed from head scans, retinal images and genomes are biometric, and psychiatric and reproductive records are especially sensitive. Networked imaging equipment and implantable devices extend the attack surface; see [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations

Models trained at specialist centers may not transfer to other scanners, populations or care settings. Datasets under-represent some groups, such as darker skin tones in dermatology image collections. Clinical conventions embedded in tools also change: a widely used equation for kidney function was revised in 2021 to remove a race coefficient [[ref-d07-d09-inker-2021-egfr]]. Narrow tools do not address multimorbidity, and detection without a treatment pathway yields over-diagnosis instead of benefit.

## Implementation challenges

Each specialty has its own departmental systems, reading habits and reimbursement rules, so a deployment pattern that works in radiology rarely transfers unchanged. Sites must validate locally, define who acts on an output, and monitor performance when equipment or protocols change.

## Economic and business considerations

Specialty care is capital-intensive and procedure-driven. Under fee-for-service payment, AI tools are adopted most readily where they increase throughput or have dedicated payment; a small number of AI services have received specific US billing codes or temporary add-on payments, but most have no direct reimbursement. See [economics](/economics).

## Research opportunities and future developments

Directions include multimodal models combining imaging, pathology, genomics and notes; opportunistic screening that extracts additional risk information from scans obtained for other reasons; prospective and randomized evaluation; and [patient digital twins](/domains/healthcare-digital-twins/patient-digital-twins) for treatment planning.

## Practical example

Hypothetical example: A synthetic patient, "Patient C", aged 58 with diabetes, attends a fictional primary care clinic. A retinal camera with an authorized autonomous screening algorithm reports "more than mild diabetic retinopathy detected: refer". The same visit's laboratory results show reduced eGFR and raised urine albumin, and a risk equation estimates the chance of kidney failure. The clinician refers the patient to ophthalmology and nephrology. Two narrow tools each did one job; coordinating the findings and discussing them with the patient remained human work.

## Related specialties

The five baseline subdomains do not exhaust specialty medicine. Seven further specialties illustrate the same patterns:

- **Endocrinology**: diabetes care is the clearest example of closed-loop technology. [Continuous glucose monitoring](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring) feeds control algorithms that adjust insulin pump delivery, with products from companies such as [Dexcom](/companies/dexcom), [Insulet](/companies/insulet) and [Tandem Diabetes Care](/companies/tandem-diabetes-care).
- **Gastroenterology**: endoscopy is a video specialty. Computer-aided detection overlays boxes on suspected polyps in real time during colonoscopy; randomized trials have reported higher adenoma detection [[ref-chk-repici-2020-colonoscopy-cade]] [[ref-chk-hassan-2023-colonoscopy-cade-meta]], while effects on long-term cancer outcomes are less certain. Endoscope makers such as [Olympus](/companies/olympus) are central.
- **Psychiatry**: diagnosis rests on interview and rating scales, not imaging or laboratory biomarkers, so technology concentrates on access and delivery: tele-psychiatry, [digital therapeutics](/domains/virtual-healthcare/digital-therapeutics) and [mental health technology](/domains/consumer-and-preventive-health/mental-health-technology). Evidence for passive "digital phenotyping" is preliminary, and privacy stakes are high.
- **Dermatology**: lesion classification from clinical and dermoscopic photographs reached specialist-level accuracy in a landmark study [[ref-d07-d09-esteva-2017-skin]], but image quality in real use and under-representation of darker skin in training data limit generalization. Store-and-forward tele-dermatology is well established.
- **Pulmonology**: tools include spirometry interpretation, CT-based nodule detection for lung cancer screening, and sleep-disordered breathing therapy with connected devices from companies such as [ResMed](/companies/resmed); see [sleep analytics](/domains/wearables-and-remote-monitoring/sleep-analytics).
- **Orthopedics**: fracture detection on radiographs, implant planning from CT, and [robotic surgery](/domains/medical-robotics/robotic-surgery) for joint replacement from companies such as [Stryker](/companies/stryker) and [Zimmer Biomet](/companies/zimmer-biomet); recovery connects to [rehabilitation robotics](/domains/medical-robotics/rehabilitation-robotics).
- **Obstetrics**: prenatal ultrasound and fetal heart-rate monitoring are core technologies; the latter is known for variable human interpretation, which motivates computerized analysis that has not yet shown consistent outcome benefit. Cell-free DNA screening links obstetrics to [genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing).

## Sections not applicable

- **Scientific and technical foundations**: the underlying sciences differ by specialty and are treated in each subdomain article and in [disciplines](/disciplines).
