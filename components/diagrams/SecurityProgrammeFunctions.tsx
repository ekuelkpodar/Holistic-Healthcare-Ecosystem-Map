import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-security-programme-functions";
const Arrow = makeArrow(ID);

const W = 132;
const col = (i: number) => 16 + i * 149;
const mid = (i: number) => col(i) + W / 2;
const Y = 104;
const H = 112;

const FUNCTIONS: { title: string; sub: string[]; tone: Tone }[] = [
  { title: "Identify", sub: ["systems, devices,", "data flows,", "risk analysis"], tone: "blue" },
  { title: "Protect", sub: ["access control,", "segmentation,", "patching, encryption,", "backups, training"], tone: "green" },
  { title: "Detect", sub: ["monitoring of logs,", "endpoints and", "network behaviour"], tone: "amber" },
  { title: "Respond", sub: ["incident command,", "containment,", "communication,", "notification"], tone: "rose" },
  { title: "Recover", sub: ["prioritized", "restoration,", "data integrity", "checks"], tone: "cyan" },
];

export function SecurityProgrammeFunctions() {
  return (
    <Frame
      id={ID}
      h={316}
      title="Functions of a healthcare security programme"
      desc="A Govern band (accountability, policies, risk appetite and supplier oversight) sets direction for five functions arranged left to right: Identify (systems, devices, data flows and risk analysis), Protect (access control, segmentation, patching, encryption, backups and training), Detect (monitoring of logs, endpoints and network behaviour), Respond (incident command, containment, communication and notification) and Recover (prioritized restoration and data integrity checks). During Respond and Recover, downtime procedures keep care moving. Lessons learned after recovery feed back into risk analysis under Identify."
    >
      <Box x={16} y={16} w={728} h={52} title="Govern" sub="accountability, policies, risk appetite, supplier oversight" tone="accent" />
      <Label x={mid(0) + 8} y={86} muted>sets direction</Label>

      {FUNCTIONS.map((f, i) => (
        <g key={f.title}>
          <Arrow dashed tone="accent" pts={[[mid(i), 68], [mid(i), Y]]} />
          <Box x={col(i)} y={Y} w={W} h={H} title={f.title} sub={f.sub} tone={f.tone} />
          {i < FUNCTIONS.length - 1 ? <Arrow pts={[[col(i) + W, Y + H / 2], [col(i + 1), Y + H / 2]]} /> : null}
        </g>
      ))}

      {/* downtime procedures run alongside Respond and Recover */}
      <Arrow head={false} dashed pts={[[mid(3), Y + H], [mid(3), 232]]} />
      <Arrow head={false} dashed pts={[[626, Y + H], [626, 232]]} />
      <Box x={col(3)} y={232} w={177} h={44} title={["Downtime procedures", "keep care moving"]} plain dashed />

      {/* learning loop */}
      <Arrow pts={[[700, Y + H], [700, 296], [mid(0), 296], [mid(0), Y + H]]} />
      <Label x={270} y={284} anchor="middle">lessons learned feed back into risk analysis</Label>
    </Frame>
  );
}
