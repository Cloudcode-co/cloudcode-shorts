import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE, WIDTH, hit } from "../../kit";
import { MAP } from "./music";
import { C, display, sans } from "./palette";

// A musical pump for the background: scales only the stage, never the text.
// `start` is the shot's global frame, so the beat lands where the music says.
export const usePump = (start: number, minEnergy = 0.5) => {
  const frame = useCurrentFrame();
  const f = frame + start;
  const sec = MAP.sections.find((s) => f >= s.from && f < s.to);
  const energy = sec
    ? sec.energy
    : f < MAP.sections[0].from
      ? MAP.sections[0].energy
      : MAP.sections[MAP.sections.length - 1].energy;
  return energy > minEnergy ? 0.022 * hit(MAP.beats, f) : 0;
};

// Ease-out used for every entrance: starts fast, settles clean.
const easeOut = Easing.bezier(0.23, 1, 0.32, 1);

export const p = (frame: number, delay: number, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

// A one-off flash that is 0 before `at` (never covers the shot before it).
export const flashAt = (frame: number, at: number, from = 0.5, dur = 12) =>
  frame < at
    ? 0
    : interpolate(frame, [at, at + dur], [from, 0], {
        extrapolateRight: "clamp",
      });

// The studio set: deep purple stage, gold marquee bulbs, a warm spotlight and
// a lit front edge. `pump` scales only the background (music kick); the
// content never moves. `dim`/`brighten` tone the background, not the text.
export const Stage: React.FC<{
  children: ReactNode;
  pump?: number;
  brighten?: number;
  dim?: number;
}> = ({ children, pump = 0, brighten = 0, dim = 0 }) => {
  const frame = useCurrentFrame();
  const bgScale = 1 + pump;
  const bgFilter =
    brighten > 0
      ? `brightness(${1 + brighten})`
      : dim > 0
        ? `brightness(${1 - dim})`
        : undefined;
  return (
    <AbsoluteFill style={{ backgroundColor: C.deep, overflow: "hidden" }}>
      {/* Background only: it pumps on the beat, the content never does. */}
      <AbsoluteFill style={{ transform: `scale(${bgScale})`, filter: bgFilter }}>
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, #2C1759 0%, ${C.deep} 46%, #170C33 100%)`,
          }}
        />
        <AbsoluteFill
          style={{
            background: `radial-gradient(58% 40% at 50% 12%, rgba(255,200,0,0.16), rgba(255,200,0,0) 70%)`,
          }}
        />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 46, background: "rgba(20,10,46,0.55)" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 46, background: "rgba(20,10,46,0.55)" }} />
        <div
          style={{
            position: "absolute",
            top: 44,
            left: -12,
            right: -12,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => {
            const on = Math.sin(frame / 7 + i * 0.95) > 0.05;
            return (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  background: on ? C.amber : "rgba(255,226,122,0.22)",
                  boxShadow: on ? `0 0 12px ${C.amber}` : "none",
                }}
              />
            );
          })}
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 16,
            background: `linear-gradient(180deg, rgba(255,200,0,0.55), rgba(255,200,0,0.06))`,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// The big glowing panel that carries the question / headline. The glow is a
// solid violet edge and a gold frame, not a blur.
export const Panel: React.FC<{ text: string; size?: number; glow?: boolean }> = ({
  text,
  size = 62,
  glow = true,
}) => (
  <div style={{ position: "relative", alignSelf: "stretch" }}>
    {glow && (
      <div
        style={{
          position: "absolute",
          inset: -10,
          borderRadius: 40,
          background: "rgba(138,92,240,0.32)",
          border: `2px solid rgba(255,200,0,0.5)`,
        }}
      />
    )}
    <div
      style={{
        position: "relative",
        borderRadius: 30,
        padding: "26px 34px",
        background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
        border: `3px solid ${C.gold}`,
        boxShadow: `0 8px 0 rgba(10,5,30,0.45)`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.12,
          color: C.cream,
          textWrap: "balance",
        }}
      >
        {text}
      </div>
    </div>
  </div>
);

export type ButtonState = "neutral" | "correct" | "wrong";

// A chunky quiz button: letter chip + label. `state` resolves at `revealAt`:
// correct lights green with a glow, wrong dims and shakes in place.
export const OptionButton: React.FC<{
  letter: string;
  label: string;
  delay: number;
  state: ButtonState;
  revealAt: number;
  style?: CSSProperties;
  compact?: boolean;
}> = ({ letter, label, delay, state, revealAt, style, compact = false }) => {
  const frame = useCurrentFrame();
  const enter = p(frame, delay, 16);
  const reveal = p(frame, revealAt, 12);
  const correct = state === "correct";
  const wrong = state === "wrong";

  const shake =
    wrong && frame >= revealAt
      ? Math.sin((frame - revealAt) * 0.95) * 9 * Math.pow(1 - reveal, 0.7)
      : 0;

  const labelSize = compact ? 40 : 46;
  const chip = compact ? 60 : 74;
  const pad = compact ? "14px 26px" : "20px 30px";
  const radius = compact ? 24 : 28;
  const gap = compact ? 18 : 24;

  return (
    <div
      style={{
        position: "relative",
        transform: `translateY(${(1 - enter) * 34}px) translateX(${shake}px) scale(${0.9 + enter * 0.1})`,
        opacity: enter * (wrong ? 0.45 + 0.55 * (1 - reveal) : 1),
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap,
          borderRadius: radius,
          padding: pad,
          background: `linear-gradient(180deg, ${C.wrong} 0%, #241447 100%)`,
          border: `3px solid ${correct ? C.correctHi : C.violet}`,
          boxShadow: "0 7px 0 rgba(10,5,30,0.5)",
        }}
      >
        <div
          style={{
            width: chip,
            height: chip,
            borderRadius: chip / 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: C.gold,
            color: C.ink,
            fontFamily: display,
            fontWeight: 800,
            fontSize: compact ? 40 : 46,
            flexShrink: 0,
          }}
        >
          {letter}
        </div>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: labelSize,
            lineHeight: 1.15,
            color: C.cream,
            flex: 1,
            textWrap: "balance",
          }}
        >
          {label}
        </div>
      </div>
      {correct && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              inset: -8,
              borderRadius: 34,
              border: `5px solid ${C.correctHi}`,
              opacity: reveal,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 28,
              background: `linear-gradient(180deg, rgba(75,229,156,0.26), rgba(31,184,115,0.12))`,
              opacity: reveal,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 34,
              top: "50%",
              transform: `translateY(-50%) scale(${0.5 + reveal * 0.5})`,
              color: C.correctHi,
              fontFamily: display,
              fontWeight: 800,
              fontSize: 64,
              opacity: reveal,
            }}
          >
            ✓
          </div>
        </AbsoluteFill>
      )}
    </div>
  );
};

// A gold-framed content block (a fact, a step, a stat). `accent` tints the
// left edge and the small kicker above; `big` makes the text headline-sized.
export const Tile: React.FC<{
  kicker?: string;
  text: string;
  big?: boolean;
  accent?: string;
  style?: CSSProperties;
}> = ({ kicker, text, big = false, accent = C.gold, style }) => (
  <div
    style={{
      borderRadius: 24,
      padding: "20px 26px",
      background: `linear-gradient(180deg, ${C.wrong} 0%, #241447 100%)`,
      border: `3px solid rgba(138,92,240,0.9)`,
      borderLeft: `10px solid ${accent}`,
      boxShadow: "0 6px 0 rgba(10,5,30,0.45)",
      ...style,
    }}
  >
    {kicker && (
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: accent, marginBottom: 4 }}>
        {kicker}
      </div>
    )}
    <div
      style={{
        fontFamily: big ? display : sans,
        fontWeight: big ? 800 : 700,
        fontSize: big ? 52 : 42,
        lineHeight: 1.18,
        color: C.cream,
        textWrap: "balance",
      }}
    >
      {text}
    </div>
  </div>
);

// A huge 3-2-1 countdown with a ticking ring. Each number pops in and the ring
// draws a full lap while it shows; after the last lap it clears away.
export const Countdown: React.FC<{
  marks: { at: number; n: string }[];
  step: number;
  revealAt: number;
  style?: CSSProperties;
}> = ({ marks, step, revealAt, style }) => {
  const frame = useCurrentFrame();
  const idx = [...marks].reverse().findIndex((m) => frame >= m.at);
  if (idx === -1) return null;
  const m = marks[marks.length - 1 - idx];
  const lap = Math.min(1, (frame - m.at) / step);
  const isLast = m === marks[marks.length - 1];
  if (isLast && frame >= revealAt) return null;

  const pop = interpolate(frame - m.at, [0, 9], [1.35, 1], {
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const fade = isLast ? 1 - p(frame, revealAt, 8) : 1;
  const R = 150;
  const circ = 2 * Math.PI * R;

  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", ...style }}>
      <svg width={380} height={380} viewBox="0 0 380 380" style={{ position: "absolute" }}>
        <circle cx={190} cy={190} r={R} fill="none" stroke="rgba(255,226,122,0.18)" strokeWidth={12} />
        <circle
          cx={190}
          cy={190}
          r={R}
          fill="none"
          stroke={C.gold}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - lap)}
          transform="rotate(-90 190 190)"
        />
      </svg>
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: 250,
          lineHeight: 1,
          color: C.gold,
          textShadow: `0 10px 0 rgba(10,5,30,0.55)`,
          transform: `scale(${pop})`,
          opacity: fade,
        }}
      >
        {m.n}
      </div>
    </div>
  );
};

// Confetti burst at `at`. Particle paths are fixed by a seed so every render
// (and every still) matches; before `at` nothing is drawn.
const GOLD = [C.gold, C.amber, C.cream, C.violet, C.correctHi, "#FFFFFF"];

type Particle = { x: number; delay: number; size: number; color: number; rot: number; sway: number };
const PARTICLES: Particle[] = (() => {
  let s = 42;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: 78 }, () => ({
    x: rnd(),
    delay: Math.round(rnd() * 22),
    size: 14 + rnd() * 26,
    color: Math.floor(rnd() * GOLD.length),
    rot: (rnd() - 0.5) * 720,
    sway: rnd() * Math.PI * 2,
  }));
})();

export const Confetti: React.FC<{ at: number; dur?: number }> = ({ at, dur = 70 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {PARTICLES.map((pt, i) => {
        const t = frame - at - pt.delay;
        if (t < 0) return null;
        const prog = Math.min(1, t / dur);
        const y = -70 + prog * 2000;
        const x = pt.x * WIDTH + Math.sin(t * 0.05 + pt.sway) * 46;
        const rot = prog * pt.rot;
        const opacity = prog < 0.72 ? 1 : 1 - (prog - 0.72) / 0.28;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: pt.size,
              height: pt.size * 0.62,
              borderRadius: 2,
              background: GOLD[pt.color],
              transform: `rotate(${rot}deg)`,
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// A full-frame white flash that hides a cut or a slam. 0 before `at`.
export const Flash: React.FC<{ at: number; from?: number; dur?: number; color?: string }> = ({
  at,
  from = 0.5,
  dur = 12,
  color = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const o = flashAt(frame, at, from, dur);
  return <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} />;
};
