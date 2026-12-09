import { Box, Frame, Group, Label, makeArrow } from "./parts";

const ID = "dg-cgm-loop";
const Arrow = makeArrow(ID);

export function CgmLoop() {
  const y = 56;
  const h = 56;
  const m = y + h / 2; // 84
  const y2 = 196;
  const m2 = y2 + h / 2; // 224
  return (
    <Frame
      id={ID}
      h={312}
      title="Continuous glucose monitoring and automated insulin delivery loop"
      desc="A glucose sensor measures glucose in interstitial fluid, which lags behind blood glucose. A transmitter sends readings to a smartphone or receiver, which shares them with a cloud platform and clinician dashboard. In the optional automated insulin delivery branch, a control algorithm uses the readings to command an insulin pump; insulin enters the body and lowers glucose, which the sensor measures again, closing the feedback loop."
    >
      <Label x={16} y={16} caps>Monitoring path</Label>
      <Label x={146} y={34} muted>Sensor lag: interstitial glucose trails blood glucose by several minutes</Label>
      <Arrow head={false} dashed pts={[[146, 42], [146, m - 6]]} />

      <Box x={16} y={y} w={110} h={196} title="Body" sub={["blood glucose", "↕ exchanges ↕", "interstitial", "fluid glucose"]} tone="rose" />

      <Arrow pts={[[126, m], [166, m]]} />
      <Box x={166} y={y} w={130} h={h} title="Glucose sensor" sub={["measures interstitial", "fluid glucose"]} tone="cyan" />
      <Arrow pts={[[296, m], [326, m]]} />
      <Box x={326} y={y} w={110} h={h} title="Transmitter" sub={["short-range radio"]} tone="cyan" />
      <Arrow pts={[[436, m], [466, m]]} />
      <Box x={466} y={y} w={130} h={h} title={["Smartphone /", "receiver"]} sub={["readings, trends, alerts"]} tone="blue" />
      <Arrow pts={[[596, m], [626, m]]} />
      <Box x={626} y={y} w={118} h={h} title="Cloud platform" sub={["clinician dashboard,", "data sharing"]} tone="purple" />

      {/* automated insulin delivery branch */}
      <Group x={170} y={150} w={450} h={116} label="Optional: automated insulin delivery (closed loop)" tone="amber" />
      <Arrow pts={[[560, y + h], [560, y2]]} />
      <Label x={568} y={131}>glucose readings</Label>
      <Box x={420} y={y2} w={180} h={h} title="Control algorithm" sub={["predicts glucose and", "adjusts insulin dose"]} tone="amber" />
      <Arrow pts={[[420, m2], [320, m2]]} />
      <Label x={370} y={m2 - 11} anchor="middle">dose commands</Label>
      <Box x={190} y={y2} w={130} h={h} title="Insulin pump" sub={["subcutaneous infusion"]} tone="amber" />
      <Arrow pts={[[190, m2], [126, m2]]} />
      <Label x={148} y={m2 - 11} anchor="middle">insulin</Label>

      <Label x={16} y={282} muted lh={14}>
        {[
          "Closed feedback loop: glucose → sensor → algorithm → pump → insulin lowers glucose → sensor.",
          "The algorithm may run in the pump, a phone app or a dedicated controller.",
        ]}
      </Label>
    </Frame>
  );
}
