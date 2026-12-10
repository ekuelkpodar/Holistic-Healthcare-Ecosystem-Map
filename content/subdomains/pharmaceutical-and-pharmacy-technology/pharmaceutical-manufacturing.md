---
id: d25-s5
summary: Pharmaceutical manufacturing turns active ingredients into finished, quality-assured medicines under good manufacturing practice, using validated processes, in-process analytics, electronic batch records and serialized packaging.
technologyIds: [tech-digital-twins, tech-machine-learning, tech-computer-vision, tech-optimization-algorithms, tech-anomaly-detection, tech-scientific-machine-learning]
relatedSubdomainIds: [d25-s4, d22-s1, d22-s5, d22-s4, d01-s1, d12-s4, d30-s2, d29-s5, d15-s5]
keyTerms:
  - term: Current good manufacturing practice (cGMP)
    definition: Regulatory requirements for the methods, facilities and controls used to make medicines so that each batch meets its identity, strength, quality and purity specifications.
  - term: Quality by design (QbD)
    definition: A development approach that defines the product's critical quality attributes first and then designs and controls the process, based on scientific understanding and risk assessment, to deliver them consistently.
  - term: Process analytical technology (PAT)
    definition: Systems that measure critical quality and performance attributes of materials during processing, for example by in-line spectroscopy, so that the process can be controlled in real time.
  - term: Batch record
    definition: The complete documented history of one production batch, covering materials, equipment, process parameters, in-process tests, deviations and the quality unit's release decision.
  - term: Continuous manufacturing
    definition: Production in which materials are fed and product removed continuously through integrated unit operations, in contrast to batch processing with holds between steps.
referenceIds: [ref-d25-d27-fda-cgmp, ref-d25-d27-ich-guidelines, ref-d25-d27-fda-dscsa]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Manufacturing is where a molecule selected through the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle) becomes a reproducible product. It has two broad branches. Small-molecule drugs are chemically synthesized as an active pharmaceutical ingredient (API) and then formulated into tablets, capsules, injections or other dosage forms. Biologics (antibodies, vaccines, cell and gene therapies) are produced in living systems and are far more sensitive to process variation, which is why the industry says of biologics that "the process is the product".

## Plain-language explanation

Making medicine is like industrial baking with far stricter rules. Ingredients are weighed, mixed, shaped and packaged, but every step is written down, every machine is checked, and samples are tested to prove each batch is what the label says. Factories are inspected by regulators. If something goes wrong in one batch, the records let the company find exactly which packages are affected and recall them.

## How it works

**Small molecules.** API synthesis and purification; then unit operations such as blending, granulation, drying, compression, coating and packaging. Critical process parameters (for example, compression force) are controlled to keep critical quality attributes (dissolution, content uniformity) within specification.

**Biologics.** Cell-line expansion, culture in bioreactors, harvest, purification by chromatography and filtration, formulation, and aseptic fill-finish into vials or syringes in isolators or cleanrooms.

**Quality system.** cGMP requires validated processes, qualified equipment, controlled materials, trained staff, documented procedures and an independent quality unit that reviews each batch record before release [[ref-d25-d27-fda-cgmp]]. The ICH quality guidelines describe pharmaceutical development (Q8), quality risk management (Q9), the pharmaceutical quality system (Q10) and continuous manufacturing (Q13) [[ref-d25-d27-ich-guidelines]].

**Packaging and serialization.** Each saleable unit receives a product identifier with a unique serial number, lot and expiry in a 2D barcode; units are aggregated to cases and pallets, enabling the tracing required by laws such as the US Drug Supply Chain Security Act [[ref-d25-d27-fda-dscsa]]. Product then enters [pharmaceutical logistics](/domains/healthcare-supply-chain/pharmaceutical-logistics).

## Workflow and stakeholders

[Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), [biotechnology companies](/stakeholders/biotechnology-companies) and [contract development and manufacturing organizations](/stakeholders/contract-development-and-manufacturing-organizations) operate plants. Regulators such as the [FDA](/stakeholders/fda) and [European Medicines Agency](/stakeholders/european-medicines-agency) review the chemistry, manufacturing and controls section of applications and inspect facilities. [Wholesalers](/stakeholders/pharmaceutical-wholesalers-and-distributors) are the immediate customers.

## Data, algorithms and AI

Plants generate time-series sensor data, spectra, batch genealogy and laboratory results. Multivariate statistical process control detects drift; chemometric models convert near-infrared or Raman spectra into concentration estimates for PAT. [Digital twins](/technologies/digital-twins) and mechanistic models of bioreactors or tablet presses support process design and, combined with data-driven models as [scientific machine learning](/technologies/scientific-machine-learning), model-predictive control. [Computer vision](/technologies/computer-vision) performs automated visual inspection of filled containers. [Anomaly detection](/technologies/anomaly-detection) supports predictive maintenance. Models that influence product quality decisions must be validated and maintained under the quality system, which slows adoption relative to other industries.

## Standards and infrastructure

The automation stack follows the ISA-95 layering of control systems, manufacturing execution systems (electronic batch records) and enterprise planning, with ISA-88 for batch control. Laboratory information management systems hold test results. GS1 standards define identifiers and barcodes. [High-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) supports process simulation.

## Regulation, privacy and risk

In the US, cGMP is codified in 21 CFR Parts 210 and 211 and electronic records and signatures in 21 CFR Part 11; the EU applies its own GMP guidelines and annexes. Data integrity (attributable, legible, contemporaneous, original, accurate records) is a recurring inspection focus. Patient privacy is rarely at issue except in personalized therapies, where chain of identity links a batch to one patient. Plant control networks are operational technology and need defensive segmentation, a topic in [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience).

## Limitations and challenges

Post-approval process changes need regulatory filings, discouraging modernization. Supply of older generic sterile injectables is fragile because low prices leave little margin for redundancy, contributing to shortages. Scale-up of cell and gene therapies remains difficult.

## Economics and adoption

Capital intensity and validation cost favour long asset lives; outsourcing to contract manufacturers is common. Geographic concentration of API production creates dependency risks examined in [supplier intelligence](/domains/healthcare-supply-chain/supplier-intelligence) and the [supply chain disruption simulation](/simulations/supply-chain-disruption).

## Research directions

Real-time release testing, end-to-end continuous bioprocessing, modular and distributed manufacturing, and validated AI-based control strategies.

## Practical example

Hypothetical example: at a fictional tablet plant, an in-line near-infrared probe on a blender tracks blend uniformity for a synthetic product. The control system ends blending when the spectral variance falls below a validated limit rather than after a fixed time, and the result is recorded automatically in the electronic batch record for quality review.
