import { Box, Frame, Label, STROKE, makeArrow, toneFill, toneStroke, type Tone } from "./parts";

const ID = "dg-network-medicine-pipeline";
const Arrow = makeArrow(ID);

const X0 = 16;
const W = 108;
const GAP = 16;
const col = (i: number) => X0 + i * (W + GAP);
const mid = (i: number) => col(i) + W / 2;

const STEPS: { title: string[]; sub: string[]; tone: Tone }[] = [
  { title: ["1. Assemble", "network"], sub: ["from curated", "databases"], tone: "blue" },
  { title: ["2. Seed"], sub: ["disease-implicated", "genes or targets"], tone: "purple" },
  { title: ["3. Propagate", "or cluster"], sub: ["scores spread", "to neighbours"], tone: "amber" },
  { title: ["4. Test against", "null models"], sub: ["degree-preserving", "randomisation"], tone: "cyan" },
  { title: ["5. Build", "dynamic models"], sub: ["simulate", "perturbations"], tone: "cyan" },
  { title: ["6. Validate", "experimentally"], sub: ["prediction becomes", "mechanism"], tone: "green" },
];

const R = 13;
type Node = { x: number; y: number; mark?: "S" | "C" };
const NODES: Node[] = [
  { x: 110, y: 222, mark: "S" }, // 0
  { x: 170, y: 296, mark: "S" }, // 1
  { x: 224, y: 226, mark: "C" }, // 2
  { x: 290, y: 292 }, // 3
  { x: 330, y: 214 }, // 4
  { x: 384, y: 282 }, // 5
  { x: 62, y: 292 }, // 6
];
const EDGES: [number, number][] = [
  [0, 2],
  [1, 2],
  [0, 1],
  [2, 4],
  [2, 3],
  [1, 3],
  [4, 5],
  [3, 5],
  [0, 6],
];
const markTone = (m?: "S" | "C"): Tone => (m === "S" ? "purple" : m === "C" ? "amber" : "neutral");

export function NetworkMedicinePipeline() {
  const y1 = 40;
  const h = 70;
  const m1 = y1 + h / 2;
  return (
    <Frame
      id={ID}
      h={356}
      title="Network medicine analysis pipeline"
      desc="Six steps: assemble a network from curated databases; seed it with genes or targets implicated in a disease; propagate seed scores to neighbours or cluster the network; test the result against null models built by degree-preserving randomisation; build dynamic models of the prioritised subsystem and simulate perturbations; and validate experimentally, which is the step that turns a prediction into mechanism, then refine and repeat. An inset shows a small network in which two seed nodes, marked S, share a neighbour that is not a seed; that neighbour, marked C, accumulates score and becomes a candidate."
    >
      <Label x={X0} y={22} caps>From network to tested prediction</Label>
      {STEPS.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={y1} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} subSize={10.5} />
          {i < STEPS.length - 1 ? <Arrow pts={[[col(i) + W, m1], [col(i + 1), m1]]} /> : null}
        </g>
      ))}
      <Arrow dashed pts={[[mid(5), y1 + h], [mid(5), 132], [mid(0), 132], [mid(0), y1 + h]]} />
      <Label x={380} y={122} anchor="middle">refine and repeat</Label>

      {/* inset: propagation on a toy network */}
      <Box x={16} y={152} w={728} h={188} dashed />
      <Label x={32} y={170} caps>Step 3 illustrated: network propagation</Label>
      {EDGES.map(([a, b]) => {
        const p = NODES[a];
        const q = NODES[b];
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        const ux = ((q.x - p.x) / d) * R;
        const uy = ((q.y - p.y) / d) * R;
        return <Arrow key={`${a}-${b}`} head={false} pts={[[p.x + ux, p.y + uy], [q.x - ux, q.y - uy]]} />;
      })}
      {NODES.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={R} fill={toneFill(markTone(n.mark))} stroke={toneStroke(markTone(n.mark))} strokeWidth={STROKE} />
          {n.mark ? (
            <Label x={n.x} y={n.y} anchor="middle" size={12} bold>
              {n.mark}
            </Label>
          ) : null}
        </g>
      ))}

      <Label x={440} y={200} lh={17}>
        {[
          "S = seed: entity implicated in the disease",
          "C = candidate: not a seed, but accumulates",
          "score from its seed neighbours",
          "Empty circle = other node in the network",
          "Line = edge (interaction or association)",
        ]}
      </Label>
      <Label x={440} y={298} muted lh={14}>
        {["Candidates are predictions until they are", "confirmed by experiment."]}
      </Label>
    </Frame>
  );
}
