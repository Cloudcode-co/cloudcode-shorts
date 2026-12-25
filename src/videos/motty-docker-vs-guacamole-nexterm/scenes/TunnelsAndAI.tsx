import { interpolate, useCurrentFrame } from "remotion";
import { mono, sans } from "../../../kit";
import { ChapterCard, RankStage, SectionHeading } from "../components";
import {
  EASE_OUT,
  MAP,
  RANKS,
  SCENE_TIMING,
  condensed,
  prog,
  riseStyle,
  snapLocal,
} from "../theme";

export const Scene6Tunnels: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s6;
  const r = RANKS[3];

  const cardEnd = snapLocal(start, 68, MAP.beats, 56, 82);
  const shotBAt = snapLocal(start, 315, MAP.downbeats, 275, 360);

  const inShotA = f >= cardEnd && f < shotBAt;
  const inShotB = f >= shotBAt;
  const localA = f - cardEnd;
  const localB = f - shotBAt;

  const shotAExit = interpolate(f, [shotBAt - 10, shotBAt], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const flowDash = (localA * 2.2) % 36;

  const rules = [
    { name: "Local", desc: "Kéo cổng từ VPS về máy" },
    { name: "Remote", desc: "Đẩy cổng từ mạng container" },
    { name: "SOCKS5", desc: "Proxy động qua phiên SSH" },
    { name: "HTTP CONNECT", desc: "Định tuyến HTTP có kiểm soát" },
  ];

  return (
    <RankStage
      rank={3}
      sceneStart={start}
      voiceFrames={voiceFrames}
      numeralY={195}
      hideWatermark={f < cardEnd}
    >
      <ChapterCard
        rank={3}
        title="Tunnel và VNC/RDP gọn trong giao diện"
        subtitle="Mở màn hình trong tab và quản lý luật chuyển cổng"
        endFrame={cardEnd}
      />

      {inShotA && (
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: shotAExit,
          }}
        >
          <SectionHeading
            text="VNC và RDP mở ngay trong tab"
            rank={3}
            delay={cardEnd}
            size={78}
          />

          {/* Visual SSH loopback tunnel route */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 0,
            }}
          >
            {/* Node 1: Browser tab */}
            <div
              style={{
                backgroundColor: r.surfaceRaised,
                border: `2px solid ${r.accent}`,
                borderRadius: 24,
                padding: "26px 28px",
                ...riseStyle(prog(localA, 8, 15), 20),
              }}
            >
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: 54,
                  color: r.accent,
                  lineHeight: 1.02,
                }}
              >
                Tab VNC / RDP
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 36,
                  color: r.text,
                  marginTop: 10,
                }}
              >
                Hỗ trợ ghim chứng chỉ xác thực
              </div>
            </div>

            {/* Animated SSH tunnel pipe */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "24px 24px",
                opacity: prog(localA, 38, 16),
              }}
            >
              <svg width={52} height={156} viewBox="0 0 52 156">
                <line
                  x1={26}
                  y1={4}
                  x2={26}
                  y2={152}
                  stroke={r.accent}
                  strokeWidth={6}
                  strokeDasharray="14 10"
                  strokeDashoffset={-flowDash}
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <div
                  style={{
                    fontFamily: condensed,
                    fontWeight: 800,
                    fontSize: 48,
                    color: r.secondary,
                    lineHeight: 1.05,
                  }}
                >
                  Tự đi qua đường hầm SSH
                </div>
                <div
                  style={{
                    fontFamily: sans,
                    fontSize: 34,
                    color: r.muted,
                    marginTop: 4,
                  }}
                >
                  Không cần mở cổng VNC/RDP ra ngoài
                </div>
              </div>
            </div>

            {/* Node 2: Loopback target */}
            <div
              style={{
                backgroundColor: r.surface,
                border: `2px solid ${r.border}`,
                borderLeft: `8px solid ${r.secondary}`,
                borderRadius: 24,
                padding: "26px 28px",
                ...riseStyle(prog(localA, 68, 16), 20),
              }}
            >
              <div
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 44,
                  color: r.text,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                127.0.0.1 (Loopback)
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 36,
                  color: r.muted,
                  marginTop: 8,
                }}
              >
                Đích chỉ nghe nội bộ vẫn kết nối mượt
              </div>
            </div>
          </div>
        </div>
      )}

      {inShotB && (
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <SectionHeading
              text="Luật port forwarding mặc định tắt"
              rank={3}
              delay={shotBAt}
              size={74}
            />
            <div
              style={{
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 36,
                color: r.muted,
                marginTop: 14,
                textWrap: "balance",
                ...riseStyle(prog(localB, 10, 14), 14),
              }}
            >
              Chỉ mở kết nối khi bạn bấm bật
            </div>
          </div>

          {/* 4-row switchboard deck — all toggles stay OFF by default to match "mặc định tắt" */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
              gap: 18,
              marginTop: 20,
            }}
          >
            {rules.map((rule, i) => {
              const enterP = prog(localB, 10 + i * 10, 14);

              return (
                <div
                  key={rule.name}
                  style={{
                    backgroundColor: r.surface,
                    border: `2px solid ${r.border}`,
                    borderRadius: 22,
                    padding: "26px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    ...riseStyle(enterP, 18),
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: mono,
                        fontWeight: 700,
                        fontSize: 38,
                        color: r.text,
                        lineHeight: 1.1,
                      }}
                    >
                      {rule.name}
                    </div>
                    <div
                      style={{
                        fontFamily: sans,
                        fontSize: 34,
                        color: r.muted,
                        marginTop: 6,
                      }}
                    >
                      {rule.desc}
                    </div>
                  </div>

                  {/* OFF toggle switch — matches "mặc định tắt tới khi bấm bật" */}
                  <div
                    style={{
                      width: 108,
                      height: 54,
                      borderRadius: 27,
                      backgroundColor: "rgba(255, 255, 255, 0.10)",
                      border: "2px solid rgba(255, 255, 255, 0.28)",
                      padding: 5,
                      boxSizing: "border-box",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 20,
                        backgroundColor: "rgba(255, 255, 255, 0.76)",
                        boxShadow: "0 3px 10px rgba(0,0,0,0.35)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </RankStage>
  );
};

export const Scene7AIMcp: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s7;
  const r = RANKS[3];

  const agentAt = snapLocal(start, 72, MAP.beats, 50, 96);
  const mcpAt = snapLocal(start, 205, MAP.downbeats, 170, 245);
  const caveatAt = snapLocal(start, 365, MAP.downbeats, 325, 410);

  const riskP = prog(f, agentAt + 12, 22);

  return (
    <RankStage
      rank={3}
      sceneStart={start}
      voiceFrames={voiceFrames}
      numeralY={210}
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <SectionHeading
          text="AI duyệt rủi ro và MCP loopback"
          rank={3}
          delay={0}
          size={76}
        />

        {/* Zone 1: Ask & Agent side-by-side with risk-grade approval meter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 16 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: r.surface,
                border: `2px solid ${r.border}`,
                borderRadius: 22,
                padding: "22px 22px",
                ...riseStyle(prog(f, 16, 15), 20),
              }}
            >
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: 52,
                  color: r.text,
                  lineHeight: 1,
                }}
              >
                Chế độ Ask
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  color: r.muted,
                  marginTop: 10,
                  lineHeight: 1.25,
                }}
              >
                Hỏi đáp và đọc log ngay trong phiên
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: r.surfaceRaised,
                border: `2px solid ${r.accent}`,
                borderRadius: 22,
                padding: "22px 22px",
                ...riseStyle(prog(f, agentAt, 15), 20),
              }}
            >
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: 52,
                  color: r.accent,
                  lineHeight: 1,
                }}
              >
                Chế độ Agent
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  color: r.text,
                  marginTop: 10,
                  lineHeight: 1.25,
                }}
              >
                Phân cấp rủi ro trước khi chạy lệnh
              </div>
            </div>
          </div>

          {/* Risk approval gauge bar */}
          <div
            style={{
              backgroundColor: r.surface,
              border: `2px solid ${r.border}`,
              borderRadius: 18,
              padding: "16px 22px",
              ...riseStyle(prog(f, agentAt + 8, 14), 14),
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 34,
                marginBottom: 12,
              }}
            >
              <span style={{ color: "#4ADE80" }}>Đọc an toàn</span>
              <span style={{ color: r.secondary }}>Cần xác nhận</span>
              <span style={{ color: "#FF5F56" }}>Duyệt rủi ro</span>
            </div>
            <div
              style={{
                height: 12,
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${riskP * 100}%`,
                  background: "linear-gradient(90deg, #4ADE80 0%, #FFB85C 55%, #FF5F56 100%)",
                  borderRadius: 6,
                }}
              />
            </div>
          </div>
        </div>

        {/* Zone 2: MCP loopback card */}
        <div
          style={{
            backgroundColor: r.surfaceRaised,
            border: `2px solid ${r.border}`,
            borderLeft: `8px solid ${r.accent}`,
            borderRadius: 22,
            padding: "24px 26px",
            ...riseStyle(prog(f, mcpAt, 16), 22),
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 54,
                color: r.accent,
                lineHeight: 1,
              }}
            >
              MCP Server
            </span>
            <span
              style={{
                fontFamily: mono,
                fontWeight: 700,
                fontSize: 36,
                color: r.text,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              127.0.0.1
            </span>
          </div>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 36,
              color: r.text,
              marginTop: 10,
              lineHeight: 1.3,
            }}
          >
            Tắt mặc định, chỉ nghe loopback kèm bearer token
          </div>
        </div>

        {/* Zone 3: Honest web caveat */}
        <div
          style={{
            borderTop: `3px solid ${r.secondary}`,
            paddingTop: 16,
            paddingBottom: 16,
            ...riseStyle(prog(f, caveatAt, 16), 18),
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 800,
              fontSize: 46,
              color: r.secondary,
              lineHeight: 1.05,
            }}
          >
            Giới hạn bản web
          </div>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 35,
              color: r.text,
              marginTop: 6,
            }}
          >
            Chỉ hiển thị file từ xa, không xem file local
          </div>
        </div>
      </div>
    </RankStage>
  );
};
