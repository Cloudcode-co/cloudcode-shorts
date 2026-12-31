import { Sequence, interpolate, useCurrentFrame } from "remotion";
import { siNodedotjs } from "simple-icons";
import { CONTENT_W, Sfx, easeOut, mono } from "../../../kit";
import { QuizPanel, QuizStudioSet } from "../components/QuizStudio";
import { TYPE_DELAY, Terminal, typingFrames } from "../components/Terminal";
import { COLORS, SCENE_FRAMES, SHOT_STARTS, displayFont } from "../palette";

const S9_LOCAL = SCENE_FRAMES.s9.start - SHOT_STARTS.shot3; // 588
const COMPACT_FLIP = S9_LOCAL + 340; // ~928 (5.7s into s9, as voice hits TRAP_COMPACT=1)
const S10_LOCAL = SCENE_FRAMES.s10.start - SHOT_STARTS.shot3; // 1546

const INSTALL_CMDS = [
  "git clone https://github.com/colombo-77/trapman.git && cd trapman",
  "npm start",
];

const enterAt = (frame: number, delay: number, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

export const Shot3Intel: React.FC = () => {
  const frame = useCurrentFrame();

  const inS8 = frame < S9_LOCAL;
  const inS9 = frame >= S9_LOCAL && frame < S10_LOCAL;
  const inS10 = frame >= S10_LOCAL;

  // Compact counter interpolation (48,384 -> 360)
  const compactT = interpolate(frame, [COMPACT_FLIP, COMPACT_FLIP + 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const displayHosts = Math.round(48384 - (48384 - 360) * compactT);

  // Script vs AI burst pattern for s8
  const pulseTick = Math.floor(frame / 10);

  return (
    <QuizStudioSet globalOffset={SHOT_STARTS.shot3} accent={inS9 ? COLORS.green : COLORS.cyan}>
      {/* PHASE 3A: AI AGENT TIMING & OPERATOR MERGER (0..588) */}
      {inS8 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            flex: 1,
            opacity: enterAt(frame, 0, 12),
          }}
        >
          <QuizPanel accent={COLORS.cyan}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 54,
                lineHeight: 1.1,
                color: COLORS.white,
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              Bắt bài AI qua <span style={{ color: COLORS.gold }}>nhịp nghỉ</span>
            </div>
          </QuizPanel>

          {/* Script vs AI Burst Visualizer */}
          <QuizPanel accent={COLORS.gold} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Script row */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 38, color: COLORS.muted }}>
                  Script tự động
                </span>
                <span style={{ fontSize: 34, fontWeight: 700, color: COLORS.muted }}>
                  Chạy đều liên tục
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, height: 54, alignItems: "flex-end" }}>
                {Array.from({ length: 22 }).map((_, i) => {
                  const active = (i + pulseTick) % 22 < 21;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: active ? 46 : 36,
                        borderRadius: 6,
                        background: COLORS.muted,
                        opacity: 0.72,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* AI Agent row */}
            <div style={{ paddingTop: 14, borderTop: "2px solid rgba(255,255,255,0.16)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 40, color: COLORS.gold }}>
                  AI Agent
                </span>
                <span style={{ fontSize: 34, fontWeight: 700, color: COLORS.cyan }}>
                  Theo đợt + nhịp nghỉ
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, height: 68, alignItems: "flex-end" }}>
                {Array.from({ length: 22 }).map((_, i) => {
                  // Bursts of 4 followed by 4-bar pause
                  const isBurst = i % 8 < 4;
                  const h = isBurst ? 44 + ((i * 11) % 24) : 10;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: h,
                        borderRadius: 6,
                        background: isBurst ? COLORS.gold : "rgba(255,255,255,0.14)",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </QuizPanel>

          {/* Operator IP Consolidation + Dashboard :9091 */}
          <QuizPanel
            accent={COLORS.cobalt}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "26px 26px",
              opacity: enterAt(frame, 12, 14),
            }}
          >
            <div style={{ display: "flex", gap: 14 }}>
              {["IP 1", "IP 2", "IP 3"].map((ip, idx) => (
                <div
                  key={ip}
                  style={{
                    flex: 1,
                    background: "rgba(14,7,41,0.75)",
                    border: `3px solid ${COLORS.cyan}`,
                    borderRadius: 18,
                    padding: "16px 0",
                    textAlign: "center",
                    fontFamily: mono,
                    fontSize: 34,
                    fontWeight: 700,
                    color: COLORS.cyan,
                    opacity: enterAt(frame, 16 + idx * 8, 12),
                  }}
                >
                  {ip}
                </div>
              ))}
            </div>

            {/* Converging connector lines from 3 IPs directly into 1 shared-token profile */}
            <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "stretch", minHeight: 80 }}>
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 717 120"
                preserveAspectRatio="none"
                style={{ display: "block", pointerEvents: "none" }}
              >
                <path
                  d="M 110 0 L 110 60 L 358.5 60 L 358.5 120"
                  stroke={COLORS.cyan}
                  strokeWidth={5}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                  opacity={enterAt(frame, 36, 16)}
                />
                <path
                  d="M 358.5 0 L 358.5 120"
                  stroke={COLORS.cyan}
                  strokeWidth={5}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                  opacity={enterAt(frame, 42, 16)}
                />
                <path
                  d="M 607 0 L 607 60 L 358.5 60"
                  stroke={COLORS.cyan}
                  strokeWidth={5}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                  opacity={enterAt(frame, 48, 16)}
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: COLORS.gold,
                  border: `3px solid ${COLORS.bgPanelDark}`,
                  transform: "translate(-50%, -50%)",
                  opacity: enterAt(frame, 52, 14),
                }}
              />
            </div>

            <div
              style={{
                background: "rgba(34, 197, 94, 0.16)",
                border: `3px solid ${COLORS.green}`,
                borderRadius: 22,
                padding: "24px 22px",
                textAlign: "center",
                opacity: enterAt(frame, 24, 16),
              }}
            >
              <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 40, color: COLORS.green, textWrap: "balance" }}>
                Gộp IP chung token thành 1 hồ sơ
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white, marginTop: 8 }}>
                Theo dõi trực tiếp trên Dashboard :9091
              </div>
            </div>
          </QuizPanel>
        </div>
      )}

      {/* PHASE 3B: TRAP_COMPACT=1 MORPH (588..1546) */}
      {inS9 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            flex: 1,
            opacity: enterAt(frame, S9_LOCAL, 12),
          }}
        >
          <QuizPanel accent={compactT > 0.5 ? COLORS.green : COLORS.gold}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 52,
                lineHeight: 1.1,
                color: COLORS.white,
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              {compactT > 0.5 ? (
                <>
                  Bật <span style={{ color: COLORS.green }}>TRAP_COMPACT=1</span> cho thật hơn
                </>
              ) : (
                <>
                  48.384 host dễ làm AI <span style={{ color: COLORS.gold }}>sinh nghi</span>
                </>
              )}
            </div>
          </QuizPanel>

          {/* Big Animated Counter + Topology Switch */}
          <QuizPanel
            accent={compactT > 0.5 ? COLORS.green : COLORS.cobalt}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "28px 26px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: displayFont,
                  fontWeight: 800,
                  fontSize: 112,
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                  color: compactT > 0.5 ? COLORS.green : COLORS.gold,
                }}
              >
                {displayHosts.toLocaleString("vi-VN")}
              </div>
              <div style={{ fontSize: 38, fontWeight: 700, color: COLORS.white, marginTop: 6 }}>
                {compactT > 0.5 ? "máy thật vừa tầm doanh nghiệp" : "host mặc định trên 24 site"}
              </div>
            </div>

            {/* 6 Branches Grid (highlights when TRAP_COMPACT=1 turns on) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[1, 2, 3, 4, 5, 6].map((branch) => {
                const isCompact = compactT > 0.5;
                return (
                  <div
                    key={branch}
                    style={{
                      background: isCompact ? "rgba(34, 197, 94, 0.18)" : "rgba(14,7,41,0.7)",
                      border: `3px solid ${isCompact ? COLORS.green : "rgba(255,255,255,0.22)"}`,
                      borderRadius: 20,
                      padding: "14px 16px",
                      opacity: isCompact ? 1 : 0.6,
                    }}
                  >
                    <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 36, color: COLORS.white }}>
                      Chi nhánh {branch}
                    </div>
                    <div style={{ fontSize: 34, fontWeight: 700, color: isCompact ? COLORS.green : COLORS.muted }}>
                      {isCompact ? "Token riêng" : "2.016 host"}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary Strip */}
            <div
              style={{
                background: "rgba(14,7,41,0.82)",
                border: `2px solid ${compactT > 0.5 ? COLORS.green : COLORS.gold}`,
                borderRadius: 20,
                padding: "14px 18px",
                textAlign: "center",
                fontSize: 35,
                fontWeight: 700,
                color: COLORS.goldSoft,
              }}
            >
              6 chi nhánh · ~360 máy · 5 vault · 14 DB
            </div>
          </QuizPanel>
        </div>
      )}

      {/* PHASE 3C: TERMINAL INSTALL COMMANDS (1546..2011) */}
      {inS10 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            flex: 1,
            opacity: enterAt(frame, S10_LOCAL, 12),
          }}
        >
          <QuizPanel accent={COLORS.green}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 18,
                  background: COLORS.white,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg viewBox="0 0 24 24" width={40} height={40}>
                  <path d={siNodedotjs.path} fill={`#${siNodedotjs.hex}`} />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontWeight: 800,
                  fontSize: 52,
                  lineHeight: 1.08,
                  color: COLORS.white,
                }}
              >
                Chạy ngay với <span style={{ color: COLORS.green }}>Node 20+</span>
              </div>
            </div>
          </QuizPanel>

          {/* Local Terminal inside local Sequence starting at S10_LOCAL */}
          <Sequence from={S10_LOCAL} durationInFrames={2011 - S10_LOCAL} layout="none">
            <Terminal
              cmds={INSTALL_CMDS}
              width={CONTENT_W}
              fontSize={34}
              minHeight={360}
              bg="#10082B"
              fg={COLORS.white}
              accent={COLORS.gold}
            />
          </Sequence>
          <Sfx id="typing" at={S10_LOCAL + TYPE_DELAY} frames={typingFrames(INSTALL_CMDS)} volume={0.28} />

          {/* Ports & Requirements filling lower safe area */}
          <div style={{ display: "flex", gap: 18 }}>
            <QuizPanel
              accent={COLORS.cyan}
              glow={false}
              style={{ flex: 1, padding: "24px 20px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}
            >
              <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.cyan }}>Mê cung</div>
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 54, color: COLORS.white, marginTop: 4 }}>
                :8088
              </div>
            </QuizPanel>
            <QuizPanel
              accent={COLORS.gold}
              glow={false}
              style={{ flex: 1, padding: "24px 20px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}
            >
              <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.gold }}>Dashboard</div>
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 54, color: COLORS.white, marginTop: 4 }}>
                :9091
              </div>
            </QuizPanel>
          </div>
          <QuizPanel accent={COLORS.cobalt} glow={false} style={{ padding: "22px 26px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 38, color: COLORS.white, textAlign: "center", textWrap: "balance" }}>
              Yêu cầu Node 20 trở lên · Apache-2.0
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.goldSoft, textAlign: "center", marginTop: 4, textWrap: "balance" }}>
              Không thư viện ngoài · Chạy gọn trên VPS
            </div>
          </QuizPanel>
        </div>
      )}
    </QuizStudioSet>
  );
};
