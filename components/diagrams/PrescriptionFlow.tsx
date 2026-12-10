import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-prescription-flow";
const Arrow = makeArrow(ID);

const HOSPITAL: { x: number; w: number; title: string[] }[] = [
  { x: 16, w: 120, title: ["Order"] },
  { x: 150, w: 130, title: ["Pharmacist", "verification"] },
  { x: 294, w: 142, title: ["Automated", "dispensing cabinet"] },
  { x: 450, w: 130, title: ["Bedside", "barcode scan"] },
  { x: 594, w: 150, title: ["Electronic medication", "administration record"] },
];

export function PrescriptionFlow() {
  const y1 = 44;
  const h1 = 84;
  const m1 = y1 + h1 / 2;
  const y2 = 180;
  const h2 = 66;
  const y3 = 296;
  const h3 = 52;
  const m3 = y3 + h3 / 2;
  return (
    <Frame
      id={ID}
      h={364}
      title="Prescription flow from prescribing to dispensing"
      desc="Outpatient path: the prescriber selects a drug in the EHR, decision support and formulary and benefit checks run, and the signed order is transmitted as an NCPDP SCRIPT NewRx message through a routing network to the pharmacy system. The pharmacy system submits a claim to the pharmacy benefit manager, which checks eligibility, formulary tier, prior authorization, quantity limits and drug utilization review and returns a paid or rejected response. Dispensing follows: pharmacist verification, counting and labelling, and a barcode match to the stock bottle, then the patient is counselled. Hospital equivalent: order, pharmacist verification, automated dispensing cabinet, bedside barcode scan and electronic medication administration record."
    >
      <Label x={16} y={24} caps>Outpatient prescription</Label>
      <Box x={16} y={y1} w={150} h={h1} title="Prescribing" sub={["drug selected in EHR;", "safety, formulary and", "benefit checks; signed"]} tone="blue" />
      <Arrow pts={[[166, m1], [266, m1]]} />
      <Label x={216} y={m1 - 12} anchor="middle" bold>NewRx message</Label>
      <Label x={216} y={m1 + 13} anchor="middle" muted lh={12}>{["NCPDP SCRIPT,", "routing network"]}</Label>
      <Box x={266} y={y1} w={130} h={h1} title={["Pharmacy", "system"]} sub={["receives order,", "submits claim"]} tone="purple" />
      <Arrow pts={[[396, m1], [426, m1]]} />
      <Box x={426} y={y1} w={170} h={h1} title="Dispensing" sub={["pharmacist verification;", "count and label;", "barcode match to stock"]} tone="green" />
      <Arrow pts={[[596, m1], [626, m1]]} />
      <Box x={626} y={y1} w={118} h={h1} title="Patient" sub={["counselled;", "pays cost share"]} tone="cyan" />

      {/* benefit adjudication */}
      <Arrow tone="amber" pts={[[311, y1 + h1], [311, y2]]} />
      <Label x={303} y={154} anchor="end">claim</Label>
      <Arrow tone="amber" pts={[[351, y2], [351, y1 + h1]]} />
      <Label x={359} y={154}>paid or rejected response</Label>
      <Box x={236} y={y2} w={190} h={h2} title="Benefit adjudication (PBM)" sub={["eligibility, formulary tier,", "prior authorization, quantity", "limits, utilization review"]} tone="amber" />
      <Label x={446} y={y2 + 26} muted lh={14}>
        {["Pharmacy claims are adjudicated in real", "time at the counter, not in batches."]}
      </Label>

      <Label x={16} y={y3 - 16} caps>Hospital equivalent</Label>
      {HOSPITAL.map((s, i) => (
        <g key={s.title.join(" ")}>
          <Box x={s.x} y={y3} w={s.w} h={h3} title={s.title} tone="neutral" titleSize={11.5} />
          {i < HOSPITAL.length - 1 ? <Arrow pts={[[s.x + s.w, m3], [HOSPITAL[i + 1].x, m3]]} /> : null}
        </g>
      ))}
    </Frame>
  );
}
