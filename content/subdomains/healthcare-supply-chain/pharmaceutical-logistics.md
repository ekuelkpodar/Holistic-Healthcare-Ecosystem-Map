---
id: d22-s1
summary: How medicines travel from ingredient and finished-dose manufacturers through wholesalers to pharmacies and hospitals, and how serialization, tracing and shortage management keep that flow safe and continuous.
technologyIds: [tech-operations-research, tech-optimization-algorithms, tech-time-series-forecasting, tech-anomaly-detection, tech-distributed-systems]
relatedSubdomainIds: [d22-s3, d22-s4, d22-s5, d25-s2, d25-s5, d25-s1, d07-s3, d29-s5]
keyTerms:
  - term: National Drug Code (NDC)
    definition: A US identifier for a drug product made up of labeler, product and package segments, listed with FDA and used throughout ordering, dispensing and billing systems.
  - term: Wholesale acquisition cost (WAC)
    definition: A manufacturer's published list price to wholesalers for a drug, before any discounts, rebates or chargebacks; it is a reference price rather than what most buyers finally pay.
  - term: Chargeback
    definition: A payment from a manufacturer to a wholesaler covering the difference between the wholesaler's purchase price and a lower contract price it honored for an eligible customer.
  - term: Product identifier (DSCSA)
    definition: The standardized data on a US prescription drug package, comprising NDC, serial number, lot number and expiration date, encoded in a two-dimensional bar code for verification and tracing.
  - term: Sterile injectable
    definition: A medicine supplied in sterile form for injection or infusion, whose aseptic manufacturing is capital-intensive and hard to scale quickly, making it a frequent subject of shortages.
referenceIds: [ref-d22-d24-fda-dscsa, ref-d22-d24-fda-drug-shortages, ref-d22-d24-fda-2019-shortage-root-causes, ref-d22-d24-gs1-healthcare]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Pharmaceutical logistics covers the physical and informational movement of medicines from manufacturing to the patient. It is part of the [healthcare supply chain](/domains/healthcare-supply-chain) and sits between [pharmaceutical manufacturing](/domains/pharmaceutical-and-pharmacy-technology/pharmaceutical-manufacturing) and [pharmacy management](/domains/pharmaceutical-and-pharmacy-technology/pharmacy-management). Its distinctive requirements are chain-of-custody integrity (no counterfeit or diverted product), controlled storage conditions, expiry management, special handling for controlled substances and hazardous drugs, and the ability to recall a specific lot quickly.

## Plain-language explanation

A tablet or vial usually passes through at least three hands before reaching a patient: the company that makes it, a wholesaler that stocks thousands of products in regional warehouses, and a pharmacy or hospital. Wholesalers exist because no pharmacy could efficiently order from hundreds of manufacturers separately; instead it places one order in the evening and receives one delivery the next morning. Each package carries a code so that anyone in the chain can check that it is genuine and trace where it has been.

## How it works

Manufacturers ship pallets and cases to wholesaler distribution centers. There, automated picking systems break cases down to individual packages for daily orders. Hospitals typically name one primary wholesaler and buy most products through it at prices set by contracts the hospital or its group purchasing organization negotiated with manufacturers; the wholesaler reconciles the price difference with the manufacturer through chargebacks. Some products bypass this route: specialty drugs with limited distribution networks, direct-ship vaccines, plasma products, and patient-specific therapies such as cell therapies.

Inside the hospital, the pharmacy receives, verifies and stores product in carousels, refrigerators, controlled-substance vaults and automated dispensing cabinets on the wards. Reverse logistics handles returns, expired stock, recalls and regulated waste.

## Workflow and stakeholders

[Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) set list prices and allocate constrained supply. [Wholesalers and distributors](/stakeholders/pharmaceutical-wholesalers-and-distributors) such as [McKesson](/companies/mckesson), [Cardinal Health](/companies/cardinal-health) and [Cencora](/companies/cencora) hold inventory and deliver. [Group purchasing organizations](/stakeholders/group-purchasing-organizations) negotiate contracts. [Pharmacists](/stakeholders/pharmacists) and pharmacy buyers manage ordering and, during shortages, lead the clinical response: therapeutic substitution, concentration changes, restriction criteria and updates to order sets in [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry). The broader flow is shown in the [healthcare supply chain workflow](/workflows/healthcare-supply-chain).

## Data, algorithms and AI

Key data are purchase history, dispensing and cabinet transactions, wholesaler availability feeds, allocation notices and FDA shortage postings [[ref-d22-d24-fda-drug-shortages]]. [Time-series forecasting](/technologies/time-series-forecasting) estimates usage; [optimization](/technologies/optimization-algorithms) sets order quantities and redistributes stock between sites; [anomaly detection](/technologies/anomaly-detection) is used for controlled-substance diversion surveillance by comparing cabinet withdrawals, administration records and waste documentation. Shortage-prediction models exist commercially and in research, but supplier disruptions are rare, heterogeneous events and predictive accuracy should be treated with caution.

## Standards and infrastructure

The NDC identifies products in the US; GS1 identifiers and DataMatrix bar codes carry the serialized product identifier [[ref-d22-d24-gs1-healthcare]]. Trading partners exchange orders, ship notices and invoices by electronic data interchange, and serialized transaction data commonly uses the GS1 EPCIS event format. Clinical systems map NDCs to [RxNorm](/standards/rxnorm) concepts so that an order for a drug can be linked to whichever package is in stock.

## Regulation, privacy and risk

In the United States, the Drug Supply Chain Security Act (2013) requires manufacturers to serialize packages and trading partners to exchange transaction information and verify suspect product, moving toward fully electronic, interoperable package-level tracing; FDA has used phased enforcement and exemptions, so current obligations should be checked against FDA's pages [[ref-d22-d24-fda-dscsa]]. Controlled substances are additionally regulated by the Drug Enforcement Administration. Other jurisdictions differ: the EU, for example, uses a point-of-dispense verification model under its Falsified Medicines Directive. Operational risks include counterfeits, diversion, temperature excursions and distributor outages.

## Limitations and challenges

Hospitals rarely know which plant made a product or where its active ingredient came from, so they cannot assess upstream risk directly. Shortage information often arrives as an unfilled order line rather than a warning. NDC changes when a substitute manufacturer is used ripple through bar-code scanning, smart-pump libraries and billing.

## Economics and adoption

Wholesaling is a high-volume, low-margin business. For generic sterile injectables, low prices and concentrated production leave little spare capacity, which FDA identified as a root cause of shortages [[ref-d22-d24-fda-2019-shortage-root-causes]]. Purchasers have responded with longer-term committed-volume contracts and buffer-inventory programs; evidence on their system-wide effect is still emerging.

## Research directions

Active topics include contracting mechanisms that reward manufacturing reliability, shared early-warning signals across health systems, optimal placement of buffer stock among manufacturer, wholesaler and hospital, and using serialized trace data for analytics beyond compliance.

## Practical example

Hypothetical example: An invented health system, "Three Rivers Health", receives a wholesaler notice that a synthetic generic injectable, "examplicillin 1 g vials", is on allocation at 50% of historical purchases. The pharmacy buyer checks on-hand stock across four hospitals, the forecasting tool estimates 11 days of supply at current use, and the shortage team approves a restriction limiting the drug to two indications, switches the default in order sets to an alternative, and moves stock from a low-use site. The alternate product's new NDC is added to the bar-code and billing files before first use.
