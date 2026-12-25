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
import { SAFE, easeOut, hit, sectionAt, videoAsset } from "../../../kit";
import { C, MAP, SLUG, mono, sans, serif, serifItalic } from "../theme";

// Full-frame documentary footage with desaturated film grade, slow push-in,
// soft vignette, and subtle downbeat pump only in high-energy sections.
// Wraps in <Loop> automatically whenever clipDurationSec is shorter than the shot.
export const DocFootage: React.FC<{
  file: string;
  clipDurationSec: number;
  shotFrames: number;
  sceneStartGlobal?: number;
  trimBeforeSec?: number;
  objectPosition?: string;
  dim?: number; // 0..1 extra darkness overlay for text legibility
  pushStart?: number;
  pushEnd?: number;
  contrastBoost?: number;
}> = ({
  file,
  clipDurationSec,
  shotFrames,
  sceneStartGlobal = 0,
  trimBeforeSec = 0,
  objectPosition = "50% 50%",
  dim = 0.42,
  pushStart = 1.0,
  pushEnd = 1.08,
  contrastBoost = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalFrame = sceneStartGlobal + frame;
  const sec = sectionAt(MAP, globalFrame);
  // Subtle documentary beat pump on background only during high-energy sections
  const beatKick =
    sec && sec.energy > 0.65
      ? 0.012 * hit(MAP.downbeats, globalFrame, 12)
      : 0;

  const push = interpolate(frame, [0, Math.max(1, shotFrames)], [pushStart, pushEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const availableFrames = Math.max(
    30,
    Math.floor((clipDurationSec - trimBeforeSec) * fps) - 6,
  );
  const needsLoop = shotFrames > availableFrames;
  const trimBefore = Math.round(trimBeforeSec * fps);

  const videoNode = (
    <OffthreadVideo
      src={videoAsset(SLUG, file)}
      muted
      trimBefore={trimBefore}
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
          transform: `scale(${push + beatKick})`,
          filter: `saturate(0.58) contrast(${1.08 + contrastBoost}) brightness(0.76)`,
        }}
      >
        {needsLoop ? (
          <Loop durationInFrames={availableFrames}>{videoNode}</Loop>
        ) : (
          videoNode
        )}
      </AbsoluteFill>
      {/* Subtle darkening layer for typography contrast */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(6, 7, 9, ${dim})`,
        }}
      />
      {/* Soft documentary vignette + bottom scrim for lower-thirds */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(6,7,9,0.06) 28%, rgba(6,7,9,0.72) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,7,9,0.52) 0%, rgba(6,7,9,0.0) 24%, rgba(6,7,9,0.08) 54%, rgba(6,7,9,0.88) 84%, rgba(6,7,9,0.96) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Safe-area container filling the entire usable TikTok viewport with generous breathing room
// so no text, rule, or border ever kisses the TikTok overlay edges.
export const SafeFrame: React.FC<{
  children: ReactNode;
  topOffset?: number;
  style?: CSSProperties;
}> = ({ children, topOffset = 0, style }) => (
  <AbsoluteFill
    style={{
      paddingTop: SAFE.top + 16 + topOffset,
      paddingRight: SAFE.right + 16,
      paddingBottom: SAFE.bottom + 28,
      paddingLeft: SAFE.left,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Documentary date & place stamp — ONLY used when facts.json provides real date/place.
export const Dateline: React.FC<{
  text: string;
  delay?: number;
  style?: CSSProperties;
}> = ({ text, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        fontFamily: serifItalic,
        fontSize: 34,
        lineHeight: 1.25,
        color: C.inkSoft,
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        letterSpacing: "0.01em",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

// Classic documentary lower-third caption in serif with a crisp accent vertical rule.
export const LowerThird: React.FC<{
  headline: string;
  subline?: string;
  accent?: string;
  delay?: number;
  dateline?: string;
}> = ({ headline, subline, accent = C.tailremote, delay = 4, dateline }) => {
  const frame = useCurrentFrame();
  const lineP = interpolate(frame, [delay, delay + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const textP = interpolate(frame, [delay + 3, delay + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {dateline && <Dateline text={dateline} delay={delay + 4} />}
      <div style={{ display: "flex", alignItems: "stretch", gap: 22 }}>
        <div
          style={{
            width: 5,
            backgroundColor: accent,
            transformOrigin: "bottom",
            transform: `scaleY(${0.15 + lineP * 0.85})`,
            opacity: lineP,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: textP,
            transform: `translateY(${(1 - textP) * 18}px)`,
          }}
        >
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 56,
              lineHeight: 1.14,
              color: C.ink,
              textWrap: "balance",
              textShadow: "0 2px 18px rgba(0,0,0,0.65)",
            }}
          >
            {headline}
          </div>
          {subline && (
            <div
              style={{
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 36,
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
    </div>
  );
};

// Huge-on-black documentary key number plate (intertitle).
export const NumberPlate: React.FC<{
  value: string;
  unit?: string;
  caption: string;
  detail?: string;
  dateline?: string;
  context?: string;
  accent?: string;
  valueSize?: number;
  monoValue?: boolean;
  topOffset?: number;
  logo?: string;
}> = ({
  value,
  unit,
  caption,
  detail,
  dateline,
  context,
  accent = C.ink,
  valueSize = 176,
  monoValue = false,
  topOffset = 0,
  logo,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const subP = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const ruleW = interpolate(frame, [4, 24], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  const topLabel = dateline ?? context;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame
        topOffset={topOffset}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 56 }}>
          {topLabel ? <Dateline text={topLabel} delay={2} /> : <div />}
          {logo && <RepoMark file={logo} size={76} />}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 18,
              opacity: p,
              transform: `scale(${0.94 + p * 0.06}) translateY(${(1 - p) * 14}px)`,
              transformOrigin: "left bottom",
            }}
          >
            <span
              style={{
                fontFamily: monoValue ? mono : serif,
                fontWeight: 900,
                fontSize: valueSize,
                lineHeight: 0.96,
                letterSpacing: "-0.03em",
                color: accent,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {value}
            </span>
            {unit && (
              <span
                style={{
                  fontFamily: serif,
                  fontWeight: 600,
                  fontSize: Math.max(54, Math.round(valueSize * 0.36)),
                  color: C.inkSoft,
                  lineHeight: 1,
                }}
              >
                {unit}
              </span>
            )}
          </div>

          <div
            style={{
              width: `${ruleW}%`,
              height: 2,
              backgroundColor: accent === C.ink ? C.rule : accent,
            }}
          />

          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.18,
              color: C.ink,
              textWrap: "balance",
              opacity: subP,
              transform: `translateY(${(1 - subP) * 14}px)`,
            }}
          >
            {caption}
          </div>
        </div>

        <div
          style={{
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 36,
            lineHeight: 1.35,
            color: C.inkMuted,
            opacity: subP,
            minHeight: 54,
          }}
        >
          {detail ?? ""}
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Stark black chapter intertitle for the 3-step Setup section.
export const ChapterPlate: React.FC<{
  stepNumber: string;
  title: string;
  subtitle: string;
  accent?: string;
}> = ({ stepNumber, title, subtitle, accent = C.tailremote }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const subP = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 164,
            lineHeight: 0.92,
            color: accent,
            fontVariantNumeric: "tabular-nums",
            opacity: p,
            transform: `scale(${0.95 + p * 0.05})`,
            transformOrigin: "left center",
          }}
        >
          {stepNumber}
        </div>
        <div
          style={{
            width: `${interpolate(frame, [2, 20], [0, 100], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            })}%`,
            height: 2,
            backgroundColor: C.rule,
          }}
        />
        <div
          style={{
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.14,
            color: C.ink,
            textWrap: "balance",
            opacity: subP,
            transform: `translateY(${(1 - subP) * 14}px)`,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 38,
            lineHeight: 1.35,
            color: C.inkMuted,
            opacity: subP,
          }}
        >
          {subtitle}
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Repo avatar on crisp white backing with pure-white subtle dark-mode outline.
export const RepoMark: React.FC<{
  file: string;
  size?: number;
  style?: CSSProperties;
}> = ({ file, size = 84, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.22),
      backgroundColor: "#FFFFFF",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      padding: Math.round(size * 0.1),
      boxSizing: "border-box",
      ...style,
    }}
  >
    <Img
      src={videoAsset(SLUG, file)}
      style={{ width: "100%", height: "100%", objectFit: "contain" }}
    />
  </div>
);

// Render a simple-icons glyph cleanly.
export const SimpleGlyph: React.FC<{
  path: string;
  color: string;
  size?: number;
}> = ({ path, color, size = 44 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{ flexShrink: 0 }}>
    <path d={path} fill={color} />
  </svg>
);
