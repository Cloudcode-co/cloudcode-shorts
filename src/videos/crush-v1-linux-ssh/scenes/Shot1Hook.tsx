import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { siGo } from "simple-icons";
import { BRAND_SPACE, videoAsset } from "../../../kit";
import {
  ConfettiBurst,
  QuestionPanel,
  QuizButton,
  QuizSafeArea,
  StageFlash,
  StudioBackdrop,
} from "../QuizStage";
import {
  EASE_OUT,
  MAP,
  PALETTE,
  prog,
  quizDisplay,
  quizSans,
  SCENES,
  SHOT_STARTS,
  SLUG,
  snapLocal,
} from "../theme";

const S2_AT = SCENES.s2.start - SHOT_STARTS.shot1; // 292
// Voice pivot in s2: "Còn Crush v1.0 viết bằng Go lại tách phần lõi ra chạy nền."
export const SHOT1_REVEAL_AT = snapLocal(
  MAP.downbeats,
  SHOT_STARTS.shot1,
  S2_AT + 245,
  S2_AT + 195,
  S2_AT + 310,
);

export const Shot1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Staggered entrances tightened to ~50-80ms (3-5 frames) so full stage is rich by 1.0s
  const heroP = prog(frame, 10, 14);
  const heroY = (1 - heroP) * 16;
  const heroScale = 0.96 + heroP * 0.04;

  // Gentle star float during low-energy intro section
  const starFloat = Math.sin(frame * 0.05) * 4;

  // Answer button states build in place from s1 -> s2
  const inS2 = frame >= S2_AT + 12;
  const revealed = frame >= SHOT1_REVEAL_AT;

  const stateA = revealed ? "wrong" : inS2 ? "focus" : "idle";
  const stateB = revealed ? "correct" : "idle";

  const summaryP = prog(frame, SHOT1_REVEAL_AT + 6, 14);
  const summaryY = (1 - summaryP) * 12;

  const underlineW = interpolate(frame, [20, 42], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill>
      <StudioBackdrop shotStart={SHOT_STARTS.shot1} accentTint={PALETTE.charmViolet} />

      {/* Confetti renders behind foreground panels so it never obscures text */}
      <ConfettiBurst triggerAt={SHOT1_REVEAL_AT} originX={540} originY={960} count={40} />

      <QuizSafeArea topOffset={BRAND_SPACE} style={{ justifyContent: "space-between", gap: 20 }}>
        {/* Top Glowing TV Quiz Question Panel — balanced 2-line break, zero split words */}
        <QuestionPanel enterAt={0} accent={revealed ? PALETTE.green : PALETTE.gold}>
          <div
            style={{
              fontFamily: quizDisplay,
              fontWeight: 800,
              fontSize: 52,
              lineHeight: 1.16,
              color: PALETTE.ink,
              textWrap: "balance",
            }}
          >
            Mở nhiều cửa sổ SSH
            <br />
            mà chỉ chạy{" "}
            <span style={{ color: PALETTE.gold, display: "inline-block", position: "relative" }}>
              một lần LSP?
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  height: 6,
                  width: `${underlineW}%`,
                  borderRadius: 4,
                  backgroundColor: PALETTE.gold,
                }}
              />
            </span>
          </div>
        </QuestionPanel>

        {/* Subject Contestant Spotlight: Crush v1.0 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "22px 26px",
            borderRadius: 28,
            background: `linear-gradient(135deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
            border: `3px solid ${PALETTE.charmVioletBright}`,
            boxShadow: "0 10px 0 rgba(8, 4, 24, 0.65)",
            opacity: heroP,
            transform: `translateY(${heroY}px) scale(${heroScale})`,
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 22,
              overflow: "hidden",
              flexShrink: 0,
              border: "2px solid rgba(255, 255, 255, 0.16)",
              transform: `translateY(${starFloat}px)`,
            }}
          >
            <Img
              src={videoAsset(SLUG, "repos/charmbracelet.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 48,
                  lineHeight: 1.05,
                  color: PALETTE.lime,
                }}
              >
                Crush v1.0
              </span>
              <svg width="54" height="54" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path d={siGo.path} fill={`#${siGo.hex}`} />
              </svg>
            </div>

            <div
              style={{
                marginTop: 6,
                fontFamily: quizSans,
                fontWeight: 800,
                fontSize: 34,
                lineHeight: 1.25,
                color: PALETTE.inkSoft,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              29.7K sao · 2026-12-10
            </div>
            <div
              style={{
                marginTop: 2,
                fontFamily: quizSans,
                fontWeight: 700,
                fontSize: 34,
                lineHeight: 1.22,
                color: PALETTE.gold,
              }}
            >
              Viết bằng Go · FSL-1.1-MIT
            </div>
          </div>
        </div>

        {/* Stacked Chunky A / B Quiz Answer Buttons (pop in early so frame 60 is full) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <QuizButton
            letter="A"
            label="Chế độ thường"
            sublabel="Mỗi cửa sổ tự mở riêng"
            state={stateA}
            enterAt={20}
            revealAt={SHOT1_REVEAL_AT}
          />
          <QuizButton
            letter="B"
            label="Client / Server"
            sublabel="Tách phần lõi chạy nền"
            state={stateB}
            enterAt={28}
            revealAt={SHOT1_REVEAL_AT}
          />
        </div>

        {/* Bottom Studio Verdict Strip */}
        <div
          style={{
            minHeight: 110,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "18px 24px",
            borderRadius: 24,
            background: revealed
              ? `linear-gradient(90deg, ${PALETTE.greenBg}, #134E36)`
              : PALETTE.panelDark,
            border: `3px solid ${revealed ? PALETTE.green : PALETTE.panelHi}`,
            opacity: revealed ? summaryP : prog(frame, 36, 14),
            transform: `translateY(${revealed ? summaryY : 0}px)`,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: quizDisplay,
              fontWeight: 800,
              fontSize: 38,
              lineHeight: 1.2,
              color: revealed ? PALETTE.lime : PALETTE.inkSoft,
              textWrap: "balance",
            }}
          >
            {revealed
              ? "Đáp án B: Lõi Go chạy nền dùng chung"
              : "Chọn cách chạy cho nhiều cửa sổ SSH"}
          </span>
        </div>
      </QuizSafeArea>

      <StageFlash triggerAt={SHOT1_REVEAL_AT} color={PALETTE.green} peak={0.24} dur={14} />
    </AbsoluteFill>
  );
};
