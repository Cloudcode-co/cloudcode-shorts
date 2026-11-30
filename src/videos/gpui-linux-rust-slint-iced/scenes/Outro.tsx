import { AbsoluteFill, Img, Sequence, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, Voice, display, hit, sans, sectionAt } from "../../../kit";
import { Backdrop, useAt } from "../bits";
import { C, a } from "../theme";
import { LEN, MAP, SHOT } from "../timing";

const PROJECTS = [
  { name: "GPUI", avatar: "repos/zed-industries.png" },
  { name: "Slint", avatar: "repos/slint-ui.png" },
  { name: "Iced", avatar: "repos/iced-rs.png" },
];

const S10: React.FC = () => {
  const title = useAt(4, 18);
  const sub = useAt(58, 14);
  const logos = useAt(120, 16);
  const question = useAt(330, 16);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SAFE.left, top: 470, width: CONTENT_W }}>
        <div
          style={{
            width: 128,
            height: 9,
            backgroundColor: C.red,
            marginBottom: 22,
            transform: `scaleX(${title})`,
            transformOrigin: "0% 50%",
          }}
        />
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: 78,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: C.white,
            textWrap: "balance",
            textShadow: "0 4px 24px rgba(0,0,0,0.8)",
            opacity: title,
            transform: `translateY(${(1 - title) * 26}px)`,
          }}
        >
          Lưu lại và trải nghiệm
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.3,
            color: "#E4ECF8",
            textShadow: "0 2px 12px rgba(0,0,0,0.9)",
            opacity: sub,
            transform: `translateY(${(1 - sub) * 16}px)`,
          }}
        >
          Viết app Rust trên Linux
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 800,
          width: CONTENT_W - 24,
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid rgba(245,248,253,0.28)",
          paddingTop: 30,
          opacity: logos,
          transform: `translateY(${(1 - logos) * 18}px)`,
        }}
      >
        {PROJECTS.map((p) => (
          <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Img
              src={a(p.avatar)}
              style={{ width: 76, height: 76, objectFit: "cover", border: "2px solid rgba(245,248,253,0.5)" }}
            />
            <span
              style={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: 34,
                color: C.white,
                textShadow: "0 2px 10px rgba(0,0,0,0.9)",
              }}
            >
              {p.name}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 1030,
          width: CONTENT_W,
          borderLeft: `7px solid ${C.red}`,
          paddingLeft: 22,
          opacity: question,
          transform: `translateY(${(1 - question) * 18}px)`,
        }}
      >
        <div
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 39,
            lineHeight: 1.32,
            color: C.white,
            textShadow: "0 3px 16px rgba(0,0,0,0.9)",
          }}
        >
          Liệu GPUI có đủ sức hạ Slint và Iced trên máy của anh em?
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ShotOutro: React.FC = () => {
  const f = useCurrentFrame();
  const g = SHOT.outro.start + f;
  const sec = sectionAt(MAP, g);
  const pump = sec.energy > 0.5 ? 0.012 * hit(MAP.downbeats, g, 12) : 0;
  return (
    <AbsoluteFill>
      <Backdrop
        src="images/source-code-on-computer-screen-pixabay-1568556.jpg"
        image
        open={SHOT.outro.start}
        len={SHOT.outro.len}
        dim={0.64}
        pos="50% 62%"
        pump={pump}
      />
      <Sequence from={0} durationInFrames={LEN[9]} name="s10">
        <S10 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s10" />
      </Sequence>
    </AbsoluteFill>
  );
};
