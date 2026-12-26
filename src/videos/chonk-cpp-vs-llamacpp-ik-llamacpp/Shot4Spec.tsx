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
  SHOTS,
  STAGE_W,
  TRANSITION_FRAMES,
  fadeIn,
  geoFont,
  numFont,
} from "./styles";

// Long Shot 4 (s7, frames 2887 -> 3591, 11.74s):
// Linux x86-64 host requirements over macro motherboard & RAM slots hardware.
// Builds up in place: CPU instruction set -> Python 3.10+ -> 48-64 GB system RAM arc.
export const Shot4Spec: React.FC = () => {
  const f = useCurrentFrame();
  const globalF = SHOTS.spec.start + f;
  const shotLen = SHOTS.spec.len + TRANSITION_FRAMES;

  // Snap each requirement reveal to musical beats matching voiceover cadence (10.84s = 650f)
  const cpuAt = snap(MAP.downbeats, SHOTS.spec.start + 95) - SHOTS.spec.start;
  const pyAt = snap(MAP.downbeats, SHOTS.spec.start + 265) - SHOTS.spec.start;
  const ramAt = snap(MAP.downbeats, SHOTS.spec.start + 415) - SHOTS.spec.start;

  // Live RAM telemetry sweeps 0 -> 48 -> 64 GB smoothly across the shot
  const ramLive =
    f < ramAt
      ? interpolate(f, [18, ramAt], [16, 48], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })
      : interpolate(f, [ramAt, ramAt + 115], [48, 64], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        });

  const beatPulse = hit(MAP.downbeats, globalF, 12);
  const shakeIntensity = 0.2 + beatPulse * 0.12;

  const pHead = fadeIn(f, 10, 16);
  const pCpu = fadeIn(f, cpuAt, 16);
  const pPy = fadeIn(f, pyAt, 16);
  const pRam = fadeIn(f, ramAt, 16);

  // Radial readiness arc steps cleanly as each of the 3 host checks locks in
  const readiness =
    0.15 +
    0.2 *
      interpolate(f, [cpuAt, cpuAt + 36], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT,
      }) +
    0.35 *
      interpolate(f, [pyAt, pyAt + 36], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT,
      }) +
    0.3 *
      interpolate(f, [ramAt, ramAt + 50], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT,
      });

  const R = 104;
  const CIRC = 2 * Math.PI * R;
  const dashOffset = CIRC * (1 - readiness);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.void }}>
      {/* Continuous glowing macro motherboard & RAM slot hardware */}
      <WorldFootage
        file="footage/computer-motherboard-ram-hardware-close-pixabay-5074.mp4"
        globalFrame={globalF}
        localFrame={f}
        shotLen={shotLen}
        shakeIntensity={shakeIntensity}
        playbackRate={0.62}
        loopFrames={740}
        zoomFrom={1.06}
        zoomTo={1.18}
        filter="brightness(0.60) contrast(1.18) saturate(1.0)"
      />

      {/* Precision sapphire cold-blue atmosphere warming gently toward amber near Drop */}
      <Atmosphere tint={PALETTE.deepCold} tintOpacity={0.44} />

      <FootageCredit author="tommyvideo" />

      {/* Live Telemetry Counter */}
      <TelemetryCounter
        label="SYSTEM RAM BUDGET"
        value={`${Math.round(ramLive)}`}
        unit="GB"
        accent={f >= ramAt ? PALETTE.warmAmber : PALETTE.coldBlue}
        secondaryLabel="PYTHON"
        secondaryValue="3.10+"
        secondaryUnit="64-bit"
        secondaryAccent={f >= pyAt ? PALETTE.streamTeal : PALETTE.inkDim}
      />

      {/* Center Stage: Radial Pre-Flight Readiness Arc + 3 Open-Air Spec Rows */}
      <SimStage style={{ justifyContent: "space-between", paddingTop: 22, paddingBottom: 20 }}>
        {/* Headline + Radial Gauge side-by-side */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
            opacity: pHead,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 58,
                lineHeight: 1.12,
                color: PALETTE.ink,
                textWrap: "balance",
                textShadow: "0 4px 22px rgba(0,0,0,0.92)",
              }}
            >
              Cần 48–64 GB RAM hệ thống
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: geoFont,
                fontSize: 34,
                color: PALETTE.coldBlue,
                textShadow: "0 2px 12px rgba(0,0,0,0.9)",
              }}
            >
              Yêu cầu host Linux cho chonk.cpp
            </div>
          </div>

          {/* Open vector radial readiness ring (no opaque card) */}
          <div style={{ position: "relative", width: 236, height: 236, flexShrink: 0 }}>
            <svg width={236} height={236} viewBox="0 0 236 236">
              <circle
                cx={118}
                cy={118}
                r={R}
                fill="none"
                stroke="rgba(125,211,252,0.18)"
                strokeWidth={8}
              />
              <circle
                cx={118}
                cy={118}
                r={R}
                fill="none"
                stroke={f >= ramAt ? PALETTE.warmAmber : PALETTE.streamTeal}
                strokeWidth={8}
                strokeDasharray={CIRC}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform="rotate(-90 118 118)"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: numFont,
                  fontSize: 66,
                  fontWeight: 700,
                  color: PALETTE.ink,
                  lineHeight: 0.95,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {Math.round(readiness * 100)}%
              </span>
              <span
                style={{
                  fontFamily: geoFont,
                  fontSize: 34,
                  color: PALETTE.inkDim,
                }}
              >
                READY
              </span>
            </div>
          </div>
        </div>

        {/* 3 Sequential Open-Air Spec Checks with hairline dividers */}
        <div style={{ width: STAGE_W, display: "flex", flexDirection: "column", gap: 28 }}>
          {[
            {
              p: pCpu,
              active: f >= cpuAt,
              code: "CPU",
              main: "x86-64 · AVX2, FMA, F16C, BMI2",
              accent: PALETTE.coldBlue,
            },
            {
              p: pPy,
              active: f >= pyAt,
              code: "PY",
              main: "Python 3.10+ (64-bit) trên Linux",
              accent: PALETTE.streamTeal,
            },
            {
              p: pRam,
              active: f >= ramAt,
              code: "RAM",
              main: "48–64 GB RAM cho model 95B",
              accent: PALETTE.warmAmber,
            },
          ].map((spec) => (
            <div
              key={spec.code}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                paddingBottom: 20,
                borderBottom: `2px solid ${spec.active ? spec.accent : PALETTE.hairline}`,
                opacity: 0.22 + spec.p * 0.78,
                transform: `translateY(${((1 - spec.p) * 14).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  background: spec.active ? spec.accent : "transparent",
                  border: `3px solid ${spec.accent}`,
                  boxShadow: spec.active ? `0 0 18px ${spec.accent}` : "none",
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 38,
                  color: PALETTE.ink,
                  lineHeight: 1.2,
                  textWrap: "balance",
                  textShadow: "0 2px 14px rgba(0,0,0,0.92)",
                }}
              >
                {spec.main}
              </div>
            </div>
          ))}
        </div>
      </SimStage>

      {/* Centred low serif italic subtitle */}
      <ItalicSubtitle
        text="Đổi lại: Linux x86-64 AVX2, Python 3.10+ và 48–64 GB RAM."
        localFrame={f}
        appearAt={16}
      />
    </AbsoluteFill>
  );
};
