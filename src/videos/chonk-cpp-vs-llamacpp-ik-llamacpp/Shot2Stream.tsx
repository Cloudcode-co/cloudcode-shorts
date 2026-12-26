import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { hit, sans, snap } from "../../kit";
import {
  Atmosphere,
  FootageCredit,
  ItalicSubtitle,
  SimStage,
  TelemetryCounter,
  WorldFootage,
} from "./SimFrame";
import {
  EASE_OUT,
  MAP,
  PALETTE,
  SCENES,
  SHOTS,
  STAGE_W,
  TRANSITION_FRAMES,
  fadeIn,
  geoFont,
  numFont,
} from "./styles";

const EXPERT_COUNT = 28; // 28 visual expert cells; 2 light up simultaneously (~7% = 6.7B / 95.2B)

// Long Shot 2 (s3 + s4, frames 911 -> 1873):
// Continuous microchip data-stream world.
// s3: Hot MoE experts stay in 24 GB VRAM; cold experts stream from RAM / NVMe.
// s4: In-place expansion to sparse 95.2B total -> 6.7B active + Compact GDP3 (48 -> 24 MiB, 1.143x).
export const Shot2Stream: React.FC = () => {
  const f = useCurrentFrame();
  const globalF = SHOTS.stream.start + f;
  const shotLen = SHOTS.stream.len + TRANSITION_FRAMES;
  const s4Local = SCENES.s4.start - SHOTS.stream.start; // 446

  // Counter smoothly transitions:
  // s3: streaming experts locking into 24.0 GB VRAM
  // s4: 95.2 B total params sweeping down to 6.7 B active per pass
  const activeParams =
    f < s4Local
      ? 95.2
      : interpolate(f, [s4Local + 16, s4Local + 155], [95.2, 6.7], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        });

  const gdp3At = snap(MAP.downbeats, SHOTS.stream.start + s4Local + 215) - SHOTS.stream.start;
  const stateMiB = interpolate(f, [gdp3At, gdp3At + 80], [48.0, 24.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Streaming packet offset running continuously along the SVG conduits
  const flowPhase = (f * 3.8) % 100;
  // Deterministic active expert pair cycling cleanly on every beat
  const beatIdx = Math.floor(f / MAP.period);
  const activeA = (beatIdx * 5 + 3) % EXPERT_COUNT;
  const activeB = (beatIdx * 11 + 17) % EXPERT_COUNT;

  const beatPulse = hit(MAP.beats, globalF, 10);
  const shakeIntensity = f < s4Local ? 0.24 : 0.32 + beatPulse * 0.14;

  const s3Reveal = fadeIn(f, 10, 16);
  const s4Reveal = fadeIn(f, s4Local + 12, 18);
  const gdp3Reveal = fadeIn(f, gdp3At, 16);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.void }}>
      {/* Continuous microchip & data-stream world */}
      <WorldFootage
        file="footage/microchip-circuit-board-data-stream-pixabay-100939.mp4"
        globalFrame={globalF}
        localFrame={f}
        shotLen={shotLen}
        shakeIntensity={shakeIntensity}
        playbackRate={0.82}
        loopFrames={1020}
        zoomFrom={1.06}
        zoomTo={1.19}
        filter="brightness(0.58) contrast(1.2) saturate(1.08)"
      />

      {/* Cold teal atmospheric grade shifting slightly warmer emerald on s4 */}
      <Atmosphere
        tint={f < s4Local ? PALETTE.deepCold : PALETTE.deepTeal}
        tintOpacity={0.40}
      />

      <FootageCredit author="tommyvideo" />

      {/* Live Ticking Telemetry Counter */}
      <TelemetryCounter
        label={f < s4Local ? "CHONK.CPP WEIGHTS" : "ACTIVE PER TOKEN"}
        value={activeParams.toFixed(1)}
        unit="B"
        accent={f < s4Local ? PALETTE.coldBlue : PALETTE.streamTeal}
        secondaryLabel={f < gdp3At ? "RTX 3090" : "GDP3 STATE"}
        secondaryValue={f < gdp3At ? "24" : `${Math.round(stateMiB)}`}
        secondaryUnit={f < gdp3At ? "GB" : "MiB"}
        secondaryAccent={f < gdp3At ? PALETTE.coldBlue : PALETTE.warmAmber}
      />

      {/* Center Stage: Live Sparse MoE Routing Schematic -> builds up in place into Sparse Matrix + GDP3 */}
      <SimStage style={{ justifyContent: "space-between", paddingTop: 14, paddingBottom: 14 }}>
        {/* Shot Headline */}
        <div style={{ opacity: s3Reveal }}>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 56,
              lineHeight: 1.12,
              color: PALETTE.ink,
              textWrap: "balance",
              textShadow: "0 4px 22px rgba(0,0,0,0.9)",
            }}
          >
            {f < s4Local ? "Hot expert VRAM, còn lại stream" : "95.2B tổng, 6.7B kích hoạt"}
          </div>
        </div>

        {/* Open-air Vector Conduit & Sparse Expert Grid (no card boxes) */}
        <div style={{ width: STAGE_W }}>
          {/* Tier 1: Cold Experts in RAM / NVMe */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderBottom: `2px solid ${PALETTE.hairline}`,
              paddingBottom: 12,
              opacity: fadeIn(f, 22, 16),
            }}
          >
            <span
              style={{
                fontFamily: geoFont,
                fontSize: 36,
                fontWeight: 700,
                color: PALETTE.coldBlue,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
              }}
            >
              RAM / NVMe
            </span>
            <span
              style={{
                fontFamily: sans,
                fontSize: 34,
                fontWeight: 500,
                color: PALETTE.inkSoft,
                whiteSpace: "nowrap",
              }}
            >
              Cold experts · stream
            </span>
          </div>

          {/* Animated SVG Routing Conduits */}
          <svg
            width={STAGE_W}
            height={92}
            viewBox={`0 0 ${STAGE_W} 92`}
            style={{ display: "block", overflow: "visible" }}
          >
            {[0.18, 0.39, 0.61, 0.82].map((ratio, idx) => {
              const x = ratio * STAGE_W;
              const cy = ((flowPhase + idx * 27) % 100) * 0.82 + 5;
              return (
                <g key={idx}>
                  <line
                    x1={x}
                    y1={4}
                    x2={x}
                    y2={88}
                    stroke={PALETTE.coldBlue}
                    strokeOpacity={0.38}
                    strokeWidth={2}
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx={x}
                    cy={cy}
                    r={6.5}
                    fill={idx % 2 === 0 ? PALETTE.streamTeal : PALETTE.coldBlue}
                    opacity={0.95}
                  />
                </g>
              );
            })}
          </svg>

          {/* Tier 2: Hot Experts in RTX 3090 24 GB VRAM */}
          <div
            style={{
              borderTop: `3px solid ${PALETTE.streamTeal}`,
              paddingTop: 14,
              opacity: fadeIn(f, 34, 16),
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontFamily: geoFont,
                  fontSize: 36,
                  fontWeight: 700,
                  color: PALETTE.streamTeal,
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                RTX 3090 · 24 GB
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  fontWeight: 500,
                  color: PALETTE.ink,
                  whiteSpace: "nowrap",
                }}
              >
                Hot MoE experts
              </span>
            </div>

            {/* 28-node Sparse MoE Activation Matrix — only 2 nodes fire per token (~7%) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(14, 1fr)",
                gap: 9,
                opacity: f < s4Local ? 0.62 : 1,
              }}
            >
              {Array.from({ length: EXPERT_COUNT }).map((_, i) => {
                const isHot = i === activeA || i === activeB;
                const scale = isHot ? 1.08 + beatPulse * 0.14 : 1;
                return (
                  <div
                    key={i}
                    style={{
                      height: 34,
                      borderRadius: 4,
                      background: isHot ? PALETTE.streamTeal : "rgba(125, 211, 252, 0.14)",
                      border: isHot
                        ? `2px solid #A7F3D0`
                        : "1px solid rgba(125, 211, 252, 0.28)",
                      boxShadow: isHot ? "0 0 22px rgba(62, 232, 181, 0.85)" : "none",
                      transform: `scale(${scale.toFixed(3)})`,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* s4 In-Place Addition: Compact GDP3 CUDA Kernel Telemetry */}
          {f >= s4Local && (
            <div
              style={{
                marginTop: 28,
                opacity: s4Reveal,
                transform: `translateY(${((1 - s4Reveal) * 14).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: geoFont,
                    fontSize: 34,
                    color: PALETTE.warmAmber,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Compact GDP3 · RTX 3090
                </span>
                <span
                  style={{
                    fontFamily: numFont,
                    fontSize: 44,
                    fontWeight: 700,
                    color: PALETTE.streamTeal,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                    opacity: gdp3Reveal,
                  }}
                >
                  1.143x decode
                </span>
              </div>

              {/* State halving hairline bar: 48 MiB -> 24 MiB */}
              <div
                style={{
                  position: "relative",
                  height: 16,
                  width: "100%",
                  background: "rgba(255,255,255,0.14)",
                  borderRadius: 2,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(stateMiB / 48) * 100}%`,
                    background: `linear-gradient(90deg, ${PALETTE.warmAmber} 0%, ${PALETTE.streamTeal} 100%)`,
                    borderRadius: 2,
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: geoFont,
                  fontSize: 34,
                  color: PALETTE.inkSoft,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <span>State: 48 → {Math.round(stateMiB)} MiB</span>
                <span style={{ color: PALETTE.inkDim }}>6.7B / 95.2B</span>
              </div>
            </div>
          )}
        </div>
      </SimStage>

      {/* Centred low serif italic subtitle */}
      <ItalicSubtitle
        text="Hot expert ở VRAM, phần lạnh stream từ RAM và NVMe."
        localFrame={f}
        appearAt={16}
        disappearAt={s4Local - 8}
      />
      <ItalicSubtitle
        text="Chỉ 6.7B tham số kích hoạt mỗi lượt trên GPU 24 GB."
        localFrame={f}
        appearAt={s4Local + 16}
      />
    </AbsoluteFill>
  );
};
