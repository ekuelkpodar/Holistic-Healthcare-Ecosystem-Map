import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-test-matrix";
const Arrow = makeArrow(ID);

export function DiagnosticTestMatrix() {
  const c1 = 132;
  const c2 = 282;
  const cw = 146;
  const r1 = 78;
  const r2 = 148;
  const rh = 66;
  return (
    <Frame
      id={ID}
      h={318}
      title="Diagnostic test two-by-two matrix"
      desc="A two-by-two table of index test result against true disease status. Test positive with disease present is a true positive (TP); test positive with disease absent is a false positive (FP); test negative with disease present is a false negative (FN); test negative with disease absent is a true negative (TN). Sensitivity equals TP divided by TP plus FN. Specificity equals TN divided by TN plus FP. Positive predictive value equals TP divided by TP plus FP. Negative predictive value equals TN divided by TN plus FN."
    >
      <Label x={280} y={16} anchor="middle" caps>Reference standard (true disease status)</Label>
      <Label x={71} y={46} anchor="middle" caps lh={14}>{["Index test", "result"]}</Label>

      <Box x={c1} y={30} w={cw} h={42} title="Disease present" />
      <Box x={c2} y={30} w={cw} h={42} title="Disease absent" />
      <Box x={16} y={r1} w={110} h={rh} title="Test positive" />
      <Box x={16} y={r2} w={110} h={rh} title="Test negative" />

      <Box x={c1} y={r1} w={cw} h={rh} title="True positive (TP)" sub="correctly detected" tone="green" />
      <Box x={c2} y={r1} w={cw} h={rh} title="False positive (FP)" sub="type I error" tone="amber" />
      <Box x={c1} y={r2} w={cw} h={rh} title="False negative (FN)" sub="type II error" tone="rose" />
      <Box x={c2} y={r2} w={cw} h={rh} title="True negative (TN)" sub="correctly ruled out" tone="green" />

      {/* row margins: predictive values */}
      <Arrow pts={[[c2 + cw, r1 + rh / 2], [460, r1 + rh / 2]]} />
      <Box x={460} y={r1} w={284} h={rh} title="PPV = TP / (TP + FP)" sub={["positive predictive value: share of", "positive results that have the disease"]} tone="blue" />
      <Arrow pts={[[c2 + cw, r2 + rh / 2], [460, r2 + rh / 2]]} />
      <Box x={460} y={r2} w={284} h={rh} title="NPV = TN / (TN + FN)" sub={["negative predictive value: share of", "negative results that are disease-free"]} tone="blue" />

      {/* column margins: sensitivity and specificity */}
      <Arrow pts={[[c1 + cw / 2, r2 + rh], [c1 + cw / 2, 236]]} />
      <Box x={c1} y={236} w={cw} h={rh} title={["Sensitivity =", "TP / (TP + FN)"]} sub="true positive rate" tone="purple" />
      <Arrow pts={[[c2 + cw / 2, r2 + rh], [c2 + cw / 2, 236]]} />
      <Box x={c2} y={236} w={cw} h={rh} title={["Specificity =", "TN / (TN + FP)"]} sub="true negative rate" tone="purple" />

      <Box
        x={460}
        y={236}
        w={284}
        h={rh}
        dashed
        sub={["Sensitivity and specificity describe the test", "at a given threshold; PPV and NPV also", "depend on how common the disease is."]}
      />
    </Frame>
  );
}
