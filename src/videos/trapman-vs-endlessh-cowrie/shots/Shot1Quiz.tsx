import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { siC, siNodedotjs, siPython } from "simple-icons";
import { BRAND_SPACE, easeOut } from "../../../kit";
import { ConfettiBurst, QuizOptionButton, QuizPanel, QuizStudioSet, TickingCountdown } from "../components/QuizStudio";
import { COLORS, SCENE_FRAMES, SHOT_STARTS, bodyFont, displayFont } from "../palette";

const IconChip: React.FC<{ path: string; hex: string; size?: number }> = ({ path, hex, size = 48 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: "#FFFFFF",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <svg viewBox="0 0 24 24" width={size * 0.58} height={size * 0.58}>
      <path d={path} fill={`#${hex}`} />
    </svg>
  </div>
);

const S2_START = SCENE_FRAMES.s2.start; // 425
const S3_START = SCENE_FRAMES.s3.start; // 948
const COUNTDOWN_START = 1324; // 22.06s, ticks 3 -> 2 -> 1 into Shot 2 reveal at 1485

const enterAt = (frame: number, delay: number, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

export const Shot1Quiz: React.FC = () => {
  const frame = useCurrentFrame();

  const panelIn = enterAt(frame, 0, 12);
  const optAIn = enterAt(frame, 18, 12);
  const optBIn = enterAt(frame, 36, 12);
  const optCIn = enterAt(frame, 54, 12);

  const inS2 = frame >= S2_START && frame < S3_START;
  const inS3 = frame >= S3_START;
  const inCountdown = frame >= COUNTDOWN_START;

  // Live SSH banner counter during Endlessh spotlight (s2)
  const sshLineCount = inS2 ? Math.min(4, Math.floor((frame - S2_START) / 90) + 1) : 0;

  // Countdown math (3: 1324..1385, 2: 1385..1446, 1: 1446..1485+)
  let digit: 3 | 2 | 1 = 3;
  let tickProgress = 0;
  if (frame >= 1446) {
    digit = 1;
    tickProgress = Math.min(1, (frame - 1446) / 39);
  } else if (frame >= 1385) {
    digit = 2;
    tickProgress = (frame - 1385) / 61;
  } else if (frame >= COUNTDOWN_START) {
    digit = 3;
    tickProgress = (frame - COUNTDOWN_START) / 61;
  }
  const countdownOverall = inCountdown
    ? Math.min(1, (frame - COUNTDOWN_START) / (1485 - COUNTDOWN_START))
    : 0;
  const countdownIn = inCountdown ? enterAt(frame, COUNTDOWN_START, 10) : 0;

  return (
    <QuizStudioSet globalOffset={SHOT_STARTS.shot1} topExtra={BRAND_SPACE + 14}>
      {/* Big Glowing Question Panel */}
      <div
        style={{
          opacity: panelIn,
          transform: `translateY(${(1 - panelIn) * 24}px) scale(${0.95 + 0.05 * panelIn})`,
        }}
      >
        <QuizPanel>
          <div
            style={{
              fontFamily: displayFont,
              fontWeight: 800,
              fontSize: 52,
              lineHeight: 1.12,
              color: COLORS.white,
              textAlign: "center",
              textWrap: "balance",
            }}
          >
            Dùng <span style={{ color: COLORS.gold }}>48.384 máy chủ giả</span> đốt sạch token AI bằng cách nào?
          </div>
        </QuizPanel>
      </div>

      {/* Stacked Chunky Quiz Buttons (A/B/C) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          marginTop: 26,
          flex: 1,
          justifyContent: "center",
        }}
      >
        {/* Option A: Endlessh */}
        <QuizOptionButton
          letter="A"
          title="Endlessh"
          subtitle={inS3 ? "Chỉ ghìm cổng 22 SSH" : "8.620 sao · C · Cổng 22"}
          avatar="repos/skeeto.png"
          state={inS2 ? "active" : "idle"}
          enterProgress={optAIn}
        >
          {inS2 && (
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: "2px solid rgba(255,255,255,0.22)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: enterAt(frame, S2_START + 6, 12),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <IconChip path={siC.path} hex={siC.hex} size={48} />
                <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white }}>
                  Viết bằng C, dùng poll() · 78 byte/bot
                </div>
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.goldSoft }}>
                Gửi banner ngẫu nhiên mỗi 10 giây
              </div>
              <div
                style={{
                  background: "rgba(14, 7, 41, 0.72)",
                  borderRadius: 14,
                  padding: "10px 16px",
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.cyan,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {`> SSH tarpit: đã gửi ${sshLineCount} dòng banner (10s/lần)`}
              </div>
            </div>
          )}
        </QuizOptionButton>

        {/* Option B: Cowrie */}
        <QuizOptionButton
          letter="B"
          title="Cowrie"
          subtitle="7.019 sao · Python · Shell giả"
          avatar="repos/cowrie.png"
          state={inS3 ? "active" : "idle"}
          enterProgress={optBIn}
        >
          {inS3 && (
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: "2px solid rgba(255,255,255,0.22)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: enterAt(frame, S3_START + 6, 12),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <IconChip path={siPython.path} hex={siPython.hex} size={48} />
                <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white }}>
                  Giả lập shell Debian 5.0 (Python)
                </div>
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white }}>
                Lưu file tải qua wget, curl
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.goldSoft }}>
                Backend LLM đang thử nghiệm
              </div>
            </div>
          )}
        </QuizOptionButton>

        {/* Option C: Trapman */}
        <QuizOptionButton
          letter="C"
          title="Trapman"
          subtitle="834 sao · Node 20+ · Mê cung web"
          avatar="repos/colombo-77.png"
          state="idle"
          enterProgress={optCIn}
        >
          {!inS2 && !inS3 && (
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 12 }}>
              <IconChip path={siNodedotjs.path} hex={siNodedotjs.hex} size={46} />
              <span style={{ fontFamily: bodyFont, fontSize: 34, fontWeight: 700, color: COLORS.white }}>
                0 LLM · Công ty giả 13 dịch vụ
              </span>
            </div>
          )}
        </QuizOptionButton>
      </div>

      {/* 3-2-1 Ticking Ring Countdown Overlay */}
      {inCountdown && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(14, 7, 41, ${0.86 * countdownIn})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            opacity: countdownIn,
            transform: `scale(${0.92 + 0.08 * countdownIn})`,
          }}
        >
          <div
            style={{
              fontFamily: displayFont,
              fontWeight: 800,
              fontSize: 56,
              color: COLORS.gold,
              textAlign: "center",
              textShadow: `0 6px 0 ${COLORS.bgDeep}`,
            }}
          >
            ĐÁP ÁN LÀ…
          </div>
          <TickingCountdown
            digit={digit}
            tickProgress={tickProgress}
            overallProgress={countdownOverall}
          />
        </AbsoluteFill>
      )}
      <ConfettiBurst elapsed={-1} />
    </QuizStudioSet>
  );
};
