import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  Loop,
  OffthreadVideo,
  useCurrentFrame,
} from "remotion";
import {
  CONTENT_W,
  easeOut,
  FPS,
  hit,
  SAFE,
  sans,
  sectionAt,
  mono,
  videoAsset,
} from "../../kit";
import { C, MAP, serif, serifItalic, SLUG } from "./palette";

// Clamped ease-out entrance progress (0 -> 1) from frame `delay` over `dur` frames.
export const reveal = (frame: number, delay = 0, dur = 16) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

// Subtle rise + scale from 0.96 (never scale(0)) for documentary typography & cards.
export const docEnter = (p: number, dy = 20): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px) scale(${0.96 + p * 0.04})`,
});

// Full-frame documentary stock footage: slightly desaturated, slow push-in,
// soft vignette, and gentle lower scrim for lower-third legibility.
export const DocFootage: React.FC<{
  file: string;
  len: number;
  globalStart: number;
  clipDurationSec: number;
  trimBeforeSec?: number;
  playbackRate?: number;
  objectPosition?: string;
  scrimOpacity?: number;
  dim?: number;
  pushEnd?: number;
  tint?: string;
}> = ({
  file,
  len,
  globalStart,
  clipDurationSec,
  trimBeforeSec = 0,
  playbackRate = 1,
  objectPosition = "50% 50%",
  scrimOpacity = 0.62,
  dim = 0.62,
  pushEnd = 1.075,
  tint,
}) => {
  const local = useCurrentFrame();
  const g = globalStart + local;
  const sec = sectionAt(MAP, g);
  // Subtle beat lift on background only (never text), quiet when energy < 0.65.
  const beatLift =
    sec.energy > 0.65
      ? 0.009 * hit(MAP.downbeats, g, 12) + 0.004 * hit(MAP.beats, g, 8)
      : 0;
  const push = interpolate(local, [0, Math.max(1, len)], [1.0, pushEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const trimFrames = Math.round(trimBeforeSec * FPS);
  const availFrames = Math.max(
    60,
    Math.floor(((clipDurationSec - trimBeforeSec) / playbackRate) * FPS) - 6,
  );

  const videoEl = (
    <OffthreadVideo
      src={videoAsset(SLUG, file)}
      muted
      trimBefore={trimFrames}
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
    <AbsoluteFill style={{ backgroundColor: C.black, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${push + beatLift})`,
          filter: `saturate(0.56) contrast(1.08) brightness(${dim})`,
        }}
      >
        {len > availFrames ? (
          <Loop durationInFrames={availFrames}>{videoEl}</Loop>
        ) : (
          videoEl
        )}
      </AbsoluteFill>
      {tint && (
        <AbsoluteFill
          style={{ backgroundColor: tint, mixBlendMode: "multiply", opacity: 0.42 }}
        />
      )}
      {/* Soft documentary vignette + bottom editorial readability scrim */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 78% 72% at 50% 44%, rgba(6,7,10,0.08) 0%, rgba(6,7,10,${scrimOpacity}) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,7,10,0.68) 0%, rgba(6,7,10,0.18) 32%, rgba(6,7,10,0.34) 64%, rgba(6,7,10,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Safe-area content container filling the full TikTok safe frame cleanly
// with generous breathing room above TikTok's bottom caption bar.
export const SafeFrame: React.FC<{
  children: ReactNode;
  topOffset?: number;
  style?: CSSProperties;
}> = ({ children, topOffset = 0, style }) => (
  <AbsoluteFill
    style={{
      padding: `${SAFE.top + topOffset}px ${SAFE.right}px ${SAFE.bottom + 28}px ${SAFE.left}px`,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Animated horizontal hairline rule (left-to-right wipe via scaleX).
export const HairlineRule: React.FC<{
  delay?: number;
  color?: string;
  width?: number | string;
  thickness?: number;
  style?: CSSProperties;
}> = ({ delay = 0, color = C.rule, width = "100%", thickness = 2, style }) => {
  const frame = useCurrentFrame();
  const p = reveal(frame, delay, 18);
  return (
    <div
      style={{
        width,
        height: thickness,
        backgroundColor: color,
        transformOrigin: "left center",
        transform: `scaleX(${p})`,
        opacity: 0.9,
        ...style,
      }}
    />
  );
};

// Documentary date & place stamp (only when the story provides a real date/place).
// Strictly >= 34px mono with quiet bottom rule.
export const DateStamp: React.FC<{
  text: string;
  accent?: string;
  delay?: number;
}> = ({ text, accent = C.phpBright, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = reveal(frame, delay, 14);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
      }}
    >
      <div
        style={{
          width: 18,
          height: 4,
          backgroundColor: accent,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: mono,
          fontSize: 34,
          fontWeight: 500,
          color: C.inkMuted,
          letterSpacing: "0.01em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {text}
      </span>
    </div>
  );
};

// Documentary lower-third caption in serif with left editorial vertical bar.
export const LowerThird: React.FC<{
  title: string;
  subtitle?: string;
  accent?: string;
  delay?: number;
}> = ({ title, subtitle, accent = C.phpBright, delay = 6 }) => {
  const frame = useCurrentFrame();
  const barP = reveal(frame, delay, 14);
  const textP = reveal(frame, delay + 4, 16);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        gap: 22,
        width: "100%",
      }}
    >
      <div
        style={{
          width: 5,
          backgroundColor: accent,
          transformOrigin: "top center",
          transform: `scaleY(${barP})`,
          flexShrink: 0,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          opacity: textP,
          transform: `translateY(${(1 - textP) * 14}px)`,
        }}
      >
        <div
          style={{
            fontFamily: serif,
            fontSize: 44,
            fontWeight: 600,
            lineHeight: 1.2,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontFamily: sans,
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.3,
              color: C.inkMuted,
              textWrap: "pretty",
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

// Documentary chapter title card on deep film black (#06070A).
export const ChapterCard: React.FC<{
  chapter: string;
  title: string;
  subtitle: string;
  accent: string;
  stamp?: string;
}> = ({ chapter, title, subtitle, accent, stamp }) => {
  const frame = useCurrentFrame();
  const pChap = reveal(frame, 0, 14);
  const pTitle = reveal(frame, 8, 16);
  const pSub = reveal(frame, 18, 16);
  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame style={{ justifyContent: "center", gap: 28 }}>
        <div
          style={{
            fontFamily: serifItalic,
            fontSize: 46,
            fontWeight: 600,
            color: accent,
            opacity: pChap,
            transform: `translateY(${(1 - pChap) * 14}px)`,
          }}
        >
          {chapter}
        </div>
        <HairlineRule delay={4} color={accent} width={140} thickness={3} />
        <div
          style={{
            fontFamily: serif,
            fontSize: 74,
            fontWeight: 700,
            lineHeight: 1.12,
            color: C.ink,
            textWrap: "balance",
            ...docEnter(pTitle, 20),
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: sans,
            fontSize: 38,
            fontWeight: 500,
            lineHeight: 1.35,
            color: C.inkMuted,
            textWrap: "pretty",
            ...docEnter(pSub, 14),
          }}
        >
          {subtitle}
        </div>
        {stamp && (
          <div style={{ marginTop: 12 }}>
            <DateStamp text={stamp} accent={accent} delay={22} />
          </div>
        )}
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Clean vector mark from simple-icons inside an optional subtle dark ring.
export const SimpleIconMark: React.FC<{
  path: string;
  color: string;
  size?: number;
  boxSize?: number;
  bg?: string;
}> = ({ path, color, size = 44, boxSize = 76, bg = "rgba(255,255,255,0.08)" }) => (
  <div
    style={{
      width: boxSize,
      height: boxSize,
      borderRadius: 16,
      backgroundColor: bg,
      border: "1px solid rgba(255,255,255,0.14)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <path d={path} fill={color} />
    </svg>
  </div>
);

export { CONTENT_W };
