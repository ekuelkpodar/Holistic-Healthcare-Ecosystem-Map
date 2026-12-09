---
id: d11-s2
summary: Embedded medical software is the firmware and real-time code inside devices that reads sensors, drives actuators and enforces safety limits, developed under life-cycle, risk-management and validation disciplines scaled to the harm a failure could cause.
technologyIds: [tech-edge-ai, tech-medical-signal-processing, tech-distributed-systems, tech-anomaly-detection]
relatedSubdomainIds: [d11-s1, d11-s3, d11-s4, d11-s5, d29-s1, d15-s5, d20-s2, d30-s2, d12-s1]
keyTerms:
  - term: Firmware
    definition: Software stored in a device's non-volatile memory that directly controls its hardware, typically running on a microcontroller with constrained memory and strict timing requirements.
  - term: Software safety class
    definition: The IEC 62304 classification (A, B or C) of a software system according to the severity of harm its failure could contribute to, which determines the required development rigor.
  - term: Watchdog timer
    definition: An independent hardware timer that resets or shuts down a system to a safe state if the software fails to signal at regular intervals that it is running correctly.
  - term: Software of unknown provenance
    definition: Third-party or legacy software included in a medical device for which adequate development records are not available, requiring specific risk evaluation; abbreviated SOUP.
  - term: Software bill of materials
    definition: A machine-readable inventory of the commercial, open-source and off-the-shelf software components in a product, used to track vulnerabilities across its service life.
referenceIds:
  - ref-d10-d12-iec-62304
  - ref-d10-d12-fda-software-validation
  - ref-d10-d12-iso-14971
  - ref-d10-d12-leveson-1993-therac25
  - ref-d10-d12-fda-cybersecurity
  - ref-d10-d12-fda-human-factors
reviewStatus: ai-drafted-unreviewed
---
## Overview

Almost every powered [medical device](/domains/medical-devices) contains software that the user never sees: code that samples a pressure sensor a thousand times a second, steps a motor, and decides whether to raise an alarm. This embedded software is a component of the device and is regulated with it. Its distinguishing features are real-time constraints, limited hardware resources, direct control of physical energy, and service lives measured in decades.

## Plain-language explanation

Embedded software is the device's reflexes and judgment. It must respond on time, every time — a bubble detector that reacts a second late is useless. And because nobody can test every possible situation, engineers build the software so that when something unexpected happens, the device moves to a safe condition: stop the pump, close the clamp, sound the alarm.

## How it works

A typical architecture has several layers:

- **Hardware abstraction and drivers** for analog-to-digital converters, motor controllers, displays and communication buses.
- **A real-time operating system (RTOS) or cyclic executive** that schedules tasks with guaranteed deadlines.
- **Control tasks** implementing feedback loops (for example, regulating flow or temperature).
- **Safety monitors** that independently check critical variables against limits — often on a second processor so that a fault in the control processor cannot disable protection.
- **Application and user interface** logic, data logging and networking.

Defensive mechanisms include watchdog timers, memory and stack integrity checks, power-on self-tests, redundant sensing, plausibility checks, and defined safe states. Coding standards that restrict risky language features, static analysis, unit and integration testing, hardware-in-the-loop simulation and fault-injection tests provide verification evidence (see [medical device simulation](/domains/healthcare-digital-twins/medical-device-simulation)).

## Workflow and stakeholders

Software engineers at [medical device manufacturers](/stakeholders/medical-device-manufacturers) work within a quality management system ([ISO 13485](/regulations/iso-13485)). Requirements trace to architecture, code and tests; every change passes impact analysis and regression testing. After release, manufacturers handle complaints and distribute patches, while hospital clinical engineering teams install validated updates as part of the [medical device lifecycle](/workflows/medical-device-lifecycle).

## Data, algorithms and AI

Embedded algorithms are mostly classical: digital filters, peak detectors, proportional-integral-derivative controllers and state machines for alarms (see [medical signal processing](/technologies/medical-signal-processing)). Machine-learning inference is increasingly embedded ([edge AI](/technologies/edge-ai)), which adds questions of determinism, memory footprint and verification of learned behaviour (see [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices)). Devices log events and service data that support post-market analysis and predictive maintenance.

## Standards and infrastructure

[IEC 62304](/regulations/iec-62304) defines software development, maintenance, risk management, configuration management and problem-resolution processes, with rigor scaled by software safety class A, B or C [[ref-d10-d12-iec-62304]]. It is applied together with [ISO 14971](/regulations/iso-14971) risk management [[ref-d10-d12-iso-14971]], [IEC 60601](/regulations/iec-60601) requirements for programmable electrical medical systems, [IEC 62366-1](/regulations/iec-62366-1) usability engineering and [IEC 81001-5-1](/regulations/iec-81001-5-1) for security life-cycle activities. These are voluntary consensus standards that regulators recognize as a means of showing conformity.

## Regulation, privacy and risk

The US Food and Drug Administration (FDA) expects software validation appropriate to risk and documentation in premarket submissions [[ref-d10-d12-fda-software-validation]]. The historical case for this rigor is the Therac-25: removal of hardware interlocks in favour of software checks, race conditions and inadequate investigation of early incidents contributed to patient deaths [[ref-d10-d12-leveson-1993-therac25]]. User-interface software is also a safety component, since confusing displays induce use errors [[ref-d10-d12-fda-human-factors]]. For connected devices, US law requires a plan for vulnerability management and a software bill of materials [[ref-d10-d12-fda-cybersecurity]]; see [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations and challenges

Exhaustive testing is impossible; software failures are systematic rather than random, so redundancy with identical code does not help. Third-party components and SOUP age faster than the device. Updating fielded devices is slow because each change must be validated and deployed without disrupting care. Legacy devices may run unsupported operating systems.

## Economics and adoption

Software now accounts for a large part of device development effort and of recalls. Compliance overhead favours established manufacturers but reusable platforms, model-based design and automated testing reduce marginal cost. Software-defined features also enable subscription and upgrade revenue.

## Research directions

Formal verification of safety-critical kernels, memory-safe languages for firmware, assurance cases, secure over-the-air updates, and verification methods for embedded machine learning.

## Practical example

Hypothetical example: engineers on a synthetic ventilator project classify the breath-delivery software as the highest safety class. They place an independent pressure-limit monitor on a separate microcontroller, write requirements for each alarm, and run fault-injection tests that simulate a stuck sensor to confirm the device reaches its safe state and alarms within the specified time.
