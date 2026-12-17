import { AbsoluteFill, Img, interpolate, Loop, OffthreadVideo, useCurrentFrame } from "remotion";
import { videoAsset } from "../../../kit";
import {
  ConfettiBurst,
  CountdownRing,
  QuestionPanel,
  QuizSafeArea,
  StageFlash,
  StudioBackdrop,
} from "../QuizStage";
import {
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

export const SHOT5_DROP_CARD_AT = snapLocal(MAP.downbeats, SHOT_STARTS.shot5, 205, 175, 240);
export const SHOT5_S11_AT = SCENES.s11.start - SHOT_STARTS.shot5; // 440
export const SHOT5_FINALE_BEAT = snapLocal(
  MAP.downbeats,
  SHOT_STARTS.shot5,
  SHOT5_S11_AT + 48,
  SHOT5_S11_AT + 20,
  SHOT5_S11_AT + 90,
);

export const Shot5Outro: React.FC = () => {
  const frame = useCurrentFrame();

  // Clean sequential handoff: s10 exits during its trailing breath right before s11 starts,
  // avoiding any bleed into s11 and matching EASE_OUT entrance timing.
  const s10Out = 1 - prog(frame, SHOT5_S11_AT - 10, 10);
  const s11In = prog(frame, SHOT5_S11_AT, 14);

  // Timer 1 (1 minute shutdown)
  const minProg = interpolate(frame, [20, SHOT5_S11_AT - 20], [1, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const minPulse = frame % 30 < 10 ? Math.pow(1 - (frame % 30) / 10, 2) : 0;

  // Timer 2 (10 second disconnect grace)
  const card2P = prog(frame, SHOT5_DROP_CARD_AT, 14);
  const secElapsed = Math.max(0, frame - SHOT5_DROP_CARD_AT);
  const secSpan = Math.max(1, SHOT5_S11_AT - SHOT5_DROP_CARD_AT - 18);
  const secProg =
    frame < SHOT5_DROP_CARD_AT ? 1 : Math.max(0.06, 1 - secElapsed / secSpan);
  const secNumber =
    frame < SHOT5_DROP_CARD_AT
      ? "10"
      : String(Math.max(1, Math.ceil(10 * secProg)));
  const secPulse =
    frame >= SHOT5_DROP_CARD_AT && secElapsed % 24 < 10
      ? Math.pow(1 - (secElapsed % 24) / 10, 2)
      : 0;

  // Calm drift in quiet s11 outro (low energy = zero pump)
  const finaleFloat = Math.sin(frame * 0.045) * 4;

  return (
    <AbsoluteFill>
      <StudioBackdrop
        shotStart={SHOT_STARTS.shot5}
        accentTint={frame >= SHOT5_S11_AT ? PALETTE.charmViolet : PALETTE.gold}
      />

      {/* Confetti renders behind QuizSafeArea so it frames the finale card without covering text */}
      <ConfettiBurst triggerAt={SHOT5_FINALE_BEAT} originX={540} originY={820} count={44} />

      {/* PHASE 1 (s10): TV Quiz Bonus Countdown Round — 1 Minute & 10 Second Timers */}
      {s10Out > 0.01 && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 24,
            opacity: s10Out,
            transform: `translateY(${-(1 - s10Out) * 20}px)`,
          }}
        >
          <QuestionPanel enterAt={0} accent={PALETTE.gold}>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 52,
                lineHeight: 1.14,
                color: PALETTE.ink,
                textWrap: "balance",
              }}
            >
              Lưu ý thời gian khi dùng SSH
            </div>
          </QuestionPanel>

          {/* Timer Card 1: 1 Minute Idle Shutdown */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "24px 26px",
              borderRadius: 32,
              background: `linear-gradient(135deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
              border: `4px solid ${PALETTE.gold}`,
              boxShadow: `0 12px 0 ${PALETTE.goldDeep}`,
              opacity: prog(frame, 10, 14),
              transform: `scale(${0.96 + prog(frame, 10, 14) * 0.04})`,
            }}
          >
            <CountdownRing
              size={232}
              progress={minProg}
              valueText="1"
              unitText="phút"
              ringColor={PALETTE.gold}
              tickPulse={minPulse}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 44,
                  lineHeight: 1.16,
                  color: PALETTE.gold,
                  textWrap: "balance",
                }}
              >
                Đóng hết cửa sổ
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: quizSans,
                  fontWeight: 800,
                  fontSize: 36,
                  lineHeight: 1.25,
                  color: PALETTE.ink,
                  textWrap: "balance",
                }}
              >
                Server tự tắt sau 1 phút
              </div>
            </div>
          </div>

          {/* Timer Card 2: 10 Second Disconnect Grace */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "24px 26px",
              borderRadius: 32,
              background: "linear-gradient(135deg, #471636 0%, #240D29 100%)",
              border: `4px solid ${PALETTE.wrongRed}`,
              boxShadow: "0 12px 0 #731835",
              opacity: card2P,
              transform: `translateY(${(1 - card2P) * 20}px) scale(${0.96 + card2P * 0.04})`,
            }}
          >
            <CountdownRing
              size={232}
              progress={secProg}
              valueText={secNumber}
              unitText="giây"
              ringColor={PALETTE.wrongRed}
              tickPulse={secPulse}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 44,
                  lineHeight: 1.16,
                  color: PALETTE.wrongRed,
                  textWrap: "balance",
                }}
              >
                Rớt mạng đột ngột
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: quizSans,
                  fontWeight: 800,
                  fontSize: 36,
                  lineHeight: 1.25,
                  color: PALETTE.ink,
                  textWrap: "balance",
                }}
              >
                Chỉ giữ chỗ tối đa 10 giây
              </div>
            </div>
          </div>
        </QuizSafeArea>
      )}

      {/* PHASE 2 (s11): Two-Zone Broadcast Finale — Live Developer Footage Monitor + Winner Card + CTA */}
      {s11In > 0.01 && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 20,
            opacity: s11In,
            transform: `scale(${0.96 + s11In * 0.04})`,
          }}
        >
          {/* Top Zone: Real programmer-typing-on-laptop footage framed cleanly inside a golden studio monitor */}
          <div
            style={{
              position: "relative",
              height: 490,
              borderRadius: 32,
              overflow: "hidden",
              border: `4px solid ${PALETTE.gold}`,
              boxShadow: "0 12px 0 rgba(8, 4, 24, 0.72)",
              backgroundColor: PALETTE.panelDark,
            }}
          >
            <Loop durationInFrames={630}>
              <OffthreadVideo
                src={videoAsset(SLUG, "footage/programmer-typing-on-laptop-pixabay-136259.mp4")}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "52% 40%",
                }}
              />
            </Loop>
            {/* Subtle studio tint vignette so the monitor blends naturally into the violet-gold set */}
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(18,11,46,0.12) 0%, rgba(18,11,46,0.45) 100%)",
              }}
            />
          </div>

          {/* Middle Zone: Compact Glowing Crush v1.0 Winner Card */}
          <QuestionPanel
            enterAt={SHOT5_S11_AT}
            accent={PALETTE.gold}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 20,
              padding: "28px 28px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div
                style={{
                  width: 132,
                  height: 132,
                  borderRadius: 28,
                  overflow: "hidden",
                  border: `4px solid ${PALETTE.gold}`,
                  boxShadow: `0 8px 0 ${PALETTE.goldDeep}`,
                  flexShrink: 0,
                  transform: `translateY(${finaleFloat}px)`,
                }}
              >
                <Img
                  src={videoAsset(SLUG, "repos/charmbracelet.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 52,
                  lineHeight: 1.12,
                  color: PALETTE.ink,
                  textAlign: "left",
                  textWrap: "balance",
                }}
              >
                Lưu video để thử Crush qua SSH
              </div>
            </div>

            <div
              style={{
                fontFamily: quizSans,
                fontWeight: 800,
                fontSize: 36,
                lineHeight: 1.26,
                color: PALETTE.lime,
                textWrap: "balance",
              }}
            >
              Một LSP gánh nhiều cửa sổ SSH trên VPS Linux
            </div>
          </QuestionPanel>

          {/* Bottom Zone: Tactile Golden Studio CTA Buzzer */}
          <div
            style={{
              padding: "26px 28px",
              borderRadius: 28,
              background: `linear-gradient(180deg, ${PALETTE.gold} 0%, #F0B400 100%)`,
              border: "4px solid #FFF2B8",
              boxShadow: `0 10px 0 ${PALETTE.goldDeep}`,
              textAlign: "center",
              opacity: prog(frame, SHOT5_FINALE_BEAT, 14),
              transform: `translateY(${(1 - prog(frame, SHOT5_FINALE_BEAT, 14)) * 14}px)`,
            }}
          >
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 42,
                lineHeight: 1.18,
                color: PALETTE.bgDeep,
                textWrap: "balance",
              }}
            >
              Theo dõi kênh xem thêm công cụ hay
            </div>
          </div>
        </QuizSafeArea>
      )}

      <StageFlash triggerAt={SHOT5_DROP_CARD_AT} color={PALETTE.wrongRed} peak={0.22} dur={14} />
      <StageFlash triggerAt={SHOT5_FINALE_BEAT} color={PALETTE.gold} peak={0.22} dur={14} />
    </AbsoluteFill>
  );
};
