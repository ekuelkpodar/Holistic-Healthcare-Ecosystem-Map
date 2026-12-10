import type { DiagramName } from "@/lib/diagram-names";
import { CentralDogma } from "./CentralDogma";
import { CgmLoop } from "./CgmLoop";
import { DataPipeline } from "./DataPipeline";
import { DiagnosticTestMatrix } from "./DiagnosticTestMatrix";
import { DialysisCircuit } from "./DialysisCircuit";
import { DrugDevelopmentPipeline } from "./DrugDevelopmentPipeline";
import { FhirExchange } from "./FhirExchange";
import { InfusionPump } from "./InfusionPump";
import { PatientMonitor } from "./PatientMonitor";
import { RevenueCycle } from "./RevenueCycle";
import { RoboticTeleoperation } from "./RoboticTeleoperation";
import { SirCompartments } from "./SirCompartments";
import { EhrArchitecture } from "./EhrArchitecture";
import { CoverageClaimFlow } from "./CoverageClaimFlow";
import { SecurityProgrammeFunctions } from "./SecurityProgrammeFunctions";
import { DigitalTwinLoop } from "./DigitalTwinLoop";
import { RegulatoryIntelligenceCycle } from "./RegulatoryIntelligenceCycle";
import { HospitalSupplyCycle } from "./HospitalSupplyCycle";
import { PatientFlowCapacity } from "./PatientFlowCapacity";
import { PrescriptionFlow } from "./PrescriptionFlow";
import { NetworkMedicinePipeline } from "./NetworkMedicinePipeline";
import { VideoVisitWorkflow } from "./VideoVisitWorkflow";

export type DiagramDef = { title: string; caption: string; component: React.ComponentType };

const NOT_CLINICAL = "Conceptual diagram; not to scale; not for clinical or engineering use.";

/** Every name in lib/diagram-names.ts must be registered here. */
export const DIAGRAMS: Record<DiagramName, DiagramDef> = {
  "drug-development-pipeline": {
    title: "Drug development pipeline",
    caption:
      "The typical sequence from target identification to post-market surveillance, with the usual purpose of each stage. Real programmes overlap, repeat and stop stages, and findings from trials and real-world use feed back into discovery. Conceptual diagram; durations and success rates are deliberately not shown.",
    component: DrugDevelopmentPipeline,
  },
  "central-dogma": {
    title: "Central dogma and the omics layers",
    caption:
      "DNA is transcribed into RNA and RNA is translated into protein; proteins in turn drive metabolism. Each molecular level is measured by its own omics layer, from genomics and epigenomics through transcriptomics and proteomics to metabolomics. Simplified conceptual diagram.",
    component: CentralDogma,
  },
  "diagnostic-test-matrix": {
    title: "Diagnostic test 2×2 matrix",
    caption:
      "Test results cross-tabulated against true disease status give true and false positives and negatives. Sensitivity and specificity are read down the columns; positive and negative predictive values are read across the rows and change with disease prevalence.",
    component: DiagnosticTestMatrix,
  },
  "dialysis-circuit": {
    title: "Hemodialysis circuit",
    caption: `Blood is pumped from the patient through a dialyzer and back, passing pressure monitors, an air detector and a clamp, while freshly prepared dialysate flows in the opposite direction across a semipermeable membrane and then to drain. ${NOT_CLINICAL}`,
    component: DialysisCircuit,
  },
  "infusion-pump": {
    title: "Smart infusion pump",
    caption: `A controller drives the pumping mechanism, watches occlusion, air-in-line and flow sensors, and checks each programmed dose against drug-library limits; a network link allows auto-programming from, and auto-documentation to, the EHR. ${NOT_CLINICAL}`,
    component: InfusionPump,
  },
  "patient-monitor": {
    title: "Patient monitor signal chain",
    caption: `Sensor signals are conditioned, digitized and processed into numeric parameters, which alarm logic compares against thresholds before they reach the bedside display, central station and EHR. ${NOT_CLINICAL}`,
    component: PatientMonitor,
  },
  "robotic-teleoperation": {
    title: "Robot-assisted surgery teleoperation",
    caption: `The surgeon's hand motions are scaled, filtered and safety-checked by a control computer before the patient-side manipulators reproduce them, while endoscope video closes the loop back to the surgeon. ${NOT_CLINICAL}`,
    component: RoboticTeleoperation,
  },
  "cgm-loop": {
    title: "Continuous glucose monitoring loop",
    caption: `A sensor in interstitial fluid sends glucose readings via a transmitter to a phone or receiver and on to the cloud; in automated insulin delivery, a control algorithm uses those readings to adjust an insulin pump, forming a closed feedback loop with a sensor lag. ${NOT_CLINICAL}`,
    component: CgmLoop,
  },
  "fhir-exchange": {
    title: "FHIR API exchange and legacy HL7 v2 path",
    caption:
      "A client app obtains an access token through SMART on FHIR (OAuth 2.0) and then reads resources from the FHIR server's REST API, which exposes data held in the EHR. Many systems, such as labs, still deliver data as HL7 v2 messages through an interface engine. Conceptual diagram; real deployments vary.",
    component: FhirExchange,
  },
  "data-pipeline": {
    title: "Healthcare data pipeline",
    caption:
      "Data from clinical, administrative and device sources is ingested, kept in raw form, transformed and mapped to standard terminologies and models, and curated for analytics, machine learning and registries. Governance controls apply at every stage. Conceptual diagram; real architectures vary.",
    component: DataPipeline,
  },
  "revenue-cycle": {
    title: "US revenue cycle",
    caption:
      "The loop from scheduling through coding, claim submission, payer adjudication and payment posting, labelled with the HIPAA X12 transaction used at each step, plus the denial and appeal branch. Conceptual diagram; workflows differ by payer and provider.",
    component: RevenueCycle,
  },
  "sir-compartments": {
    title: "SIR and SEIR compartment models",
    caption:
      "People move from susceptible to infectious to recovered at rates set by transmission (β) and recovery (γ); the SEIR variant adds an exposed, not-yet-infectious stage left at rate σ. These are the simplest textbook forms, assuming a closed, well-mixed population.",
    component: SirCompartments,
  },
  "ehr-architecture": {
    title: "Electronic health record architecture",
    caption:
      "Tightly integrated application modules read and write a central transactional database, which is copied to a reporting replica for analytic queries. An integration layer connects the EHR to other systems through an interface engine (HL7 v2 messages), C-CDA document exchange and a FHIR API secured with SMART on FHIR. Conceptual diagram; real deployments vary.",
    component: EhrArchitecture,
  },
  "coverage-claim-flow": {
    title: "Coverage, authorization and claim flow",
    caption:
      "The member enrolls and receives an ID card; at the point of care the provider checks eligibility, obtains any authorization, delivers care and submits a claim; the health plan adjudicates it, pays the provider and sends the member an explanation of benefits. Conceptual diagram; pharmacy claims follow a separate real-time path that is not shown.",
    component: CoverageClaimFlow,
  },
  "security-programme-functions": {
    title: "Security programme functions",
    caption:
      "Governance sets direction for the Identify, Protect, Detect, Respond and Recover functions, downtime procedures keep care moving while systems are restored, and lessons learned feed back into risk analysis. Conceptual diagram of how a security programme is organized, not a description of any particular organization's controls.",
    component: SecurityProgrammeFunctions,
  },
  "digital-twin-loop": {
    title: "Digital twin build-and-update loop",
    caption:
      "A twin is defined, fed with data from the physical system, constructed, calibrated, simulated and reported with its uncertainty before someone decides and acts. New observations then update the model through data assimilation, which is what separates a twin from a one-off simulation. Conceptual diagram.",
    component: DigitalTwinLoop,
  },
  "regulatory-intelligence-cycle": {
    title: "Regulatory intelligence cycle",
    caption:
      "The cycle runs from scoping and monitoring through interpretation, mapping obligations to controls, implementation, verification and reporting to learning. Each obligation is recorded with its requirement, owner, control and evidence, which verification later checks. Conceptual diagram of a generic process; it does not state any specific legal requirement.",
    component: RegulatoryIntelligenceCycle,
  },
  "hospital-supply-cycle": {
    title: "Hospital supply cycle",
    caption:
      "The typical hospital cycle from value-analysis approval and contracting, through requisition, purchase order, delivery, receiving with a three-way match and put-away, to documented use at the point of care, with recalls and expiries handled in reverse. Documented use feeds the electronic health record and the charge, and consumption triggers the next requisition. Conceptual diagram; real cycles vary by organization and product.",
    component: HospitalSupplyCycle,
  },
  "patient-flow-capacity": {
    title: "Patient flow from emergency department to inpatient bed",
    caption:
      "The input, throughput and output model of emergency department crowding, joined to the inpatient bed cycle: a decision to admit creates a bed request, bed management assigns a bed, and a discharge followed by room cleaning releases the bed for the next admission. When no bed is free the patient boards in the emergency department and output is blocked. Conceptual diagram; volumes and timings are deliberately not shown.",
    component: PatientFlowCapacity,
  },
  "prescription-flow": {
    title: "Prescription flow from prescribing to dispensing",
    caption:
      "An outpatient prescription moves from prescribing in the EHR, as an NCPDP SCRIPT NewRx message, to the pharmacy system, which submits a claim for real-time benefit adjudication before the medicine is dispensed and the patient counselled. The lower row shows the equivalent hospital loop from order to medication administration record. Conceptual diagram; not for clinical use.",
    component: PrescriptionFlow,
  },
  "network-medicine-pipeline": {
    title: "Network medicine analysis pipeline",
    caption:
      "Six steps from assembling a network and seeding it with disease-implicated entities, through propagation, null-model testing and dynamic modelling, to experimental validation, after which the analysis is refined. The inset shows how a node that is not a seed becomes a candidate by accumulating score from its seed neighbours. Simplified conceptual diagram; the toy network does not represent real genes or proteins.",
    component: NetworkMedicinePipeline,
  },
  "video-visit-workflow": {
    title: "Video visit workflow",
    caption:
      "A typical video visit follows the same numbered steps as an in-person visit, from scheduling and intake through the encounter to documentation, orders and billing. The top row shows the steps distinctive to virtual care: identity and location verification, a technical check, and an escalation path when in-person examination is needed. Conceptual diagram; actual workflows vary by service and jurisdiction.",
    component: VideoVisitWorkflow,
  },
};
