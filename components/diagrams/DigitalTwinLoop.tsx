import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-digital-twin-loop";
const Arrow = makeArrow(ID);

const W = 128;
const H = 64;
const col = (i: number) => 172 + i * 144;
const mid = (i: number) => col(i) + W / 2;
const Y1 = 40;
const Y2 = 208;

type Step = { title: string[]; sub: string[]; tone: Tone };

const ROW1: Step[] = [
  { title: ["1. Define question"], sub: ["and context of use"], tone: "purple" },
  { title: ["2. Acquire data"], sub: ["imaging, signals,", "labs, telemetry, logs"], tone: "purple" },
  { title: ["3. Construct model"], sub: ["mesh, compartments,", "agents, process maps"], tone: "purple" },
  { title: ["4. Calibrate"], sub: ["to the individual", "system"], tone: "purple" },
];

// Row 2 runs right to left; index = column.
const ROW2: Step[] = [
  { title: ["8. Update"], sub: ["compare predictions", "with outcomes"], tone: "cyan" },
  { title: ["7. Decide and act"], sub: ["clinician, engineer,", "manager or control"], tone: "amber" },
  { title: ["6. Quantify", "uncertainty"], sub: ["shown with results"], tone: "green" },
  { title: ["5. Simulate"], sub: ["scenarios, e.g. an", "intervention"], tone: "green" },
];

export function DigitalTwinLoop() {
  return (
    <Frame
      id={ID}
      h={312}
      title="Digital twin build-and-update loop"
      desc="Eight steps in a loop. Step 1: define the question and context of use. Step 2: acquire data from the physical system (a patient, device or hospital), such as imaging, signals, laboratory values, telemetry or event logs. Step 3: construct the model. Step 4: calibrate it to the individual system. Step 5: simulate scenarios such as an intervention. Step 6: quantify uncertainty and show it with the results. Step 7: decide and act on the physical system. Step 8: update as new observations arrive from the physical system and compare predictions with outcomes; this data assimilation feeds back into calibration, which is what distinguishes a twin from a one-off simulation."
    >
      <Label x={16} y={Y1 + H / 2 - 7} muted lh={14}>{["A twin is built", "and operated", "in a loop"]}</Label>

      {ROW1.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={Y1} w={W} h={H} title={s.title} sub={s.sub} tone={s.tone} />
          {i < 3 ? <Arrow pts={[[col(i) + W, Y1 + H / 2], [col(i + 1), Y1 + H / 2]]} /> : null}
        </g>
      ))}

      <Arrow pts={[[mid(3), Y1 + H], [mid(3), Y2]]} />

      {ROW2.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={Y2} w={W} h={H} title={s.title} sub={s.sub} tone={s.tone} />
          {i > 0 ? <Arrow pts={[[col(i), Y2 + H / 2], [col(i - 1) + W, Y2 + H / 2]]} /> : null}
        </g>
      ))}

      {/* the physical counterpart */}
      <Box x={col(1)} y={128} w={W} h={52} title="Physical system" sub={["patient, device", "or hospital"]} />
      <Arrow pts={[[mid(1), 128], [mid(1), Y1 + H]]} />
      <Label x={mid(1) + 6} y={116} muted>data</Label>
      <Arrow tone="amber" pts={[[mid(1), Y2], [mid(1), 180]]} />
      <Label x={mid(1) + 6} y={194} muted>action</Label>
      <Arrow tone="cyan" pts={[[col(1), 154], [mid(0), 154], [mid(0), Y2]]} />
      <Label x={mid(0) + 6} y={194} muted>new observations</Label>

      {/* data assimilation back into calibration */}
      <Arrow dashed tone="cyan" pts={[[mid(0), Y2 + H], [mid(0), 296], [746, 296], [746, Y1 + H / 2], [col(3) + W, Y1 + H / 2]]} />
      <Label x={490} y={284} anchor="middle">update the model (data assimilation)</Label>
    </Frame>
  );
}
