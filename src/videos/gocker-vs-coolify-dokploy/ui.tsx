import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { FPS, SAFE, beatmap, hit, sectionAt } from "../../kit";
import beats from "./beatmap.json";
import { C, SLUG, a, display, mono } from "./palette";

export const MAP = beatmap(beats);

export const CONTENT_W = 1080 - SAFE.left - SAFE.right; // 777
export const CONTENT_H = 1920 - SAFE.top - SAFE.bottom; // 1190

export const easeOut = Easing.bezier(0.23, 1, 0.32, 1);
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 0 → 1 over `dur` frames starting at `at` (local frame), strong ease-out.
export const inAt = (f: number, at: number, dur = 12) =>
  interpolate(f, [at, at + dur], [0, 1], { ...CLAMP, easing: easeOut });

// Slide-up entrance.
export const rise = (f: number, at: number, dur = 12, dy = 26): CSSProperties => {
  const p = inAt(f, at, dur);
  return { opacity: p, transform: `translateY(${(1 - p) * dy}px)` };
};

// Slam entrance (never from scale 0): starts slightly oversize and lands.
export const slam = (f: number, at: number, dur = 10, from = 1.18): CSSProperties => {
  const p = inAt(f, at, dur);
  return { transform: `scale(${from - (from - 1) * p})` };
};

// Deterministic pseudo-noise for sparklines and log jitter.
export const noise = (i: number, seed: number) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Full-frame console background + safe content column. `at` is the scene's
// global start frame so the music pump and beat grid stay in real time.
export const Shell: React.FC<{
  at: number;
  children: ReactNode;
  bg?: string;
  bleed?: ReactNode;
  scrim?: number;
}> = ({ at, children, bg = C.bg, bleed, scrim = 0.78 }) => {
  const f = useCurrentFrame();
  const g = at + f;
  const sec = sectionAt(MAP, g);
  // Voice ducks the music all the way through, so the pump is kept light.
  const pump =
    sec && sec.energy > 0.65
      ? 0.012 * hit(MAP.beats, g, 10) + 0.018 * hit(MAP.downbeats, g, 10)
      : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${1 + pump})` }}>
        {bleed}
        {bleed && <AbsoluteFill style={{ backgroundColor: "#02050A", opacity: scrim }} />}
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
            opacity: bleed ? 0.16 : 0.3,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        }}
      >
        <div
          style={{
            width: CONTENT_W,
            height: CONTENT_H,
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Headline: React.FC<{
  children: ReactNode;
  size?: number;
  color?: string;
  style?: CSSProperties;
}> = ({ children, size = 58, color = C.text, style }) => (
  <div
    style={{
      fontFamily: display,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.06,
      color,
      whiteSpace: "pre-line",
      textWrap: "balance",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Mono: React.FC<{
  children: ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  style?: CSSProperties;
}> = ({ children, size = 36, color = C.text, weight = 700, style }) => (
  <div
    style={{
      fontFamily: mono,
      fontWeight: weight,
      fontSize: size,
      lineHeight: 1.25,
      color,
      fontVariantNumeric: "tabular-nums",
      ...style,
    }}
  >
    {children}
  </div>
);

export const StatusLight: React.FC<{
  color?: string;
  size?: number;
  seed?: number;
  steady?: boolean;
}> = ({ color = C.ok, size = 22, seed = 0, steady = false }) => {
  const f = useCurrentFrame();
  const k = steady ? 1 : 0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin((f + seed * 23) / 7), 2);
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        borderRadius: size,
        background: color,
        opacity: 0.35 + 0.65 * k,
        boxShadow: `0 0 ${Math.round(size * 0.7)}px ${color}`,
        flexShrink: 0,
      }}
    />
  );
};

export const Panel: React.FC<{
  title?: string;
  accent?: string;
  right?: ReactNode;
  children: ReactNode;
  style?: CSSProperties;
  bodyStyle?: CSSProperties;
  light?: string;
}> = ({ title, accent = C.line, right, children, style, bodyStyle, light }) => (
  <div
    style={{
      background: C.panel,
      border: `2px solid ${C.line}`,
      borderTop: `4px solid ${accent}`,
      borderRadius: 20,
      padding: "18px 22px 22px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      ...style,
    }}
  >
    {title !== undefined && (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 14,
        }}
      >
        {light && <StatusLight color={light} size={20} />}
        <div
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 34,
            color: C.text,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </div>
        <div style={{ flex: 1 }} />
        {right}
      </div>
    )}
    <div style={{ flex: 1, minHeight: 0, ...bodyStyle }}>{children}</div>
  </div>
);

export const Chip: React.FC<{
  children: ReactNode;
  color?: string;
  filled?: boolean;
  style?: CSSProperties;
  size?: number;
}> = ({ children, color = C.gocker, filled = false, style, size = 34 }) => (
  <span
    style={{
      fontFamily: mono,
      fontWeight: 700,
      fontSize: size,
      color: filled ? C.bg : color,
      background: filled ? color : "transparent",
      border: `2px solid ${color}`,
      borderRadius: 12,
      padding: "6px 14px",
      lineHeight: 1.2,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </span>
);

export const Avatar: React.FC<{
  who: "gocker" | "coolify";
  size?: number;
  style?: CSSProperties;
}> = ({ who, size = 72, style }) => (
  <Img
    src={a(who === "gocker" ? "repos/boracomet.png" : "repos/coollabsio.png")}
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.22),
      objectFit: "cover",
      border: `2px solid ${who === "gocker" ? C.gocker : C.coolify}`,
      boxSizing: "border-box",
      ...style,
    }}
  />
);

// Horizontal meter; `frac` 0–1 is the filled share of the track.
export const Meter: React.FC<{
  label?: ReactNode;
  frac: number;
  color: string;
  height?: number;
  style?: CSSProperties;
}> = ({ label, frac, color, height = 28, style }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10, ...style }}>
    {label}
    <div
      style={{
        height,
        borderRadius: height / 2,
        background: C.panel2,
        border: `2px solid ${C.line}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          background: color,
          transform: `scaleX(${Math.max(0, Math.min(1, frac))})`,
          transformOrigin: "left center",
          borderRadius: height / 2,
        }}
      />
    </div>
  </div>
);

// Live-looking signal trace, deterministic from frame and seed.
export const Spark: React.FC<{
  seed?: number;
  color?: string;
  width?: number;
  height?: number;
  amp?: number;
  frames?: number;
  speed?: number;
  fill?: boolean;
}> = ({ seed = 1, color = C.gocker, width = 260, height = 70, amp = 0.32, frames = 28, speed = 0.045, fill = false }) => {
  const f = useCurrentFrame();
  const pts: string[] = [];
  for (let i = 0; i <= frames; i++) {
    const x = (i / frames) * width;
    const t = i + f * speed;
    const v =
      Math.sin(t * 0.9 + seed * 1.7) * 0.5 +
      Math.sin(t * 2.3 + seed * 0.6) * 0.3 +
      (noise(Math.floor(t * 1.4), seed) - 0.5) * 0.6;
    const y = height / 2 - v * amp * height;
    pts.push(`${x.toFixed(1)},${Math.max(2, Math.min(height - 2, y)).toFixed(1)}`);
  }
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
      {fill && (
        <polygon
          points={`0,${height} ${pts.join(" ")} ${width},${height}`}
          fill={color}
          opacity={0.14}
        />
      )}
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

// Scrolling monospace log feed (lines come from script / research only).
export const ScrollLog: React.FC<{
  lines: string[];
  color?: string;
  dim?: string;
  speed?: number;
  height?: number;
  fontSize?: number;
  style?: CSSProperties;
}> = ({ lines, color = C.text, dim = C.dim, speed = 1.4, height = 260, fontSize = 34, style }) => {
  const f = useCurrentFrame();
  const rowH = Math.round(fontSize * 1.5);
  const total = lines.length * rowH;
  const y = total > 0 ? (f * speed) % total : 0;
  const rows = [...lines, ...lines];
  return (
    <div
      style={{
        height,
        overflow: "hidden",
        position: "relative",
        maskImage: "linear-gradient(transparent, black 14%, black 86%, transparent)",
        WebkitMaskImage: "linear-gradient(transparent, black 14%, black 86%, transparent)",
        ...style,
      }}
    >
      <div style={{ transform: `translateY(${-y}px)` }}>
        {rows.map((line, i) => (
          <div
            key={i}
            style={{
              height: rowH,
              lineHeight: `${rowH}px`,
              fontFamily: mono,
              fontSize,
              fontWeight: 500,
              color: i % 2 === 0 ? color : dim,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

// Full-frame real footage, darkened by Shell's scrim.
export const Footage: React.FC<{
  file: string;
  loopSeconds?: number;
  position?: string;
  zoom?: number;
}> = ({ file, loopSeconds, position = "50% 50%", zoom = 1.08 }) => {
  const clip = (
    <OffthreadVideo
      muted
      src={staticFile(`videos/${SLUG}/${file}`)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: position,
        transform: `scale(${zoom})`,
      }}
    />
  );
  return (
    <AbsoluteFill>
      {loopSeconds ? (
        <Loop durationInFrames={Math.round(loopSeconds * FPS)}>{clip}</Loop>
      ) : (
        clip
      )}
    </AbsoluteFill>
  );
};

// Console frame around the kit Terminal: real commands, typed character by
// character, with a service-style header that says what is being run.
export const Console: React.FC<{
  title: string;
  light?: string;
  children: ReactNode;
  style?: CSSProperties;
}> = ({ title, light = C.gocker, children, style }) => (
  <div
    style={{
      background: "#060C14",
      border: `2px solid ${C.line}`,
      borderRadius: 26,
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 26px",
        borderBottom: `2px solid ${C.line}`,
        background: C.panel,
      }}
    >
      <StatusLight color={light} size={18} seed={3} />
      <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.dim }}>{title}</span>
    </div>
    {children}
  </div>
);

// Number counter that eases to its value.
export const count = (f: number, at: number, dur: number, to: number, from = 0) =>
  Math.round(interpolate(f, [at, at + dur], [from, to], { ...CLAMP, easing: easeOut }));
