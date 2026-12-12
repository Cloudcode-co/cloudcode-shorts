import { AbsoluteFill, Img } from "remotion";
import { BRAND_SPACE, SAFE } from "../../../kit";
import { C, a, label } from "../palette";
import { Draw, Label, Sheet, enter, useIn } from "../draw";
import { Kicker } from "../head";

// Opening: the question, then the 799$ price lands on a dimension line, and
// the Keystone badge answers it — all building up in one place.
export const Hook: React.FC<{ len: number }> = ({ len }) => {
  const head = useIn(6, 16);
  const price = useIn(34, 16);
  const badge = useIn(48, 14);

  return (
    <AbsoluteFill>
      <Sheet>
        <Kicker delay={6} color={C.line} top={SAFE.top + 150}>
          UNIFI PROTECT · PLAN 01
        </Kicker>
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            top: SAFE.top + BRAND_SPACE + 210,
            ...enter(head, 22),
          }}
        >
          <div
            style={{
              fontFamily: label,
              fontWeight: 700,
              fontSize: 96,
              lineHeight: 1.02,
              color: C.line,
              textWrap: "balance",
            }}
          >
            AI cho camera
            <br />
            <span style={{ color: C.accent }}>không mua hộp?</span>
          </div>
        </div>

        {/* Price on a dimension line. */}
        <Draw
          from={{ x: SAFE.left + 160, y: 880 }}
          to={{ x: SAFE.left + 160, y: 1180 }}
          delay={34}
          color={C.accent}
          tick
        />
        <div
          style={{
            position: "absolute",
            left: SAFE.left + 200,
            top: 930,
            ...enter(price, 20),
          }}
        >
          <div style={{ fontFamily: label, fontWeight: 700, fontSize: 140, lineHeight: 0.95, color: C.amber }}>
            799$
          </div>
          <div style={{ fontFamily: label, fontWeight: 600, fontSize: 42, color: C.faint }}>
            AI Key · theo README
          </div>
        </div>

        <Label at={{ x: SAFE.left + 160, y: 1220 }} delay={54} color={C.faint} size={32} anchor="center">
          giá phần cứng thật
        </Label>

        {/* The answer: Keystone, the open-source stand-in. */}
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            bottom: SAFE.bottom + 60,
            ...enter(badge, 16),
            display: "flex",
            alignItems: "center",
            gap: 20,
            border: `3px solid ${C.line}`,
            padding: "20px 28px",
            width: 420,
            boxSizing: "border-box",
            background: C.deep,
          }}
        >
          <Img src={a("repos/seeARMS.png")} style={{ width: 84, height: 84, borderRadius: 18 }} />
          <div>
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 48, color: C.line }}>Keystone</div>
            <div style={{ fontFamily: label, fontWeight: 400, fontSize: 30, color: C.accent }}>
              thay bằng phần mềm
            </div>
          </div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
