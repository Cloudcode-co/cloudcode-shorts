import { AbsoluteFill, Img } from "remotion";
import { CONTENT_W, SAFE } from "../../../kit";
import { C, a, label } from "../palette";
import { enter, useIn } from "../draw";
import { Headline } from "../head";

// s11: end card. Keystone stays in view with its real avatar and stars; the
// save-for-later and follow line is the sign-off.
export const Outro: React.FC<{ len: number }> = ({ len }) => {
  const card = useIn(12, 18);
  const cta = useIn(30, 16);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, backgroundColor: C.deep, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(${C.gridStrong} 2px, transparent 2px), linear-gradient(90deg, ${C.gridStrong} 2px, transparent 2px)`,
            backgroundSize: "110px 110px",
          }}
        />
        <div style={{ position: "absolute", inset: 34, border: `3px solid ${C.frame}` }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(120% 80% at 50% 30%, rgba(11,33,64,0) 50%, rgba(6,18,36,0.85) 100%)`,
          }}
        />
      </div>

      <Headline delay={0} color={C.line}>
        Lưu lại, thử cuối tuần
      </Headline>

      {/* Repo card with stars, drawn from facts.json. */}
      <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top + 320, width: CONTENT_W, ...enter(card, 22) }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            border: `3px solid ${C.line}`,
            padding: "26px 30px",
            width: 680,
            boxSizing: "border-box",
            background: C.paper,
          }}
        >
          <Img src={a("repos/seeARMS.png")} style={{ width: 108, height: 108, borderRadius: 26 }} />
          <div>
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 54, color: C.line }}>
              seeARMS/keystone
            </div>
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 40, color: C.amber }}>
              1.471 ★ GitHub
            </div>
          </div>
        </div>
      </div>

      {/* Sign-off, above TikTok's caption band. */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: SAFE.right,
          top: SAFE.top + 770,
          ...enter(cta, 18),
          fontFamily: label,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          color: C.line,
          textWrap: "balance",
        }}
      >
        AI cho camera, chạy tại nhà.
        <br />
        <span style={{ color: C.accent }}>Theo dõi kênh nhé.</span>
      </div>

    </AbsoluteFill>
  );
};
