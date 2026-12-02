import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  staticFile,
} from "remotion";
import { CONTENT_W, SAFE, display, mono, sans } from "../../kit";
import { C, pAt, rise, tnum } from "./theme";

export const SLUG = "java4shell-openjdk-temurin-graalvm";

export const FOOTAGE = {
  coding: "developer-coding-laptop-at-night-pixabay-1625.mp4",
  racks: "data-center-server-room-racks-pixabay-171185.mp4",
  engineer: "engineer-working-in-server-room-pixabay-86867.mp4",
  smiling: "developer-smiling-at-laptop-pixabay-3145.mp4",
};

export const footerNote: CSSProperties = {
  fontFamily: sans,
  fontSize: 34,
  lineHeight: 1.28,
  color: C.dim,
  fontWeight: 500,
};

// ---------------------------------------------------------------------------
// Shell: dark console floor, a faint measurement grid, and the safe area.
// ---------------------------------------------------------------------------

const Grid: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage:
        "linear-gradient(rgba(127,169,204,0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(127,169,204,0.065) 1px, transparent 1px)",
      backgroundSize: "54px 54px",
      backgroundPosition: "-1px -1px",
    }}
  />
);

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(180deg, rgba(7,11,17,0.62) 0%, rgba(7,11,17,0) 24%, rgba(7,11,17,0) 68%, rgba(7,11,17,0.86) 100%)",
    }}
  />
);

export const Shell: React.FC<{ children: ReactNode; backdrop?: ReactNode }> = ({
  children,
  backdrop,
}) => (
  <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
    {backdrop}
    <Grid />
    <Vignette />
    <AbsoluteFill
      style={{
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

export const RepoImg: React.FC<{ name: string; size?: number; radius?: number }> = ({
  name,
  size = 72,
  radius,
}) => (
  <Img
    src={staticFile(`videos/${SLUG}/repos/${name}.png`)}
    style={{
      width: size,
      height: size,
      borderRadius: radius ?? Math.round(size * 0.24),
      objectFit: "cover",
      flexShrink: 0,
    }}
  />
);

export const Footage: React.FC<{
  file: string;
  dim?: number;
  opacity?: number;
  pos?: string;
  loopFrames?: number;
  rate?: number;
  trimBefore?: number;
}> = ({ file, dim = 0.72, opacity = 1, pos = "50% 50%", loopFrames = 900, rate = 1, trimBefore }) => (
  <AbsoluteFill style={{ opacity }}>
    <Loop durationInFrames={loopFrames}>
      <OffthreadVideo
        src={staticFile(`videos/${SLUG}/footage/${file}`)}
        muted
        playbackRate={rate}
        trimBefore={trimBefore}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: pos,
          filter: "saturate(0.5) contrast(1.08)",
        }}
      />
    </Loop>
    <AbsoluteFill style={{ backgroundColor: `rgba(7,11,17,${dim})` }} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Type
// ---------------------------------------------------------------------------

// A headline that belongs to one stage of a long shot. Absolutely positioned
// inside a fixed-height box so stage changes never move the panel below.
export const H: React.FC<{
  p: number;
  children: ReactNode;
  size?: number;
  style?: CSSProperties;
}> = ({ p, children, size = 76, style }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      fontFamily: display,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 0.99,
      letterSpacing: "-0.035em",
      color: C.text,
      ...rise(p, 16),
      ...style,
    }}
  >
    {children}
  </div>
);

export const HeadlineBox: React.FC<{
  children: ReactNode;
  height?: number;
}> = ({ children, height = 176 }) => (
  <div style={{ position: "relative", height, flexShrink: 0 }}>{children}</div>
);

// ASCII identifiers inside Vietnamese headlines use the mono face.
export const Code: React.FC<{ children: ReactNode; color?: string; size?: number }> = ({
  children,
  color = C.pink,
  size = 0.82,
}) => (
  <span
    style={{
      fontFamily: mono,
      fontStyle: "normal",
      fontWeight: 700,
      fontSize: `${size}em`,
      letterSpacing: "-0.045em",
      color,
    }}
  >
    {children}
  </span>
);

// ---------------------------------------------------------------------------
// Panels, status lights, rows
// ---------------------------------------------------------------------------

export const Dot: React.FC<{
  color: string;
  size?: number;
  pulse?: number;
  dimmed?: boolean;
}> = ({ color, size = 14, pulse = 0, dimmed }) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: dimmed ? C.faint : color,
      boxShadow: dimmed ? "none" : `0 0 11px ${color}`,
      transform: `scale(${1 + pulse * 0.3})`,
      flexShrink: 0,
    }}
  />
);

export const Panel: React.FC<{
  header: string;
  right?: string;
  children: ReactNode;
  style?: CSSProperties;
  tone?: string;
  live?: boolean;
  pulse?: number;
}> = ({ header, right, children, style, tone = C.line, live = true, pulse = 0 }) => (
  <div
    style={{
      flex: 1,
      minHeight: 0,
      display: "flex",
      flexDirection: "column",
      background: C.panel,
      backgroundImage:
        "repeating-linear-gradient(180deg, rgba(255,255,255,0.014) 0px, rgba(255,255,255,0.014) 1px, transparent 1px, transparent 4px)",
      border: `1px solid ${tone}`,
      borderRadius: 16,
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "17px 24px",
        borderBottom: `1px solid ${C.line}`,
        flexShrink: 0,
      }}
    >
      <Dot color={C.green} size={13} pulse={pulse} />
      <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.text }}>
        {header}
      </span>
      {right ? (
        <span
          style={{
            marginLeft: "auto",
            fontFamily: mono,
            fontWeight: 500,
            fontSize: 34,
            color: C.dim,
            whiteSpace: "nowrap",
            ...tnum,
          }}
        >
          {right}
        </span>
      ) : null}
    </div>
    <div
      style={{
        flex: 1,
        minHeight: 0,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        padding: "18px 24px 20px",
      }}
    >
      {children}
    </div>
  </div>
);

export const Segments: React.FC<{
  total: number;
  filled: number;
  color?: string;
}> = ({ total, filled, color = C.green }) => (
  <div style={{ display: "flex", gap: 7, height: 9 }}>
    {Array.from({ length: total }, (_, i) => (
      <span
        key={i}
        style={{
          flex: 1,
          height: 9,
          borderRadius: 2,
          backgroundColor: i < filled ? color : C.line,
        }}
      />
    ))}
  </div>
);

export const VersionRow: React.FC<{
  jdk: string;
  build: string;
  check: number;
  status?: string;
}> = ({ jdk, build, check, status = "ĐÃ VÁ" }) => {
  const on = check > 0.5;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        height: 79,
        borderBottom: `1px solid ${C.line}`,
        flexShrink: 0,
      }}
    >
      <span style={{ width: 104, fontFamily: mono, fontSize: 34, color: C.faint, ...tnum }}>{jdk}</span>
      <span
        style={{
          flex: 1,
          fontFamily: mono,
          fontWeight: 700,
          fontSize: 45,
          letterSpacing: "-0.03em",
          color: on ? C.text : C.dim,
          ...tnum,
        }}
      >
        {build}
      </span>
      <Dot color={C.green} size={13} dimmed={!on} />
      <span
        style={{
          width: 100,
          textAlign: "right",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 34,
          color: on ? C.green : C.faint,
          opacity: 0.55 + 0.45 * check,
        }}
      >
        {status}
      </span>
    </div>
  );
};

export const Stat: React.FC<{
  label: string;
  value: ReactNode;
  color?: string;
  monoValue?: boolean;
  size?: number;
}> = ({ label, value, color = C.text, monoValue = false, size = 38 }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 1,
      padding: "7px 0",
      borderBottom: `1px solid ${C.line}`,
    }}
  >
    <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 34, color: C.dim }}>{label}</span>
    <span
      style={{
        fontFamily: monoValue ? mono : sans,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.1,
        color,
        ...tnum,
      }}
    >
      {value}
    </span>
  </div>
);

// The "no signal" trace for a service that is down.
export const Flatline: React.FC<{ color?: string; width?: number }> = ({
  color = C.red,
  width = 300,
}) => (
  <svg viewBox="0 0 300 26" width={width} height={26} style={{ display: "block", flexShrink: 0 }}>
    <line x1="0" y1="13" x2="300" y2="13" stroke={color} strokeWidth="3" opacity="0.85" />
    <line x1="0" y1="13" x2="300" y2="13" stroke={color} strokeWidth="9" opacity="0.1" />
    <circle cx="300" cy="13" r="5" fill={color} />
  </svg>
);

export const Flash: React.FC<{ opacity: number; color?: string }> = ({
  opacity,
  color = C.pink,
}) => (
  <AbsoluteFill
    style={{ backgroundColor: color, opacity, pointerEvents: "none", borderRadius: 16 }}
  />
);

// A tiny live waveform used behind the console header, driven by the beat.
export const BeatBars: React.FC<{ pulse: number; color?: string }> = ({
  pulse,
  color = C.green,
}) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 30 }}>
    {[0.35, 0.7, 0.5, 0.95, 0.6, 0.8, 0.4].map((h, i) => (
      <span
        key={i}
        style={{
          width: 4,
          height: 6 + (h * 20 + pulse * 5) * (i % 2 === 0 ? 1 : 0.8),
          backgroundColor: color,
          opacity: 0.32 + h * 0.55,
          borderRadius: 1,
        }}
      />
    ))}
  </div>
);

export { CONTENT_W, pAt };
