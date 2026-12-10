import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-central-dogma";
const Arrow = makeArrow(ID);

const CX = [80, 280, 480, 680];
const MOL_W = 120;
const MOL_Y = 58;
const MOL_H = 56;
const OMICS_W = 140;
const OMICS_Y = 176;
const OMICS_H = 66;

const MOLECULES: { title: string; sub: string[]; tone: Tone }[] = [
  { title: "DNA", sub: ["genes and", "regulatory sequence"], tone: "purple" },
  { title: "RNA", sub: ["mRNA and", "non-coding RNA"], tone: "blue" },
  { title: "Protein", sub: ["enzymes, receptors,", "structural proteins"], tone: "green" },
  { title: "Metabolites", sub: ["sugars, lipids,", "amino acids"], tone: "amber" },
];

const OMICS: { title: string[]; sub: string[] }[] = [
  { title: ["Genomics,", "epigenomics"], sub: ["DNA sequence;", "methylation, chromatin"] },
  { title: ["Transcriptomics"], sub: ["RNA abundance", "(e.g. RNA-seq)"] },
  { title: ["Proteomics"], sub: ["protein levels and", "modifications"] },
  { title: ["Metabolomics"], sub: ["small molecules", "(e.g. MS, NMR)"] },
];

export function CentralDogma() {
  const yMid = MOL_Y + MOL_H / 2;
  return (
    <Frame
      id={ID}
      h={292}
      title="Central dogma and the omics layers"
      desc="DNA is transcribed into RNA, and RNA is translated into protein. Proteins such as enzymes drive metabolism, producing metabolites. Each molecule type is measured by an omics layer: genomics and epigenomics for DNA, transcriptomics for RNA, proteomics for protein, and metabolomics for downstream small molecules. A dashed arrow shows proteins feeding back to regulate gene expression."
    >
      <Label x={20} y={12} caps>Molecules and information flow</Label>

      {/* regulatory feedback */}
      <Arrow dashed pts={[[CX[2], MOL_Y], [CX[2], 42], [CX[0], 42], [CX[0], MOL_Y]]} />
      <Label x={280} y={31} anchor="middle" muted>regulation of gene expression (feedback)</Label>

      {MOLECULES.map((m, i) => (
        <Box key={m.title} x={CX[i] - MOL_W / 2} y={MOL_Y} w={MOL_W} h={MOL_H} title={m.title} sub={m.sub} tone={m.tone} titleSize={13} />
      ))}

      <Arrow pts={[[CX[0] + 60, yMid], [CX[1] - 60, yMid]]} />
      <Label x={180} y={yMid - 11} anchor="middle">transcription</Label>
      <Arrow pts={[[CX[1] + 60, yMid], [CX[2] - 60, yMid]]} />
      <Label x={380} y={yMid - 11} anchor="middle">translation</Label>
      <Arrow dashed pts={[[CX[2] + 60, yMid], [CX[3] - 60, yMid]]} />
      <Label x={580} y={yMid - 11} anchor="middle">metabolism</Label>
      <Label x={580} y={yMid + 12} anchor="middle" muted>(enzymes)</Label>

      {OMICS.map((o, i) => (
        <g key={o.title.join(" ")}>
          <Arrow dashed pts={[[CX[i], OMICS_Y], [CX[i], MOL_Y + MOL_H]]} />
          <Label x={CX[i] + 7} y={146} muted>measured by</Label>
          <Box x={CX[i] - OMICS_W / 2} y={OMICS_Y} w={OMICS_W} h={OMICS_H} title={o.title} sub={o.sub} />
        </g>
      ))}
      <Label x={20} y={256} caps>Omics layer that measures each molecule type</Label>
      <Label x={20} y={276} muted>
        Simplified: RNA can also be reverse-transcribed into DNA, and many RNAs function without being translated.
      </Label>
    </Frame>
  );
}
