import { Box, Frame, Group, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-regulatory-intelligence-cycle";
const Arrow = makeArrow(ID);

const W = 164;
const H = 60;
const col = (i: number) => 16 + i * 188;
const mid = (i: number) => col(i) + W / 2;
const Y1 = 36;
const Y2 = 228;

type Step = { title: string[]; sub: string[]; tone: Tone };

const ROW1: Step[] = [
  { title: ["1. Scope"], sub: ["organization type,", "intended use"], tone: "blue" },
  { title: ["2. Monitor"], sub: ["official sources,", "guidance, standards"], tone: "blue" },
  { title: ["3. Interpret"], sub: ["assess impact on", "processes and products"], tone: "purple" },
  { title: ["4. Map obligations", "to controls"], sub: [], tone: "purple" },
];

// Row 2 runs right to left; index = column.
const ROW2: Step[] = [
  { title: ["8. Learn"], sub: ["from incidents and", "surveillance findings"], tone: "cyan" },
  { title: ["7. Report"], sub: ["required notifications", "and data"], tone: "amber" },
  { title: ["6. Verify"], sub: ["internal audit,", "management review"], tone: "green" },
  { title: ["5. Implement and train"], sub: [], tone: "green" },
];

const RECORD = ["Requirement", "Owner", "Control", "Evidence"];

export function RegulatoryIntelligenceCycle() {
  return (
    <Frame
      id={ID}
      h={304}
      title="Regulatory intelligence cycle"
      desc="Eight steps in a cycle. Step 1: scope the organization type and the intended use of its products. Step 2: monitor official sources, guidance and standards. Step 3: interpret changes and assess their impact on processes and products. Step 4: map obligations to controls, recording each one in an obligation record made of requirement, owner, control and evidence. Step 5: implement and train. Step 6: verify through internal audit and management review, which checks the recorded evidence. Step 7: report required notifications and data. Step 8: learn from incidents and surveillance findings, which feed risk management and restart the cycle."
    >
      {ROW1.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={Y1} w={W} h={H} title={s.title} sub={s.sub} tone={s.tone} />
          {i < 3 ? <Arrow pts={[[col(i) + W, Y1 + H / 2], [col(i + 1), Y1 + H / 2]]} /> : null}
        </g>
      ))}

      <Arrow pts={[[700, Y1 + H], [700, Y2]]} />

      {ROW2.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={Y2} w={W} h={H} title={s.title} sub={s.sub} tone={s.tone} />
          {i > 0 ? <Arrow pts={[[col(i), Y2 + H / 2], [col(i - 1) + W, Y2 + H / 2]]} /> : null}
        </g>
      ))}

      {/* obligation-control-evidence model */}
      <Group x={140} y={120} w={440} h={76} label="Obligation record" tone="purple" />
      {RECORD.map((r, i) => (
        <Box key={r} x={152 + i * 106} y={148} w={98} h={36} title={r} plain rx={6} />
      ))}
      <Arrow dashed tone="purple" pts={[[604, Y1 + H], [604, 158], [580, 158]]} />
      <Label x={610} y={130} muted>recorded as</Label>
      <Arrow dashed tone="green" pts={[[mid(2), Y2], [mid(2), 196]]} />
      <Label x={mid(2) + 6} y={212} muted>checks evidence</Label>

      {/* learning feeds the next cycle */}
      <Arrow tone="cyan" pts={[[60, Y2], [60, Y1 + H]]} />
      <Label x={68} y={155} muted lh={14}>{["feeds risk", "management"]}</Label>
    </Frame>
  );
}
