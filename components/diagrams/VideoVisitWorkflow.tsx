import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-video-visit-workflow";
const Arrow = makeArrow(ID);

const X0 = 26;
const W = 150;
const GAP = 36;
const col = (i: number) => X0 + i * (W + GAP);
const mid = (i: number) => col(i) + W / 2;

type Step = { title: string[]; sub?: string[]; tone: Tone };

const ROW1: Step[] = [
  { title: ["1. Scheduling and", "eligibility check"], tone: "blue" },
  { title: ["2. Digital intake", "and consent"], tone: "blue" },
  { title: ["3. Virtual", "waiting room"], tone: "blue" },
  { title: ["4. Encounter"], sub: ["live video visit"], tone: "green" },
];

// Row 2 runs right to left; index = column.
const ROW2: (Step | null)[] = [
  null,
  { title: ["7. Coding and", "billing"], sub: ["revenue cycle"], tone: "purple" },
  { title: ["6. Orders and", "e-prescriptions"], tone: "purple" },
  { title: ["5. Documentation"], sub: ["electronic health record"], tone: "purple" },
];

export function VideoVisitWorkflow() {
  const y0 = 36;
  const h0 = 62;
  const y1 = 142;
  const h = 58;
  const y2 = 246;
  const m1 = y1 + h / 2;
  const m2 = y2 + h / 2;
  return (
    <Frame
      id={ID}
      h={322}
      title="Video visit workflow"
      desc="A typical video visit in seven steps that mirror an in-person visit: scheduling and eligibility check; digital intake and consent; virtual waiting room; the encounter; documentation in the electronic health record; orders and electronic prescriptions; and coding and billing through the revenue cycle. Three steps are distinctive to virtual care: identity and location verification, because location determines which licence and emergency services apply; a technical check; and an escalation path from the encounter when in-person examination is needed."
    >
      <Label x={col(0)} y={y0 + 16} caps lh={14}>{["Distinctive to", "virtual care"]}</Label>
      <Label x={col(0)} y={y0 + 46} muted lh={13}>{["(top row of boxes)"]}</Label>

      <Box x={col(1)} y={y0} w={W} h={h0} title={["Identity and location", "verification"]} sub={["decides which licence and", "emergency services apply"]} tone="amber" titleSize={11.5} subSize={10.5} />
      <Arrow dashed tone="amber" pts={[[mid(1), y0 + h0], [mid(1), y1]]} />
      <Box x={col(2)} y={y0} w={W} h={h0} title="Technical check" sub={["confirms the video", "link works"]} tone="amber" titleSize={11.5} />
      <Arrow dashed tone="amber" pts={[[mid(2), y0 + h0], [mid(2), y1]]} />
      <Label x={mid(2) - 8} y={120} anchor="end">before the encounter</Label>
      <Box x={col(3)} y={y0} w={W} h={h0} title="Escalation path" sub={["to in-person", "examination"]} tone="rose" titleSize={11.5} />
      <Arrow tone="rose" pts={[[mid(3), y1], [mid(3), y0 + h0]]} />
      <Label x={mid(3) - 8} y={114} anchor="end" lh={13}>{["if in-person", "examination is needed"]}</Label>

      {ROW1.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={y1} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} />
          {i < 3 ? <Arrow pts={[[col(i) + W, m1], [col(i + 1), m1]]} /> : null}
        </g>
      ))}

      <Arrow pts={[[mid(3), y1 + h], [mid(3), y2]]} />

      {ROW2.map((s, i) =>
        s ? (
          <g key={s.title[0]}>
            <Box x={col(i)} y={y2} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} />
            {i > 1 ? <Arrow pts={[[col(i), m2], [col(i - 1) + W, m2]]} /> : null}
          </g>
        ) : null,
      )}
      <Label x={col(0)} y={m2 - 13} muted lh={13}>
        {["Numbered steps mirror", "an in-person visit;", "steps 5 to 7 run right", "to left."]}
      </Label>
    </Frame>
  );
}
