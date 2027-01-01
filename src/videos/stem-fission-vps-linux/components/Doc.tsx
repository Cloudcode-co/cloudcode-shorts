import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SAFE, easeOut, videoAsset } from "../../../kit";
import { C, SLUG, sans, serif, serifItalic, type Clip } from "../theme";

// Frame helpers -------------------------------------------------------------

export const appear = (frame: number, start: number, dur = 14, dy = 18): CSSProperties => {
  const p = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return { opacity: p, transform: `translateY(${(1 - p) * dy}px)` };
};

export const slam = (frame: number, start: number, dur = 12): CSSProperties => {
  const p = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const o = interpolate(frame, [start, start + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    opacity: o,
    transform: `scale(${1.12 - 0.12 * p})`,
    transformOrigin: "left center",
  };
};

// Full-frame graded stock footage with slow push-in, soft vignette and scrim.
export const Film: React.FC<{
  clip: Clip;
  len: number;
  trimBeforeSec?: number;
  objectPosition?: string;
  dim?: number;
  saturation?: number;
  zoomFrom?: number;
  zoomTo?: number;
  scrim?: "bottom" | "soft" | "none";
  children?: ReactNode;
}> = ({
  clip,
  len,
  trimBeforeSec = 0,
  objectPosition = "50% 50%",
  dim = 0.42,
  saturation = 0.62,
  zoomFrom = 1.02,
  zoomTo = 1.1,
  scrim = "bottom",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const push = interpolate(frame, [0, Math.max(1, len)], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trimBefore = Math.round(trimBeforeSec * fps);
  const avail = Math.max(30, Math.floor(clip.dur * fps) - trimBefore - 4);
  const needsLoop = len > avail;
  const video = (
    <OffthreadVideo
      src={videoAsset(SLUG, clip.file)}
      muted
      trimBefore={trimBefore}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition }}
    />
  );
  return (
    <AbsoluteFill style={{ backgroundColor: C.black, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${push})`,
          filter: `saturate(${saturation}) contrast(1.08) brightness(0.82)`,
        }}
      >
        {needsLoop ? <Loop durationInFrames={avail}>{video}</Loop> : video}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: `rgba(5, 6, 7, ${dim})` }} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(5,6,7,0) 34%, rgba(5,6,7,0.55) 78%, rgba(5,6,7,0.86) 100%)",
        }}
      />
      {scrim === "bottom" && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,7,0.42) 0%, rgba(5,6,7,0.04) 26%, rgba(5,6,7,0.12) 54%, rgba(5,6,7,0.84) 86%, rgba(5,6,7,0.95) 100%)",
          }}
        />
      )}
      {scrim === "soft" && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,7,0.45) 0%, rgba(5,6,7,0.06) 24%, rgba(5,6,7,0.18) 62%, rgba(5,6,7,0.72) 100%)",
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
};

// Safe-area container. Leaves a little air inside TikTok's overlay zones.
export const Safe: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
  topOffset?: number;
}> = ({ children, style, topOffset = 0 }) => (
  <AbsoluteFill
    style={{
      paddingTop: SAFE.top + 22 + topOffset,
      paddingRight: SAFE.right + 10,
      paddingBottom: SAFE.bottom + 24,
      paddingLeft: SAFE.left,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Near-black intertitle ground with a soft vignette.
export const Black: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
  topOffset?: number;
}> = ({ children, style, topOffset = 0 }) => (
  <AbsoluteFill style={{ backgroundColor: C.black, overflow: "hidden" }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 45%, rgba(30,36,44,0.5) 0%, rgba(5,6,7,0) 58%, rgba(0,0,0,0.55) 100%)",
      }}
    />
    <Safe style={style} topOffset={topOffset}>
      {children}
    </Safe>
  </AbsoluteFill>
);

// Repo avatar on a crisp white chip.
export const RepoMark: React.FC<{
  file: string;
  size?: number;
  style?: CSSProperties;
}> = ({ file, size = 80, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.2),
      backgroundColor: "#FFFFFF",
      border: "1px solid rgba(255,255,255,0.22)",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      ...style,
    }}
  >
    <Img
      src={videoAsset(SLUG, file)}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </div>
);

// Small serif italic stamp / label line.
export const Stamp: React.FC<{
  children: ReactNode;
  color?: string;
  style?: CSSProperties;
}> = ({ children, color = C.inkSoft, style }) => (
  <div
    style={{
      fontFamily: serifItalic,
      fontWeight: 400,
      fontSize: 38,
      lineHeight: 1.25,
      color,
      letterSpacing: "0.01em",
      ...style,
    }}
  >
    {children}
  </div>
);

// Hairline rule that draws out from the left.
export const Rule: React.FC<{
  start?: number;
  width?: number | string;
  color?: string;
  thickness?: number;
  style?: CSSProperties;
}> = ({ start = 0, width = "100%", color = C.rule, thickness = 2, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        width: typeof width === "number" ? width * p : width,
        height: thickness,
        backgroundColor: color,
        opacity: typeof width === "number" ? 1 : p,
        ...style,
      }}
    />
  );
};

// Huge serif value with optional unit and colour.
export const BigValue: React.FC<{
  value: string;
  unit?: string;
  size?: number;
  color?: string;
  unitColor?: string;
  style?: CSSProperties;
}> = ({ value, unit, size = 240, color = C.ink, unitColor = C.inkSoft, style }) => (
  <div
    style={{
      display: "flex",
      alignItems: "baseline",
      gap: Math.round(size * 0.07),
      fontVariantNumeric: "tabular-nums",
      ...style,
    }}
  >
    <span
      style={{
        fontFamily: serif,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 0.9,
        letterSpacing: "-0.03em",
        color,
      }}
    >
      {value}
    </span>
    {unit && (
      <span
        style={{
          fontFamily: serif,
          fontWeight: 600,
          fontSize: Math.round(size * 0.38),
          lineHeight: 1,
          color: unitColor,
        }}
      >
        {unit}
      </span>
    )}
  </div>
);

// Chapter title card: a calm, full-frame serif intertitle before each section.
export const ChapterCard: React.FC<{
  chapter: string;
  title: string;
  subtitle?: string;
  accent?: string;
  topReserve?: number;
}> = ({ chapter, title, subtitle, accent = C.blue, topReserve = 0 }) => {
  const frame = useCurrentFrame();
  const titleP = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <AbsoluteFill style={{ backgroundColor: C.black, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 42% 46%, rgba(32,38,46,0.55) 0%, rgba(5,6,7,0) 62%)",
        }}
      />
      <Safe
        topOffset={topReserve}
        style={{
          justifyContent: "center",
          gap: 26,
          paddingBottom: SAFE.bottom + 120,
        }}
      >
        <div style={{ ...appear(frame, 2, 14, 12) }}>
          <Stamp color={accent} style={{ fontWeight: 400, fontSize: 46 }}>
            {chapter}
          </Stamp>
        </div>
        <Rule start={2} width={140} color={accent} thickness={3} />
        <div
          style={{
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 96,
            lineHeight: 1.04,
            letterSpacing: "-0.015em",
            color: C.ink,
            textWrap: "balance",
            opacity: titleP,
            transform: `translateY(${(1 - titleP) * 26}px)`,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              ...appear(frame, 16, 18, 16),
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 40,
              lineHeight: 1.38,
              color: C.inkMuted,
              maxWidth: 720,
              textWrap: "pretty",
            }}
          >
            {subtitle}
          </div>
        )}
      </Safe>
    </AbsoluteFill>
  );
};

// Documentary lower-third caption: accent bar, serif headline, sans subline.
export const LowerThird: React.FC<{
  headline: string;
  subline?: string;
  accent?: string;
  delay?: number;
  size?: number;
  extra?: ReactNode;
  style?: CSSProperties;
}> = ({ headline, subline, accent = C.blue, delay = 4, size = 68, extra, style }) => {
  const frame = useCurrentFrame();
  const lineP = interpolate(frame, [delay, delay + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const textP = interpolate(frame, [delay + 2, delay + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, ...style }}>
      <div style={{ display: "flex", alignItems: "stretch", gap: 22 }}>
        <div
          style={{
            width: 6,
            backgroundColor: accent,
            transformOrigin: "bottom",
            transform: `scaleY(${0.12 + lineP * 0.88})`,
            opacity: 0.4 + lineP * 0.6,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: textP,
            transform: `translateY(${(1 - textP) * 22}px)`,
          }}
        >
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: size,
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
              color: C.ink,
              textWrap: "balance",
              textShadow: "0 2px 20px rgba(0,0,0,0.7)",
            }}
          >
            {headline}
          </div>
          {subline && (
            <div
              style={{
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 38,
                lineHeight: 1.32,
                color: C.inkSoft,
                textWrap: "pretty",
              }}
            >
              {subline}
            </div>
          )}
        </div>
      </div>
      {extra}
    </div>
  );
};

// Simple-icons glyph on a white chip.
export const GlyphChip: React.FC<{
  path: string;
  hex: string;
  size?: number;
  style?: CSSProperties;
}> = ({ path, hex, size = 64, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: "#FFFFFF",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      ...style,
    }}
  >
    <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6}>
      <path d={path} fill={`#${hex}`} />
    </svg>
  </div>
);
