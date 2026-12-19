import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { easeOut } from "../../../kit";
import { ChapterCard, KineticLine, LiveCounter, Subtitle } from "../Hud";
import { SimWorld, type WorldMedia } from "../SimWorld";
import { displayFont, MOOD_PALETTE, SCENE_START } from "../theme";

const S10_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/computer-monitor-workspace-pixabay-223892.mp4",
  loopFrames: 270,
  objectPosition: "50% 50%",
  credit: "ZT_OSCAR · Pixabay",
};

// Vertical developer coding portrait — directly matches self-hosting AI on Linux VPS!
const S11_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/programmer-coding-laptop-screen-pixabay-348042.mp4",
  loopFrames: 540,
  objectPosition: "50% 35%",
  credit: "doktorkleinmusic · Pixabay",
};

// Scene 10: Chapter 4 card → Clean two-tier gateway verdict split (Paid keys vs Free channels).
export const Scene10: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.dawn;

  const CH_END = 56;
  const OFM_AT = 246;

  const dividerW = interpolate(f, [CH_END + 14, CH_END + 50], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  const ofmP = interpolate(f, [OFM_AT, OFM_AT + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S10_MEDIA}
        mood="dawn"
        globalStart={SCENE_START.s10}
        shake={1.4}
        zoomDrift={0.07}
        hideCredit={f < CH_END}
      >
        {f >= CH_END && (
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
            {/* Upper tier: Paid keys */}
            <div style={{ opacity: f >= OFM_AT ? 0.56 : 1 }}>
              <KineticLine
                text="NHIỀU KEY TRẢ PHÍ"
                mood="dawn"
                delay={CH_END}
                size={36}
                accent
                style={{ letterSpacing: "0.14em", marginBottom: 14 }}
              />
              <KineticLine
                text="LiteLLM hoặc New-API"
                mood="dawn"
                delay={CH_END + 10}
                size={70}
              />
              <div
                style={{
                  marginTop: 14,
                  fontFamily: displayFont,
                  fontSize: 38,
                  fontWeight: 500,
                  color: pal.muted,
                }}
              >
                Quản lý nhiều nhà cung cấp trả phí
              </div>
            </div>

            {/* Clean golden horizon divider */}
            <div
              style={{
                width: "100%",
                height: 3,
                backgroundColor: "rgba(252,211,77,0.22)",
              }}
            >
              <div
                style={{
                  width: `${dividerW}%`,
                  height: "100%",
                  backgroundColor: pal.accent,
                }}
              />
            </div>

            {/* Lower tier: Self-host free channels → OFM */}
            <div
              style={{
                opacity: ofmP,
                transform: `translateY(${(1 - ofmP) * 24}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 36,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: pal.accent,
                  marginBottom: 14,
                  textShadow: "0 4px 20px rgba(0,0,0,0.85)",
                }}
              >
                TỰ HOST NHẸ GOM KÊNH MIỄN PHÍ
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 90,
                  fontWeight: 700,
                  lineHeight: 1.04,
                  color: pal.accent,
                  textShadow: `0 6px 34px rgba(0,0,0,0.85), 0 0 38px ${pal.glow}`,
                }}
              >
                Our Free Model
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: displayFont,
                  fontSize: 40,
                  fontWeight: 500,
                  color: pal.text,
                }}
              >
                JavaScript thuần · 3 chuẩn · 0 đồng
              </div>
            </div>
          </div>
        )}
      </SimWorld>

      {f >= CH_END && f < OFM_AT && (
        <Subtitle
          text="Nhiều key trả phí chọn LiteLLM hoặc New-API."
          mood="dawn"
          from={CH_END}
        />
      )}
      {f >= OFM_AT && (
        <Subtitle
          text="Tự host nhẹ gom kênh miễn phí hãy thử OFM."
          mood="dawn"
          from={OFM_AT}
        />
      )}

      {f < CH_END && (
        <ChapterCard
          chapterNum="CHƯƠNG 04"
          title="Chọn đúng gateway"
          subtitle="Phù hợp đúng bài toán của VPS bạn đang chạy."
          mood="dawn"
          duration={CH_END}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 11: Serene warm developer closing shot, camera shake settles smoothly to 0.
export const Scene11: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.dawn;
  const CTA_AT = 259; // Exact downbeat 5470

  // Camera shake smoothly settles to 0 as the simulation lands.
  const calmShake = interpolate(f, [0, 200], [1.2, 0], {
    extrapolateRight: "clamp",
  });

  const lineW = interpolate(f, [CTA_AT, CTA_AT + 45], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S11_MEDIA}
        mood="dawn"
        globalStart={SCENE_START.s11}
        shake={calmShake}
        zoomDrift={0.07}
      >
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
            text="Lưu lại để cài trên VPS Linux"
            mood="dawn"
            delay={8}
            size={68}
          />

          <LiveCounter
            label="AI GATEWAY TỰ HOST"
            value="0"
            unit="ĐỒNG"
            secondary="DeepSeek · Kimi · GLM · Qwen"
            mood="dawn"
            delay={18}
            align="center"
            valueSize={210}
            accentValue
          />

          <div style={{ width: "100%" }}>
            <div
              style={{
                width: "100%",
                height: 3,
                backgroundColor: "rgba(252,211,77,0.26)",
                marginBottom: 26,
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

            <KineticLine
              text="Follow để săn thêm kèo self-host"
              mood="dawn"
              delay={CTA_AT}
              size={50}
              accent
            />
          </div>
        </div>
      </SimWorld>

      {f < CTA_AT ? (
        <Subtitle
          text="Lưu video để thử cài ngay trên VPS Linux."
          mood="dawn"
          from={10}
        />
      ) : (
        <Subtitle
          text="Follow để săn thêm kèo AI VPS 0 đồng."
          mood="dawn"
          from={CTA_AT}
        />
      )}
    </AbsoluteFill>
  );
};
