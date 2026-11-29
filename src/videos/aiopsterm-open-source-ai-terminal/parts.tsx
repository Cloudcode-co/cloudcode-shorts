import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { SAFE, easeOut } from "../../kit";
import { C, quiz } from "./palette";

// ── The set ──────────────────────────────────────────────────────────────────
// One TV-quiz studio for the whole video: a violet back wall, a gold
// proscenium arch with a chase of bulbs, and a lit stage floor.

const ARC = { cx: 540, cy: 790, r: 470 };
const BULBS = Array.from({ length: 25 }, (_, i) => {
  const a = Math.PI - (i / 24) * Math.PI;
  return {
    x: ARC.cx + ARC.r * Math.cos(a),
    y: ARC.cy - ARC.r * Math.sin(a),
    i,
  };
});
const POST_BULBS = [1120, 1240, 1360, 1480].flatMap((y) => [
  { x: 70, y, i: 25 },
  { x: 1010, y, i: 31 },
]);

export const Stage: React.FC<{ dim?: number; boost?: number }> = ({ dim = 0, boost = 0 }) => {
  const f = useCurrentFrame();
  const chase = Math.floor(f / 7);
  return (
    <AbsoluteFill style={{ backgroundColor: C.night, overflow: "hidden" }}>
      {/* back-wall light */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 80% at 50% 34%, rgba(96,56,196,0.55) 0%, rgba(47,25,110,0.28) 44%, rgba(18,10,51,0) 72%)`,
        }}
      />
      {/* stage spotlights */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -380,
          width: 760,
          height: 1500,
          transform: "translateX(-50%)",
          background:
            "linear-gradient(180deg, rgba(255,214,120,0.20), rgba(255,214,120,0.05) 55%, rgba(255,214,120,0))",
          clipPath: "polygon(46% 0, 54% 0, 100% 100%, 0 100%)",
        }}
      />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="archgold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.goldHot} stopOpacity="0.95" />
            <stop offset="55%" stopColor={C.gold} stopOpacity="0.75" />
            <stop offset="100%" stopColor={C.goldDeep} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {[
          { r: ARC.r, w: 7, o: 1 },
          { r: ARC.r - 30, w: 3, o: 0.55 },
        ].map(({ r, w, o }) => (
          <path
            key={r}
            d={`M ${ARC.cx - r} 1520 L ${ARC.cx - r} ${ARC.cy} A ${r} ${r} 0 0 1 ${ARC.cx + r} ${ARC.cy} L ${ARC.cx + r} 1520`}
            fill="none"
            stroke="url(#archgold)"
            strokeWidth={w}
            opacity={o}
          />
        ))}
        {/* floor line and its reflection */}
        <ellipse cx={540} cy={1532} rx={470} ry={26} fill="rgba(255,197,61,0.10)" />
        <line x1={40} y1={1522} x2={1040} y2={1522} stroke={C.gold} strokeWidth={4} opacity={0.6} />
        {BULBS.concat(POST_BULBS).map((b) => {
          const on = (b.i + chase) % 6 < 3;
          return (
            <g key={`${b.x}-${b.y}`} opacity={on ? 1 : 0.28}>
              <circle cx={b.x} cy={b.y} r={on ? 11 : 8} fill={on ? C.goldHot : "#7A66B8"} />
              {on && <circle cx={b.x} cy={b.y} r={24} fill="rgba(255,214,120,0.22)" />}
            </g>
          );
        })}
      </svg>
      {dim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(10,5,28,${dim})` }} />
      )}
      {boost > 0 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(70% 50% at 50% 42%, rgba(255,225,150,${0.30 * boost}), rgba(255,225,150,0) 70%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// A shot: the set behind, content inside TikTok's safe area.
export const Set: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
  dim?: number;
  boost?: number;
  brandSpace?: boolean;
  top?: number;
  bottom?: number;
}> = ({ children, style, dim, boost, brandSpace = false, top = 0, bottom = 0 }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Stage dim={dim} boost={boost} />
    <AbsoluteFill
      style={{
        padding: `${SAFE.top + top + (brandSpace ? 84 : 0)}px ${SAFE.right}px ${SAFE.bottom + bottom}px ${SAFE.left}px`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          fontFamily: quiz,
          ...style,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

// ── Small building blocks ────────────────────────────────────────────────────

export const Panel: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
  glow?: number;
  tone?: "dark" | "lit";
}> = ({ children, style, glow = 0, tone = "dark" }) => (
  <div
    style={{
      borderRadius: 40,
      border: `4px solid ${C.gold}`,
      background:
        tone === "lit"
          ? `linear-gradient(160deg, ${C.panelHi}, ${C.panel})`
          : `linear-gradient(160deg, ${C.panel}, #1A1044)`,
      boxShadow: `0 0 ${26 + glow * 44}px rgba(255,197,61,${0.16 + glow * 0.30}), inset 0 2px 0 rgba(255,231,155,0.22)`,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

// The repo avatar has a white frame; crop it so the mark sits on the set.
export const RepoLogo: React.FC<{ src: string; size: number; radius?: number; style?: CSSProperties }> = ({
  src,
  size,
  radius = size * 0.22,
  style,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: radius,
      overflow: "hidden",
      flexShrink: 0,
      ...style,
    }}
  >
    <Img
      src={src}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </div>
);

export const Letter: React.FC<{ ch: string; color?: string; ink?: string; size?: number }> = ({
  ch,
  color = C.gold,
  ink = C.ink,
  size = 62,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.32,
      background: color,
      color: ink,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.62,
      fontWeight: 800,
      lineHeight: 1,
      flexShrink: 0,
      boxShadow: "inset 0 -5px 0 rgba(0,0,0,0.20)",
    }}
  >
    {ch}
  </div>
);

// A chunky 3D option button: letter, label, and what happens to it.
export const Option: React.FC<{
  ch: string;
  label: string;
  state: "idle" | "right" | "wrong";
  style?: CSSProperties;
  scale?: number;
  shake?: number;
}> = ({ ch, label, state, style, scale = 1, shake = 0 }) => {
  const right = state === "right";
  const wrong = state === "wrong";
  const bg = right
    ? `linear-gradient(180deg, ${C.greenHot}, ${C.green})`
    : wrong
      ? "linear-gradient(180deg, #3B2E6E, #2A2055)"
      : `linear-gradient(180deg, ${C.goldHot}, ${C.gold})`;
  const edge = right ? C.greenDeep : wrong ? "#1B133E" : C.goldDeep;
  const ink = right ? "#0D2B08" : wrong ? "#CFC4F2" : C.ink;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "18px 24px 24px",
        borderRadius: 30,
        background: bg,
        color: ink,
        borderBottom: `12px solid ${edge}`,
        boxShadow: right
          ? `0 0 46px rgba(120,240,90,0.55), inset 0 3px 0 rgba(255,255,255,0.45)`
          : wrong
            ? "none"
            : `inset 0 3px 0 rgba(255,255,255,0.55)`,
        transform: `translateX(${shake}px) scale(${scale})`,
        transformOrigin: "50% 50%",
        opacity: wrong ? 0.72 : 1,
        boxSizing: "border-box",
        ...style,
      }}
    >
      <Letter ch={ch} color={right ? "#0D2B08" : wrong ? "#7A6AB0" : C.ink} ink={right ? C.greenHot : wrong ? "#D9CFF7" : C.goldHot} />
      <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.08, textWrap: "balance" }}>{label}</div>
    </div>
  );
};

export const Chip: React.FC<{
  children: ReactNode;
  color?: string;
  style?: CSSProperties;
  filled?: boolean;
}> = ({ children, color = C.gold, style, filled = false }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      borderRadius: 22,
      border: `3px solid ${color}`,
      background: filled ? color : "rgba(23,13,58,0.72)",
      color: filled ? C.ink : C.cream,
      padding: "12px 22px",
      fontSize: 36,
      fontWeight: 700,
      lineHeight: 1.1,
      boxSizing: "border-box",
      flexShrink: 0,
      ...style,
    }}
  >
    {children}
  </div>
);

// Deterministic confetti. Nothing shows before `start`.
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const Confetti: React.FC<{
  start: number;
  count?: number;
  cx?: number;
  cy?: number;
  power?: number;
  gravity?: number;
}> = ({ start, count = 64, cx = 50, cy = 44, power = 1, gravity = 0.9 }) => {
  const f = useCurrentFrame();
  const t = f - start;
  if (t < 0) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }, (_, i) => {
        const r1 = rnd(i + 1);
        const r2 = rnd(i + 91);
        const r3 = rnd(i + 211);
        const r4 = rnd(i + 333);
        const delay = Math.round(r4 * 16);
        const tt = Math.max(0, t - delay);
        const p = Math.min(1, tt / 92);
        const ang = (-90 + (r1 - 0.5) * 150) * (Math.PI / 180);
        const v = (9 + r2 * 15) * power;
        const x = (cx / 100) * 1080 + Math.cos(ang) * v * tt * 1.25 + (r3 - 0.5) * 60;
        const y = (cy / 100) * 1920 + Math.sin(ang) * v * tt + 0.5 * gravity * 1.5 * tt * tt;
        const rot = r3 * 720 + tt * (r1 + 1) * 7;
        const color = [C.gold, C.goldHot, C.green, C.cream, C.teal, "#FFFFFF"][i % 6];
        const w = 12 + r2 * 14;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: w,
              height: i % 3 === 0 ? w * 0.5 : w * 1.5,
              borderRadius: 3,
              background: color,
              opacity: t < 8 ? t / 8 : Math.min(1, (1 - p) * 2.4),
              transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Gold flash that bridges a hard cut (0 before `at`).
export const Flash: React.FC<{ at: number; len?: number; color?: string }> = ({
  at,
  len = 10,
  color = C.goldHot,
}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + len) return null;
  const p = interpolate(f - at, [0, len], [1, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: color, opacity: p * 0.85, pointerEvents: "none" }} />
  );
};

export const rise = (p: number, dy = 30): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

export const useP = (delay: number, dur = 16) => {
  const f = useCurrentFrame();
  return interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
};

// Small brand glyph from simple-icons.
export const Glyph: React.FC<{ icon: { path: string; hex: string; title: string }; size?: number; color?: string }> = ({
  icon,
  size = 48,
  color,
}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-label={icon.title}>
    <path d={icon.path} fill={color ?? `#${icon.hex}`} />
  </svg>
);
