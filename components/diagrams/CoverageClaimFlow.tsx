import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-coverage-claim-flow";
const Arrow = makeArrow(ID);

const W = 94;
const col = (i: number) => 112 + i * 106;
const mid = (i: number) => col(i) + W / 2;

// Lane geometry: member (top), health plan (middle), provider (bottom).
const MY = 40;
const MH = 52;
const PY = 132;
const VY = 232;
const H = 56;

export function CoverageClaimFlow() {
  return (
    <Frame
      id={ID}
      h={304}
      title="Coverage, authorization and claim flow between member, health plan and provider"
      desc="Three lanes: member and sponsor, health plan, and provider. Step 1: the member enrolls and the sponsor sends an enrollment file. Step 2: the health plan loads the enrollment. Step 3: the plan issues an ID card, which the member receives. The member then seeks care. Step 4: the provider checks eligibility and the plan returns an eligibility response. Step 5: the provider requests authorization and the plan returns an authorization decision. Step 6: the provider delivers care and submits a claim. Step 7: the plan adjudicates the claim against benefits and contract. Step 8: the plan pays the provider and, step 9, sends the member an explanation of benefits."
    >
      <Label x={16} y={MY + MH / 2 - 7} caps>{["Member and", "sponsor"]}</Label>
      <Label x={16} y={PY + H / 2} caps>Health plan</Label>
      <Label x={16} y={VY + H / 2} caps>Provider</Label>

      {/* member lane */}
      <Box x={col(0)} y={MY} w={W} h={MH} title={["1. Member", "enrolls"]} tone="blue" />
      <Box x={col(1)} y={MY} w={W} h={MH} title={["3. Receives", "ID card"]} tone="blue" />
      <Box x={col(5)} y={MY} w={W} h={MH} title="9. Receives" sub={["explanation", "of benefits"]} tone="blue" />

      {/* health plan lane */}
      <Box x={col(0)} y={PY} w={W} h={H} title="2. Enrollment" sub="file loaded" tone="amber" />
      <Box x={col(1)} y={PY} w={W} h={H} title={["Issues", "ID card"]} tone="amber" />
      <Box x={col(2)} y={PY} w={W} h={H} title={["Eligibility", "response"]} tone="amber" />
      <Box x={col(3)} y={PY} w={W} h={H} title={["Authorization", "decision"]} tone="amber" />
      <Box x={col(4)} y={PY} w={W} h={H} title={["7. Claim", "adjudication"]} tone="amber" />
      <Box x={col(5)} y={PY} w={W} h={H} title="8. Payment" sub="and explanation" tone="amber" />

      {/* provider lane; the first box extends left to meet the member's arrow */}
      <Box x={col(2) - 40} y={VY} w={W + 40} h={H} title={["4. Checks", "eligibility"]} tone="green" />
      <Box x={col(3)} y={VY} w={W} h={H} title={["5. Requests", "authorization"]} tone="green" />
      <Box x={col(4)} y={VY} w={W} h={H} title={["6. Delivers", "care"]} sub="submits claim" tone="green" />
      <Box x={col(5)} y={VY} w={W} h={H} title={["Receives", "payment"]} tone="green" />

      {/* enrollment */}
      <Arrow pts={[[mid(0), MY + MH], [mid(0), PY]]} />
      <Label x={mid(0) + 6} y={112} muted>enrollment file</Label>
      <Arrow pts={[[col(0) + W, PY + H / 2], [col(1), PY + H / 2]]} />
      <Arrow pts={[[mid(1), PY], [mid(1), MY + MH]]} />

      {/* member goes to the provider */}
      <Arrow tone="blue" pts={[[col(1) + W, MY + MH / 2], [col(2) - 6, MY + MH / 2], [col(2) - 6, VY]]} />
      <Label x={col(2) - 14} y={210} anchor="end">seeks care</Label>

      {/* point of care */}
      <Arrow both pts={[[mid(2), VY], [mid(2), PY + H]]} />
      <Arrow tone="green" pts={[[col(2) + W, VY + H / 2], [col(3), VY + H / 2]]} />
      <Arrow both pts={[[mid(3), VY], [mid(3), PY + H]]} />
      <Arrow tone="green" pts={[[col(3) + W, VY + H / 2], [col(4), VY + H / 2]]} />

      {/* claim, payment, explanation */}
      <Arrow pts={[[mid(4), VY], [mid(4), PY + H]]} />
      <Label x={mid(4) + 6} y={210} muted>claim</Label>
      <Arrow pts={[[col(4) + W, PY + H / 2], [col(5), PY + H / 2]]} />
      <Arrow pts={[[mid(5), PY], [mid(5), MY + MH]]} />
      <Arrow pts={[[mid(5), PY + H], [mid(5), VY]]} />
      <Label x={mid(5) - 6} y={210} anchor="end" muted>payment</Label>
    </Frame>
  );
}
