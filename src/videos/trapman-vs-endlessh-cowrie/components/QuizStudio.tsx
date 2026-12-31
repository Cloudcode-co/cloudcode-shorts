import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CONTENT_W, SAFE, easeOut, hit, sectionAt, videoAsset } from "../../../kit";
import { COLORS, MAP, SLUG, bodyFont, displayFont } from "../palette";

// Studio set backdrop shared across all 4 shots so explanation scenes stay in the same set.
export const QuizStudioSet: React.FC<{
  globalOffset: number;
  accent?: string;
  children: ReactNode;
  topExtra?: number;
}> = ({ globalOffset, accent = COLORS.gold, children, topExtra = 0 }) => {
  const frame = useCurrentFrame();
  const gf = frame + globalOffset;
  const sec = sectionAt(MAP, gf);
  // Halve pump when voice is active; only pump background lighting, never readable text.
  const beatKick = sec.energy > 0.65 ? 0.5 * (0.025 * hit(MAP.beats, gf, 10) + 0.03 * hit(MAP.downbeats, gf, 14)) : 0;
  const downKick = hit(MAP.downbeats, gf, 18);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, overflow: "hidden" }}>
      {/* Saturated studio spotlights & curved quiz-stage rings (background only) */}
      <AbsoluteFill
        style={{
          transform: `scale(${1 + beatKick})`,
          background: `radial-gradient(ellipse 90% 55% at 50% 18%, ${COLORS.bgPanel} 0%, ${COLORS.bgMid} 48%, ${COLORS.bgDeep} 100%)`,
        }}
      >
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Twin studio spotlight cones */}
          <polygon
            points="160,0 420,0 760,1920 -40,1920"
            fill={COLORS.cobalt}
            opacity={0.07 + 0.04 * downKick}
          />
          <polygon
            points="660,0 920,0 1120,1920 320,1920"
            fill={accent}
            opacity={0.05 + 0.04 * downKick}
          />
          {/* Architectural studio stage rings */}
          <circle
            cx={540}
            cy={960}
            r={440}
            fill="none"
            stroke={accent}
            strokeWidth={3}
            strokeDasharray="18 22"
            opacity={0.14 + 0.08 * downKick}
          />
          <circle
            cx={540}
            cy={960}
            r={620}
            fill="none"
            stroke={COLORS.cobalt}
            strokeWidth={4}
            opacity={0.18}
          />
          {/* Stage floor rim glow */}
          <ellipse
            cx={540}
            cy={1860}
            rx={620}
            ry={140}
            fill={accent}
            opacity={0.12}
          />
        </svg>
      </AbsoluteFill>

      {/* Safe-area stage container */}
      <AbsoluteFill
        style={{
          fontFamily: bodyFont,
          padding: `${SAFE.top + topExtra}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Big glowing TV Quiz panel with gold bevelled rim and concentric inner radius.
export const QuizPanel: React.FC<{
  children: ReactNode;
  accent?: string;
  glow?: boolean;
  style?: CSSProperties;
}> = ({ children, accent = COLORS.gold, glow = true, style }) => (
  <div
    style={{
      width: CONTENT_W,
      background: `linear-gradient(180deg, ${COLORS.bgPanel} 0%, ${COLORS.bgPanelDark} 100%)`,
      border: `4px solid ${accent}`,
      borderRadius: 32,
      padding: "26px 30px",
      boxSizing: "border-box",
      boxShadow: glow
        ? `0 12px 0 ${COLORS.bgDeep}, 0 0 36px rgba(255, 208, 40, 0.22), inset 0 2px 0 rgba(255,255,255,0.22)`
        : `0 10px 0 ${COLORS.bgDeep}, inset 0 2px 0 rgba(255,255,255,0.16)`,
      ...style,
    }}
  >
    {children}
  </div>
);

export type OptionState = "idle" | "active" | "correct" | "wrong";

// Chunky TV Quiz Show button (A/B/C) with 3D bottom lip, avatar, and shake/glow states.
export const QuizOptionButton: React.FC<{
  letter: "A" | "B" | "C";
  title: string;
  subtitle: string;
  avatar: string;
  state: OptionState;
  enterProgress: number;
  shakeOffset?: number;
  children?: ReactNode;
}> = ({ letter, title, subtitle, avatar, state, enterProgress, shakeOffset = 0, children }) => {
  const isCorrect = state === "correct";
  const isWrong = state === "wrong";
  const isActive = state === "active";

  const faceBg = isCorrect
    ? `linear-gradient(180deg, #28D968 0%, #16A34A 100%)`
    : isActive
      ? `linear-gradient(180deg, #4B60F0 0%, #2D3CC4 100%)`
      : `linear-gradient(180deg, #2B1C75 0%, #1C1154 100%)`;

  const lipColor = isCorrect
    ? COLORS.greenDark
    : isActive
      ? "#1E2894"
      : "#110938";

  const borderColor = isCorrect
    ? "#86EFAC"
    : isActive
      ? COLORS.gold
      : "rgba(255, 208, 40, 0.55)";

  const badgeBg = isCorrect
    ? COLORS.white
    : isActive
      ? COLORS.gold
      : COLORS.gold;

  const badgeFg = isCorrect ? COLORS.greenDark : COLORS.bgDeep;

  const scaleVal = isCorrect ? 1.03 : 0.92 + 0.08 * enterProgress;
  const dy = (1 - enterProgress) * 28;

  return (
    <div
      style={{
        width: CONTENT_W,
        opacity: isWrong ? 0.36 * enterProgress : enterProgress,
        transform: `translate(${shakeOffset}px, ${dy}px) scale(${scaleVal})`,
        background: faceBg,
        border: `4px solid ${borderColor}`,
        borderBottomWidth: 12,
        borderBottomColor: lipColor,
        borderRadius: 28,
        padding: "18px 22px",
        boxSizing: "border-box",
        boxShadow: isCorrect
          ? "0 0 42px rgba(34, 197, 94, 0.55), inset 0 2px 0 rgba(255,255,255,0.35)"
          : isActive
            ? "0 0 32px rgba(255, 208, 40, 0.32), inset 0 2px 0 rgba(255,255,255,0.28)"
            : "inset 0 2px 0 rgba(255,255,255,0.16)",
        filter: isWrong ? "saturate(0.3)" : undefined,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* Chunky Option Letter Badge */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: badgeBg,
            color: badgeFg,
            fontFamily: displayFont,
            fontWeight: 800,
            fontSize: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 4px 0 rgba(0,0,0,0.28)",
          }}
        >
          {letter}
        </div>

        {/* Real Repo Avatar */}
        <Img
          src={videoAsset(SLUG, avatar)}
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: COLORS.white,
            border: "2px solid rgba(255,255,255,0.25)",
            flexShrink: 0,
            objectFit: "cover",
          }}
        />

        {/* Option Title & Real Stats */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: displayFont,
              fontWeight: 800,
              fontSize: 44,
              lineHeight: 1.08,
              color: COLORS.white,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.2,
              color: isCorrect ? "#DCFCE7" : COLORS.goldSoft,
              marginTop: 2,
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

// Huge 3-2-1 ticking ring countdown for the guess climax.
export const TickingCountdown: React.FC<{
  digit: 3 | 2 | 1;
  tickProgress: number; // 0 -> 1 inside current digit
  overallProgress: number; // 0 -> 1 across all 3 digits
}> = ({ digit, tickProgress, overallProgress }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const popScale = spring({
    frame: Math.round(tickProgress * 30),
    fps,
    config: { damping: 14, stiffness: 220 },
    from: 0.9,
    to: 1.08,
  });

  const radius = 136;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * overallProgress;
  const tickCount = 24;

  return (
    <div
      style={{
        position: "relative",
        width: 340,
        height: 340,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle, rgba(17,8,46,0.94) 55%, rgba(17,8,46,0) 75%)",
      }}
    >
      <svg width={340} height={340} viewBox="0 0 340 340">
        {/* Tick marks */}
        {Array.from({ length: tickCount }).map((_, i) => {
          const angle = (i / tickCount) * Math.PI * 2 - Math.PI / 2;
          const x1 = 170 + Math.cos(angle) * 156;
          const y1 = 170 + Math.sin(angle) * 156;
          const x2 = 170 + Math.cos(angle) * 166;
          const y2 = 170 + Math.sin(angle) * 166;
          const active = i / tickCount >= overallProgress;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={active ? COLORS.gold : "rgba(255,255,255,0.2)"}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
        {/* Track circle */}
        <circle
          cx={170}
          cy={170}
          r={radius}
          fill="rgba(22, 12, 66, 0.92)"
          stroke="rgba(255, 208, 40, 0.22)"
          strokeWidth={18}
        />
        {/* Sweeping gold ring */}
        <circle
          cx={170}
          cy={170}
          r={radius}
          fill="none"
          stroke={digit === 1 ? COLORS.red : COLORS.gold}
          strokeWidth={18}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 170 170)"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          fontFamily: displayFont,
          fontWeight: 800,
          fontSize: 168,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          color: digit === 1 ? "#FCA5A5" : COLORS.white,
          textShadow: `0 8px 0 ${COLORS.bgDeep}, 0 0 36px rgba(255,208,40,0.65)`,
          transform: `scale(${popScale})`,
          opacity: interpolate(frame % 2, [0, 1], [1, 1]),
        }}
      >
        {digit}
      </div>
    </div>
  );
};

// Deterministic game-show confetti burst driven from `elapsed` frames.
const CONFETTI_COLORS = [COLORS.gold, COLORS.green, COLORS.cyan, "#F472B6", COLORS.white];

export const ConfettiBurst: React.FC<{ elapsed: number; originY?: number }> = ({
  elapsed,
  originY = 980,
}) => {
  if (elapsed < 0 || elapsed > 160) return null;
  const particles = Array.from({ length: 44 }).map((_, i) => {
    const seed = (i * 137.5) % 360;
    const angle = ((seed - 180) * Math.PI) / 180;
    const speed = 14 + (i % 7) * 4.5;
    const t = elapsed / 60;
    const vx = Math.cos(angle) * speed * 26;
    const vy = Math.sin(angle) * speed * 26 - 420;
    const x = 540 + vx * t;
    const y = originY + vy * t + 720 * t * t;
    const rot = seed + elapsed * ((i % 2 === 0 ? 1 : -1) * 9);
    const w = 16 + (i % 3) * 7;
    const h = 10 + (i % 2) * 8;
    const opacity = interpolate(elapsed, [110, 160], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOut,
    });
    return { x, y, rot, w, h, opacity, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length] };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.w,
            height: p.h,
            borderRadius: 3,
            backgroundColor: p.color,
            opacity: p.opacity,
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
