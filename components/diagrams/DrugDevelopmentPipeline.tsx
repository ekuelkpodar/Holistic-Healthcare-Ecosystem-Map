import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-drug-pipeline";
const Arrow = makeArrow(ID);

const X0 = 30;
const W = 130;
const GAP = 15;
const col = (i: number) => X0 + i * (W + GAP);
const mid = (i: number) => col(i) + W / 2;

type Stage = { title: string[]; purpose: string[]; tone: Tone };

const ROW1: Stage[] = [
  { title: ["Target", "identification"], purpose: ["Find a biological", "target linked to", "the disease"], tone: "purple" },
  { title: ["Target", "validation"], purpose: ["Show that modulating", "the target affects", "disease biology"], tone: "purple" },
  { title: ["Hit / lead", "discovery"], purpose: ["Screen or design", "molecules that act", "on the target"], tone: "purple" },
  { title: ["Lead optimization"], purpose: ["Improve potency,", "selectivity, ADME", "and safety"], tone: "purple" },
  { title: ["Preclinical"], purpose: ["Lab and animal", "studies: toxicology,", "pharmacology"], tone: "cyan" },
];

const ROW2: Stage[] = [
  { title: ["Phase 1"], purpose: ["Safety, tolerability", "and dosing in a", "small group"], tone: "blue" },
  { title: ["Phase 2"], purpose: ["Preliminary efficacy", "and dose selection", "in patients"], tone: "blue" },
  { title: ["Phase 3"], purpose: ["Confirm benefit and", "risk in larger", "controlled trials"], tone: "blue" },
  { title: ["Regulatory review"], purpose: ["Agency evaluates", "quality, safety and", "efficacy evidence"], tone: "amber" },
  { title: ["Post-market", "surveillance"], purpose: ["Safety monitoring,", "Phase 4 studies,", "real-world evidence"], tone: "green" },
];

function Row({ stages, y }: { stages: Stage[]; y: number }) {
  return (
    <g>
      {stages.map((s, i) => (
        <g key={s.title.join(" ")}>
          <Box x={col(i)} y={y} w={W} h={40} title={s.title} tone={s.tone} />
          <Box x={col(i)} y={y + 43} w={W} h={54} sub={s.purpose} />
          {i < stages.length - 1 ? <Arrow pts={[[col(i) + W, y + 20], [col(i + 1), y + 20]]} /> : null}
        </g>
      ))}
    </g>
  );
}

export function DrugDevelopmentPipeline() {
  const y1 = 30;
  const y2 = 180;
  const yFb = 296;
  return (
    <Frame
      id={ID}
      h={324}
      title="Drug development pipeline"
      desc="Ten stages in order: target identification, target validation, hit and lead discovery, lead optimization, preclinical studies, Phase 1, Phase 2 and Phase 3 clinical trials, regulatory review, and post-market surveillance. Under each stage is its typical purpose. A dashed feedback arrow runs from clinical and real-world findings back to discovery."
    >
      <Label x={col(0)} y={18} caps>Discovery</Label>
      <Label x={col(4)} y={18} caps>Preclinical</Label>
      <Row stages={ROW1} y={y1} />

      {/* wrap from preclinical to Phase 1 */}
      <Arrow pts={[[mid(4), y1 + 97], [mid(4), 152], [mid(0), 152], [mid(0), y2]]} />
      <Label x={385} y={142} anchor="middle" muted>
        Authorization to begin human trials (e.g. IND or CTA)
      </Label>

      <Label x={col(0) + 75} y={168} caps>Clinical trials (in people)</Label>
      <Label x={col(3)} y={168} caps>Approval</Label>
      <Label x={col(4)} y={168} caps>Post-approval</Label>
      <Row stages={ROW2} y={y2} />

      {/* feedback to discovery */}
      {[0, 1, 2].map((i) => (
        <Arrow key={i} head={false} dashed pts={[[mid(i), y2 + 97], [mid(i), yFb]]} />
      ))}
      <Arrow dashed pts={[[mid(4), y2 + 97], [mid(4), yFb], [12, yFb], [12, y1 + 20], [col(0), y1 + 20]]} />
      <Label x={col(0)} y={312} muted>
        Feedback (dashed): clinical and real-world findings inform new targets, molecules and trial designs.
      </Label>
    </Frame>
  );
}
