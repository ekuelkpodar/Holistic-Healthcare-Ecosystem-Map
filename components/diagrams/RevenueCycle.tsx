import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-revenue-cycle";
const Arrow = makeArrow(ID);

const X0 = 17;
const W = 106;
const GAP = 18;
const col = (i: number) => X0 + i * (W + GAP);
const mid = (i: number) => col(i) + W / 2;

type Step = { title: string[]; sub?: string[]; tone: Tone };

const ROW1: Step[] = [
  { title: ["1. Scheduling &", "registration"], tone: "blue" },
  { title: ["2. Eligibility"], sub: ["X12 270/271"], tone: "blue" },
  { title: ["3. Prior", "authorization"], sub: ["X12 278"], tone: "blue" },
  { title: ["4. Encounter &", "documentation"], tone: "green" },
  { title: ["5. Coding"], sub: ["ICD-10-CM,", "CPT / HCPCS"], tone: "green" },
  { title: ["6. Claim"], sub: ["X12 837"], tone: "purple" },
];

// Row 2 runs right to left; index = column.
const ROW2: (Step | null)[] = [
  null,
  { title: ["11. Posting &", "reconciliation"], tone: "purple" },
  { title: ["10. Patient", "billing"], sub: ["patient share"], tone: "purple" },
  { title: ["9. Remittance"], sub: ["X12 835"], tone: "purple" },
  { title: ["8. Payer", "adjudication"], sub: ["pay, adjust", "or deny"], tone: "amber" },
  { title: ["7. Clearinghouse"], sub: ["checks, routes", "to payer"], tone: "purple" },
];

export function RevenueCycle() {
  const y1 = 40;
  const h = 62;
  const y2 = 150;
  const y3 = 262;
  const m1 = y1 + h / 2;
  const m2 = y2 + h / 2;
  return (
    <Frame
      id={ID}
      h={346}
      title="US healthcare revenue cycle"
      desc="A loop of eleven steps: scheduling and registration; eligibility check (X12 270/271); prior authorization (X12 278); encounter and documentation; coding with ICD-10-CM and CPT or HCPCS; claim (X12 837); clearinghouse; payer adjudication; remittance (X12 835); patient billing; and posting and reconciliation, after which the cycle repeats. From payer adjudication a branch leads to denial, then appeal or correction and resubmission."
    >
      <Label x={col(0)} y={22} caps>Front end (before service)</Label>
      <Label x={col(3)} y={22} caps>Mid-cycle</Label>
      <Label x={col(5)} y={22} caps>Back end</Label>

      {ROW1.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={y1} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} />
          {i < 5 ? <Arrow pts={[[col(i) + W, m1], [col(i + 1), m1]]} /> : null}
        </g>
      ))}

      <Arrow pts={[[mid(5), y1 + h], [mid(5), y2]]} />

      {ROW2.map((s, i) =>
        s ? (
          <g key={s.title[0]}>
            <Box x={col(i)} y={y2} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} />
            {i > 1 ? <Arrow pts={[[col(i), m2], [col(i - 1) + W, m2]]} /> : null}
          </g>
        ) : null,
      )}

      {/* loop back to the start */}
      <Arrow dashed pts={[[col(1), m2], [mid(0), m2], [mid(0), y1 + h]]} />
      <Label x={col(0)} y={m2 + 16} muted lh={13}>{["cycle repeats at", "the next visit"]}</Label>

      {/* denial branch */}
      <Arrow tone="rose" pts={[[mid(4), y2 + h], [mid(4), y3]]} />
      <Label x={mid(4) - 8} y={238} anchor="end">if denied</Label>
      <Box x={col(4)} y={y3} w={W} h={56} title="Denial" sub={["reason codes", "returned"]} tone="rose" titleSize={11.5} />
      <Arrow tone="rose" pts={[[col(4) + W, y3 + 28], [col(5), y3 + 28]]} />
      <Box x={col(5)} y={y3} w={W} h={56} title={["Appeal, or", "correct and", "resubmit"]} tone="rose" titleSize={11.5} />
      <Arrow dashed tone="rose" pts={[[mid(5), y3], [mid(5), y2 + h]]} />
      <Label x={mid(5) + 8} y={238}>resubmit</Label>

      <Label x={col(0)} y={282} muted lh={14}>
        {[
          "X12 numbers are the HIPAA standard electronic transactions",
          "used at that step. Rose boxes show the denial branch;",
          "dashed arrows show rework and the repeating cycle.",
        ]}
      </Label>
    </Frame>
  );
}
