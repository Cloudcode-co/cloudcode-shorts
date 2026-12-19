import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Brand, BRAND_SPACE, CONTENT_W, easeOut } from "../../../kit";
import { ChapterCard, KineticLine, LiveCounter, Subtitle } from "../Hud";
import { SimWorld, type WorldMedia } from "../SimWorld";
import { displayFont, MOOD_PALETTE, SCENE_START } from "../theme";

const S1_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/developer-coding-at-night-pixabay-4733.mp4",
  objectPosition: "52% 50%",
  credit: "Coverr · Pixabay",
};

const S2_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/laptop-keyboard-typing-dark-pixabay-31806.mp4",
  objectPosition: "50% 50%",
  credit: "computergottyt · Pixabay",
};

const MODELS = ["DeepSeek", "Kimi", "GLM", "Qwen"] as const;

// Scene 1: Chapter 1 title flash → 4 free models converging → 0 đồng VPS gateway.
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.stratosphere;

  const CH_END = 50;
  const SHOT2 = 202;

  // Live model counter climbing 1 → 4 swiftly right after chapter card.
  const modelCount = Math.min(
    4,
    Math.max(
      1,
      Math.floor(
        interpolate(f, [52, 118], [1, 4.9], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    ),
  );

  // Subtle flash right on Shot 2 slam (0 before SHOT2).
  const slamFlash =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [0, 14], [0.28, 0], {
          extrapolateRight: "clamp",
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S1_MEDIA}
        mood="stratosphere"
        globalStart={SCENE_START.s1}
        shake={f < SHOT2 ? 1.8 : 2.8}
        zoomDrift={0.11}
        flashOpacity={slamFlash}
        flashColor="#7DD3FC"
        hideCredit={f < CH_END}
        creditPosition="top-right"
      >
        {f >= CH_END && f < SHOT2 && (
          <div
            style={{
              height: "100%",
              paddingTop: BRAND_SPACE + 16,
              paddingBottom: 140,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="MODEL MIỄN PHÍ"
              value={`0${modelCount}`}
              unit="/ 04 MODEL"
              mood="stratosphere"
              delay={CH_END}
              valueSize={152}
            />

            {/* 4 converging telemetry model lanes (no cards or boxes) */}
            <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
              {MODELS.map((name, idx) => {
                const start = 52 + idx * 14;
                const p = interpolate(f, [start, start + 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: easeOut,
                });
                const lineW = interpolate(f, [start + 2, start + 22], [0, 100], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: easeOut,
                });
                return (
                  <div
                    key={name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      opacity: p,
                      transform: `translateX(${(1 - p) * -24}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 7,
                        backgroundColor:
                          idx % 2 === 0 ? pal.accent : pal.secondary,
                        boxShadow: `0 0 18px ${pal.accent}`,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: displayFont,
                        fontSize: 56,
                        fontWeight: 700,
                        color: pal.text,
                        minWidth: 276,
                        textShadow: "0 4px 20px rgba(0,0,0,0.85)",
                      }}
                    >
                      {name}
                    </span>
                    <div
                      style={{
                        flex: 1,
                        height: 3,
                        backgroundColor: "rgba(125,211,252,0.22)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${lineW}%`,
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
        )}

        {f >= SHOT2 && (
          <div
            style={{
              height: "100%",
              paddingTop: BRAND_SPACE + 24,
              paddingBottom: 148,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <KineticLine
              text="Gom 4 model miễn phí lên VPS"
              mood="stratosphere"
              delay={SHOT2}
              size={64}
            />

            <LiveCounter
              label="CHI PHÍ API GATEWAY"
              value="0"
              unit="ĐỒNG"
              secondary="1 API gateway chuẩn OpenAI"
              mood="stratosphere"
              delay={SHOT2 + 6}
              valueSize={210}
              accentValue
            />

            {/* Minimalist horizon gauge */}
            <svg width={CONTENT_W} height={46} viewBox={`0 0 ${CONTENT_W} 46`}>
              <line
                x1={0}
                y1={23}
                x2={CONTENT_W}
                y2={23}
                stroke="rgba(125,211,252,0.32)"
                strokeWidth={2}
              />
              {Array.from({ length: 13 }).map((_, i) => {
                const x = (CONTENT_W / 12) * i;
                const tall = i % 3 === 0;
                return (
                  <line
                    key={i}
                    x1={x}
                    y1={tall ? 6 : 14}
                    x2={x}
                    y2={tall ? 40 : 32}
                    stroke={i === 0 ? pal.accent : "rgba(125,211,252,0.52)"}
                    strokeWidth={tall ? 3 : 2}
                  />
                );
              })}
            </svg>
          </div>
        )}
      </SimWorld>

      {/* One short line of serif italic subtitle per beat */}
      {f >= CH_END && f < SHOT2 && (
        <Subtitle
          text="Gom DeepSeek, Kimi, GLM và Qwen."
          mood="stratosphere"
          from={CH_END}
        />
      )}
      {f >= SHOT2 && (
        <Subtitle
          text="Chạy trên VPS tốn 0 đồng, tin được không?"
          mood="stratosphere"
          from={SHOT2}
        />
      )}

      {/* Chapter 01 title card flashes at start */}
      {f < CH_END && (
        <ChapterCard
          chapterNum="CHƯƠNG 01"
          title="VPS tốn 0 đồng"
          subtitle="Gom 4 kênh AI miễn phí thành một gateway."
          mood="stratosphere"
          duration={CH_END}
          hasBrand
        />
      )}

      {/* Cloudcode lockup on opening shot only */}
      <Brand />
    </AbsoluteFill>
  );
};

// Scene 2: Heavy Docker/paid keys contrast → Pure JavaScript, 0 external npm dependencies.
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.stratosphere;
  const SHOT2 = 231; // Lands exactly on downbeat 619 (local 231).

  const cutFlash =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [0, 12], [0.22, 0], {
          extrapolateRight: "clamp",
        });

  const barGrow = interpolate(f, [24, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  const zeroScale =
    f < SHOT2
      ? 0.94
      : interpolate(f - SHOT2, [0, 18], [0.92, 1], {
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S2_MEDIA}
        mood="stratosphere"
        globalStart={SCENE_START.s2}
        shake={f < SHOT2 ? 3.8 : 1.6}
        zoomDrift={0.1}
        flashOpacity={cutFlash}
        flashColor="#C4B5FD"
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
              <KineticLine
                text="CÁCH LÀM THƯỜNG THẤY"
                mood="stratosphere"
                delay={6}
                size={36}
                accent
                style={{ letterSpacing: "0.14em", marginBottom: 18 }}
              />
              <KineticLine
                text="Mua API key hoặc gánh Docker nặng"
                mood="stratosphere"
                delay={14}
                size={68}
              />
            </div>

            {/* Minimalist weight pressure meters (no cards) */}
            <div style={{ display: "flex", flexDirection: "column", gap: 42 }}>
              <div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: 38,
                    fontWeight: 700,
                    color: pal.muted,
                    marginBottom: 14,
                  }}
                >
                  Chi phí API key trả theo token
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 8,
                    backgroundColor: "rgba(255,255,255,0.16)",
                  }}
                >
                  <div
                    style={{
                      width: `${barGrow * 86}%`,
                      height: "100%",
                      backgroundColor: "#F87171",
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: 38,
                    fontWeight: 700,
                    color: pal.muted,
                    marginBottom: 14,
                  }}
                >
                  Image container nặng nề trên VPS
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 8,
                    backgroundColor: "rgba(255,255,255,0.16)",
                  }}
                >
                  <div
                    style={{
                      width: `${barGrow * 94}%`,
                      height: "100%",
                      backgroundColor: "#FB923C",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 152,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <KineticLine
              text="OUR FREE MODEL"
              mood="stratosphere"
              delay={SHOT2}
              size={38}
              accent
              style={{ letterSpacing: "0.18em" }}
            />

            <div style={{ transform: `scale(${zeroScale})` }}>
              <LiveCounter
                label="THƯ VIỆN NPM NGOÀI"
                value="0"
                unit="DEPENDENCY"
                mood="stratosphere"
                delay={SHOT2}
                align="center"
                valueSize={216}
                accentValue
              />
            </div>

            <div>
              <KineticLine
                text="Viết bằng JavaScript thuần"
                mood="stratosphere"
                delay={SHOT2 + 12}
                size={62}
              />
              <div
                style={{
                  marginTop: 22,
                  height: 3,
                  width: 240,
                  marginLeft: "auto",
                  marginRight: "auto",
                  backgroundColor: pal.secondary,
                }}
              />
            </div>
          </div>
        )}
      </SimWorld>

      {f < SHOT2 ? (
        <Subtitle
          text="Thường phải mua key hoặc gánh Docker nặng."
          mood="stratosphere"
          from={8}
        />
      ) : (
        <Subtitle
          text="Our Free Model dùng JavaScript thuần, 0 gói ngoài."
          mood="stratosphere"
          from={SHOT2}
        />
      )}
    </AbsoluteFill>
  );
};
