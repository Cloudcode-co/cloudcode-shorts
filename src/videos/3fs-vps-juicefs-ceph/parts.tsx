import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, OffthreadVideo } from "remotion";
import { sans, videoAsset } from "../../kit";
import { CLIPS, type ClipKey, type ShotSpec } from "./data";
import { DEEP, INK, SLUG, TONE, type Tone } from "./palette";

export const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);

export const GlowDot: React.FC<{ x: number; y: number; r: number; color: string; opacity?: number }> = ({
  x,
  y,
  r,
  color,
  opacity = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: r,
      background: `radial-gradient(circle, ${color} 0%, ${color}55 36%, transparent 70%)`,
      opacity,
    }}
  />
);

// Small flying dust so the camera always has something streaming past it.
export const Dust: React.FC<{ t: number; accent: string; n?: number; speed?: number }> = ({
  t,
  accent,
  n = 42,
  speed = 1,
}) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {Array.from({ length: n }, (_, i) => {
      const bx = rand(i * 3.1) * 1080;
      const by = rand(i * 7.7 + 4) * 1920;
      const ph = (t * 0.0024 * (0.35 + rand(i) * 0.9) * speed + rand(i + 20)) % 1;
      const s = 1 + ph * 2.4;
      const x = 540 + (bx - 540) * s;
      const y = 960 + (by - 960) * s;
      const a = Math.sin(ph * Math.PI) * (0.14 + rand(i + 9) * 0.36);
      const d = 2 + rand(i + 3) * 3;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: d,
            height: d,
            borderRadius: d,
            background: i % 5 === 0 ? accent : "#DDE9FF",
            opacity: a,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

export const Vignette: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 80% 64% at 50% 44%, rgba(0,0,0,0) 36%, rgba(0,0,0,0.34) 72%, rgba(0,0,0,0.82) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(3,6,12,0.74) 0%, rgba(3,6,12,0.2) 17%, rgba(3,6,12,0) 42%, rgba(3,6,12,0.14) 66%, rgba(3,6,12,0.88) 100%)",
      }}
    />
  </>
);

export const cameraStyle = (acc: number, t: number, seed = 0): CSSProperties => {
  const a = 1 + acc * 5.2;
  const x = Math.sin(t * 0.53 + seed) * a + Math.sin(t * 1.31 + seed * 2) * a * 0.45;
  const y = Math.cos(t * 0.47 + seed) * a + Math.sin(t * 1.07 + seed * 3) * a * 0.4;
  const r = Math.sin(t * 0.21 + seed) * 0.085 * a;
  return {
    transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(1.04)`,
  };
};

export const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      zIndex: 30,
      right: 200,
      top: 258,
      fontSize: 34,
      lineHeight: 1,
      letterSpacing: 1.5,
      color: "rgba(240,247,255,0.78)",
      fontFamily: sans,
      fontWeight: 500,
      whiteSpace: "nowrap",
      textShadow: "0 2px 14px rgba(0,0,0,0.95), 0 0 3px rgba(0,0,0,0.8)",
    }}
  >
    {text}
  </div>
);

export const FootageLayer: React.FC<{
  clip: ClipKey;
  trim: number;
  tone: Tone;
  pos?: string;
}> = ({ clip, trim, tone, pos }) => {
  const c = CLIPS[clip];
  const toneCfg = TONE[tone];
  return (
    <AbsoluteFill style={{ background: INK }}>
      <OffthreadVideo
        src={videoAsset(SLUG, c.file)}
        muted
        trimBefore={trim}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: pos ?? c.pos,
          filter: toneCfg.grade,
        }}
      />
      <AbsoluteFill style={{ background: toneCfg.haze, mixBlendMode: "color" }} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 72% 54% at 50% 32%, ${toneCfg.glow}66, transparent 70%)`,
          mixBlendMode: "screen",
          opacity: 0.55,
        }}
      />
    </AbsoluteFill>
  );
};

export const SimShell: React.FC<{
  tone: Tone;
  children: ReactNode;
  glowY?: number;
  bg?: string;
}> = ({ tone, children, glowY = 44, bg }) => (
  <AbsoluteFill style={{ background: bg ?? INK, overflow: "hidden" }}>
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #03060C 0%, ${DEEP} 40%, ${TONE[tone].glow}55 78%, #03060C 100%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 74% 48% at 50% ${glowY}%, ${TONE[tone].glow}BB, transparent 70%)`,
        opacity: 0.6,
      }}
    />
    {children}
  </AbsoluteFill>
);

// Applies the per-shot camera move: the world pushes, pans or tilts every
// shot so the frame is never still.
export const ShotCamera: React.FC<{ shot: ShotSpec; t: number; children: ReactNode }> = ({
  shot,
  t,
  children,
}) => {
  const p = clamp(t / Math.max(1, shot.len));
  const settle = 1 + 0.035 * Math.max(0, 1 - t / 4);
  const d = shot.drive;
  const z = (shot.move === "in" ? 1.08 + 0.1 * p * d : 1.12) * settle;
  let x = 0;
  let y = 0;
  if (shot.move === "left") x = (0.5 - p) * 64 * d;
  if (shot.move === "right") x = (p - 0.5) * 64 * d;
  if (shot.move === "up") y = (0.5 - p) * 74 * d;
  if (shot.move === "down") y = (p - 0.5) * 74 * d;
  if (shot.move === "in") {
    x = Math.sin(shot.seed) * 14 * p;
    y = Math.cos(shot.seed * 1.7) * 14 * p;
  }
  const rot = Math.sin(shot.seed * 0.7) * 1.1 * (p - 0.5);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px) scale(${z}) rotate(${rot}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
