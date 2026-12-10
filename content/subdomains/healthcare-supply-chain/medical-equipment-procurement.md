---
id: d22-s2
summary: How hospitals evaluate, purchase, contract for and manage medical equipment and supplies, from capital planning and value analysis through total cost of ownership, service and replacement.
technologyIds: [tech-optimization-algorithms, tech-operations-research, tech-machine-learning, tech-natural-language-processing]
relatedSubdomainIds: [d22-s3, d22-s4, d11-s1, d11-s2, d21-s5, d29-s1, d12-s1, d30-s2]
keyTerms:
  - term: Value analysis committee
    definition: A multidisciplinary hospital group of clinicians, supply chain, finance and often infection-prevention staff that reviews requests for new products against clinical evidence, safety and cost.
  - term: Total cost of ownership (TCO)
    definition: The full lifetime cost of an asset, including purchase price, installation, consumables, service contracts, software licences, training, downtime and disposal.
  - term: Physician preference item
    definition: A device such as an orthopedic or cardiac implant whose brand is chosen mainly by the operating clinician, which makes standardization and price negotiation harder for the hospital.
  - term: Healthcare technology management (HTM)
    definition: The hospital function, also called clinical or biomedical engineering, responsible for acceptance testing, maintenance, repair, safety and retirement of medical equipment.
  - term: Consignment inventory
    definition: Stock, typically implants, that a supplier places at a hospital but continues to own until an item is used in a procedure, at which point it is billed.
referenceIds: [ref-d22-d24-fda-udi, ref-d22-d24-gs1-healthcare, ref-d22-d24-nasem-2022-supply-chains]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Medical equipment procurement is the process by which provider organizations decide what devices and supplies to acquire, from whom, on what terms, and how to support them over their life. It spans three broad categories with different dynamics: **capital equipment** (imaging systems, monitors, surgical robots, infusion pump fleets), **physician preference items** (implants and specialty devices), and **commodity medical-surgical supplies** (gloves, syringes, dressings). It is a subdomain of the [healthcare supply chain](/domains/healthcare-supply-chain) and is tightly linked to the [medical device lifecycle](/workflows/medical-device-lifecycle).

## Plain-language explanation

Buying a hospital bed or an MRI scanner is not like buying office furniture. The hospital has to confirm the device is legally marketed, that clinicians can use it safely, that it fits the building's power, space and network, that it connects to existing records systems, that parts and service will be available for a decade or more, and that the price is fair compared with what similar hospitals pay. A committee weighs these questions before purchase, and engineers look after the equipment afterwards.

## How it works

Capital requests are gathered in an annual budget cycle and ranked on clinical need, safety, replacement urgency, strategic fit and financial return. For significant purchases the hospital issues a request for proposal, runs clinical trials or site visits, and compares bids on total cost of ownership rather than sticker price. Options include outright purchase, leasing, and pay-per-use arrangements in which equipment is placed at low cost in exchange for committed consumable volumes.

For supplies and implants, most hospitals buy on contracts negotiated by a [group purchasing organization](/stakeholders/group-purchasing-organizations), supplemented by local agreements. Standardizing on fewer vendors yields better pricing tiers but increases dependence on each one, a trade-off examined in [supplier intelligence](/domains/healthcare-supply-chain/supplier-intelligence).

## Workflow and stakeholders

Requesting clinicians, the value analysis committee, supply chain contracting, finance, facilities, information technology and security, and healthcare technology management all take part. After delivery, HTM performs acceptance testing, records the asset in a computerized maintenance management system, and schedules preventive maintenance. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) supply training, service and field safety notices. Representative intermediaries include GPOs such as [Vizient](/companies/vizient) and [Premier Inc.](/companies/premier-inc) and distributors such as [Medline](/companies/medline) and [Owens & Minor](/companies/owens-and-minor).

## Data, algorithms and AI

Useful data include contract and price files, purchase history, utilization logs from the devices themselves, service records, recall notices and clinical outcomes. Analytics applications are mostly descriptive: price benchmarking, contract-compliance monitoring and utilization-based fleet sizing (for example, how many infusion pumps are truly in use at peak). [Machine learning](/technologies/machine-learning) is applied to classify free-text purchase lines into standard categories and to predict equipment failure from service logs; [natural language processing](/technologies/natural-language-processing) helps match recall notices to inventory. These are operational tools, not regulated medical devices.

## Standards and infrastructure

The unique device identifier (UDI) gives each device model a device identifier and each unit or lot a production identifier; FDA's Global UDI Database publishes the associated reference data [[ref-d22-d24-fda-udi]]. GS1 is one of the FDA-accredited UDI issuing agencies [[ref-d22-d24-gs1-healthcare]]. Product classification commonly uses UNSPSC or GMDN nomenclature. Connected equipment must integrate with [DICOM](/standards/dicom) or [HL7 v2](/standards/hl7-v2) interfaces, which is itself a procurement criterion.

## Regulation, privacy and risk

Buyers check regulatory status in the relevant jurisdiction: US marketing authorization under [FDA medical device oversight](/regulations/fda-medical-device-oversight), or CE marking under the [EU MDR](/regulations/eu-mdr). Cybersecurity due diligence has become standard: purchasers request a software bill of materials and security documentation, consistent with US [premarket cybersecurity requirements](/regulations/fda-device-cybersecurity) for manufacturers; see [medical device security](/domains/healthcare-cybersecurity/medical-device-security). US purchasing arrangements must also respect fraud-and-abuse law governing discounts and vendor relationships; this article does not give legal advice.

## Limitations and challenges

Price transparency is limited because contracts are confidential. Clinician preference can outweigh cost evidence. Lifetime costs are uncertain, especially software and cybersecurity support for devices whose operating systems age faster than their hardware. Comparative clinical evidence between competing devices is often thin.

## Economics and adoption

Suppliers frequently use a "razor and blade" model, discounting equipment to secure proprietary consumable revenue. Hospitals respond with standardization, committed-volume contracts and reprocessing programs where permitted. Lowest-price sourcing can concentrate supply and reduce resilience, a tension highlighted in national reviews of medical product supply chains [[ref-d22-d24-nasem-2022-supply-chains]].

## Research directions

Open questions include linking UDI-level device use to outcomes for real-world evidence, valuing resilience and cybersecurity in bid scoring, and evidence-based replacement planning using reliability models.

## Practical example

Hypothetical example: An invented hospital, "Cedar Hollow Medical Center", must replace 400 ageing infusion pumps. Vendor A quotes a lower unit price but requires proprietary tubing; Vendor B costs more per pump but its tubing is cheaper and it offers bidirectional integration with the electronic health record. A seven-year TCO model that includes sets, drug-library maintenance, wireless upgrades, training hours and service shows Vendor B to be less expensive overall. The security team reviews both vendors' software bills of materials, and the committee selects Vendor B with a staged rollout. See [smart infusion systems](/domains/medical-devices/smart-infusion-systems).
