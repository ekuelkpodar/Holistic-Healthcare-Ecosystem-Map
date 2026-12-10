---
id: d12-s4
summary: Laboratory automation uses conveyor tracks, robotic handlers, liquid-handling systems and middleware to move, prepare, analyse and store specimens with minimal manual steps, improving consistency and turnaround in clinical and research laboratories.
technologyIds: [tech-robotics, tech-computer-vision, tech-optimization-algorithms, tech-anomaly-detection, tech-machine-learning]
relatedSubdomainIds: [d06-s4, d06-s2, d12-s3, d02-s1, d01-s3, d03-s1, d17-s2, d21-s5, d25-s5]
keyTerms:
  - term: Total laboratory automation
    definition: An integrated system in which specimens travel on a track between automated pre-analytical, analytical and post-analytical modules with little or no manual handling.
  - term: Pre-analytical phase
    definition: All steps before a specimen is measured, including collection, labelling, transport, centrifugation, decapping and aliquoting; the phase in which most laboratory errors originate.
  - term: Liquid handler
    definition: A robotic instrument that aspirates and dispenses precise volumes of liquid among tubes and microplates, using pipetting channels or non-contact dispensing.
  - term: Autoverification
    definition: Rule-based release of laboratory results by software without manual review when predefined criteria for quality control, instrument flags and result plausibility are met.
  - term: Laboratory middleware
    definition: Software positioned between analysers or automation lines and the laboratory information system that routes specimens, applies rules and manages instrument communication.
referenceIds:
  - ref-d10-d12-cms-clia
  - ref-d10-d12-fda-classify-device
  - ref-d10-d12-iec-62304
reviewStatus: ai-drafted-unreviewed
---
## Overview

Clinical laboratories were among the first healthcare settings to adopt robotics at scale, because their work is repetitive, high-volume and standardized. Automation spans individual analysers, task-specific modules, and total laboratory automation lines that link chemistry, immunoassay, haematology and coagulation. Related systems automate microbiology plate handling, molecular testing, blood-bank processing and pharmacy compounding. In research, the same technologies drive high-throughput screening for [drug discovery](/domains/ai-drug-discovery-and-development/virtual-drug-screening) and sample preparation for [genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing).

## Plain-language explanation

When a blood tube reaches a modern laboratory, a person may only place it in a rack. From there a machine reads its barcode, spins it, removes the cap, sends it along a miniature conveyor to the right analysers, reseals it and files it in a refrigerated store — and can fetch it again automatically if a doctor adds a test later.

## How it works

The [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) is divided into three phases, each with its own automation:

- **Pre-analytical.** Input modules identify tubes by barcode and image them to check tube type, cap colour and fill level. Robotic grippers load centrifuges; decappers remove caps; aliquoters pipette daughter tubes. Optical checks estimate serum indices (haemolysis, icterus, lipaemia) that can interfere with assays.
- **Analytical.** Tubes ride in individual carriers along a track, steered by diverters under control of routing software that balances analyser workloads. Analysers sample directly from the track.
- **Post-analytical.** Tubes are sealed, stored in indexed refrigerated archives and retrieved automatically for repeat, reflex or add-on tests; expired specimens are discarded.

*Liquid handlers* are the core of molecular and research automation: Cartesian robots with pipetting heads move microlitre volumes among plates, using pressure or capacitance sensing to detect liquid level and clots. Acoustic dispensers transfer nanolitre droplets without contact.

## Workflow and stakeholders

Laboratory technologists shift from handling tubes to supervising systems, reviewing exceptions and maintaining instruments. [Diagnostic laboratories](/stakeholders/diagnostic-laboratories) and [hospitals](/stakeholders/hospitals) operate the lines; [medical device manufacturers](/stakeholders/medical-device-manufacturers) supply analysers and tracks, often as integrated packages. Orders and results flow between the EHR, the laboratory information system and middleware (see [laboratory diagnostics](/domains/medical-diagnostics/laboratory-diagnostics)).

## Data, algorithms and AI

Every tube movement is timestamped, yielding detailed turnaround-time and bottleneck data. Routing and scheduling use [optimization algorithms](/technologies/optimization-algorithms). Autoverification applies rules — delta checks against prior results, critical limits, instrument flags — to release most routine results without manual review. [Machine learning](/technologies/machine-learning) is applied to specimen-quality images, detection of mislabelled samples and instrument fault prediction; adoption beyond rules-based logic is still limited. In digital microbiology, imaging of culture plates supports software-assisted reading, linking to [digital pathology](/domains/medical-diagnostics/digital-pathology)-style image analysis.

## Standards and infrastructure

Instruments communicate with information systems using [HL7 v2](/standards/hl7-v2) and long-established laboratory instrument protocols; tests and results are coded with [LOINC](/standards/loinc). Specimen identification depends on standardized barcode labels. Lines need floor loading capacity, compressed air, purified water, drainage, uninterruptible power and space for future expansion.

## Regulation, privacy and risk

Analysers and many automation components are in vitro diagnostic devices subject to device regulation [[ref-d10-d12-fda-classify-device]] and, in the EU, the [In Vitro Diagnostic Regulation](/regulations/eu-ivdr); their software follows life-cycle standards such as [IEC 62304](/regulations/iec-62304) [[ref-d10-d12-iec-62304]]. US-specific: laboratories performing patient testing operate under the Clinical Laboratory Improvement Amendments (CLIA), which set quality, personnel and proficiency-testing requirements that apply whether steps are manual or automated [[ref-d10-d12-cms-clia]]. Automation concentrates risk: a track failure, middleware outage or cyber incident can halt most testing, so downtime procedures and manual back-up paths are essential (see [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience)).

## Limitations and challenges

Automation cannot fix errors made at collection, such as a mislabelled tube. Non-standard containers, paediatric volumes and urgent specimens often bypass the line. Installations are disruptive and lock laboratories into a vendor's ecosystem for years. Staff need new skills in informatics and troubleshooting.

## Economics and adoption

Lines are major capital projects, frequently financed through reagent-rental or cost-per-test contracts. Returns come from labour productivity, predictable turnaround, fewer handling errors and capacity for growth, and favour high-volume consolidated laboratories such as those run by [Labcorp](/companies/labcorp) and [Quest Diagnostics](/companies/quest-diagnostics). Representative equipment suppliers include [Roche](/companies/roche), [Abbott](/companies/abbott), [Siemens Healthineers](/companies/siemens-healthineers), [Danaher](/companies/danaher), [BD](/companies/bd) and [Thermo Fisher Scientific](/companies/thermo-fisher-scientific).

## Research directions

Open connectivity between vendors, autonomous "self-driving" research laboratories that couple robots with experiment-planning algorithms, automation for low-volume and point-of-care settings, and AI-based quality monitoring.

## Practical example

Hypothetical example: a synthetic emergency department sends a tube for a metabolic panel. The line registers it at 10:02, centrifuges it, routes it to a chemistry analyser, and middleware autoverifies the results at 10:31. At 11:15 the physician adds a troponin; the archive retrieves the stored tube automatically and no new blood draw is needed.
