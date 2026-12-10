---
id: d22
referenceIds:
  - ref-d22-d24-fda-drug-shortages
  - ref-d22-d24-fda-2019-shortage-root-causes
  - ref-d22-d24-fda-dscsa
  - ref-d22-d24-fda-udi
  - ref-d22-d24-gs1-healthcare
  - ref-d22-d24-aspr-sns
  - ref-d22-d24-nasem-2022-supply-chains
  - ref-d22-d24-ranney-2020-critical-supply-shortages
  - ref-d22-d24-lee-1997-bullwhip
  - ref-d22-d24-cdc-vaccine-storage-handling
---
## Executive summary

The healthcare supply chain is the set of organizations, facilities, information systems and transport links that turn raw materials into medicines, devices, consumables and laboratory reagents and deliver them to the bedside, pharmacy counter or analyzer. It differs from most commercial supply chains in three ways: the cost of a stock-out can be patient harm rather than a lost sale; products are regulated, often sterile, temperature-sensitive or expiry-dated; and the person who chooses a product (a clinician), the organization that buys it (a hospital), and the party that ultimately pays for it (an insurer, see [health insurance technology](/domains/health-insurance-technology)) are usually different. This article explains how products flow, where the dependencies and concentration risks lie, why shortages recur, and how demand forecasting, inventory management and resilience engineering are applied. The stage-by-stage view is in the [healthcare supply chain workflow](/workflows/healthcare-supply-chain), and the [supply chain disruption simulation](/simulations/supply-chain-disruption) lets you experiment with the dynamics described here.

## Plain-language explanation

A hospital uses tens of thousands of different items: saline bags, syringes, gloves, antibiotics, pacemakers, test reagents, surgical staples. Almost none are made nearby. A typical item is manufactured in one country from ingredients made in another, shipped to a regional warehouse run by a distributor, delivered to the hospital's loading dock, and then moved to a storeroom or cabinet on a ward. Each step holds a little stock, and each step orders from the one before it.

When everything works, nobody notices. When one factory has a contamination problem, or a storm closes a plant, or demand jumps during an epidemic, the shelves upstream empty within days or weeks, and clinicians have to ration, substitute or postpone care. Supply chain management means deciding how much to keep, where, who to buy from, and how to see trouble coming early enough to act.

## Historical development

For much of the twentieth century, hospitals bought directly from many manufacturers and kept large storerooms. Wholesale distribution consolidated over time, and group purchasing organizations (GPOs) emerged to pool hospital buying power. From the 1980s onward, hospitals adopted just-in-time and "stockless" ideas borrowed from manufacturing, cutting on-site inventory and relying on frequent distributor deliveries. Bar codes, enterprise resource planning (ERP) systems and electronic data interchange (EDI) automated ordering.

Globalization moved much production of active pharmaceutical ingredients (APIs), generic drugs and commodity consumables to a small number of low-cost regions. A series of events exposed the resulting fragility: contaminated heparin traced to an overseas ingredient supplier in 2007–2008, intravenous fluid shortages after Hurricane Maria damaged manufacturing in Puerto Rico in 2017, and severe shortages of ventilators and personal protective equipment (PPE) early in the COVID-19 pandemic [[ref-d22-d24-ranney-2020-critical-supply-shortages]]. These episodes shifted attention from efficiency alone toward resilience [[ref-d22-d24-nasem-2022-supply-chains]].

## Scientific and technical foundations

The field rests on [operations research](/technologies/operations-research) and inventory theory. Core results include:

- **Economic order quantity (EOQ)**: the order size that balances fixed ordering cost against holding cost, EOQ = √(2DS/H) for annual demand D, cost per order S and holding cost per unit per year H.
- **Reorder point and safety stock**: reorder when on-hand plus on-order inventory falls to expected lead-time demand plus safety stock. With daily demand standard deviation σ and lead time L days, safety stock ≈ z·σ·√L for service-level factor z; variable lead times add a further term.
- **Newsvendor logic** for perishable or single-period decisions: stock up to the demand quantile equal to cost-of-shortage ÷ (cost-of-shortage + cost-of-excess). In healthcare the shortage cost is clinical and hard to price, which pushes target service levels high for critical items.
- **The bullwhip effect**: small swings in end demand become large swings in upstream orders because each tier forecasts from the orders it receives, batches orders, and over-orders when it fears rationing [[ref-d22-d24-lee-1997-bullwhip]].
- **Network structure**: [network science](/technologies/network-science) measures such as concentration and single points of failure describe how a disruption at one node propagates; [system dynamics](/technologies/system-dynamics) models stocks, flows and delays.

## Problems addressed

Supply chain management targets stock-outs that delay or degrade care, waste from expired or over-ordered product, capital tied up in inventory, price variation for identical items, counterfeit or diverted product, slow or incomplete recalls, and lack of visibility into upstream risk. It also supports emergency preparedness; see [public health intelligence](/domains/public-health-intelligence).

## How it works

**Manufacturing dependencies.** A finished drug depends on API, excipients, containers (vials, stoppers), and for sterile products on aseptic filling capacity. A device depends on components, resins, semiconductors and contract sterilization. Many of these inputs come from few qualified sites, so the true network is deeper than a buyer can see. See [pharmaceutical manufacturing](/domains/pharmaceutical-and-pharmacy-technology/pharmaceutical-manufacturing).

**Supplier concentration.** For many older generic sterile injectables, one to three manufacturers supply most of a market. FDA's analysis of shortages concluded that the underlying causes are economic: little incentive to make low-margin products, no market reward for mature quality systems, and logistical and regulatory hurdles that slow recovery after a disruption [[ref-d22-d24-fda-2019-shortage-root-causes]]. FDA maintains a public list of current shortages [[ref-d22-d24-fda-drug-shortages]].

**Distribution networks.** In the United States, most prescription drugs move from manufacturers through a small number of national wholesalers to pharmacies and hospitals; medical-surgical products move through distributors that may also offer private-label lines. GPOs negotiate contracts but do not usually take possession of goods. Detail is in [pharmaceutical logistics](/domains/healthcare-supply-chain/pharmaceutical-logistics) and [medical equipment procurement](/domains/healthcare-supply-chain/medical-equipment-procurement).

**Demand forecasting and inventory management.** Hospitals and distributors forecast consumption per item and location, then set reorder points, PAR (periodic automatic replenishment) levels or two-bin kanban quantities. See [inventory forecasting](/domains/healthcare-supply-chain/inventory-forecasting).

**Resilience.** The main levers are visibility (knowing where product and risk are), buffers (safety stock, strategic stockpiles such as the US Strategic National Stockpile [[ref-d22-d24-aspr-sns]]), diversification (dual sourcing, regional manufacturing), flexibility (pre-approved clinical substitutes, conservation protocols) and collaboration (sharing demand and inventory data across tiers). See [supplier intelligence](/domains/healthcare-supply-chain/supplier-intelligence).

## Healthcare workflow

A typical hospital cycle is: (1) a value-analysis committee approves a product; (2) the item is contracted, often via a GPO, and added to the ERP item master; (3) consumption on a unit triggers a requisition, by cycle count, bin scan or cabinet transaction; (4) the ERP issues a purchase order by EDI; (5) the distributor picks, ships and sends an advance ship notice; (6) receiving scans the delivery and the system performs a three-way match of order, receipt and invoice; (7) stock is put away to stores, pharmacy or unit locations; (8) use is documented at the point of care, ideally by bar-code scan that feeds both the [electronic health record](/domains/electronic-health-records) and the charge that enters [revenue cycle management](/domains/revenue-cycle-management); (9) recalls and expiries are managed in reverse. Shortage management adds a clinical loop in which pharmacists and physicians agree on substitutes and restrictions, connecting to [medication safety](/domains/clinical-decision-support/medication-safety).

{{diagram:hospital-supply-cycle}}

## Stakeholders

[Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), [contract development and manufacturing organizations](/stakeholders/contract-development-and-manufacturing-organizations) and [medical device manufacturers](/stakeholders/medical-device-manufacturers) produce goods. [Wholesalers and distributors](/stakeholders/pharmaceutical-wholesalers-and-distributors) hold and move them. [Group purchasing organizations](/stakeholders/group-purchasing-organizations) negotiate contracts. [Hospitals](/stakeholders/hospitals) and [pharmacies](/stakeholders/retail-and-specialty-pharmacies) consume and dispense. [Pharmacists](/stakeholders/pharmacists) and [nurses](/stakeholders/nurses) manage shortages at the bedside. The [FDA](/stakeholders/fda) regulates product quality and tracks shortages; [HHS](/stakeholders/hhs) runs national preparedness programs.

## Data inputs and outputs

Inputs: item masters, contract price files, purchase orders, receipts, on-hand counts, automated dispensing cabinet transactions, surgical case schedules, census and procedure volumes from [hospital operations](/domains/hospital-operations-intelligence), supplier lead-time history, recall notices, shortage lists and temperature logs. Outputs: forecasts, replenishment orders, PAR recommendations, allocation decisions, supplier risk scores, recall match lists and spend analytics.

## Algorithms and AI applications

[Time-series forecasting](/technologies/time-series-forecasting) (exponential smoothing, ARIMA, gradient-boosted trees, intermittent-demand methods) predicts item usage. [Optimization algorithms](/technologies/optimization-algorithms) set multi-echelon stock levels and allocate scarce product. [Anomaly detection](/technologies/anomaly-detection) flags unusual consumption, diversion or temperature excursions. [Knowledge graphs](/technologies/knowledge-graphs) map supplier tiers; [natural language processing](/technologies/natural-language-processing) extracts risk signals from regulatory and news text. [Digital twins](/technologies/digital-twins) and [agent-based models](/technologies/agent-based-modeling) stress-test networks. Most deployed tools are conventional statistical forecasting and rules; published evidence that advanced machine learning reduces clinically meaningful stock-outs remains limited.

## Software architecture

The backbone is an ERP with materials-management and accounts-payable modules, connected by EDI or APIs to distributor and exchange platforms. Around it sit pharmacy information systems, automated dispensing cabinets, warehouse management, point-of-use capture, a computerized maintenance management system for equipment, and an analytics layer fed by [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines). Master-data quality, meaning one clean identifier per item mapped to manufacturer and unit of measure, is the limiting factor for nearly every analytic.

## Hardware and physical infrastructure

Distribution centers, hospital storerooms, pharmacy carousels and robots, automated dispensing cabinets, pneumatic tubes, autonomous mobile [delivery robots](/domains/medical-robotics/hospital-delivery-robots), bar-code and RFID readers, refrigerators, freezers and monitored transport packaging (see [cold-chain monitoring](/domains/healthcare-supply-chain/cold-chain-monitoring)).

## Interoperability standards

Product identity uses the US National Drug Code (NDC) for drugs, GS1 Global Trade Item Numbers (GTINs) and location numbers [[ref-d22-d24-gs1-healthcare]], and the unique device identifier (UDI) for devices, whose records FDA publishes in its Global UDI Database [[ref-d22-d24-fda-udi]]. Commercial transactions typically use X12 or EDIFACT supply-chain EDI documents (purchase order, acknowledgement, ship notice, invoice). The US Drug Supply Chain Security Act (DSCSA) requires serialized, electronically traceable prescription drug packages [[ref-d22-d24-fda-dscsa]]. Clinically, [RxNorm](/standards/rxnorm) normalizes drug names, and [HL7 FHIR](/standards/hl7-fhir) defines supply-related resources such as SupplyRequest and SupplyDelivery, though their real-world adoption for logistics is limited.

## Representative companies and institutions

Representative examples only: wholesalers and distributors such as [McKesson](/companies/mckesson), [Cardinal Health](/companies/cardinal-health), [Cencora](/companies/cencora), [Owens & Minor](/companies/owens-and-minor) and [Medline](/companies/medline); GPOs such as [Premier Inc.](/companies/premier-inc) and [Vizient](/companies/vizient); the trading-exchange operator [GHX](/companies/ghx); and automation vendors such as [Omnicell](/companies/omnicell) and [Swisslog Healthcare](/companies/swisslog-healthcare).

## Public datasets

FDA shortage, recall, drug-listing and device data are available through openFDA and FDA databases (including the NDC directory and the Global UDI Database); DailyMed provides drug labeling. Consumption and inventory data are proprietary.

## Regulatory considerations

Jurisdiction matters. In the US, FDA regulates manufacturing quality (current good manufacturing practice for drugs; the Quality Management System Regulation for devices, see [FDA QMSR](/regulations/fda-qmsr)), requires manufacturers to notify it of certain supply interruptions, and administers DSCSA and UDI. In the EU, the [Medical Device Regulation](/regulations/eu-mdr) imposes its own UDI and economic-operator duties. [ISO 13485](/regulations/iso-13485) is a voluntary standard widely used for device supplier qualification. FDA can expedite reviews or exercise enforcement discretion during shortages, but it cannot compel a company to manufacture a product.

## Privacy and cybersecurity risks

Supply data is mostly non-personal, but point-of-use records link products to patients and fall under privacy rules. The larger risk is availability: a ransomware incident at a distributor, exchange platform or manufacturer can halt ordering for many hospitals at once, a concentration risk discussed in [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience). Connected cabinets, sensors and equipment enlarge the attack surface.

## Limitations

Visibility usually ends at the first-tier supplier. Forecasts cannot anticipate rare shocks. Item masters are inconsistent, and cleaning them and integrating ERP with clinical systems is slow work. Buffers cost money and expire. Clinical substitution has safety limits and adds error risk.

## Economic and business considerations

Supplies are among the largest hospital operating expenses after labor. Purchasers pursue lower unit prices through aggregation and standardization; distributors operate on thin margins and earn fees for service levels; GPOs are funded largely by administrative fees from suppliers, a model that is periodically debated. The central economic tension is that resilience (redundant capacity, inventory, higher-quality manufacturing) is a public good that lowest-price contracting does not reward [[ref-d22-d24-nasem-2022-supply-chains]]. See [healthcare economics](/economics).

## Research opportunities and future developments

Open problems include multi-tier mapping with incomplete data, quantifying resilience so it can be contracted for, privacy-preserving sharing of inventory signals, and shortage early-warning models with honest false-alarm rates.

## Practical example

Hypothetical example: "Lakeshore General", an invented 300-bed hospital, uses about 40 one-litre saline bags per day with a daily standard deviation of 8 and a distributor lead time of 2 days. For a 99% cycle service level (z ≈ 2.33), safety stock ≈ 2.33 × 8 × √2 ≈ 26 bags and the reorder point ≈ 40 × 2 + 26 = 106 bags. A plant outage then stretches lead time to 10 days and the distributor places the hospital on 80% allocation. Recomputing gives safety stock ≈ 59 and a reorder point near 460 bags, which is more than the storeroom holds, and allocation means that orders will not be filled in full anyway. The hospital therefore activates its conservation protocol (oral hydration where appropriate, smaller bag sizes, pharmacy review of maintenance fluids) rather than relying on inventory alone. All figures are synthetic.

## Sections not applicable

- Implementation challenges: covered under Limitations and Economic and business considerations to avoid repetition.
