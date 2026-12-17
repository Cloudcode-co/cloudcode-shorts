import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { siAnthropic, siClaude, siGooglegemini } from "simple-icons";
import { videoAsset } from "../../../kit";
import {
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
  quizMono,
  quizSans,
  SCENES,
  SHOT_STARTS,
  SLUG,
  snapLocal,
} from "../theme";

export const SHOT4_KEY_PRESS = snapLocal(MAP.downbeats, SHOT_STARTS.shot4, 48, 30, 80);
export const SHOT4_S8_AT = SCENES.s8.start - SHOT_STARTS.shot4; // 402
export const SHOT4_MCP_AT = snapLocal(
  MAP.downbeats,
  SHOT_STARTS.shot4,
  SHOT4_S8_AT + 370,
  SHOT4_S8_AT + 310,
  SHOT4_S8_AT + 430,
);
export const SHOT4_S9_AT = SCENES.s9.start - SHOT_STARTS.shot4; // 1135

const MODEL_SLOTS = [
  { name: "Anthropic", dot: "#FF9B71" },
  { name: "OpenAI", dot: "#22E58A" },
  { name: "Gemini", dot: "#4DA8FF" },
  { name: "Hyper", dot: "#FFD147" },
];

export const Shot4ModelsCompare: React.FC = () => {
  const frame = useCurrentFrame();

  // Clean sequential handoff: previous phase exits during its trailing breath before
  // the next scene starts, avoiding any double-exposed text overlap at s8 / s9 start.
  const s7Out = 1 - prog(frame, SHOT4_S8_AT - 10, 10);
  const s8In = prog(frame, SHOT4_S8_AT, 14);
  const s8Out = 1 - prog(frame, SHOT4_S9_AT - 10, 10);
  const s8Alpha = s8In * s8Out;
  const s9In = prog(frame, SHOT4_S9_AT, 14);

  // Tactile ctrl+l press bounce (scale 0.96 per make-interfaces-feel-better)
  const sincePress = frame - SHOT4_KEY_PRESS;
  const keyPressed = sincePress >= 0 && sincePress < 16;
  const keyScale = keyPressed ? 0.96 : 1;

  const activeModelIdx =
    frame < SHOT4_KEY_PRESS
      ? 0
      : Math.floor((frame - SHOT4_KEY_PRESS) / 60) % MODEL_SLOTS.length;

  const mcpP = prog(frame, SHOT4_MCP_AT, 14);
  const pulse = (frame % 42) / 42;

  return (
    <AbsoluteFill>
      <StudioBackdrop
        shotStart={SHOT_STARTS.shot4}
        accentTint={
          frame >= SHOT4_S9_AT
            ? PALETTE.cyan
            : frame >= SHOT4_S8_AT
              ? PALETTE.pink
              : PALETTE.charmViolet
        }
      />

      {/* PHASE 1 (s7): Tactile ctrl+l Buzzer Keycap + Live Catwalk Model Picker */}
      {s7Out > 0.01 && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 20,
            opacity: s7Out,
          }}
        >
          <QuestionPanel enterAt={0} accent={PALETTE.gold}>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 50,
                lineHeight: 1.14,
                color: PALETTE.ink,
                textWrap: "balance",
              }}
            >
              Đổi model ngay giữa phiên
            </div>
          </QuestionPanel>

          {/* Big Tactile Studio Buzzer Keycap Block: ctrl + l */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              padding: "16px 0",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 22,
                transform: `scale(${keyScale})`,
              }}
            >
              {["ctrl", "+", "l"].map((k, idx) =>
                k === "+" ? (
                  <span
                    key={idx}
                    style={{
                      fontFamily: quizDisplay,
                      fontWeight: 800,
                      fontSize: 60,
                      color: PALETTE.gold,
                    }}
                  >
                    +
                  </span>
                ) : (
                  <div
                    key={idx}
                    style={{
                      minWidth: k === "ctrl" ? 236 : 138,
                      height: 132,
                      borderRadius: 28,
                      background: keyPressed
                        ? `linear-gradient(180deg, ${PALETTE.gold} 0%, #E6A800 100%)`
                        : `linear-gradient(180deg, #432C99 0%, ${PALETTE.panelMid} 100%)`,
                      border: `4px solid ${PALETTE.gold}`,
                      boxShadow: keyPressed
                        ? `0 4px 0 ${PALETTE.goldDeep}`
                        : `0 12px 0 ${PALETTE.goldDeep}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: quizMono,
                      fontWeight: 700,
                      fontSize: 56,
                      color: keyPressed ? PALETTE.bgDeep : PALETTE.ink,
                      transform: `translateY(${keyPressed ? 8 : 0}px)`,
                    }}
                  >
                    {k}
                  </div>
                ),
              )}
            </div>
            <div
              style={{
                fontFamily: quizSans,
                fontWeight: 800,
                fontSize: 36,
                color: PALETTE.inkSoft,
              }}
            >
              Bấm phím tắt để mở bộ chọn model
            </div>
          </div>

          {/* Live Catwalk Model Picker Deck */}
          <div
            style={{
              padding: "24px 24px",
              borderRadius: 28,
              background: PALETTE.panelDark,
              border: `4px solid ${PALETTE.charmVioletBright}`,
              boxShadow: "0 10px 0 rgba(8, 4, 24, 0.72)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: prog(frame, 14, 14),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Img
                src={videoAsset(SLUG, "repos/charmbracelet.png")}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  border: "2px solid rgba(255,255,255,0.16)",
                }}
              />
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 40,
                  lineHeight: 1.1,
                  color: PALETTE.lime,
                }}
              >
                Catwalk · 844 sao
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {MODEL_SLOTS.map((m, i) => {
                const selected = i === activeModelIdx;
                return (
                  <div
                    key={m.name}
                    style={{
                      padding: "18px 20px",
                      borderRadius: 18,
                      background: selected
                        ? `linear-gradient(135deg, #136140, ${PALETTE.greenBg})`
                        : PALETTE.panelMid,
                      border: `3px solid ${selected ? PALETTE.green : PALETTE.panelHi}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 9,
                        backgroundColor: selected ? PALETTE.green : m.dot,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: quizDisplay,
                        fontWeight: 800,
                        fontSize: 40,
                        color: selected ? PALETTE.lime : PALETTE.inkSoft,
                      }}
                    >
                      {m.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Unbroken Context Preservation Meter */}
          <div
            style={{
              padding: "22px 26px",
              borderRadius: 26,
              background: `linear-gradient(135deg, ${PALETTE.greenBg}, #104D34)`,
              border: `4px solid ${PALETTE.green}`,
              boxShadow: `0 8px 0 ${PALETTE.greenEdge}`,
              opacity: prog(frame, SHOT4_KEY_PRESS + 6, 14),
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 38,
                  color: PALETTE.ink,
                }}
              >
                Ngữ cảnh cũ
              </span>
              <span
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 40,
                  color: PALETTE.lime,
                }}
              >
                Giữ nguyên
              </span>
            </div>
            <div
              style={{
                marginTop: 14,
                height: 18,
                borderRadius: 9,
                backgroundColor: "#062619",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 9,
                  background: `linear-gradient(90deg, ${PALETTE.green}, ${PALETTE.lime})`,
                }}
              />
            </div>
          </div>
        </QuizSafeArea>
      )}

      {/* PHASE 2 (s8): Charm Hyper (ZDR / GDPR) + MCP Channels Live CI Pipeline */}
      {s8Alpha > 0.01 && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 20,
            opacity: s8Alpha,
            transform: `translateY(${(1 - s8In) * 18}px)`,
          }}
        >
          {/* Balanced 2-line break, zero split compound word */}
          <QuestionPanel
            enterAt={SHOT4_S8_AT}
            accent={PALETTE.gold}
            style={{ padding: "20px 26px" }}
          >
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 46,
                lineHeight: 1.16,
                color: PALETTE.ink,
                textWrap: "balance",
              }}
            >
              Hyper không lưu dữ liệu,
              <br />
              MCP báo lỗi CI vào phiên
            </div>
          </QuestionPanel>

          {/* Upper Zone: Multi-Provider + Charm Hyper ZDR/GDPR Shield */}
          <div
            style={{
              flex: 1,
              padding: "26px 26px",
              borderRadius: 28,
              background: `linear-gradient(135deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
              border: `4px solid ${PALETTE.gold}`,
              boxShadow: `0 10px 0 ${PALETTE.goldDeep}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="36" height="36" viewBox="0 0 24 24">
                    <path d={siAnthropic.path} fill="#191919" />
                  </svg>
                </div>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="36" height="36" viewBox="0 0 24 24">
                    <path d={siGooglegemini.path} fill="#5C44CC" />
                  </svg>
                </div>
              </div>
              <div
                style={{
                  fontFamily: quizSans,
                  fontWeight: 800,
                  fontSize: 34,
                  color: PALETTE.inkSoft,
                }}
              >
                Anthropic · OpenAI · Gemini · Cục bộ
              </div>
            </div>

            <div
              style={{
                padding: "20px 22px",
                borderRadius: 20,
                background: "linear-gradient(135deg, #3A2585 0%, #241559 100%)",
                border: `3px solid ${PALETTE.lime}`,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <svg width="64" height="64" viewBox="0 0 48 48" style={{ flexShrink: 0 }}>
                <path
                  d="M24 4 L40 10 V23 C40 33.5 33.2 41.4 24 44 C14.8 41.4 8 33.5 8 23 V10 Z"
                  fill={PALETTE.gold}
                />
                <path
                  d="M17 24 L22 29 L32 18"
                  fill="none"
                  stroke={PALETTE.bgDeep}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 42,
                    lineHeight: 1.1,
                    color: PALETTE.gold,
                  }}
                >
                  Charm Hyper
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: quizSans,
                    fontWeight: 800,
                    fontSize: 34,
                    lineHeight: 1.24,
                    color: PALETTE.ink,
                  }}
                >
                  ZDR không lưu dữ liệu
                  <br />
                  Đạt chuẩn GDPR
                </div>
              </div>
            </div>
          </div>

          {/* Lower Zone: MCP Transport & Live Channels Event Push (standby 0.56 -> full on SHOT4_MCP_AT) */}
          <div
            style={{
              flex: 1,
              padding: "24px 26px",
              borderRadius: 28,
              background: PALETTE.panelDark,
              border: `4px solid ${frame >= SHOT4_MCP_AT ? PALETTE.green : PALETTE.charmVioletBright}`,
              boxShadow: "0 10px 0 rgba(8, 4, 24, 0.72)",
              opacity: 0.56 + 0.44 * mcpP,
              transform: `translateY(${(1 - mcpP) * 10}px)`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 40,
                lineHeight: 1.1,
                color: PALETTE.lime,
              }}
            >
              MCP Transports & Channels
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {["stdio", "http", "sse"].map((tr, i) => {
                const active = frame >= SHOT4_MCP_AT + i * 6;
                return (
                  <div
                    key={tr}
                    style={{
                      padding: "16px 10px",
                      borderRadius: 18,
                      background: active ? PALETTE.panelHi : PALETTE.panelMid,
                      border: `3px solid ${active ? PALETTE.cyan : PALETTE.panelHi}`,
                      textAlign: "center",
                      fontFamily: quizMono,
                      fontWeight: 700,
                      fontSize: 36,
                      color: active ? PALETTE.ink : PALETTE.inkSoft,
                    }}
                  >
                    {tr}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "18px 22px",
                borderRadius: 20,
                background:
                  frame >= SHOT4_MCP_AT + 14
                    ? `linear-gradient(135deg, ${PALETTE.greenBg}, #104E35)`
                    : PALETTE.panelMid,
                border: `3px solid ${frame >= SHOT4_MCP_AT + 14 ? PALETTE.green : PALETTE.panelHi}`,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: PALETTE.green,
                  flexShrink: 0,
                  transform: `scale(${0.86 + Math.sin(pulse * Math.PI * 2) * 0.18})`,
                }}
              />
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 38,
                  lineHeight: 1.18,
                  color: PALETTE.ink,
                }}
              >
                Channels đẩy lỗi CI thẳng vào phiên
              </div>
            </div>
          </div>
        </QuizSafeArea>
      )}

      {/* PHASE 3 (s9): Honest 3-Way TV Quiz Showdown Scoreboard + affaan-m/ECC */}
      {s9In > 0.01 && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 20,
            opacity: s9In,
            transform: `translateY(${(1 - s9In) * 20}px)`,
          }}
        >
          <QuestionPanel enterAt={SHOT4_S9_AT} accent={PALETTE.cyan}>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 48,
                lineHeight: 1.14,
                color: PALETTE.ink,
                textWrap: "balance",
              }}
            >
              So với OpenCode & Claude Code
            </div>
          </QuestionPanel>

          {/* 3-Column Honest Showdown Scoreboard */}
          <div
            style={{
              padding: "26px 22px",
              borderRadius: 28,
              background: PALETTE.panelDark,
              border: `4px solid ${PALETTE.gold}`,
              boxShadow: "0 12px 0 rgba(8, 4, 24, 0.72)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { name: "Crush", color: PALETTE.lime },
                { name: "OpenCode", color: PALETTE.cyan },
                { name: "Claude", color: "#FF9B71" },
              ].map((col, idx) => (
                <div
                  key={col.name}
                  style={{
                    padding: "16px 8px",
                    borderRadius: 18,
                    background: PALETTE.panelHi,
                    border: `3px solid ${col.color}`,
                    textAlign: "center",
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 36,
                    color: col.color,
                    opacity: prog(frame, SHOT4_S9_AT + 8 + idx * 4, 12),
                  }}
                >
                  {col.name}
                </div>
              ))}
            </div>

            {[
              { metric: "Bảng đo tốc độ", status: "Chưa có trong docs" },
              { metric: "Bảng đo chi phí", status: "Cần tự chạy thử thực tế" },
            ].map((row, rIdx) => {
              const rp = prog(frame, SHOT4_S9_AT + 24 + rIdx * 10, 14);
              return (
                <div
                  key={row.metric}
                  style={{
                    padding: "20px 22px",
                    borderRadius: 20,
                    background: PALETTE.panelMid,
                    border: `3px solid ${PALETTE.charmVioletBright}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    opacity: rp,
                    transform: `translateY(${(1 - rp) * 12}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: quizSans,
                      fontWeight: 800,
                      fontSize: 34,
                      color: PALETTE.inkSoft,
                    }}
                  >
                    {row.metric}
                  </div>
                  <div
                    style={{
                      fontFamily: quizDisplay,
                      fontWeight: 800,
                      fontSize: 40,
                      color: PALETTE.gold,
                    }}
                  >
                    {row.status}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ecosystem Card: affaan-m/ECC */}
          <div
            style={{
              padding: "24px 24px",
              borderRadius: 28,
              background: `linear-gradient(135deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
              border: `4px solid ${PALETTE.charmVioletBright}`,
              boxShadow: "0 10px 0 rgba(8, 4, 24, 0.72)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: prog(frame, SHOT4_S9_AT + 42, 14),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Img
                src={videoAsset(SLUG, "repos/affaan-m.png")}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 20,
                  objectFit: "cover",
                  border: "2px solid rgba(255,255,255,0.16)",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 42,
                    lineHeight: 1.1,
                    color: PALETTE.ink,
                  }}
                >
                  affaan-m/ECC
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: quizSans,
                    fontWeight: 800,
                    fontSize: 34,
                    color: PALETTE.gold,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  323.9K sao · MIT
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                paddingTop: 12,
                borderTop: `2px solid ${PALETTE.panelMid}`,
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path d={siClaude.path} fill="#D97757" />
              </svg>
              <div
                style={{
                  fontFamily: quizSans,
                  fontWeight: 800,
                  fontSize: 34,
                  lineHeight: 1.24,
                  color: PALETTE.inkSoft,
                }}
              >
                ECC hỗ trợ OpenCode, Claude Code · Docs nối Claude Channels
              </div>
            </div>
          </div>
        </QuizSafeArea>
      )}

      <StageFlash triggerAt={SHOT4_KEY_PRESS} color={PALETTE.gold} peak={0.22} dur={14} />
      <StageFlash triggerAt={SHOT4_S8_AT} color={PALETTE.pink} peak={0.18} dur={14} />
      <StageFlash triggerAt={SHOT4_S9_AT} color={PALETTE.cyan} peak={0.2} dur={14} />
    </AbsoluteFill>
  );
};
