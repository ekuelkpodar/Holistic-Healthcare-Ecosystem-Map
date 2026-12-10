import { Box, Dot, Frame, Label, STROKE, makeArrow } from "./parts";

const ID = "dg-dialysis";
const Arrow = makeArrow(ID);

export function DialysisCircuit() {
  // dialyzer geometry
  const dx = 500;
  const dw = 200;
  const dTop = 190;
  const bloodY = 213; // centre of blood compartment
  const dBottom = 300;
  return (
    <Frame
      id={ID}
      h={476}
      title="Conceptual hemodialysis circuit"
      desc="Blood circuit: blood leaves the patient's vascular access through the arterial line, passes an arterial pressure monitor and the blood pump, receives an anticoagulant infusion, and enters the dialyzer. Inside the dialyzer, blood and dialysate flow in opposite directions on either side of a semipermeable membrane. Blood then passes a venous pressure monitor, an air trap with air detector, and a venous clamp before returning to the patient. Dialysate circuit: treated water is mixed with concentrates in the proportioning system, heated and checked for conductivity and temperature, passes through the dialyzer, then through ultrafiltration control and a blood-leak detector to the drain."
    >
      <Label x={14} y={18} caps>Blood circuit (extracorporeal)</Label>

      <Box x={14} y={36} w={100} h={199} title="Patient" sub={["vascular access", "(fistula, graft", "or catheter)"]} tone="rose" />

      {/* arterial limb */}
      <Arrow tone="rose" pts={[[114, 58], [140, 58]]} />
      <Box x={140} y={36} w={116} h={44} title={["Arterial pressure", "monitor"]} tone="rose" />
      <Arrow tone="rose" pts={[[256, 58], [284, 58]]} />
      <Box x={284} y={36} w={100} h={44} title="Blood pump" sub="peristaltic roller" tone="rose" />
      <Arrow tone="rose" pts={[[384, 58], [726, 58], [726, bloodY], [dx + dw, bloodY]]} />
      <Label x={640} y={46} anchor="middle" muted>arterial line (from patient)</Label>

      <Box x={425} y={104} w={150} h={44} title="Anticoagulant infusion" sub="e.g. heparin syringe pump" tone="amber" />
      <Arrow tone="amber" pts={[[500, 104], [500, 62]]} />
      <Dot x={500} y={58} tone="rose" />

      {/* dialyzer */}
      <Label x={dx} y={176} caps>Dialyzer (counter-current)</Label>
      <rect x={dx} y={dTop} width={dw} height={46} rx={8} fill="var(--rose-soft)" stroke="var(--rose)" strokeWidth={STROKE} />
      <rect x={dx} y={254} width={dw} height={46} rx={8} fill="var(--cyan-soft)" stroke="var(--cyan)" strokeWidth={STROKE} />
      <line x1={dx + 6} y1={245} x2={dx + 28} y2={245} stroke="var(--muted)" strokeWidth={STROKE} strokeDasharray="4 3" />
      <line x1={dx + dw - 28} y1={245} x2={dx + dw - 6} y2={245} stroke="var(--muted)" strokeWidth={STROKE} strokeDasharray="4 3" />
      <Label x={dx + dw / 2} y={245} anchor="middle">semipermeable membrane</Label>
      <Label x={dx + dw / 2} y={204} anchor="middle" size={12} bold>Blood compartment</Label>
      <Arrow tone="rose" pts={[[dx + dw - 30, 224], [dx + 30, 224]]} />
      <Arrow tone="cyan" pts={[[dx + 30, 266], [dx + dw - 30, 266]]} />
      <Label x={dx + dw / 2} y={285} anchor="middle" size={12} bold>Dialysate compartment</Label>

      {/* venous limb, flowing right to left */}
      <Arrow tone="rose" pts={[[dx, bloodY], [483, bloodY]]} />
      <Box x={377} y={191} w={106} h={44} title={["Venous pressure", "monitor"]} tone="rose" titleSize={11.5} />
      <Arrow tone="rose" pts={[[377, bloodY], [360, bloodY]]} />
      <Box x={254} y={191} w={106} h={44} title={["Air trap +", "air detector"]} tone="rose" />
      <Arrow tone="rose" pts={[[254, bloodY], [237, bloodY]]} />
      <Box x={131} y={191} w={106} h={44} title="Venous clamp" sub="closes on alarm" tone="rose" />
      <Arrow tone="rose" pts={[[131, bloodY], [114, bloodY]]} />
      <Label x={131} y={248} muted>venous line (return to patient)</Label>

      {/* dialysate side */}
      <Label x={14} y={314} caps>Dialysate circuit</Label>
      <Box x={14} y={330} w={130} h={50} title="Water treatment" sub="e.g. reverse osmosis" tone="cyan" />
      <Arrow tone="cyan" pts={[[144, 355], [169, 355]]} />
      <Box x={169} y={330} w={130} h={50} title="Proportioning" sub={["mixes water with", "concentrates"]} tone="cyan" />
      <Arrow tone="cyan" pts={[[299, 355], [324, 355]]} />
      <Box x={324} y={330} w={140} h={50} title="Heater + monitors" sub={["conductivity and", "temperature checks"]} tone="cyan" />
      <Arrow tone="cyan" pts={[[464, 355], [530, 355], [530, dBottom]]} />
      <Label x={470} y={368} muted>fresh dialysate</Label>

      <Arrow tone="cyan" pts={[[670, dBottom], [670, 410]]} />
      <Label x={662} y={394} anchor="end" muted>spent dialysate</Label>
      <Box x={600} y={410} w={140} h={50} title={["Ultrafiltration", "control"]} sub="sets net fluid removal" tone="cyan" />
      <Arrow tone="cyan" pts={[[600, 435], [560, 435]]} />
      <Box x={420} y={410} w={140} h={50} title="Blood-leak detector" sub="optical sensor" tone="cyan" />
      <Arrow tone="cyan" pts={[[420, 435], [380, 435]]} />
      <Box x={240} y={410} w={140} h={50} title="Drain" />

      <Label x={14} y={418} muted lh={14}>
        {["Blood and dialysate do not mix:", "solutes and water cross the", "membrane between them."]}
      </Label>
    </Frame>
  );
}
