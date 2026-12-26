import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Brand, hit, sans, snap } from "../../kit";
import {
  Atmosphere,
  FootageCredit,
  ItalicSubtitle,
  SimStage,
  TelemetryCounter,
  WorldFootage,
} from "./SimFrame";
import {
  EASE_IN_OUT,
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

// Long Shot 1 (s1 + s2, frames 0 -> 911):
// s1: Pushing a 95B / 58 GiB model into a 24 GB RTX 3090 -> VRAM ceiling breach (red shift + tremor).
// s2: Pulling out to a 96 GB enterprise GPU rack (llama.cpp on RTX PRO 6000, 118 -> 146 tok/s MTP).
export const Shot1Fit: React.FC = () => {
  const f = useCurrentFrame();
  const shotLen = SHOTS.fit.len + TRANSITION_FRAMES;
  const s2At = SCENES.s2.start; // 388

  // Smooth optical cross-dissolve inside Shot 1 from GPU macro to 96 GB data center racks at s2.
  const rackMix = interpolate(f, [s2At - 10, s2At + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_IN_OUT,
  });

  // Live VRAM demand ticks up smoothly from 12.0 -> 58.0 GiB during s1, breaching 24 GB around f=120.
  const vramS1 = interpolate(f, [18, 220], [12.0, 58.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // At s2, counter expands smoothly from 58.0 -> 96.0 GB enterprise VRAM.
  const vramLive =
    f < s2At
      ? vramS1
      : interpolate(f, [s2At, s2At + 95], [58.0, 96.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        });

  // Throughput readout ticks smoothly in s2: 0 -> 118 tok/s, then climbs to 146 tok/s with MTP.
  const mtpAt = snap(MAP.downbeats, s2At + 240);
  const tokBase = interpolate(f, [s2At + 60, s2At + 190], [0, 118], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const tokMtp = interpolate(f, [mtpAt, mtpAt + 60], [118, 146], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const tokLive = f < mtpAt ? tokBase : tokMtp;

  // Breach intensity rises sharply once VRAM exceeds 24 GB during s1, then clears in s2.
  const breach =
    f < s2At
      ? interpolate(vramS1, [23.5, 34, 58], [0, 0.72, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(f, [s2At, s2At + 28], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const beatKick = hit(MAP.downbeats, f, 12);
  const shakeIntensity = 0.14 + breach * 0.65 + (f >= s2At ? 0.18 : 0);

  // Horizontal scale axis zooms smoothly from 64 GB ceiling (s1) to 100 GB ceiling (s2).
  const axisMax = interpolate(rackMix, [0, 1], [64, 100]);
  const rtx3090Pct = (24 / axisMax) * 100;
  const modelPct = (Math.min(58, vramS1) / axisMax) * 100;
  const pro6000Pct = (96 / axisMax) * 100;

  const headlineS1 = fadeIn(f, 12, 16);
  const s1SubOut = interpolate(f, [s2At - 18, s2At - 4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineS2 = fadeIn(f, s2At + 10, 16);
  const statsS2 = fadeIn(f, s2At + 85, 18);

  const counterAccent =
    f < s2At
      ? breach > 0.35
        ? PALETTE.breachRed
        : PALETTE.coldBlue
      : PALETTE.coldBlue;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.void }}>
      {/* World Plate A: RTX GPU hardware close-up (s1) */}
      <WorldFootage
        file="footage/graphics-card-gpu-computer-hardware-pixabay-15793.mp4"
        globalFrame={f}
        localFrame={f}
        shotLen={shotLen}
        shakeIntensity={shakeIntensity}
        playbackRate={0.88}
        opacity={1 - rackMix}
        zoomFrom={1.08}
        zoomTo={1.2}
        filter="brightness(0.66) contrast(1.16) saturate(0.98)"
      />

      {/* World Plate B: Enterprise 96 GB data center racks (s2) */}
      {rackMix > 0.01 && (
        <WorldFootage
          file="footage/server-rack-data-center-lights-pixabay-377885.mp4"
          globalFrame={f}
          localFrame={Math.max(0, f - s2At)}
          shotLen={shotLen - s2At}
          shakeIntensity={shakeIntensity}
          playbackRate={1}
          opacity={rackMix}
          zoomFrom={1.06}
          zoomTo={1.16}
          filter="brightness(0.62) contrast(1.18) saturate(0.90)"
        />
      )}

      {/* Atmospheric color grade: cold high-altitude blue -> red VRAM breach -> cold server blue */}
      <Atmosphere
        tint={f < s2At ? PALETTE.deepCold : "#082038"}
        tintOpacity={0.38}
        dangerPulse={breach * (0.68 + 0.18 * beatKick)}
      />

      {/* Opening Cloudcode lockup on s1 only */}
      {f < s2At + 8 && (
        <div style={{ opacity: s1SubOut }}>
          <Brand />
        </div>
      )}

      {/* Small corner credit switching cleanly with the world plate */}
      <FootageCredit author={rackMix < 0.5 ? "macdanet" : "mignic"} />

      {/* Live Ticking Telemetry Counter */}
      <TelemetryCounter
        label={f < s2At ? "MODEL WEIGHTS" : "SERVER VRAM"}
        value={vramLive.toFixed(1)}
        unit={f < s2At ? "GiB" : "GB"}
        accent={counterAccent}
        secondaryLabel={f < s2At ? "RTX 3090" : f < mtpAt ? "LLAMA.CPP" : "WITH MTP"}
        secondaryValue={f < s2At ? "24" : `${Math.round(tokLive)}`}
        secondaryUnit={f < s2At ? "GB" : "tok/s"}
        secondaryAccent={
          f < s2At
            ? breach > 0.35
              ? PALETTE.breachRed
              : PALETTE.inkSoft
            : f >= mtpAt
              ? PALETTE.streamTeal
              : PALETTE.coldBlue
        }
      />

      {/* Center Stage: Open-air Precision VRAM Horizon Gauge (no cards/panels) */}
      <SimStage style={{ justifyContent: "space-between", paddingTop: 24, paddingBottom: 24 }}>
        {/* Shot Headline — swaps cleanly in place between s1 and s2 */}
        <div style={{ position: "relative", minHeight: 150 }}>
          {f < s2At + 6 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: headlineS1 * s1SubOut,
                transform: `translateY(${((1 - headlineS1) * 18).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 64,
                  lineHeight: 1.12,
                  color: PALETTE.ink,
                  textWrap: "balance",
                  textShadow: "0 4px 24px rgba(0,0,0,0.88)",
                }}
              >
                Model 95B trên RTX 3090?
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: geoFont,
                  fontSize: 36,
                  fontWeight: 500,
                  color: breach > 0.4 ? PALETTE.breachRed : PALETTE.inkSoft,
                  textShadow: "0 2px 14px rgba(0,0,0,0.9)",
                }}
              >
                {breach > 0.4
                  ? "Vượt giới hạn 24 GB VRAM của RTX 3090"
                  : "NemoChonk-95B cần ~58 GiB VRAM"}
              </div>
            </div>
          )}

          {f >= s2At - 4 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: headlineS2,
                transform: `translateY(${((1 - headlineS2) * 18).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 64,
                  lineHeight: 1.12,
                  color: PALETTE.ink,
                  textWrap: "balance",
                  textShadow: "0 4px 24px rgba(0,0,0,0.88)",
                }}
              >
                Thường cần GPU 96 GB
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: geoFont,
                  fontSize: 36,
                  fontWeight: 500,
                  color: PALETTE.coldBlue,
                  textShadow: "0 2px 14px rgba(0,0,0,0.9)",
                }}
              >
                llama.cpp trên RTX PRO 6000 · 96 GB VRAM
              </div>
            </div>
          )}
        </div>

        {/* Open-air Hairline Memory Scale Gauge */}
        <div style={{ width: STAGE_W }}>
          {/* Ruler labels above track */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: geoFont,
              fontSize: 34,
              fontWeight: 500,
              color: PALETTE.inkSoft,
              marginBottom: 16,
              fontVariantNumeric: "tabular-nums",
              textShadow: "0 2px 12px rgba(0,0,0,0.9)",
            }}
          >
            <span>0 GB</span>
            <span style={{ color: breach > 0.3 ? PALETTE.breachRed : PALETTE.coldBlue }}>
              {f < s2At ? "24 GB limit" : "58 GiB model"}
            </span>
            <span>{f < s2At ? "58 GiB" : "96 GB"}</span>
          </div>

          {/* Hairline bar track */}
          <div
            style={{
              position: "relative",
              height: 36,
              width: "100%",
              borderTop: `2px solid ${PALETTE.hairline}`,
              borderBottom: `2px solid ${PALETTE.hairline}`,
              overflow: "visible",
            }}
          >
            {/* 96 GB enterprise capacity envelope (fades in during s2) */}
            {rackMix > 0.05 && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 3,
                  bottom: 3,
                  width: `${pro6000Pct}%`,
                  borderRight: `3px solid ${PALETTE.coldBlue}`,
                  background: "rgba(125, 211, 252, 0.14)",
                  opacity: rackMix,
                }}
              />
            )}

            {/* 24 GB fit zone */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 4,
                bottom: 4,
                width: `${Math.min(modelPct, rtx3090Pct)}%`,
                background:
                  f < s2At
                    ? "linear-gradient(90deg, rgba(125,211,252,0.55) 0%, rgba(125,211,252,0.92) 100%)"
                    : "linear-gradient(90deg, rgba(125,211,252,0.45) 0%, rgba(62,232,181,0.85) 100%)",
              }}
            />

            {/* Overflow beyond 24 GB -> glowing red in s1, calm cyan-teal in s2 when inside 96 GB */}
            {modelPct > rtx3090Pct && (
              <div
                style={{
                  position: "absolute",
                  left: `${rtx3090Pct}%`,
                  top: 4,
                  bottom: 4,
                  width: `${modelPct - rtx3090Pct}%`,
                  background:
                    f < s2At
                      ? `linear-gradient(90deg, rgba(255,82,82,0.85) 0%, rgba(255,82,82,1) 100%)`
                      : `linear-gradient(90deg, rgba(62,232,181,0.72) 0%, rgba(125,211,252,0.85) 100%)`,
                  boxShadow:
                    f < s2At ? "0 0 28px rgba(255,82,82,0.65)" : "0 0 18px rgba(125,211,252,0.35)",
                }}
              />
            )}

            {/* Vertical 24 GB RTX 3090 threshold reticle */}
            <div
              style={{
                position: "absolute",
                left: `${rtx3090Pct}%`,
                top: -16,
                bottom: -16,
                width: 3,
                background: f < s2At ? PALETTE.breachRed : "rgba(255,255,255,0.45)",
              }}
            />
          </div>

          {/* Lower telemetry detail rows — clean open typography */}
          <div style={{ marginTop: 34, minHeight: 150 }}>
            {f < s2At ? (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  opacity: fadeIn(f, 26, 16) * s1SubOut,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: geoFont,
                      fontSize: 34,
                      color: PALETTE.inkDim,
                      letterSpacing: "0.08em",
                    }}
                  >
                    RTX 3090 CEILING
                  </div>
                  <div
                    style={{
                      fontFamily: numFont,
                      fontSize: 66,
                      fontWeight: 700,
                      color: PALETTE.ink,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    24 GB VRAM
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: geoFont,
                      fontSize: 34,
                      color: PALETTE.breachRed,
                      letterSpacing: "0.08em",
                    }}
                  >
                    OVERFLOW
                  </div>
                  <div
                    style={{
                      fontFamily: numFont,
                      fontSize: 66,
                      fontWeight: 700,
                      color: PALETTE.breachRed,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    +{Math.max(0, vramS1 - 24).toFixed(1)} GiB
                  </div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  opacity: statsS2,
                  transform: `translateY(${((1 - statsS2) * 14).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: geoFont,
                      fontSize: 34,
                      color: PALETTE.inkDim,
                      letterSpacing: "0.08em",
                    }}
                  >
                    LLAMA.CPP BASE
                  </div>
                  <div
                    style={{
                      fontFamily: numFont,
                      fontSize: 68,
                      fontWeight: 700,
                      color: PALETTE.ink,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    118 tok/s
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: geoFont,
                      fontSize: 34,
                      color: PALETTE.streamTeal,
                      letterSpacing: "0.08em",
                    }}
                  >
                    VỚI MTP DRAFT
                  </div>
                  <div
                    style={{
                      fontFamily: numFont,
                      fontSize: 68,
                      fontWeight: 700,
                      color: PALETTE.streamTeal,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    146 tok/s
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </SimStage>

      {/* Centred low serif italic subtitle — one short line per beat */}
      <ItalicSubtitle
        text="58 GiB vượt xa 24 GB VRAM của RTX 3090."
        localFrame={f}
        appearAt={20}
        disappearAt={s2At - 8}
      />
      <ItalicSubtitle
        text="llama.cpp thường cần GPU 96 GB như PRO 6000."
        localFrame={f}
        appearAt={s2At + 14}
      />
    </AbsoluteFill>
  );
};
