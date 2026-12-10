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
};
