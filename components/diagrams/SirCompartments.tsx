import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-sir";
const Arrow = makeArrow(ID);

export function SirCompartments() {
  const y1 = 40;
  const y2 = 168;
  const h = 60;
  const m1 = y1 + h / 2;
  const m2 = y2 + h / 2;
  return (
    <Frame
      id={ID}
      h={400}
      title="SIR and SEIR compartmental models"
      desc="SIR model: susceptible people (S) become infectious (I) at rate beta times S times I divided by N, and infectious people recover (R) at rate gamma times I. SEIR model: susceptible people first enter an exposed, not yet infectious compartment (E) at rate beta S I over N, become infectious at rate sigma times E, and recover at rate gamma times I. Inset equations give the corresponding differential equations."
    >
      <Label x={40} y={20} caps>SIR model</Label>
      <Box x={100} y={y1} w={120} h={h} title="S" sub="Susceptible" tone="blue" titleSize={16} />
      <Arrow pts={[[220, m1], [320, m1]]} />
      <Label x={270} y={m1 - 12} anchor="middle" size={12.5} bold>{"βSI/N"}</Label>
      <Label x={270} y={m1 + 13} anchor="middle" muted>infection</Label>
      <Box x={320} y={y1} w={120} h={h} title="I" sub="Infectious" tone="rose" titleSize={16} />
      <Arrow pts={[[440, m1], [540, m1]]} />
      <Label x={490} y={m1 - 12} anchor="middle" size={12.5} bold>{"γI"}</Label>
      <Label x={490} y={m1 + 13} anchor="middle" muted>recovery</Label>
      <Box x={540} y={y1} w={120} h={h} title="R" sub={["Recovered /", "removed"]} tone="green" titleSize={16} />

      <Label x={40} y={148} caps>SEIR model (adds a latent, exposed compartment)</Label>
      <Box x={40} y={y2} w={110} h={h} title="S" sub="Susceptible" tone="blue" titleSize={16} />
      <Arrow pts={[[150, m2], [230, m2]]} />
      <Label x={190} y={m2 - 12} anchor="middle" size={12.5} bold>{"βSI/N"}</Label>
      <Label x={190} y={m2 + 13} anchor="middle" muted>infection</Label>
      <Box x={230} y={y2} w={110} h={h} title="E" sub={["Exposed", "(not yet infectious)"]} tone="amber" titleSize={16} />
      <Arrow pts={[[340, m2], [420, m2]]} />
      <Label x={380} y={m2 - 12} anchor="middle" size={12.5} bold>{"σE"}</Label>
      <Label x={380} y={m2 + 13} anchor="middle" muted>onset</Label>
      <Box x={420} y={y2} w={110} h={h} title="I" sub="Infectious" tone="rose" titleSize={16} />
      <Arrow pts={[[530, m2], [610, m2]]} />
      <Label x={570} y={m2 - 12} anchor="middle" size={12.5} bold>{"γI"}</Label>
      <Label x={570} y={m2 + 13} anchor="middle" muted>recovery</Label>
      <Box x={610} y={y2} w={110} h={h} title="R" sub={["Recovered /", "removed"]} tone="green" titleSize={16} />

      {/* inset equations */}
      <Box x={40} y={256} w={680} h={128} dashed />
      <Label x={56} y={274} caps>SIR equations</Label>
      <Label x={56} y={294} mono lh={16}>
        {["dS/dt = −βSI/N", "dI/dt = βSI/N − γI", "dR/dt = γI"]}
      </Label>
      <Label x={250} y={274} caps>SEIR equations</Label>
      <Label x={250} y={294} mono lh={16}>
        {["dS/dt = −βSI/N", "dE/dt = βSI/N − σE", "dI/dt = σE − γI", "dR/dt = γI"]}
      </Label>
      <Label x={450} y={274} caps>Symbols</Label>
      <Label x={450} y={294} lh={16}>
        {[
          "N = total population (S + I + R, or S + E + I + R)",
          "β = transmission rate",
          "σ = 1 / mean latent period",
          "γ = 1 / mean infectious period",
          "R₀ = β / γ in these basic models",
        ]}
      </Label>
    </Frame>
  );
}
