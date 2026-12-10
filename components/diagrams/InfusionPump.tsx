import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-infusion-pump";
const Arrow = makeArrow(ID);

export function InfusionPump() {
  const topY = 36;
  const topH = 56;
  const ctlY = 150;
  const ctlH = 44;
  const pathY = 262;
  const pathH = 50;
  const pm = pathY + pathH / 2;
  return (
    <Frame
      id={ID}
      h={346}
      title="Conceptual smart infusion pump"
      desc="Fluid path: a fluid container feeds a motor-driven pumping mechanism, then sensors for occlusion pressure, air-in-line and flow, then the patient line. A controller drives the pumping mechanism and receives feedback from the sensors. The controller is also connected to a drug library with dose-error reduction software that applies soft and hard limits, a user interface, alarms, and, over a network link, the electronic health record and pharmacy system for auto-programming and auto-documentation."
    >
      <Label x={20} y={20} caps>Control and safety software</Label>

      <Box x={20} y={topY} w={180} h={topH} title="Drug library / DERS" sub={["soft limit = warning", "hard limit = cannot override"]} tone="purple" />
      <Box x={220} y={topY} w={140} h={topH} title="User interface" sub={["keypad and display"]} tone="blue" />
      <Box x={380} y={topY} w={130} h={topH} title="Alarms" sub={["audible and visual"]} tone="rose" />
      <Box x={540} y={topY} w={200} h={topH} title="EHR / pharmacy system" sub={["over hospital network link"]} tone="green" />

      <Arrow both tone="purple" pts={[[110, topY + topH], [110, ctlY]]} />
      <Label x={118} y={121}>dose limit check</Label>
      <Arrow both tone="blue" pts={[[290, topY + topH], [290, ctlY]]} />
      <Label x={298} y={121}>program, confirm</Label>
      <Arrow tone="rose" pts={[[445, ctlY], [445, topY + topH]]} />
      <Label x={453} y={121}>alerts</Label>
      <Arrow tone="green" pts={[[560, topY + topH], [560, ctlY]]} />
      <Label x={568} y={115} lh={12}>{["auto-", "programming"]}</Label>
      <Arrow tone="green" pts={[[654, ctlY], [654, topY + topH]]} />
      <Label x={662} y={115} lh={12}>{["auto-", "documentation"]}</Label>

      <Box
        x={20}
        y={ctlY}
        w={720}
        h={ctlH}
        title="Controller (microprocessor + software)"
        sub="checks the programmed dose against library limits; stops delivery and alarms on a fault"
        tone="accent"
      />

      <Arrow tone="accent" pts={[[285, ctlY + ctlH], [285, pathY]]} />
      <Label x={293} y={228}>motor drive commands</Label>
      <Arrow dashed tone="accent" pts={[[505, pathY], [505, ctlY + ctlH]]} />
      <Label x={513} y={228}>feedback: pressure, air, flow</Label>

      <Label x={20} y={248} caps>Fluid path</Label>
      <Box x={20} y={pathY} w={140} h={pathH} title="Fluid container" sub="IV bag or syringe" />
      <Arrow pts={[[160, pm], [200, pm]]} />
      <Box x={200} y={pathY} w={170} h={pathH} title="Pumping mechanism" sub="motor-driven (e.g. peristaltic)" />
      <Arrow pts={[[370, pm], [410, pm]]} />
      <Box x={410} y={pathY} w={190} h={pathH} title="Sensors" sub="occlusion, air-in-line, flow" />
      <Arrow pts={[[600, pm], [640, pm]]} />
      <Box x={640} y={pathY} w={100} h={pathH} title="Patient line" sub="to IV access" />

      <Label x={20} y={332} muted>DERS = dose-error reduction software. Dashed arrow = sensor feedback loop to the controller.</Label>
    </Frame>
  );
}
