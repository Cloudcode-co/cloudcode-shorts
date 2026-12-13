import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE } from "../../kit";
import { C, display, sans } from "./palette";

const easeOut = Easing.bezier(0.23, 1, 0.32, 1);

// Pads a full-frame layer down to TikTok's safe area.
export const Safe: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill
    style={{
      padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// The quiz-show set: a saturated indigo studio with a warm key light above
// where the question panel hangs and a violet floor glow below. Background
// only — every scene layers its content over it.
export const SetBackdrop: React.FC<{ children?: ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, ${C.studioUp} 0%, ${C.studio} 60%, #0E072B 100%)`,
    }}
  >
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 78% 34% at 50% 10%, rgba(255,201,64,0.20), rgba(255,201,64,0) 70%)",
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 90% 42% at 50% 106%, rgba(110,91,217,0.30), rgba(110,91,217,0) 70%)",
      }}
    />
    {children}
  </AbsoluteFill>
);

// The big glowing question/result screen: warm paper lit by a gold halo.
export const GlowScreen: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
  pad?: number;
}> = ({ children, style, pad = 44 }) => (
  <div
    style={{
      position: "relative",
      background: `linear-gradient(180deg, #FFF8E6 0%, ${C.paper} 100%)`,
      borderRadius: 40,
      padding: pad,
      boxShadow:
        "0 0 0 6px rgba(255,201,64,0.30), 0 0 70px rgba(255,201,64,0.35), 0 30px 70px rgba(0,0,0,0.5)",
      ...style,
    }}
  >
    {children}
  </div>
);

// A darker studio card for stat and explanation screens.
export const StudioCard: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "relative",
      background: `linear-gradient(180deg, #3B2694 0%, ${C.violet} 100%)`,
      border: `3px solid ${C.gold}`,
      borderRadius: 36,
      boxShadow: "0 0 0 5px rgba(255,201,64,0.10), 0 26px 60px rgba(0,0,0,0.45)",
      ...style,
    }}
  >
    {children}
  </div>
);

// A tiny seeded PRNG so the confetti is identical on every render of a frame.
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const CONFETTI_COLS = [C.gold, C.green, C.red, C.white, C.ring, "#FF8FD0"];
const PIECES = 44;
// Returns null outside [at, at+len], 0 before it, so it never covers the
// video ahead of its moment.
export const Confetti: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > len) return null;
  const p = t / len;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: PIECES }, (_, i) => {
        const angle = (rand(i) - 0.5) * Math.PI * 1.6 - Math.PI / 2;
        const speed = 520 + rand(i + 1) * 780;
        const dist = speed * p;
        const x = 540 + Math.cos(angle) * dist * (0.5 + rand(i + 2) * 1.0);
        const y = 660 + Math.sin(angle) * dist * 0.7 + 1600 * p * p;
        const rot = (rand(i + 3) - 0.5) * 9 * p;
        const w = 12 + rand(i + 4) * 22;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: w,
              height: w * 0.42,
              borderRadius: 3,
              background: CONFETTI_COLS[i % CONFETTI_COLS.length],
              opacity: p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1,
              transform: `translate(-50%, -50%) rotate(${rot}rad)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// A big rounded display headline that lands with a soft ease-out.
export const RevealText: React.FC<{
  children: ReactNode;
  delay?: number;
  dur?: number;
  size: number;
  color?: string;
  weight?: 600 | 800;
  align?: "left" | "center";
  style?: CSSProperties;
  maxWidth?: number;
}> = ({ children, delay = 0, dur = 16, size, color = C.white, weight = 800, align = "left", style, maxWidth }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        fontFamily: display,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.06,
        color,
        textWrap: "balance",
        textAlign: align,
        maxWidth,
        opacity: p,
        transform: `translateY(${(1 - p) * 26}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// A muted label / body line in the show's sans face.
export const Sub: React.FC<{
  children: ReactNode;
  delay?: number;
  size?: number;
  color?: string;
  weight?: 500 | 700;
  align?: "left" | "center";
  style?: CSSProperties;
}> = ({ children, delay = 0, size = 40, color = C.cream, weight = 700, align = "left", style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        fontFamily: sans,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.3,
        color,
        textAlign: align,
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
