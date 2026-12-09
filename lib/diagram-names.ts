/** Diagram tokens usable in Markdown as a line of its own: {{diagram:<name>}} */
export const DIAGRAM_NAMES = [
  "drug-development-pipeline", "central-dogma", "diagnostic-test-matrix", "dialysis-circuit", "infusion-pump",
  "patient-monitor", "robotic-teleoperation", "cgm-loop", "fhir-exchange", "data-pipeline", "revenue-cycle",
  "sir-compartments",
] as const;
export type DiagramName = (typeof DIAGRAM_NAMES)[number];
