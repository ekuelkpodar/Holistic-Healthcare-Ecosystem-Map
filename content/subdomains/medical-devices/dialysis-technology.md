---
id: d11-s5
summary: Dialysis technology replaces kidney filtration by exchanging solutes and water across a membrane, using machines that control blood and dialysate circuits and continuously monitor pressures, air, conductivity, temperature and fluid balance.
technologyIds: [tech-medical-signal-processing, tech-machine-learning, tech-time-series-forecasting, tech-anomaly-detection]
relatedSubdomainIds: [d09-s4, d11-s2, d11-s4, d28-s2, d13-s1, d15-s2, d15-s5, d22-s2, d29-s1]
keyTerms:
  - term: Dialyzer
    definition: The filter cartridge of a haemodialysis system, containing thousands of hollow semipermeable fibres through which blood flows while dialysate flows around them in the opposite direction.
  - term: Ultrafiltration
    definition: Removal of plasma water across the dialysis membrane driven by a pressure difference, used to correct the fluid overload that accumulates between treatments.
  - term: Dialysate
    definition: The prepared solution of purified water and electrolytes that flows on the opposite side of the membrane from blood, setting the concentration gradients that determine which solutes are removed or added.
  - term: Vascular access
    definition: The route by which blood leaves and returns to the body during haemodialysis, typically an arteriovenous fistula, an arteriovenous graft or a central venous catheter.
  - term: Kt/V
    definition: A dimensionless measure of dialysis dose combining urea clearance (K), treatment time (t) and the patient's urea distribution volume (V).
referenceIds:
  - ref-d10-d12-niddk-hemodialysis
  - ref-d10-d12-ecfr-esrd-conditions
  - ref-d10-d12-fda-classify-device
  - ref-d10-d12-fda-human-factors
  - ref-d10-d12-fda-mdr-reporting
reviewStatus: ai-drafted-unreviewed
---
## Overview

When kidneys fail, dialysis takes over removal of waste solutes, excess fluid and the regulation of electrolytes and acid–base balance. Two families exist. *Haemodialysis* circulates blood through an external filter, usually in a [dialysis center](/stakeholders/dialysis-centers) several times a week or at home. *Peritoneal dialysis* uses the lining of the patient's own abdomen as the membrane, with fluid exchanged manually or by an automated cycler overnight. In intensive care, continuous therapies run slowly around the clock. This article explains concepts only and is not operating, servicing or clinical guidance.

{{diagram:dialysis-circuit}}

## Plain-language explanation

Healthy kidneys filter the blood all day. In haemodialysis a machine does a compressed version of that job: blood is pumped out through tubing, passes through a filter where waste and extra water move across a thin membrane into a cleansing fluid, and returns to the body. In-centre treatments are commonly scheduled three times a week for about four hours each [[ref-d10-d12-niddk-hemodialysis]]. Throughout, the machine watches for air, blockages, leaks or wrongly mixed fluid, and stops safely if a problem appears.

## How it works

**Membrane physics.** Small solutes such as urea and potassium move by *diffusion* from blood, where they are concentrated, to dialysate, where they are not; bicarbonate moves the other way. Running blood and dialysate in opposite directions (countercurrent flow) preserves the gradient along the fibre. Water is removed by *ultrafiltration* under a transmembrane pressure, and solutes dragged with that water are removed by *convection* — the dominant mechanism in haemofiltration and haemodiafiltration.

**Blood circuit.** A peristaltic pump draws blood from the vascular access; pressure sensors monitor the lines before and after the pump; an anticoagulant may be infused; after the dialyzer, a chamber traps bubbles and an air detector triggers a clamp that isolates the patient.

**Dialysate circuit.** Treated water is mixed with acid and bicarbonate concentrates, degassed and warmed. Conductivity and temperature sensors verify composition; out-of-range fluid is bypassed away from the dialyzer. A volumetric balancing system matches fluid in and out and removes the programmed ultrafiltration volume. A blood-leak detector watches the spent dialysate.

**Water treatment.** Centres run pretreatment, reverse osmosis and distribution loops, because a single session exposes the patient to a large volume of water across the membrane.

## Workflow and stakeholders

[Nurses](/stakeholders/nurses) and patient care technicians set up machines, connect patients, monitor treatments and record data; nephrologists ([physicians](/stakeholders/physicians)) prescribe dialyzer, duration, flows, dialysate composition and fluid-removal targets; biomedical technicians maintain machines and water systems. Home modalities shift operation to [patients and caregivers](/stakeholders/patients-and-caregivers) with remote support (see [home health automation](/domains/aging-disability-and-long-term-care/home-health-automation)). Consumables tie the therapy to the [healthcare supply chain](/workflows/healthcare-supply-chain).

## Data, algorithms and AI

Machines record pressures, flows, conductivity, ultrafiltration, blood pressure and alarms for each session. Online clearance monitoring estimates delivered dose, and optical sensors track relative blood volume as fluid is removed. Research applies [machine learning](/technologies/machine-learning) to predict intradialytic hypotension and vascular access failure; most such models require prospective validation (see [nephrology AI](/domains/specialty-medicine/nephrology-ai)).

## Standards and infrastructure

Dialysis machines must meet general electrical safety requirements and particular standards for haemodialysis equipment within the [IEC 60601](/regulations/iec-60601) series; separate international standards address dialysis water and fluid quality. Treatment data reach clinic information systems through vendor interfaces and, increasingly, [HL7 FHIR](/standards/hl7-fhir). Machines depend on reliable water, drainage and power — see [infrastructure](/infrastructure) and [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience).

## Regulation, privacy and risk

Haemodialysis systems and dialyzers are regulated medical devices, generally Class II in the United States [[ref-d10-d12-fda-classify-device]]. US-specific: dialysis facilities must meet Medicare Conditions for Coverage, which include water quality, infection control and patient safety requirements [[ref-d10-d12-ecfr-esrd-conditions]]. Home systems demand rigorous usability engineering because lay users operate them unsupervised [[ref-d10-d12-fda-human-factors]]. Malfunctions and injuries are reportable [[ref-d10-d12-fda-mdr-reporting]]. Hazards the design must control include air embolism, blood loss from line separation, haemolysis, wrong dialysate composition, excessive fluid removal and contamination.

## Limitations and challenges

Intermittent treatment is a crude substitute for continuous kidney function; fluid and solute swings between sessions burden the cardiovascular system. Venous needle dislodgement is hard to detect reliably with pressure monitoring alone. Therapy also consumes large amounts of water and energy.

## Economics and adoption

In the United States most dialysis is financed by Medicare through a bundled per-treatment payment, which rewards operational efficiency and has shaped a concentrated provider market that includes [DaVita](/companies/davita) and [Fresenius Medical Care](/companies/fresenius-medical-care); manufacturers such as [Baxter International](/companies/baxter-international) and [Outset Medical](/companies/outset-medical) supply equipment (representative examples only).

## Research directions

Wearable and portable systems, sorbent-based dialysate regeneration, feedback control of ultrafiltration, and bioartificial kidney concepts — mostly at early stages.

## Practical example

Hypothetical example: midway through a synthetic patient's session, the dialysate conductivity drifts out of range because a concentrate container runs empty. The machine diverts dialysate to bypass, alarms, and keeps blood circulating; staff replace the container and treatment resumes once conductivity is back within limits.
