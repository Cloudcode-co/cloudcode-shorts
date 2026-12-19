import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { buildUp, CONTENT_W, easeOut, mono } from "../../../kit";
import { ChapterCard, KineticLine, LiveCounter, Subtitle } from "../Hud";
import { SimWorld, type WorldMedia } from "../SimWorld";
import {
  displayFont,
  fmtInt,
  MAP,
  MOOD_PALETTE,
  SCENE_START,
} from "../theme";

const S3_LITELLM_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/fiber-optic-network-data-pixabay-391370.mp4",
  loopFrames: 270,
  objectPosition: "50% 50%",
  credit: "lazarosv · Pixabay",
};

const S3_DROP_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/server-rack-lights-blinking-pixabay-377880.mp4",
  trimBefore: 480,
  objectPosition: "50% 50%",
  credit: "mignic · Pixabay",
};

const S4_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/highway-light-trails-night-pixabay-164339.mp4",
  loopFrames: 500,
  objectPosition: "50% 50%",
  credit: "tsvetomit_lazarov · Pixabay",
};

const S5_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/circuit-board-microchip-pixabay-225158.mp4",
  loopFrames: 440,
  objectPosition: "50% 50%",
  credit: "Antoine_Musique · Pixabay",
};

// Scene 3: Chapter 2 card → LiteLLM ~1GB+ build-up → 14f blackout → THE BEATMAP DROP (New-API 200MB stream drop!).
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const globalF = SCENE_START.s3 + f;

  const CH_END = 51; // Downbeat 922
  const PAUSE_AT = 340; // Pre-drop tension pause (14f before drop)
  const DROP_AT = 354; // Exact beatmap drop frame 1225!

  const rise = buildUp(MAP, globalF, 8);

  // Smoothly climb LiteLLM image weight up to 1,000 MB before the drop.
  const litellmMb = interpolate(f, [CH_END + 10, 240], [180, 1000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  // Flash impact right on the drop (0 before DROP_AT).
  const dropFlash =
    f < DROP_AT
      ? 0
      : interpolate(f - DROP_AT, [0, 18], [0.62, 0], {
          extrapolateRight: "clamp",
        });

  const isPostDrop = f >= DROP_AT;
  const mood = isPostDrop ? "crimson" : "cobalt";
  const pal = MOOD_PALETTE[mood];

  // Stream wave rupture progress after drop.
  const breakP =
    f < DROP_AT
      ? 0
      : interpolate(f - DROP_AT, [12, 90], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Pre-drop tension blackout (dj-cut: take everything away right before the drop).
  if (f >= PAUSE_AT && f < DROP_AT) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#04060C",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 140,
            height: 3,
            backgroundColor: "#F87171",
            opacity: interpolate(f, [PAUSE_AT, DROP_AT], [0.4, 1]),
          }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <SimWorld
        media={isPostDrop ? S3_DROP_MEDIA : S3_LITELLM_MEDIA}
        mood={mood}
        globalStart={SCENE_START.s3}
        shake={isPostDrop ? 6.0 : 2.2 + rise * 4.5}
        zoomDrift={isPostDrop ? 0.14 : 0.08 + rise * 0.12}
        contrastBoost={isPostDrop ? 0.18 : rise * 0.34}
        flashOpacity={dropFlash}
        flashColor="#FCA5A5"
        hideCredit={f < CH_END}
      >
        {f >= CH_END && !isPostDrop && (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <KineticLine
              text="Kéo hàng trăm MB thư viện Python"
              mood="cobalt"
              delay={CH_END + 6}
              size={64}
            />

            <LiveCounter
              label="LITELLM · ẢNH DOCKER"
              value={`~${fmtInt(litellmMb)}+`}
              unit="MB"
              secondary="Hỗ trợ 100+ bên · ảnh ~1GB+"
              mood="cobalt"
              delay={CH_END + 10}
              valueSize={138}
            />

            {/* Tension load bar tightening toward the drop */}
            <div style={{ width: "100%" }}>
              <div
                style={{
                  width: "100%",
                  height: 8,
                  backgroundColor: "rgba(96,165,250,0.22)",
                }}
              >
                <div
                  style={{
                    width: `${Math.min(100, (litellmMb / 1000) * 100)}%`,
                    height: "100%",
                    backgroundColor: pal.accent,
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {isPostDrop && (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="NEW-API · ALPINE"
              value="~200"
              unit="MB"
              secondary="Chỉ mở cổng OpenAI"
              mood="crimson"
              delay={DROP_AT + 4}
              valueSize={164}
            />

            {/* Live fractured stream signal SVG showing stream drop */}
            <div>
              <svg
                width={CONTENT_W}
                height={110}
                viewBox={`0 0 ${CONTENT_W} 110`}
              >
                {/* Healthy left segment */}
                <path
                  d={`M 0 55 Q 70 14, 140 55 T 280 55 T 390 55`}
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                {/* Break gap + red flatline drop */}
                <line
                  x1={420}
                  y1={20}
                  x2={420}
                  y2={90}
                  stroke="#F87171"
                  strokeWidth={4}
                  strokeDasharray="8 8"
                  opacity={breakP}
                />
                <path
                  d={`M 445 55 L ${445 + breakP * (CONTENT_W - 445)} 55`}
                  fill="none"
                  stroke="#F87171"
                  strokeWidth={5}
                  strokeDasharray="16 12"
                />
                <circle
                  cx={420}
                  cy={55}
                  r={10 + Math.sin(f * 0.4) * 3}
                  fill="#F87171"
                  opacity={breakP}
                />
              </svg>
              <KineticLine
                text="Dễ rớt stream khi chuyển đổi"
                mood="crimson"
                delay={DROP_AT + 14}
                size={58}
                accent
                style={{ marginTop: 14 }}
              />
            </div>
          </div>
        )}
      </SimWorld>

      {f >= CH_END && !isPostDrop && (
        <Subtitle
          text="LiteLLM dùng Python, kéo hàng trăm MB thư viện."
          mood="cobalt"
          from={CH_END}
        />
      )}
      {isPostDrop && (
        <Subtitle
          text="New-API gọn 200 MB nhưng chỉ mở cổng OpenAI."
          mood="crimson"
          from={DROP_AT}
        />
      )}

      {f < CH_END && (
        <ChapterCard
          chapterNum="CHƯƠNG 02"
          title="So sánh trực tiếp"
          subtitle="LiteLLM, New-API và sức mạnh của OFM."
          mood="cobalt"
          duration={CH_END}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 4: 3 wire protocols (Chat Completions, Responses, Anthropic Messages) → 11 account channels + OpenCode & Kilo into 1 gateway.
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.cobalt;
  const SHOT2 = 324; // Exact downbeat 1832 (local 324).

  const PROTOCOLS = [
    { name: "Chat Completions", tag: "OpenAI", at: 24 },
    { name: "Responses", tag: "OpenAI", at: 108 },
    { name: "Anthropic Messages", tag: "Anthropic", at: 192 },
  ] as const;

  const channelCount = Math.min(
    11,
    Math.max(
      1,
      Math.round(
        interpolate(f, [SHOT2 + 12, SHOT2 + 150], [1, 11], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        }),
      ),
    ),
  );

  const cutFlash =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [0, 12], [0.24, 0], {
          extrapolateRight: "clamp",
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S4_MEDIA}
        mood="cobalt"
        globalStart={SCENE_START.s4}
        shake={3.0}
        zoomDrift={0.12}
        flashOpacity={cutFlash}
        flashColor="#60A5FA"
      >
        {f < SHOT2 ? (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="CHUẨN GIAO THỨC OFM"
              value="03"
              unit="CHUẨN"
              mood="cobalt"
              delay={4}
              valueSize={156}
              accentValue
            />

            {/* 3 crisp parallel protocol rails */}
            <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
              {PROTOCOLS.map((proto, i) => {
                const p = interpolate(f, [proto.at, proto.at + 16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: easeOut,
                });
                const barW = interpolate(
                  f,
                  [proto.at + 6, proto.at + 38],
                  [0, 100],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: easeOut,
                  },
                );
                return (
                  <div
                    key={proto.name}
                    style={{
                      opacity: p,
                      transform: `translateX(${(1 - p) * -26}px)`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: 12,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: displayFont,
                          fontSize: 48,
                          fontWeight: 700,
                          color: pal.text,
                          textShadow: "0 4px 20px rgba(0,0,0,0.9)",
                        }}
                      >
                        {proto.name}
                      </span>
                      <span
                        style={{
                          fontFamily: mono,
                          fontSize: 34,
                          fontWeight: 700,
                          color: pal.accent,
                        }}
                      >
                        {`0${i + 1}`}
                      </span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: 4,
                        backgroundColor: "rgba(96,165,250,0.22)",
                      }}
                    >
                      <div
                        style={{
                          width: `${barW}%`,
                          height: "100%",
                          backgroundColor: pal.accent,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="OPENCODE · KILO · TÀI KHOẢN"
              value={`+${channelCount}`}
              unit="KÊNH"
              secondary="Tích hợp sẵn, không cần viết lại client"
              mood="cobalt"
              delay={SHOT2 + 4}
              valueSize={188}
            />

            {/* Clean converging funnel vector into 1 gateway */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <svg
                width={CONTENT_W}
                height={150}
                viewBox={`0 0 ${CONTENT_W} 150`}
              >
                {Array.from({ length: 7 }).map((_, i) => {
                  const y0 = 12 + i * 21;
                  const draw = interpolate(
                    f,
                    [SHOT2 + 12 + i * 6, SHOT2 + 52 + i * 6],
                    [0, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: easeOut,
                    },
                  );
                  return (
                    <path
                      key={i}
                      d={`M 0 ${y0} C ${CONTENT_W * 0.45} ${y0}, ${CONTENT_W * 0.6} 75, ${CONTENT_W - 24} 75`}
                      fill="none"
                      stroke={i === 3 ? "#FFFFFF" : pal.accent}
                      strokeWidth={i === 3 ? 4 : 2.5}
                      strokeOpacity={0.35 + draw * 0.65}
                      strokeDasharray={900}
                      strokeDashoffset={900 * (1 - draw)}
                    />
                  );
                })}
                <circle cx={CONTENT_W - 20} cy={75} r={14} fill={pal.accent} />
              </svg>
              <KineticLine
                text="Gom tất cả về 1 cổng duy nhất"
                mood="cobalt"
                delay={SHOT2 + 22}
                size={58}
              />
            </div>
          </div>
        )}
      </SimWorld>

      {f < SHOT2 ? (
        <Subtitle
          text="OFM mở cả Chat, Responses và Messages."
          mood="cobalt"
          from={8}
        />
      ) : (
        <Subtitle
          text="Gom OpenCode, Kilo cùng 11 kênh tài khoản."
          mood="cobalt"
          from={SHOT2}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 5: combo: automatic fallback routing → tool_result compression 40.0 KB → 4.0 KB (-90%).
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.emerald;
  const SHOT2 = 290;

  // Failover animation timeline inside Shot 1
  const pulse1 = interpolate(f, [18, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const faultHit = f >= 92;
  const rerouteP = interpolate(f, [104, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  // Live compression countdown 40.0 KB → 4.0 KB inside Shot 2
  const kbValue = interpolate(f, [SHOT2 + 18, SHOT2 + 175], [40.0, 4.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const pctSaved = Math.round(((40 - kbValue) / 40) * 100);
  const barRatio = kbValue / 40;

  const cutFlash =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [0, 12], [0.22, 0], {
          extrapolateRight: "clamp",
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S5_MEDIA}
        mood="emerald"
        globalStart={SCENE_START.s5}
        shake={3.2}
        zoomDrift={0.11}
        flashOpacity={cutFlash}
        flashColor="#34D399"
      >
        {f < SHOT2 ? (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 44,
                  fontWeight: 700,
                  color: pal.accent,
                  marginBottom: 14,
                  textShadow: "0 4px 22px rgba(0,0,0,0.88)",
                }}
              >
                combo:
              </div>
              <KineticLine
                text="Tự đổi nhánh khi model lỗi"
                mood="emerald"
                delay={6}
                size={66}
              />
            </div>

            {/* Animated SVG fallback branch telemetry */}
            <svg
              width={CONTENT_W}
              height={360}
              viewBox={`0 0 ${CONTENT_W} 360`}
            >
              {/* Input path to junction */}
              <line
                x1={30}
                y1={180}
                x2={230}
                y2={180}
                stroke={pal.secondary}
                strokeWidth={5}
              />
              {/* Upper primary branch (fails) */}
              <path
                d={`M 230 180 C 340 180, 380 80, ${CONTENT_W - 60} 80`}
                fill="none"
                stroke={faultHit ? "#F87171" : pal.secondary}
                strokeWidth={5}
                strokeDasharray={faultHit ? "14 12" : undefined}
              />
              {/* Lower fallback branch (takes over smoothly) */}
              <path
                d={`M 230 180 C 340 180, 380 280, ${CONTENT_W - 60} 280`}
                fill="none"
                stroke="rgba(52,211,153,0.22)"
                strokeWidth={5}
              />
              <path
                d={`M 230 180 C 340 180, 380 280, ${CONTENT_W - 60} 280`}
                fill="none"
                stroke={pal.accent}
                strokeWidth={7}
                strokeDasharray={700}
                strokeDashoffset={700 * (1 - rerouteP)}
              />

              {/* Nodes */}
              <circle cx={30} cy={180} r={14} fill="#FFFFFF" />
              <circle cx={230} cy={180} r={14} fill={pal.secondary} />
              <circle
                cx={CONTENT_W - 60}
                cy={80}
                r={18}
                fill={faultHit ? "#EF4444" : pal.secondary}
              />
              <circle
                cx={CONTENT_W - 60}
                cy={280}
                r={rerouteP > 0.8 ? 22 : 16}
                fill={rerouteP > 0.1 ? pal.accent : "rgba(52,211,153,0.35)"}
              />

              {/* Moving signal pulse before fault */}
              {!faultHit && (
                <circle
                  cx={30 + pulse1 * (CONTENT_W - 90)}
                  cy={
                    pulse1 < 0.35 ? 180 : 180 - ((pulse1 - 0.35) / 0.65) * 100
                  }
                  r={12}
                  fill="#FFFFFF"
                />
              )}

              {/* Clean node labels (>=34px) */}
              <text
                x={CONTENT_W - 92}
                y={44}
                textAnchor="end"
                fill={faultHit ? "#FCA5A5" : pal.muted}
                fontSize={36}
                fontFamily={displayFont}
                fontWeight={700}
              >
                {faultHit ? "Nhánh 1 · Lỗi" : "Nhánh 1"}
              </text>
              <text
                x={CONTENT_W - 92}
                y={342}
                textAnchor="end"
                fill={pal.accent}
                fontSize={38}
                fontFamily={displayFont}
                fontWeight={700}
              >
                {rerouteP > 0.65 ? "Nhánh 2 · Đã nối" : "Nhánh dự phòng"}
              </text>
            </svg>
          </div>
        ) : (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="NÉN TOOL_RESULT · GIT DIFF"
              value={kbValue.toFixed(1)}
              unit="KB"
              secondary="Viết lại payload trước khi gửi lên model"
              mood="emerald"
              delay={SHOT2}
              valueSize={174}
            />

            {/* Precision live compression gauge */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: displayFont,
                    fontSize: 40,
                    fontWeight: 500,
                    color: pal.muted,
                  }}
                >
                  Giảm từ 40 KB
                </span>
                <span
                  style={{
                    fontFamily: displayFont,
                    fontSize: 82,
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                    color: pal.accent,
                    textShadow: `0 0 36px ${pal.glow}`,
                  }}
                >
                  -{pctSaved}%
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: 16,
                  backgroundColor: "rgba(52,211,153,0.18)",
                }}
              >
                <div
                  style={{
                    width: `${Math.max(8, barRatio * 100)}%`,
                    height: "100%",
                    backgroundColor: pal.accent,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </SimWorld>

      {f < SHOT2 ? (
        <Subtitle
          text="Chuỗi combo tự đổi nhánh khi model lỗi."
          mood="emerald"
          from={8}
        />
      ) : (
        <Subtitle
          text="Nén tool_result, giảm khoảng 90% git diff."
          mood="emerald"
          from={SHOT2}
        />
      )}
    </AbsoluteFill>
  );
};
