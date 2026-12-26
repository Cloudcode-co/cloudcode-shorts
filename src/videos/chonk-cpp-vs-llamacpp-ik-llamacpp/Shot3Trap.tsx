import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { hit, mono, sans, snap } from "../../kit";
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
} from "./styles";

// Long Shot 3 (s5 + s6, frames 1873 -> 2887):
// Contains the BIG BEATMAP DROP at global frame 1924 (32.067s -> local frame 51)!
// s5: ik_llama.cpp has 0 GitHub releases -> must clone & cmake build C++ from source.
// s6: Drops Vulkan/ROCm/Metal + RED ALERT warning: avoid -rtr flag in hybrid MoE -> pivots to chonk.cpp CUDA + Vulkan.
export const Shot3Trap: React.FC = () => {
  const f = useCurrentFrame();
  const globalF = SHOTS.trap.start + f;
  const shotLen = SHOTS.trap.len + TRANSITION_FRAMES;
  const s6Local = SCENES.s6.start - SHOTS.trap.start; // 502

  // Beatmap drop is at globalF = 1924 (local frame 51)!
  const dropLocal = MAP.drops[0] - SHOTS.trap.start; // 51
  const dropFlash =
    f < dropLocal
      ? 0
      : interpolate(f - dropLocal, [0, 14], [0.42, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        });

  // Key beat-snapped moments inside s6
  const vulkanDropAt = snap(MAP.beats, SHOTS.trap.start + s6Local + 78) - SHOTS.trap.start;
  const rtrAlertAt = snap(MAP.downbeats, SHOTS.trap.start + s6Local + 165) - SHOTS.trap.start;
  const chonkPivotAt = snap(MAP.downbeats, SHOTS.trap.start + s6Local + 355) - SHOTS.trap.start;

  // Red alert ramps sharply during s6 -rtr warning, then clears cleanly on chonk.cpp pivot.
  const redAlert =
    f < rtrAlertAt
      ? f < s6Local
        ? interpolate(f, [dropLocal, dropLocal + 60], [0.22, 0.14], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(f, [s6Local, rtrAlertAt], [0.25, 0.6], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
      : f < chonkPivotAt
        ? 0.92
        : interpolate(f, [chonkPivotAt, chonkPivotAt + 28], [0.92, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  const beatKick = hit(MAP.beats, globalF, 10);
  const dropKick = f < dropLocal ? 0 : hit([dropLocal], f, 18);
  const shakeIntensity = 0.25 + redAlert * 0.58 + dropKick * 0.65;

  const headlineReveal = fadeIn(f, 8, 14);
  const s5Item1 = fadeIn(f, dropLocal, 14);
  const s5Item2 = fadeIn(f, dropLocal + 90, 14);
  const s5Item3 = fadeIn(f, dropLocal + 185, 14);

  const s6Reveal = fadeIn(f, s6Local + 10, 14);
  const rtrReveal = fadeIn(f, rtrAlertAt, 14);
  const pivotReveal = fadeIn(f, chonkPivotAt, 16);

  const isPivot = f >= chonkPivotAt;
  const accent = isPivot
    ? PALETTE.streamTeal
    : f >= rtrAlertAt
      ? PALETTE.breachRed
      : PALETTE.warmAmber;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.void }}>
      {/* Continuous dark code/compile/failure terminal footage */}
      <WorldFootage
        file="footage/developer-coding-linux-terminal-night-pixabay-14214.mp4"
        globalFrame={globalF}
        localFrame={f}
        shotLen={shotLen}
        shakeIntensity={shakeIntensity}
        playbackRate={1}
        zoomFrom={1.08}
        zoomTo={1.2}
        filter="brightness(0.60) contrast(1.24) saturate(0.90)"
      />

      {/* Atmospheric color shifts: amber caution -> RED ALERT on -rtr -> clean emerald on chonk.cpp */}
      <Atmosphere
        tint={isPivot ? PALETTE.deepTeal : f >= s6Local ? PALETTE.deepRed : PALETTE.deepAmber}
        tintOpacity={0.46}
        dangerPulse={redAlert * (0.72 + 0.16 * beatKick)}
      />

      {/* Crisp kinetic impact flash on the beatmap DROP (f = 1924) */}
      {dropFlash > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#FFE4E4",
            opacity: dropFlash,
            pointerEvents: "none",
          }}
        />
      )}

      <FootageCredit author="voltamax" />

      {/* Live Telemetry Counter */}
      <TelemetryCounter
        label={
          isPivot
            ? "CHONK.CPP BACKENDS"
            : f < rtrAlertAt
              ? "IK_LLAMA.CPP RELEASES"
              : "HYBRID MOE WARNING"
        }
        value={isPivot ? "2" : f < rtrAlertAt ? "0" : "-rtr"}
        unit={isPivot ? "CUDA + VK" : f < rtrAlertAt ? "BINARIES" : "AVOID"}
        accent={accent}
        secondaryLabel={isPivot ? "BUILD" : f < s6Local ? "MODE" : "FALLBACK"}
        secondaryValue={isPivot ? "1 LINE" : f < s6Local ? "CMAKE" : "CPU"}
        secondaryAccent={isPivot ? PALETTE.streamTeal : PALETTE.breachRed}
      />

      {/* Center Stage: Open-air Build & Flag Telemetry — transforms into Red-Alert -rtr Reticle */}
      <SimStage style={{ justifyContent: "space-between", paddingTop: 22, paddingBottom: 20 }}>
        {/* Shot Headline */}
        <div style={{ opacity: headlineReveal }}>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 60,
              lineHeight: 1.12,
              color: PALETTE.ink,
              textWrap: "balance",
              textShadow: "0 4px 24px rgba(0,0,0,0.92)",
            }}
          >
            {f < s6Local ? "ik_llama.cpp phải tự build" : "Tránh -rtr khi hybrid MoE"}
          </div>
        </div>

        {/* Phase A (s5): Source-Build Constraints */}
        {f < s6Local ? (
          <div style={{ width: STAGE_W, display: "flex", flexDirection: "column", gap: 34 }}>
            {[
              {
                p: s5Item1,
                tag: "01",
                title: "Không có GitHub releases",
                sub: "Không có binary dựng sẵn để tải",
                color: PALETTE.breachRed,
              },
              {
                p: s5Item2,
                tag: "02",
                title: "Chỉ CPU AVX2+ và CUDA",
                sub: "Tối ưu quant mới, không hỗ trợ đa backend",
                color: PALETTE.warmAmber,
              },
              {
                p: s5Item3,
                tag: "03",
                title: "Phải clone và cmake build",
                sub: "Tự biên dịch C++ trên máy Linux",
                color: PALETTE.inkSoft,
              },
            ].map((row) => (
              <div
                key={row.tag}
                style={{
                  borderLeft: `4px solid ${row.color}`,
                  paddingLeft: 26,
                  opacity: row.p,
                  transform: `translateX(${((1 - row.p) * -22).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 44,
                    color: PALETTE.ink,
                    lineHeight: 1.2,
                    textShadow: "0 2px 16px rgba(0,0,0,0.95)",
                  }}
                >
                  {row.title}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: geoFont,
                    fontSize: 34,
                    color: row.color,
                    textShadow: "0 2px 12px rgba(0,0,0,0.95)",
                  }}
                >
                  {row.sub}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Phase B (s6): Dropped Backends + Red-Alert -rtr Reticle + Clean Pivot */
          <div style={{ width: STAGE_W, display: "flex", flexDirection: "column", gap: 36 }}>
            {/* Dropped backends striking out cleanly */}
            <div style={{ opacity: s6Reveal }}>
              <div
                style={{
                  fontFamily: geoFont,
                  fontSize: 34,
                  color: PALETTE.inkDim,
                  letterSpacing: "0.1em",
                  marginBottom: 14,
                }}
              >
                DROPPED IN IK_LLAMA.CPP
              </div>
              <div style={{ display: "flex", gap: 38, alignItems: "center" }}>
                {["Vulkan", "ROCm", "Metal"].map((name, idx) => {
                  const struck = f >= vulkanDropAt + idx * 14;
                  return (
                    <div
                      key={name}
                      style={{
                        position: "relative",
                        fontFamily: geoFont,
                        fontSize: 44,
                        fontWeight: 700,
                        color: struck ? "rgba(255, 110, 110, 0.62)" : PALETTE.ink,
                      }}
                    >
                      {name}
                      {struck && (
                        <div
                          style={{
                            position: "absolute",
                            left: -6,
                            right: -6,
                            top: "52%",
                            height: 4,
                            background: PALETTE.breachRed,
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Red Alert -rtr Warning Reticle (open hairline corners, NOT a filled card) */}
            <div
              style={{
                position: "relative",
                padding: "24px 0 24px 28px",
                borderLeft: `5px solid ${PALETTE.breachRed}`,
                opacity: rtrReveal,
                transform: `scale(${(0.95 + rtrReveal * 0.05).toFixed(4)})`,
              }}
            >
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 52,
                  fontWeight: 700,
                  color: PALETTE.breachRed,
                  textShadow: "0 0 28px rgba(255,82,82,0.7)",
                }}
              >
                -rtr
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: sans,
                  fontSize: 40,
                  fontWeight: 700,
                  color: PALETTE.ink,
                  lineHeight: 1.25,
                }}
              >
                Ép k-quants chạy trên CPU
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: geoFont,
                  fontSize: 34,
                  color: PALETTE.inkSoft,
                }}
              >
                Làm chậm prompt processing khi chạy hybrid MoE
              </div>
            </div>

            {/* Clean Emerald Pivot to chonk.cpp */}
            <div
              style={{
                borderTop: `2px solid ${PALETTE.streamTeal}`,
                paddingTop: 18,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                opacity: pivotReveal,
                transform: `translateY(${((1 - pivotReveal) * 14).toFixed(1)}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: geoFont,
                  fontSize: 40,
                  fontWeight: 700,
                  color: PALETTE.streamTeal,
                }}
              >
                chonk.cpp
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 38,
                  fontWeight: 700,
                  color: PALETTE.ink,
                }}
              >
                Prebuilt · CUDA + Vulkan
              </span>
            </div>
          </div>
        )}
      </SimStage>

      {/* Centred low serif italic subtitle */}
      <ItalicSubtitle
        text="ik_llama.cpp mạnh CPU nhưng không có binary sẵn."
        localFrame={f}
        appearAt={16}
        disappearAt={s6Local - 10}
      />
      <ItalicSubtitle
        text="Tự build C++, bỏ Vulkan và tránh cờ -rtr khi chạy MoE."
        localFrame={f}
        appearAt={s6Local + 16}
      />
    </AbsoluteFill>
  );
};
