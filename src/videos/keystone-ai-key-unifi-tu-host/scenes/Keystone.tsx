import { AbsoluteFill, Img } from "remotion";
import { CONTENT_W, SAFE } from "../../../kit";
import { C, a, label } from "../palette";
import { Draw, Label, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";

// s2: the reveal. Keystone (the repo, real avatar) stands in for Ubiquiti's two
// hardware boxes, whose prices sit at the end of two dimension lines. The price
// column is kept narrow so the numbers end before TikTok's right-hand buttons,
// and the note sits in its own box below the rows so no leader crosses it.
const LEFT = SAFE.left;
const CW = CONTENT_W;
const ROW_W = 620; // prices end at LEFT + ROW_W, clear of the button rail

const PriceRow: React.FC<{ name: string; price: string; p: number; amber?: boolean }> = ({
  name,
  price,
  p,
  amber = false,
}) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 20, width: ROW_W, ...enter(p, 20) }}>
    <div style={{ width: 250, flex: "0 0 auto" }}>
      <div style={{ fontFamily: label, fontWeight: 700, fontSize: 56, color: C.line }}>{name}</div>
      <div style={{ fontFamily: label, fontWeight: 600, fontSize: 36, color: C.faint }}>phần cứng</div>
    </div>
    <div style={{ flex: 1, borderTop: `3px dashed ${C.accent}`, marginBottom: 18 }} />
    <div style={{ fontFamily: label, fontWeight: 700, fontSize: 76, lineHeight: 1, color: amber ? C.amber : C.line }}>
      {price}
    </div>
  </div>
);

export const Keystone: React.FC<{ len: number }> = ({ len }) => {
  const repo = useIn(10, 18);
  const name = useIn(22, 14);
  const aiKey = useIn(46, 16);
  const aiPort = useIn(60, 16);
  const note = useIn(76, 14);

  return (
    <AbsoluteFill>
      <Sheet>
        <Headline>Keystone: AI Key ảo</Headline>

        {/* Repo card with real avatar. */}
        <div style={{ position: "absolute", left: LEFT, top: SAFE.top + 320, width: CW, ...enter(repo, 24) }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              border: `3px solid ${C.line}`,
              padding: "22px 26px",
              width: 620,
              boxSizing: "border-box",
            }}
          >
            <Img src={a("repos/seeARMS.png")} style={{ width: 96, height: 96, borderRadius: 22 }} />
            <div>
              <div style={{ fontFamily: label, fontWeight: 700, fontSize: 54, color: C.line }}>Keystone</div>
              <div style={{ fontFamily: label, fontWeight: 400, fontSize: 34, color: C.faint }}>
                Apache-2.0 · Python
              </div>
            </div>
          </div>
          <Label at={{ x: LEFT, y: SAFE.top + 320 + 158 }} delay={name} color={C.faint} size={34}>
            seeARMS/keystone · mã nguồn mở
          </Label>
        </div>

        {/* Down arrow: Keystone replaces the hardware. */}
        <Draw from={{ x: LEFT + 18, y: 580 }} to={{ x: LEFT + 18, y: 690 }} delay={34} color={C.line} tick />
        <Label at={{ x: LEFT + 52, y: 620 }} delay={40} color={C.accent} size={36}>
          thay thế
        </Label>

        {/* The two price rows, stacked and narrow. */}
        <div style={{ position: "absolute", left: LEFT, top: 700 }}>
          <PriceRow name="AI Key" price="799$" p={aiKey} amber />
        </div>
        <div style={{ position: "absolute", left: LEFT, top: 880 }}>
          <PriceRow name="AI Port" price="199$" p={aiPort} />
        </div>

        {/* The note in its own box, clear of the leader lines above. */}
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 1080,
            width: CW,
            ...enter(note, 14),
            border: `3px solid ${C.faint}`,
            padding: "28px 32px",
            boxSizing: "border-box",
            background: C.deep,
          }}
        >
          <div style={{ fontFamily: label, fontWeight: 700, fontSize: 34, color: C.amber, marginBottom: 10 }}>
            theo README
          </div>
          <div
            style={{
              fontFamily: label,
              fontWeight: 600,
              fontSize: 42,
              lineHeight: 1.25,
              color: C.line,
              textWrap: "balance",
            }}
          >
            Một dự án phần mềm, giả làm cả hai thiết bị trong UniFi Protect.
          </div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
