---
id: d20-s2
summary: Edge computing in healthcare processes data on or near the device that generates it, such as a monitor, scanner or wearable, to achieve low latency, resilience to network loss and reduced data movement.
technologyIds: [tech-edge-ai, tech-medical-signal-processing, tech-deep-learning, tech-distributed-systems]
relatedSubdomainIds: [d20-s1, d20-s5, d11-s2, d13-s1, d14-s5, d12-s1, d29-s1]
keyTerms:
  - term: Latency
    definition: The delay between an input, such as a sensor reading, and the system's response to it, a critical property for alarms and closed-loop control.
  - term: Quantisation
    definition: Reducing the numerical precision of a neural network's weights and activations so that the model is smaller and runs faster on constrained hardware, usually with a small accuracy cost.
  - term: Gateway
    definition: An intermediate device that collects data from nearby sensors or equipment, performs local processing or protocol translation, and forwards results to central systems.
  - term: Store-and-forward
    definition: A design in which a device buffers data locally while disconnected and transmits it when connectivity returns, so that no measurements are lost.
referenceIds:
  - ref-d19-d21-rieke-2020-federated-learning
  - ref-d19-d21-nist-sp-800-145
reviewStatus: ai-drafted-unreviewed
---
## Overview

Cloud computing centralises processing in large facilities; edge computing does the opposite, moving computation toward the place where data originate. In healthcare the edge includes bedside monitors, infusion pumps, imaging scanners, point-of-care analysers, surgical robots, ambulances, home hubs and wearables. Edge and cloud are complementary: time-critical or privacy-sensitive steps run locally, while storage, fleet management and model training run centrally. The topic connects [medical devices](/domains/medical-devices), [wearables and remote monitoring](/domains/wearables-and-remote-monitoring) and the central platforms described under [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms).

## Plain-language explanation

If you touch something hot, your hand pulls back before your brain has thought about it. The reflex happens locally because waiting would be dangerous. Edge computing gives medical equipment the same kind of reflex. A heart monitor that had to send every beat to a distant computer and wait for a reply could miss an emergency if the network were slow. So the monitor does the urgent thinking itself and sends summaries onward when it can.

## How it works

Four pressures push computation to the edge.

- **Latency.** Alarms, closed-loop control and robotic motion need responses within fixed time bounds that a round trip to a remote data centre cannot guarantee.
- **Bandwidth.** High-rate waveforms and video are costly to transmit in full; local processing extracts features or events and forwards only those.
- **Resilience.** A device must keep working when the network does not. Local logic and store-and-forward buffering preserve function and data through outages.
- **Privacy.** Processing data where they are created reduces how much sensitive information leaves the device or site.

Architecturally there are tiers. The *device* tier is a microcontroller or embedded processor inside the instrument, often running a real-time operating system. The *gateway* tier is a local computer on the ward or in the home that aggregates several devices. The *on-premises* tier is a server in the hospital, for instance a GPU machine beside a scanner. Above these sits the cloud.

Running [edge AI](/technologies/edge-ai) requires fitting models to limited memory, power and compute. Common methods are quantisation, pruning of unimportant weights, distillation of a large model into a small one, and use of specialised accelerators. An example pattern from [continuous vital sign analytics](/domains/emergency-and-critical-care-technology/continuous-vital-sign-analytics): [medical signal processing](/technologies/medical-signal-processing) filters an electrocardiogram on the device, a compact classifier flags suspect rhythms, and only flagged segments are uploaded for review.

{{diagram:patient-monitor}}

## Workflow and stakeholders

[Medical device manufacturers](/stakeholders/medical-device-manufacturers) design and validate embedded software. Hospital clinical engineering teams install devices, connect them to networks and manage updates in coordination with information technology and security staff. [Nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians) respond to the outputs, and for home devices, [patients and caregivers](/stakeholders/patients-and-caregivers) operate the equipment themselves.

## Data, algorithms and AI

Inputs are raw sensor streams; outputs are alarms, derived measurements, compressed summaries and occasionally control signals. Edge devices can also take part in training. In [federated learning](/domains/healthcare-cloud-and-computing/federated-learning), each site or device computes model updates locally and shares only those updates [[ref-d19-d21-rieke-2020-federated-learning]]. Model performance must be monitored after deployment because sensors, populations and usage patterns drift.

## Standards and infrastructure

Device data commonly reach hospital systems as [HL7 v2](/standards/hl7-v2) messages or, increasingly, [HL7 FHIR](/standards/hl7-fhir) resources; imaging equipment communicates using [DICOM](/standards/dicom). Edge deployments depend on reliable local networking, power and time synchronisation. Managing a fleet requires secure device identity, remote configuration, signed software updates and health telemetry.

## Regulation, privacy and risk

Software inside a medical device, or software that is itself a device, falls under device regulation: in the US, [FDA medical device oversight](/regulations/fda-medical-device-oversight), with lifecycle processes commonly following [IEC 62304](/regulations/iec-62304). FDA's [premarket cybersecurity requirements](/regulations/fda-device-cybersecurity) apply to qualifying connected devices. Edge devices are physically accessible, numerous and long-lived, which makes patching and credential management difficult; see [medical device security](/domains/healthcare-cybersecurity/medical-device-security). An update to an embedded algorithm may require regulatory assessment before release, which slows the fix cycle relative to cloud software.

## Limitations and challenges

Constrained hardware limits model size and therefore accuracy. Fleets become heterogeneous over time, with multiple hardware revisions and software versions in service at once. Debugging is harder when raw data are not retained centrally. Battery life competes with computation in wearables. Devices often stay in service longer than their operating systems and components are supported.

## Research directions

Areas of active work include energy-efficient neural architectures, on-device learning that adapts to an individual without exporting data, methods to verify the timing and safety of AI components in real-time systems, and orchestration software that places each computation at the most suitable tier.

## Practical example

Hypothetical example: a fictional manufacturer's wearable patch records a single-lead electrocardiogram. A quantised classifier on the patch labels each thirty-second window. Normal windows are reduced to a heart-rate summary; windows flagged as possibly irregular are stored in full and sent through the patient's phone when a connection is available. During a two-hour network gap the patch buffers its data, then uploads the backlog. A clinician reviews the flagged segments in a web application the next morning. The scenario is invented and describes no real product.
