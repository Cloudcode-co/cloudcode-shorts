import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W } from "../../../kit";
import {
  QuestionPanel,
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
  quizMono,
  quizSans,
  SCENES,
  SHOT_STARTS,
  snapLocal,
} from "../theme";

export const SHOT3_S6_AT = SCENES.s6.start - SHOT_STARTS.shot3; // 579
export const SHOT3_CAVEAT_AT = snapLocal(
  MAP.downbeats,
  SHOT_STARTS.shot3,
  SHOT3_S6_AT + 305,
  SHOT3_S6_AT + 250,
  SHOT3_S6_AT + 365,
);

const SSH_NODES = [
  { id: "ssh1", title: "SSH #1" },
  { id: "ssh2", title: "SSH #2" },
  { id: "ssh3", title: "SSH #3" },
];

// Exact 3-segment orthogonal path follower: vertical (0..0.32) -> horizontal (0.32..0.68) -> vertical (0.68..1)
const orthoPoint = (
  t: number,
  x0: number,
  y0: number,
  midY: number,
  x1: number,
  y1: number,
): [number, number] => {
  if (t <= 0.32) {
    const p = t / 0.32;
    return [x0, interpolate(p, [0, 1], [y0, midY])];
  }
  if (t <= 0.68) {
    const p = (t - 0.32) / 0.36;
    return [interpolate(p, [0, 1], [x0, x1]), midY];
  }
  const p = (t - 0.68) / 0.32;
  return [x1, interpolate(p, [0, 1], [midY, y1])];
};

export const Shot3Architecture: React.FC = () => {
  const frame = useCurrentFrame();

  const serverP = prog(frame, 14, 14);
  const sshP = SSH_NODES.map((_, i) => prog(frame, 28 + i * 5, 14));
  const topRoutesP = prog(frame, 52, 24, EASE_OUT);

  const s6P = prog(frame, SHOT3_S6_AT, 14);
  const bottomRoutesP = prog(frame, SHOT3_S6_AT + 8, 22, EASE_OUT);
  const lspP = prog(frame, SHOT3_S6_AT + 16, 14);
  const mcpP = prog(frame, SHOT3_S6_AT + 24, 14);

  const caveatActive = frame >= SHOT3_CAVEAT_AT;
  const caveatP = prog(frame, SHOT3_CAVEAT_AT, 14);

  const sinceCaveat = frame - SHOT3_CAVEAT_AT;
  const shakeEnv =
    caveatActive && sinceCaveat >= 0 && sinceCaveat < 20
      ? Math.pow(1 - sinceCaveat / 20, 1.5)
      : 0;
  const shakeX = shakeEnv * Math.sin(sinceCaveat * 1.7) * 10;

  const pulse = (frame % 48) / 48;

  const svgW = CONTENT_W;
  const colW = (svgW - 24) / 3;
  const cx1 = colW * 0.5;
  const cx2 = colW * 1.5 + 12;
  const cx3 = colW * 2.5 + 24;
  const midX = svgW / 2;

  // Exact path-locked pulse coordinates (never drift off the gold/green lines)
  const [pL1x, pL1y] = orthoPoint(pulse, cx1, 0, 54, midX - 54, 118);
  const [pR1x, pR1y] = orthoPoint(pulse, cx3, 0, 54, midX + 54, 118);
  const [pL2x, pL2y] = orthoPoint(pulse, midX - 60, 0, 48, svgW * 0.24, 100);
  const [pR2x, pR2y] = orthoPoint(pulse, midX + 60, 0, 48, svgW * 0.76, 100);

  return (
    <AbsoluteFill>
      <StudioBackdrop
        shotStart={SHOT_STARTS.shot3}
        accentTint={caveatActive ? PALETTE.pink : PALETTE.charmViolet}
        footage={{
          file: "footage/server-room-blinking-lights-pixabay-240062.mp4",
          loopFrames: 510,
          opacity: 0.36,
          objectPosition: "50% 50%",
        }}
      />

      <QuizSafeArea style={{ justifyContent: "space-between", gap: 16 }}>
        <QuestionPanel
          enterAt={0}
          accent={caveatActive ? PALETTE.wrongRed : s6P > 0.5 ? PALETTE.green : PALETTE.gold}
          style={{ padding: "20px 26px" }}
        >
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
            {frame < SHOT3_S6_AT
              ? "Server Unix socket nối nhiều cửa sổ"
              : caveatActive
                ? "Cửa sổ đầu giữ cố định cài đặt"
                : "LSP và MCP chỉ chạy một lần"}
          </div>
        </QuestionPanel>

        {/* Archify-Validated 3-Tier Architecture Board */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            flex: 1,
            justifyContent: "center",
          }}
        >
          {/* TIER 1: 3 SSH TUI Clients */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {SSH_NODES.map((node, i) => {
              const p = sshP[i];
              const isPrimary = i === 0;
              const lockedHighlight = caveatActive && isPrimary;
              const ignoredDim = caveatActive && !isPrimary;
              return (
                <div
                  key={node.id}
                  style={{
                    padding: "16px 12px",
                    borderRadius: 22,
                    background: lockedHighlight
                      ? `linear-gradient(180deg, #4B319C 0%, #2B1A63 100%)`
                      : ignoredDim
                        ? PALETTE.wrongBg
                        : `linear-gradient(180deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
                    border: `4px solid ${
                      lockedHighlight
                        ? PALETTE.gold
                        : ignoredDim
                          ? PALETTE.wrongBorder
                          : PALETTE.charmVioletBright
                    }`,
                    boxShadow: "0 8px 0 rgba(8, 4, 24, 0.72)",
                    textAlign: "center",
                    opacity: p * (ignoredDim ? 0.58 : 1),
                    transform: `translate(${ignoredDim ? shakeX : 0}px, ${(1 - p) * 14}px) scale(${0.95 + p * 0.05})`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: quizDisplay,
                        fontWeight: 800,
                        fontSize: 38,
                        lineHeight: 1.1,
                        color: lockedHighlight ? PALETTE.gold : PALETTE.ink,
                      }}
                    >
                      {node.title}
                    </span>
                    {lockedHighlight && (
                      <svg width="32" height="32" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                        <rect x="4" y="11" width="16" height="10" rx="3" fill={PALETTE.gold} />
                        <path
                          d="M8 11V7a4 4 0 0 1 8 0v4"
                          fill="none"
                          stroke={PALETTE.gold}
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: quizSans,
                      fontWeight: 800,
                      fontSize: 34,
                      lineHeight: 1.15,
                      color: lockedHighlight
                        ? PALETTE.lime
                        : ignoredDim
                          ? PALETTE.inkDim
                          : PALETTE.inkSoft,
                    }}
                  >
                    {lockedHighlight ? "Cờ gốc" : ignoredDim ? "Bỏ cờ" : "TUI"}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Orthogonal SVG Connectors: SSH #1/#2/#3 -> crush server (HTTP) */}
          <svg
            width={svgW}
            height={118}
            viewBox={`0 0 ${svgW} 118`}
            style={{ overflow: "visible", display: "block" }}
          >
            <path
              d={`M ${cx1} 0 L ${cx1} 54 L ${midX - 54} 54 L ${midX - 54} 118`}
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="460"
              strokeDashoffset={460 * (1 - topRoutesP)}
            />
            <path
              d={`M ${cx2} 0 L ${cx2} 118`}
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="130"
              strokeDashoffset={130 * (1 - topRoutesP)}
            />
            <path
              d={`M ${cx3} 0 L ${cx3} 54 L ${midX + 54} 54 L ${midX + 54} 118`}
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="460"
              strokeDashoffset={460 * (1 - topRoutesP)}
            />

            {/* Path-locked HTTP signal pulses riding exactly along the orthogonal routes */}
            {topRoutesP > 0.9 && (
              <>
                <circle cx={cx2} cy={pulse * 114} r="8" fill={PALETTE.lime} />
                <circle cx={pL1x} cy={pL1y} r="8" fill={PALETTE.lime} />
                <circle cx={pR1x} cy={pR1y} r="8" fill={PALETTE.lime} />
              </>
            )}

            <g opacity={topRoutesP}>
              <rect
                x={midX - 78}
                y={30}
                width={156}
                height={48}
                rx={24}
                fill={PALETTE.bgDeep}
                stroke={PALETTE.gold}
                strokeWidth="3"
              />
              <text
                x={midX}
                y={66}
                textAnchor="middle"
                fill={PALETTE.gold}
                fontFamily={quizMono}
                fontWeight="700"
                fontSize="34"
              >
                HTTP
              </text>
            </g>
          </svg>

          {/* TIER 2: Background crush server */}
          <div
            style={{
              padding: "22px 28px",
              borderRadius: 28,
              background: `linear-gradient(135deg, #321F7A 0%, ${PALETTE.panelDark} 100%)`,
              border: `5px solid ${PALETTE.gold}`,
              boxShadow: `0 10px 0 ${PALETTE.goldDeep}`,
              opacity: serverP,
              transform: `scale(${0.96 + serverP * 0.04})`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: quizMono,
                fontWeight: 700,
                fontSize: 44,
                lineHeight: 1.1,
                color: PALETTE.lime,
              }}
            >
              crush server
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: quizSans,
                fontWeight: 800,
                fontSize: 36,
                lineHeight: 1.2,
                color: PALETTE.ink,
              }}
            >
              Unix socket · Chung lịch sử chat
            </div>
          </div>

          {/* Orthogonal SVG Connectors: crush server -> 1x LSP & 1x MCP */}
          <svg
            width={svgW}
            height={100}
            viewBox={`0 0 ${svgW} 100`}
            style={{ overflow: "visible", display: "block" }}
          >
            <path
              d={`M ${midX - 60} 0 L ${midX - 60} 48 L ${svgW * 0.24} 48 L ${svgW * 0.24} 100`}
              fill="none"
              stroke={frame >= SHOT3_S6_AT ? PALETTE.green : PALETTE.charmVioletBright}
              strokeOpacity={frame >= SHOT3_S6_AT ? 1 : 0.4}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={frame >= SHOT3_S6_AT ? "380" : "10 12"}
              strokeDashoffset={frame >= SHOT3_S6_AT ? 380 * (1 - bottomRoutesP) : 0}
            />
            <path
              d={`M ${midX + 60} 0 L ${midX + 60} 48 L ${svgW * 0.76} 48 L ${svgW * 0.76} 100`}
              fill="none"
              stroke={frame >= SHOT3_S6_AT ? PALETTE.green : PALETTE.charmVioletBright}
              strokeOpacity={frame >= SHOT3_S6_AT ? 1 : 0.4}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={frame >= SHOT3_S6_AT ? "380" : "10 12"}
              strokeDashoffset={frame >= SHOT3_S6_AT ? 380 * (1 - bottomRoutesP) : 0}
            />
            {bottomRoutesP > 0.9 && (
              <>
                <circle cx={pL2x} cy={pL2y} r="8" fill={PALETTE.green} />
                <circle cx={pR2x} cy={pR2y} r="8" fill={PALETTE.green} />
              </>
            )}
          </svg>

          {/* TIER 3: Shared 1x LSP (gopls, nil) + 1x MCP (clearly legible in standby, glows emerald in s6) */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div
              style={{
                padding: "20px 20px",
                borderRadius: 24,
                background:
                  frame >= SHOT3_S6_AT
                    ? `linear-gradient(180deg, #135B3D 0%, ${PALETTE.greenBg} 100%)`
                    : PALETTE.panelDark,
                border:
                  frame >= SHOT3_S6_AT
                    ? `4px solid ${PALETTE.green}`
                    : `3px dashed ${PALETTE.charmVioletBright}`,
                boxShadow: `0 8px 0 ${frame >= SHOT3_S6_AT ? PALETTE.greenEdge : "#0F0828"}`,
                textAlign: "center",
                opacity: frame >= SHOT3_S6_AT ? lspP : 0.62 * serverP,
                transform: `scale(${frame >= SHOT3_S6_AT ? 0.95 + lspP * 0.05 : 0.98})`,
              }}
            >
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 44,
                  lineHeight: 1.1,
                  color: frame >= SHOT3_S6_AT ? PALETTE.lime : PALETTE.inkSoft,
                }}
              >
                1× LSP
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: quizMono,
                  fontWeight: 700,
                  fontSize: 34,
                  color: PALETTE.ink,
                }}
              >
                gopls, nil
              </div>
            </div>

            <div
              style={{
                padding: "20px 20px",
                borderRadius: 24,
                background:
                  frame >= SHOT3_S6_AT
                    ? `linear-gradient(180deg, #135B3D 0%, ${PALETTE.greenBg} 100%)`
                    : PALETTE.panelDark,
                border:
                  frame >= SHOT3_S6_AT
                    ? `4px solid ${PALETTE.green}`
                    : `3px dashed ${PALETTE.charmVioletBright}`,
                boxShadow: `0 8px 0 ${frame >= SHOT3_S6_AT ? PALETTE.greenEdge : "#0F0828"}`,
                textAlign: "center",
                opacity: frame >= SHOT3_S6_AT ? mcpP : 0.62 * serverP,
                transform: `scale(${frame >= SHOT3_S6_AT ? 0.95 + mcpP * 0.05 : 0.98})`,
              }}
            >
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 44,
                  lineHeight: 1.1,
                  color: frame >= SHOT3_S6_AT ? PALETTE.lime : PALETTE.inkSoft,
                }}
              >
                1× MCP
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: quizSans,
                  fontWeight: 800,
                  fontSize: 34,
                  color: PALETTE.ink,
                }}
              >
                Dùng chung
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Studio Note / Caveat Banner */}
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 24,
            background: caveatActive
              ? "linear-gradient(135deg, #4A1533 0%, #260E27 100%)"
              : PALETTE.panelDark,
            border: `4px solid ${caveatActive ? PALETTE.wrongRed : PALETTE.charmVioletBright}`,
            boxShadow: "0 8px 0 rgba(8, 4, 24, 0.72)",
            textAlign: "center",
            opacity: caveatActive ? caveatP : prog(frame, 68, 14),
            transform: `translateY(${caveatActive ? (1 - caveatP) * 12 : 0}px)`,
          }}
        >
          {caveatActive ? (
            <>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 36,
                  lineHeight: 1.16,
                  color: PALETTE.gold,
                }}
              >
                Cửa sổ sau bỏ qua cờ riêng:
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: quizMono,
                  fontWeight: 700,
                  fontSize: 34,
                  lineHeight: 1.2,
                  color: PALETTE.wrongRed,
                  textDecoration: "line-through",
                }}
              >
                -y · --debug · --data-dir
              </div>
            </>
          ) : (
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 38,
                lineHeight: 1.2,
                color: PALETTE.inkSoft,
              }}
            >
              {frame < SHOT3_S6_AT
                ? "Nhiều khung SSH chung một phiên"
                : "Khởi động 1 lần, nhẹ máy VPS"}
            </div>
          )}
        </div>
      </QuizSafeArea>

      <StageFlash triggerAt={SHOT3_S6_AT} color={PALETTE.green} peak={0.22} dur={14} />
      <StageFlash triggerAt={SHOT3_CAVEAT_AT} color={PALETTE.wrongRed} peak={0.22} dur={14} />
    </AbsoluteFill>
  );
};
