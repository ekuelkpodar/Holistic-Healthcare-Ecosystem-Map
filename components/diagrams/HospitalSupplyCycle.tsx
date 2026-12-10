import { Box, Frame, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-hospital-supply-cycle";
const Arrow = makeArrow(ID);

const X0 = 19;
const W = 130;
const GAP = 18;
const col = (i: number) => X0 + i * (W + GAP);
const mid = (i: number) => col(i) + W / 2;

type Step = { title: string[]; sub: string[]; tone: Tone };

const ROW1: Step[] = [
  { title: ["1. Value analysis"], sub: ["committee approves", "a product"], tone: "blue" },
  { title: ["2. Contract and", "item master"], sub: ["often via a GPO"], tone: "blue" },
  { title: ["3. Requisition"], sub: ["count, bin scan or", "cabinet transaction"], tone: "purple" },
  { title: ["4. Purchase order"], sub: ["issued by the ERP", "via EDI"], tone: "purple" },
  { title: ["5. Pick and ship"], sub: ["distributor sends", "advance ship notice"], tone: "purple" },
];

// Row 2 runs right to left; index = column.
const ROW2: (Step | null)[] = [
  null,
  { title: ["9. Recalls and", "expiries"], sub: ["managed in reverse"], tone: "rose" },
  { title: ["8. Point-of-care", "use"], sub: ["bar-code scan"], tone: "green" },
  { title: ["7. Put-away"], sub: ["stores, pharmacy", "or unit locations"], tone: "green" },
  { title: ["6. Receive and", "three-way match"], sub: ["order, receipt,", "invoice"], tone: "green" },
];

export function HospitalSupplyCycle() {
  const y1 = 40;
  const h = 62;
  const y2 = 150;
  const y3 = 262;
  const h3 = 42;
  const m1 = y1 + h / 2;
  const m2 = y2 + h / 2;
  return (
    <Frame
      id={ID}
      h={322}
      title="Hospital supply cycle"
      desc="Nine steps of a typical hospital supply cycle: a value-analysis committee approves a product; the item is contracted, often via a group purchasing organization, and added to the ERP item master; consumption triggers a requisition by cycle count, bin scan or cabinet transaction; the ERP issues a purchase order by EDI; the distributor picks, ships and sends an advance ship notice; receiving scans the delivery and a three-way match compares order, receipt and invoice; stock is put away to stores, pharmacy or unit locations; use is documented at the point of care by bar-code scan, which feeds the electronic health record and the charge that enters the revenue cycle; and recalls and expiries are managed in reverse. Consumption at the point of care triggers the next requisition."
    >
      <Label x={col(0)} y={22} caps>Approve and contract</Label>
      <Label x={col(2)} y={22} caps>Order and deliver</Label>

      {ROW1.map((s, i) => (
        <g key={s.title[0]}>
          <Box x={col(i)} y={y1} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} />
          {i < 4 ? <Arrow pts={[[col(i) + W, m1], [col(i + 1), m1]]} /> : null}
        </g>
      ))}

      <Arrow pts={[[mid(4), y1 + h], [mid(4), y2]]} />

      {ROW2.map((s, i) =>
        s ? (
          <g key={s.title[0]}>
            <Box x={col(i)} y={y2} w={W} h={h} title={s.title} sub={s.sub} tone={s.tone} titleSize={11.5} />
            {i > 1 ? <Arrow pts={[[col(i), m2], [col(i - 1) + W, m2]]} /> : null}
          </g>
        ) : null,
      )}
      <Label x={col(0)} y={m2 - 13} muted lh={13}>{["Receive, store", "and use: steps", "6 to 9 run right", "to left"]}</Label>

      {/* consumption triggers the next requisition */}
      <Arrow dashed pts={[[mid(2), y2], [mid(2), y1 + h]]} />
      <Label x={mid(2) + 8} y={120} lh={13}>{["consumption triggers", "the next requisition"]}</Label>

      {/* documented use feeds the record and the charge */}
      <Arrow pts={[[mid(2) - 35, y2 + h], [mid(2) - 35, y3]]} />
      <Arrow pts={[[mid(2) + 35, y2 + h], [mid(2) + 35, y3]]} />
      <Label x={mid(2) - 43} y={237} anchor="end">documented use feeds</Label>
      <Box x={241} y={y3} w={120} h={h3} title={["Electronic", "health record"]} plain tone="cyan" />
      <Box x={377} y={y3} w={150} h={h3} title={["Charge entering", "the revenue cycle"]} plain tone="amber" />

      <Label x={548} y={y3 + 8} muted lh={13}>
        {["Shortage management adds a", "clinical loop that agrees", "substitutes and restrictions."]}
      </Label>
    </Frame>
  );
}
