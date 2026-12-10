import { Box, Frame, Label, STROKE, makeArrow } from "./parts";

const ID = "dg-robotic-teleop";
const Arrow = makeArrow(ID);

export function RoboticTeleoperation() {
  const y = 44;
  const h = 80;
  const m = y + h / 2; // 84
  return (
    <Frame
      id={ID}
      h={300}
      title="Robot-assisted surgery teleoperation loop"
      desc="The surgeon sits at a console with hand controllers and a 3D view. Hand motions go to a control computer that applies motion scaling, tremor filtering and safety checks, and sends commands to patient-side manipulators that hold the instruments acting on the patient. An endoscope camera returns stereo video to the console. The surgeon controls every movement: the system is robot-assisted, not autonomous."
    >
      <Label x={28} y={26} caps>Surgeon side</Label>
      <Label x={445} y={26} caps>Patient side (operating table)</Label>

      <Box x={28} y={y} w={140} h={h} title="Surgeon console" sub={["hand controllers,", "foot pedals, 3D view"]} tone="blue" />
      <Arrow pts={[[168, m], [224, m]]} />
      <Label x={196} y={m - 22} anchor="middle" lh={12}>{["hand", "motions"]}</Label>

      <Box x={224} y={y} w={165} h={h} title="Control computer" sub={["motion scaling,", "tremor filtering,", "safety checks"]} tone="purple" />
      <Arrow pts={[[389, m], [445, m]]} />
      <Label x={417} y={m - 22} anchor="middle" lh={12}>{["scaled", "motion"]}</Label>

      <Box x={445} y={y} w={150} h={h} title={["Patient-side", "manipulators"]} sub={["robotic arms holding", "instruments"]} tone="cyan" />
      <Arrow pts={[[595, m], [651, m]]} />
      <Label x={623} y={m - 22} anchor="middle" lh={12}>{["tool", "motion"]}</Label>

      <Box x={651} y={y} w={80} h={h} title="Patient" sub={["surgical", "site"]} tone="rose" />

      {/* video feedback */}
      <Arrow dashed pts={[[691, y + h], [691, 186], [600, 186]]} />
      <Box x={420} y={164} w={180} h={44} title="Endoscope camera" sub="stereo image of surgical site" tone="green" />
      <Arrow dashed pts={[[420, 186], [98, 186], [98, y + h]]} />
      <Label x={259} y={175} anchor="middle">3D video feedback to the surgeon</Label>

      <rect x={28} y={240} width={703} height={40} rx={8} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={STROKE} />
      <Label x={379.5} y={260} anchor="middle" size={13} bold>
        The surgeon controls every movement — robot-assisted, not autonomous
      </Label>
    </Frame>
  );
}
