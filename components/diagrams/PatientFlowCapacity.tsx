import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-patient-flow-capacity";
const Arrow = makeArrow(ID);

// Column geometry: [x, width]
const A = { x: 16, w: 150 };
const B = { x: 206, w: 190 };
const C = { x: 436, w: 150 };
const D = { x: 626, w: 118 };
const mid = (c: { x: number; w: number }) => c.x + c.w / 2;
const right = (c: { x: number; w: number }) => c.x + c.w;

export function PatientFlowCapacity() {
  const y1 = 40;
  const h1 = 70;
  const y2 = 172;
  const h = 60;
  const y3 = 292;
  const m1 = y1 + h1 / 2;
  const m2 = y2 + h / 2;
  const m3 = y3 + h / 2;
  return (
    <Frame
      id={ID}
      h={370}
      title="Patient flow from emergency department to inpatient bed"
      desc="The emergency department crowding model has three parts: input, the demand for emergency care; throughput, the internal process of triage, assessment, testing and treatment; and output, the ability to move patients onward by discharge or admission. An admitted patient generates a bed request; bed management matches the admission to a bed and transport moves the patient; the inpatient unit treats and plans discharge; after inpatient discharge environmental services clean the room and release the bed, which returns to bed management as an available bed. When no bed is free the patient boards in the emergency department, which blocks output."
    >
      <Label x={A.x} y={22} caps>Emergency department crowding model</Label>
      <Box x={A.x} y={y1} w={A.w} h={h1} title="Input" sub={["demand for", "emergency care"]} tone="blue" />
      <Arrow pts={[[right(A), m1], [B.x, m1]]} />
      <Box x={B.x} y={y1} w={B.w} h={h1} title="Throughput" sub={["triage, assessment,", "testing and treatment"]} tone="purple" />
      <Arrow pts={[[right(B), m1], [C.x, m1]]} />
      <Box x={C.x} y={y1} w={C.w} h={h1} title="Output" sub={["moving patients", "onward"]} tone="green" />
      <Arrow pts={[[right(C), m1], [D.x, m1]]} />
      <Box x={D.x} y={y1} w={D.w} h={h1} title={["Discharge", "from the ED"]} plain />

      {/* admission path */}
      <Arrow pts={[[mid(C) + 20, y1 + h1], [mid(C) + 20, y2]]} />
      <Label x={mid(C) + 28} y={141}>decision to admit</Label>
      <Arrow dashed tone="rose" pts={[[mid(C) - 30, y2], [mid(C) - 30, y1 + h1]]} />
      <Label x={mid(C) - 38} y={135} anchor="end" lh={13}>{["no bed free: patient", "boards in the ED"]}</Label>

      <Label x={A.x} y={y2 - 14} caps>Inpatient bed cycle</Label>
      <Box x={C.x} y={y2} w={C.w} h={h} title="Bed request" sub="pending admission" tone="amber" />
      <Arrow pts={[[C.x, m2], [right(B), m2]]} />
      <Box x={B.x} y={y2} w={B.w} h={h} title="Bed management" sub={["assigns a unit and bed;", "transport moves the patient"]} tone="amber" />
      <Arrow pts={[[B.x, m2], [right(A), m2]]} />
      <Box x={A.x} y={y2} w={A.w} h={h} title="Inpatient unit" sub={["treats and plans", "discharge"]} tone="cyan" />

      <Arrow pts={[[mid(A), y2 + h], [mid(A), y3]]} />
      <Box x={A.x} y={y3} w={A.w} h={h} title={["Inpatient", "discharge"]} tone="cyan" />
      <Arrow pts={[[right(A), m3], [B.x, m3]]} />
      <Box x={B.x} y={y3} w={B.w} h={h} title="Room cleaned" sub={["environmental services", "release the bed"]} tone="green" />
      <Arrow dashed tone="green" pts={[[mid(B), y3], [mid(B), y2 + h]]} />
      <Label x={mid(B) + 8} y={262}>bed available</Label>

      <Label x={C.x} y={y3 + 10} muted lh={14}>
        {[
          "Each handoff is a potential delay. Dashed arrows",
          "show feedback: a released bed allows the next",
          "admission, and boarding blocks ED output.",
        ]}
      </Label>
    </Frame>
  );
}
