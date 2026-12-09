import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-patient-monitor";
const Arrow = makeArrow(ID);

const SENSORS = ["ECG electrodes", "SpO₂ probe", "NIBP cuff", "Temperature probe", "Respiration sensing"];

export function PatientMonitor() {
  const sy = (i: number) => 40 + i * 38;
  const chainY = 103;
  const chainH = 56;
  const cm = chainY + chainH / 2; // 131
  const r2 = 262;
  const r2m = r2 + 28;
  const r3 = 366;
  return (
    <Frame
      id={ID}
      h={426}
      title="Patient monitor signal chain"
      desc="Sensors applied to the patient (ECG electrodes, SpO2 probe, non-invasive blood pressure cuff, temperature probe and respiration sensing) feed an analog front end for signal conditioning, then analog-to-digital conversion, then digital signal processing with filtering and feature extraction. Parameter computation produces values such as heart rate and oxygen saturation, alarm logic applies thresholds and delays, and results appear on the bedside display. The monitor is networked to a central station and the electronic health record."
    >
      <Label x={16} y={24} caps>Sensors (on the patient)</Label>
      {SENSORS.map((s, i) => (
        <g key={s}>
          <Box x={16} y={sy(i)} w={150} h={30} title={s} plain tone="rose" />
          <Arrow head={false} pts={[[166, sy(i) + 15], [182, sy(i) + 15]]} />
        </g>
      ))}
      <Arrow head={false} pts={[[182, sy(0) + 15], [182, sy(4) + 15]]} />
      <Arrow pts={[[182, cm], [200, cm]]} />

      <Label x={200} y={90} caps>Signal chain</Label>
      <Box x={200} y={chainY} w={140} h={chainH} title="Analog front end" sub={["amplify, isolate,", "analog filtering"]} tone="blue" />
      <Arrow pts={[[340, cm], [365, cm]]} />
      <Box x={365} y={chainY} w={110} h={chainH} title="A/D conversion" sub={["sampling,", "quantization"]} tone="blue" />
      <Arrow pts={[[475, cm], [500, cm]]} />
      <Box x={500} y={chainY} w={240} h={chainH} title="Digital signal processing" sub={["filtering, artifact rejection,", "feature extraction (e.g. QRS detection)"]} tone="blue" />

      <Arrow pts={[[640, chainY + chainH], [640, r2]]} />

      <Label x={60} y={248} caps>Output and alarms</Label>
      <Box x={540} y={r2} w={200} h={56} title="Parameter computation" sub={["heart rate, SpO₂, blood pressure,", "respiratory rate, temperature"]} tone="purple" />
      <Arrow pts={[[540, r2m], [500, r2m]]} />
      <Box x={300} y={r2} w={200} h={56} title="Alarm logic" sub={["thresholds, delays, priorities"]} tone="amber" />
      <Arrow pts={[[300, r2m], [260, r2m]]} />
      <Box x={60} y={r2} w={200} h={56} title="Bedside display" sub={["waveforms, numerics,", "audible and visual alarms"]} tone="green" />

      <Arrow dashed both pts={[[160, r2 + 56], [160, r3]]} />
      <Label x={168} y={343} muted>hospital network</Label>
      <Box x={60} y={r3} w={200} h={44} title="Central monitoring station" sub="remote surveillance" />
      <Arrow dashed pts={[[260, r3 + 22], [300, r3 + 22]]} />
      <Box x={300} y={r3} w={200} h={44} title="EHR" sub="via integration gateway" />
      <Label x={520} y={r3 + 15} muted lh={14}>{["Dashed arrows = network", "connections."]}</Label>
    </Frame>
  );
}
