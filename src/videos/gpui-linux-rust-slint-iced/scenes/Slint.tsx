import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, Voice, display, hit, mono, sans, sectionAt } from "../../../kit";
import { Backdrop, LowerThird, StoryCard, useAt } from "../bits";
import { C } from "../theme";
import { LEN, MAP, SHOT, beatIn } from "../timing";

const S7: React.FC = () => {
  const apiAt = beatIn("s7", 0.28);
  const fileAt = beatIn("s7", 0.5);
  const scaleAt = beatIn("s7", 0.68);
  const api = useAt(apiAt, 14);
  const file = useAt(fileAt, 14);
  const scale = useAt(scaleAt, 16);
  const mcu = useAt(scaleAt + 16, 12);
  const tick = {
    width: 2,
    height: 18,
    backgroundColor: C.red,
    opacity: scale,
  } as const;
  return (
    <AbsoluteFill>
      <StoryCard
        at={8}
        avatar="repos/slint-ui.png"
        name="Slint"
        meta="GUI khai báo"
        stars={24770}
      />
      <div style={{ position: "absolute", left: SAFE.left, top: 650, width: CONTENT_W }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 16,
            opacity: api,
            transform: `translateY(${(1 - api) * 18}px)`,
          }}
        >
          <span
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: 146,
              lineHeight: 0.85,
              letterSpacing: "-0.04em",
              color: C.red,
              fontVariantNumeric: "tabular-nums",
              textShadow: "0 4px 24px rgba(0,0,0,0.8)",
            }}
          >
            1.x
          </span>
          <span
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 38,
              color: C.white,
              marginBottom: 16,
              textShadow: "0 2px 12px rgba(0,0,0,0.9)",
            }}
          >
            API ổn định
          </span>
        </div>

        <div
          style={{
            marginTop: 26,
            opacity: file,
            transform: `translateX(${(1 - file) * -22}px)`,
            display: "flex",
            alignItems: "baseline",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 62,
              color: C.white,
              textShadow: "0 4px 20px rgba(0,0,0,0.85)",
            }}
          >
            .slint
          </span>
          <span
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 34,
              color: C.steel,
              textShadow: "0 2px 10px rgba(0,0,0,0.9)",
            }}
          >
            file thiết kế riêng
          </span>
        </div>
      </div>

      <div style={{ position: "absolute", left: SAFE.left, top: 886, width: CONTENT_W }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 36,
            color: C.white,
            opacity: scale,
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          <span>Desktop</span>
          <span>Mobile</span>
          <span>Vi điều khiển</span>
        </div>
        <div style={{ position: "relative", height: 40, marginTop: 12 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 8,
              height: 3,
              backgroundColor: "rgba(245,248,253,0.7)",
              transform: `scaleX(${scale})`,
              transformOrigin: "0% 50%",
            }}
          />
          <div style={{ position: "absolute", left: 0, top: 0 }}>
            <span style={tick} />
          </div>
          <div style={{ position: "absolute", left: "50%", top: 0 }}>
            <span style={tick} />
          </div>
          <div style={{ position: "absolute", right: 0, top: 0 }}>
            <span style={tick} />
          </div>
        </div>
        <div
          style={{
            marginTop: 10,
            textAlign: "right",
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            color: C.steel,
            opacity: mcu,
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          STM32 · ESP32 · RP2040
        </div>
      </div>

      <LowerThird
        kicker="Slint"
        headline="Lựa chọn ổn định với Slint"
        len={LEN[6]}
        lines={[
          { text: "Cam kết API ổn định bản 1.x", at: beatIn("s7", 0.3) },
          { text: "File thiết kế .slint riêng biệt", at: beatIn("s7", 0.54) },
          { text: "Hỗ trợ cả vi điều khiển nhúng", at: beatIn("s7", 0.74) },
        ]}
      />
    </AbsoluteFill>
  );
};

export const ShotSlint: React.FC = () => {
  const f = useCurrentFrame();
  const g = SHOT.slint.start + f;
  const sec = sectionAt(MAP, g);
  const pump = sec.energy > 0.5 ? 0.016 * hit(MAP.downbeats, g, 12) : 0;
  return (
    <AbsoluteFill>
      <Backdrop
        src="footage/circuit-board-electronics-close-up-pixabay-267058.mp4"
        open={SHOT.slint.start}
        len={SHOT.slint.len}
        dim={0.62}
        pump={pump}
      />
      <Sequence from={0} durationInFrames={LEN[6]} name="s7">
        <S7 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s7" />
      </Sequence>
    </AbsoluteFill>
  );
};
