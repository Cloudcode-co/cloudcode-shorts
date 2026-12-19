import type { CSSProperties } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND_SPACE, easeOut, SAFE } from "../../kit";
import {
  displayFont,
  MOOD_PALETTE,
  serifItalicFont,
  type SimMood,
} from "./theme";

const TEXT_SHADOW = "0 4px 28px rgba(0, 0, 0, 0.85)";
const NUM_SHADOW = "0 8px 40px rgba(0, 0, 0, 0.78)";

// Live telemetry readout: spaced small label, big tabular numerals, unit small beside it.
// No cards, no boxes, no backgrounds behind words.
export const LiveCounter: React.FC<{
  label: string;
  value: string;
  unit?: string;
  secondary?: string;
  mood: SimMood;
  delay?: number;
  align?: "left" | "center";
  valueSize?: number;
  accentValue?: boolean;
  style?: CSSProperties;
}> = ({
  label,
  value,
  unit,
  secondary,
  mood,
  delay = 0,
  align = "left",
  valueSize = 148,
  accentValue = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const pal = MOOD_PALETTE[mood];
  const p = interpolate(frame, [delay, delay + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        opacity: p,
        transform: `translateY(${(1 - p) * 22}px) scale(${0.95 + p * 0.05})`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: displayFont,
          fontSize: 36,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: pal.accent,
          textShadow: TEXT_SHADOW,
          marginBottom: 8,
        }}
      >
        {label}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: align === "center" ? "center" : "flex-start",
          gap: 18,
          flexWrap: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: displayFont,
            fontSize: valueSize,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "-0.03em",
            fontVariantNumeric: "tabular-nums",
            color: accentValue ? pal.accent : pal.text,
            textShadow: `${NUM_SHADOW}, 0 0 42px ${pal.glow}`,
          }}
        >
          {value}
        </span>
        {unit && (
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: pal.muted,
              textShadow: TEXT_SHADOW,
            }}
          >
            {unit}
          </span>
        )}
      </div>

      {secondary && (
        <div
          style={{
            marginTop: 18,
            fontFamily: displayFont,
            fontSize: 40,
            fontWeight: 500,
            color: pal.muted,
            letterSpacing: "0.02em",
            textShadow: TEXT_SHADOW,
            textWrap: "balance",
          }}
        >
          {secondary}
        </div>
      )}
    </div>
  );
};

// One short line of serif italic subtitle per beat, centred low inside SAFE.
export const Subtitle: React.FC<{
  text: string;
  mood: SimMood;
  from?: number;
}> = ({ text, mood, from = 0 }) => {
  const frame = useCurrentFrame();
  const pal = MOOD_PALETTE[mood];
  const p = interpolate(frame, [from, from + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        bottom: SAFE.bottom + 10,
        textAlign: "center",
        fontFamily: serifItalicFont,
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: 36,
        lineHeight: 1.24,
        color: pal.text,
        textShadow: "0 3px 22px rgba(0,0,0,0.96), 0 1px 6px rgba(0,0,0,0.96)",
        textWrap: "balance",
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

// Full-bleed dark-atmospheric chapter title card (Chapters pacing).
// Plays briefly at the opening of each of the 4 chapters, then cuts straight into quick shots.
export const ChapterCard: React.FC<{
  chapterNum: string;
  title: string;
  subtitle: string;
  mood: SimMood;
  duration: number;
  hasBrand?: boolean;
}> = ({ chapterNum, title, subtitle, mood, duration, hasBrand = false }) => {
  const frame = useCurrentFrame();
  const pal = MOOD_PALETTE[mood];

  const enterP = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const exitP = interpolate(frame, [duration - 10, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [6, duration - 12], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: pal.bg,
        backgroundImage: `radial-gradient(circle at 30% 38%, ${pal.tintTop} 0%, ${pal.bg} 72%)`,
        padding: `${SAFE.top + (hasBrand ? BRAND_SPACE : 0)}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        opacity: exitP,
      }}
    >
      <div
        style={{
          fontFamily: displayFont,
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: pal.accent,
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 18}px)`,
          marginBottom: 20,
        }}
      >
        {chapterNum}
      </div>

      <div
        style={{
          fontFamily: displayFont,
          fontSize: 78,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
          color: pal.text,
          textWrap: "balance",
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 26}px) scale(${0.96 + enterP * 0.04})`,
          marginBottom: 34,
        }}
      >
        {title}
      </div>

      {/* Thin sweeping atmospheric hairline */}
      <div
        style={{
          width: "100%",
          height: 3,
          backgroundColor: "rgba(255,255,255,0.14)",
          overflow: "hidden",
          marginBottom: 34,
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

      <div
        style={{
          fontFamily: serifItalicFont,
          fontStyle: "italic",
          fontSize: 44,
          fontWeight: 500,
          lineHeight: 1.35,
          color: pal.muted,
          textWrap: "balance",
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 16}px)`,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};

// Clean floating kinetic line (no pill, no box, no background behind text).
export const KineticLine: React.FC<{
  text: string;
  mood: SimMood;
  delay?: number;
  size?: number;
  accent?: boolean;
  weight?: 500 | 700;
  style?: CSSProperties;
}> = ({
  text,
  mood,
  delay = 0,
  size = 54,
  accent = false,
  weight = 700,
  style,
}) => {
  const frame = useCurrentFrame();
  const pal = MOOD_PALETTE[mood];
  const p = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <div
      style={{
        fontFamily: displayFont,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.18,
        color: accent ? pal.accent : pal.text,
        textShadow: TEXT_SHADOW,
        textWrap: "balance",
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px)`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
