import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Loop, OffthreadVideo, interpolate } from "remotion";
import { BRAND_SPACE, SAFE, SIDE_CROP, hit, sectionAt, videoAsset } from "../../kit";
import {
  EASE_OUT,
  MAP,
  PALETTE,
  SLUG,
  STAGE_W,
  cameraShake,
  geoFont,
  numFont,
  serifItalic,
} from "./styles";

// Full-bleed moving footage plate with continuous drift, subtle beat pump, and camera shake.
export const WorldFootage: React.FC<{
  file: string;
  globalFrame: number;
  localFrame: number;
  shotLen: number;
  shakeIntensity: number;
  playbackRate?: number;
  loopFrames?: number;
  objectPosition?: string;
  opacity?: number;
  zoomFrom?: number;
  zoomTo?: number;
  filter?: string;
}> = ({
  file,
  globalFrame,
  localFrame,
  shotLen,
  shakeIntensity,
  playbackRate = 1,
  loopFrames,
  objectPosition = "50% 50%",
  opacity = 1,
  zoomFrom = 1.07,
  zoomTo = 1.17,
  filter = "brightness(0.56) contrast(1.12) saturate(0.92)",
}) => {
  const sec = sectionAt(MAP, globalFrame);
  // Restrained beat pump on background only; halved when voice talks / quiet sections.
  const pump =
    sec.energy > 0.65
      ? 0.012 * hit(MAP.beats, globalFrame, 10) + 0.016 * hit(MAP.downbeats, globalFrame, 12)
      : sec.energy > 0.35
        ? 0.008 * hit(MAP.downbeats, globalFrame, 12)
        : 0;

  const driftScale = interpolate(localFrame, [0, shotLen], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const { x, y, rot } = cameraShake(globalFrame, shakeIntensity);

  const videoEl = (
    <OffthreadVideo
      src={videoAsset(SLUG, file)}
      muted
      playbackRate={playbackRate}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition,
      }}
    />
  );

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(driftScale + pump).toFixed(4)}) rotate(${rot.toFixed(3)}deg)`,
          filter,
        }}
      >
        {loopFrames ? <Loop durationInFrames={loopFrames}>{videoEl}</Loop> : videoEl}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Atmospheric color grade + cinematic vignette + top/bottom contrast scrims (no boxes/cards).
export const Atmosphere: React.FC<{
  tint: string;
  tintOpacity?: number;
  dangerPulse?: number;
}> = ({ tint, tintOpacity = 0.28, dangerPulse = 0 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {/* Story-driven atmospheric tint */}
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${tint} 0%, rgba(5,9,17,0.12) 48%, ${tint} 100%)`,
        opacity: tintOpacity,
      }}
    />
    {/* Red warning peripheral pulse when something goes wrong */}
    {dangerPulse > 0.01 && (
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(255,40,40,0.06) 22%, rgba(165,12,18,0.68) 100%)",
          opacity: dangerPulse,
        }}
      />
    )}
    {/* Top & bottom cinema scrims so open-air telemetry & italic subtitles stay effortless to read */}
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(4,7,14,0.80) 0%, rgba(4,7,14,0.24) 24%, rgba(4,7,14,0.14) 56%, rgba(4,7,14,0.72) 78%, rgba(4,7,14,0.90) 100%)",
      }}
    />
    {/* Radial cinema vignette */}
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 40%, rgba(3,6,12,0.68) 100%)",
      }}
    />
  </AbsoluteFill>
);

// Discreet footage credit in the upper-right safe corner (always >= 34px, above TikTok's right buttons).
export const FootageCredit: React.FC<{ author: string; opacity?: number }> = ({
  author,
  opacity = 1,
}) => (
  <div
    style={{
      position: "absolute",
      top: SAFE.top + 6,
      right: SIDE_CROP + 36,
      fontFamily: geoFont,
      fontSize: 34,
      fontWeight: 500,
      letterSpacing: "0.02em",
      color: "rgba(232, 241, 250, 0.50)",
      textShadow: "0 2px 10px rgba(0,0,0,0.8)",
      opacity,
      zIndex: 8,
    }}
  >
    Pixabay · {author}
  </div>
);

// Live ticking telemetry counter anchored consistently across all 5 long shots:
// small spaced label (>=34px), big tabular numerals, small unit beside it.
export const TelemetryCounter: React.FC<{
  label: string;
  value: string;
  unit: string;
  accent?: string;
  secondaryLabel?: string;
  secondaryValue?: string;
  secondaryUnit?: string;
  secondaryAccent?: string;
}> = ({
  label,
  value,
  unit,
  accent = PALETTE.coldBlue,
  secondaryLabel,
  secondaryValue,
  secondaryUnit,
  secondaryAccent = PALETTE.inkSoft,
}) => (
  <div
    style={{
      position: "absolute",
      top: SAFE.top + BRAND_SPACE + 12,
      left: SAFE.left,
      width: STAGE_W,
      zIndex: 6,
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
      <div style={{ flexShrink: 0 }}>
        <div
          style={{
            fontFamily: geoFont,
            fontSize: 34,
            fontWeight: 500,
            letterSpacing: "0.12em",
            color: accent,
            lineHeight: 1.1,
            marginBottom: 8,
            whiteSpace: "nowrap",
            textShadow: "0 2px 14px rgba(0,0,0,0.85)",
          }}
        >
          {label}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <span
            style={{
              fontFamily: numFont,
              fontSize: 130,
              fontWeight: 700,
              lineHeight: 0.88,
              color: PALETTE.ink,
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "-0.01em",
              textShadow: "0 6px 26px rgba(0,0,0,0.75)",
            }}
          >
            {value}
          </span>
          {unit && (
            <span
              style={{
                fontFamily: geoFont,
                fontSize: 36,
                fontWeight: 700,
                color: accent,
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
                textShadow: "0 2px 14px rgba(0,0,0,0.85)",
              }}
            >
              {unit}
            </span>
          )}
        </div>
      </div>

      {secondaryValue && (
        <div
          style={{
            borderLeft: `2px solid ${PALETTE.hairline}`,
            paddingLeft: 24,
            paddingBottom: 6,
          }}
        >
          {secondaryLabel && (
            <div
              style={{
                fontFamily: geoFont,
                fontSize: 34,
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: PALETTE.inkDim,
                lineHeight: 1.1,
                marginBottom: 8,
                whiteSpace: "nowrap",
                textShadow: "0 2px 12px rgba(0,0,0,0.85)",
              }}
            >
              {secondaryLabel}
            </div>
          )}
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span
              style={{
                fontFamily: numFont,
                fontSize: 76,
                fontWeight: 600,
                lineHeight: 0.92,
                color: secondaryAccent,
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
                textShadow: "0 4px 18px rgba(0,0,0,0.8)",
              }}
            >
              {secondaryValue}
            </span>
            {secondaryUnit && (
              <span
                style={{
                  fontFamily: geoFont,
                  fontSize: 34,
                  fontWeight: 500,
                  color: PALETTE.inkSoft,
                  whiteSpace: "nowrap",
                  textShadow: "0 2px 12px rgba(0,0,0,0.85)",
                }}
              >
                {secondaryUnit}
              </span>
            )}
          </div>
        </div>
      )}
    </div>

    {/* Crisp hairline baseline rule below the telemetry counter */}
    <div
      style={{
        marginTop: 22,
        height: 2,
        width: "100%",
        background: `linear-gradient(90deg, ${accent} 0%, ${PALETTE.hairline} 52%, transparent 100%)`,
        opacity: 0.85,
      }}
    />
  </div>
);

// One short line of serif italic subtitle per beat, centred low inside SAFE.
export const ItalicSubtitle: React.FC<{
  text: string;
  localFrame: number;
  appearAt: number;
  disappearAt?: number;
}> = ({ text, localFrame, appearAt, disappearAt }) => {
  const enter = interpolate(localFrame, [appearAt, appearAt + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const exit =
    disappearAt !== undefined
      ? interpolate(localFrame, [disappearAt - 12, disappearAt], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })
      : 1;
  const opacity = Math.min(enter, exit);
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: SAFE.bottom + 34,
        left: SAFE.left,
        width: STAGE_W,
        textAlign: "center",
        fontFamily: serifItalic,
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: 44,
        lineHeight: 1.24,
        color: PALETTE.ink,
        textWrap: "balance",
        textShadow: "0 3px 22px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.9)",
        opacity,
        transform: `translateY(${((1 - enter) * 10).toFixed(2)}px)`,
        zIndex: 7,
      }}
    >
      {text}
    </div>
  );
};

// Center stage container sitting strictly between the TelemetryCounter and ItalicSubtitle.
export const SimStage: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      top: 560,
      bottom: SAFE.bottom + 170,
      left: SAFE.left,
      width: STAGE_W,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      zIndex: 5,
      ...style,
    }}
  >
    {children}
  </div>
);
