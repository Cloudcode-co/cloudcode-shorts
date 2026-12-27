import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
} from "remotion";
import { easeOut, hit, sectionAt, videoAsset } from "../../kit";
import { C, FPS, MAP, quizDisplay, quizSans, SAFE, SLUG } from "./theme";

// Reusable entrance curve: never animates from scale(0)
export const usePop = (delay = 0, dur = 16) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return {
    opacity: p,
    scale: 0.94 + p * 0.06,
    y: (1 - p) * 26,
    p,
  };
};

// Studio Backdrop: deep saturated royal indigo/purple quiz show set with
// subtle spotlight beams, marquee studio arch bulbs, and beat-reactive energy.
// Never scales text — only the background graphics move.
export const StudioBackdrop: React.FC<{
  globalStart: number;
  tint?: "royal" | "alert" | "finale";
  dimForFootage?: boolean;
  children?: ReactNode;
}> = ({ globalStart, tint = "royal", dimForFootage = false, children }) => {
  const local = useCurrentFrame();
  const f = globalStart + local;
  const sec = sectionAt(MAP, f);

  // Restraint: only pump on medium/high energy; zero pump in quiet breakdown (<0.35)
  const beatKick =
    sec.energy > 0.65
      ? 0.025 * hit(MAP.beats, f, 10) + 0.03 * hit(MAP.downbeats, f, 14)
      : sec.energy > 0.35
        ? 0.02 * hit(MAP.downbeats, f, 14)
        : 0;

  const beamSweep = Math.sin(f * 0.022) * 11;
  const beamSweep2 = Math.cos(f * 0.018 + 1.1) * 13;

  const baseGrad =
    tint === "alert"
      ? "radial-gradient(ellipse 95% 65% at 50% 25%, #5C1232 0%, #240B29 55%, #0D071E 100%)"
      : tint === "finale"
        ? "radial-gradient(ellipse 95% 68% at 50% 28%, #341E7E 0%, #16154D 58%, #090C2B 100%)"
        : "radial-gradient(ellipse 95% 65% at 50% 22%, #2B1F82 0%, #141754 55%, #090D2E 100%)";

  const beamColorA =
    tint === "alert" ? "rgba(255, 77, 106, 0.16)" : "rgba(41, 211, 255, 0.14)";
  const beamColorB =
    tint === "alert" ? "rgba(255, 201, 51, 0.12)" : "rgba(255, 201, 51, 0.13)";

  // 14 studio marquee light bulbs arching across the top edge (above safe zone)
  const bulbs = Array.from({ length: 14 }, (_, i) => {
    const t = i / 13;
    const x = 40 + t * 1000;
    const y = 36 + Math.sin(t * Math.PI) * 28;
    const on = (i + Math.floor(f / 15)) % 2 === 0;
    return { x, y, on };
  });

  return (
    <AbsoluteFill
      style={{
        background: dimForFootage ? "transparent" : C.bgDeep,
        overflow: "hidden",
      }}
    >
      {/* Base studio backdrop or tinted translucent wash over footage */}
      <AbsoluteFill
        style={{
          background: baseGrad,
          opacity: dimForFootage ? 0.62 : 1,
          transform: `scale(${1 + beatKick})`,
        }}
      />

      {children}

      {/* Studio stage spotlight cones + concentric broadcast rings */}
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: dimForFootage ? 0.55 : 0.9,
        }}
      >
        <defs>
          <linearGradient id={`beamA-${tint}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beamColorA} stopOpacity="1" />
            <stop offset="100%" stopColor={beamColorA} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`beamB-${tint}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beamColorB} stopOpacity="1" />
            <stop offset="100%" stopColor={beamColorB} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left & Right sweeping stage spotlights */}
        <g transform={`rotate(${beamSweep} 140 -60)`}>
          <polygon points="80,-60 220,-60 660,1920 -180,1920" fill={`url(#beamA-${tint})`} />
        </g>
        <g transform={`rotate(${beamSweep2} 940 -60)`}>
          <polygon points="860,-60 1000,-60 1260,1920 420,1920" fill={`url(#beamB-${tint})`} />
        </g>

        {/* Subtle TV Quiz studio radial target rings centered on the set */}
        <circle
          cx={540}
          cy={840}
          r={460 + beatKick * 160}
          fill="none"
          stroke={tint === "alert" ? "rgba(255,77,106,0.16)" : "rgba(255,201,51,0.12)"}
          strokeWidth={2}
        />
        <circle
          cx={540}
          cy={840}
          r={650 + beatKick * 210}
          fill="none"
          stroke={tint === "alert" ? "rgba(255,77,106,0.09)" : "rgba(41,211,255,0.10)"}
          strokeWidth={2}
          strokeDasharray="16 14"
        />

        {/* Subtle geometric studio floor horizon lines at bottom */}
        <ellipse
          cx={540}
          cy={1860}
          rx={620}
          ry={190}
          fill="none"
          stroke="rgba(255,201,51,0.15)"
          strokeWidth={3}
        />

        {/* Marquee bulbs arching along the studio proscenium */}
        {bulbs.map((b, i) => (
          <g key={i}>
            <circle
              cx={b.x}
              cy={b.y}
              r={b.on ? 10 : 7}
              fill={b.on ? C.goldBright : "rgba(255, 201, 51, 0.25)"}
            />
            {b.on && (
              <circle
                cx={b.x}
                cy={b.y}
                r={18}
                fill="rgba(255, 201, 51, 0.22)"
              />
            )}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// Safe-area inner stage container (above backdrop & background confetti so decoration never covers text)
export const SafeStage: React.FC<{
  topOffset?: number;
  style?: CSSProperties;
  children: ReactNode;
}> = ({ topOffset = 0, style, children }) => (
  <AbsoluteFill
    style={{
      zIndex: 5,
      fontFamily: quizSans,
      color: C.ink,
      paddingTop: SAFE.top + topOffset,
      paddingRight: SAFE.right,
      paddingBottom: SAFE.bottom,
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

// Big glowing TV quiz question panel
export const QuestionPanel: React.FC<{
  title: string;
  subtitle?: string;
  accent?: string;
  delay?: number;
  fontSize?: number;
}> = ({ title, subtitle, accent = C.gold, delay = 0, fontSize = 54 }) => {
  const { opacity, scale, y } = usePop(delay, 14);
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
        border: `4px solid ${accent}`,
        borderRadius: 34,
        padding: "26px 30px",
        boxShadow: `0 12px 0 rgba(5, 8, 30, 0.55), inset 0 2px 0 rgba(255, 255, 255, 0.22)`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: quizDisplay,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.12,
          color: C.ink,
          textWrap: "balance",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 10,
            fontFamily: quizSans,
            fontWeight: 800,
            fontSize: 36,
            lineHeight: 1.2,
            color: accent,
            textWrap: "balance",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

// Chunky Quiz Show A/B/C/D answer button with idle, active, correct (green glow),
// and wrong (dimmed + horizontal damped shake) states.
export const QuizButton: React.FC<{
  letter: "A" | "B" | "C" | "D";
  label: string;
  detail?: string;
  rightText?: string;
  avatar?: string;
  state?: "idle" | "active" | "correct" | "wrong";
  stateAt?: number;
  delay?: number;
  accent?: string;
}> = ({
  letter,
  label,
  detail,
  rightText,
  avatar,
  state = "idle",
  stateAt = 0,
  delay = 0,
  accent = C.gold,
}) => {
  const f = useCurrentFrame();
  const enterPop = usePop(delay, 14);

  // Damped shake ONLY when state === "wrong" and strictly after stateAt
  const shakeOffset =
    state === "wrong" && f >= stateAt
      ? Math.sin((f - stateAt) * 1.15) *
        14 *
        Math.exp(-(f - stateAt) / 14)
      : 0;

  // Crisp tactile settle on correct reveal without overflowing SAFE.right boundary
  const correctBoost =
    state === "correct" && f >= stateAt
      ? spring({
          frame: f - stateAt,
          fps: FPS,
          config: { damping: 14, stiffness: 220, mass: 0.7 },
        })
      : 0;

  const isCorrect = state === "correct" && f >= stateAt;
  const isWrong = state === "wrong" && f >= stateAt;
  const isActive = state === "active" && f >= stateAt;

  const bg = isCorrect
    ? `linear-gradient(180deg, #15A05E 0%, ${C.greenFill} 100%)`
    : isWrong
      ? C.dimBg
      : isActive
        ? `linear-gradient(180deg, #273799 0%, #1A246E 100%)`
        : `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`;

  const borderColor = isCorrect
    ? C.greenBright
    : isWrong
      ? "rgba(255, 77, 106, 0.45)"
      : isActive
        ? accent
        : C.panelBorder;

  const badgeBg = isCorrect
    ? C.greenBright
    : isWrong
      ? "#3B284D"
      : accent;

  const badgeInk = isCorrect ? C.greenDark : isWrong ? "#A698BD" : "#1B1200";

  const finalOpacity = enterPop.opacity * (isWrong ? 0.48 : 1);
  // Keep max scale <= 1.005 so card edges never cross TikTok's right-side buttons
  const finalScale = isCorrect
    ? enterPop.scale * (0.96 + Math.min(1, correctBoost) * 0.04)
    : enterPop.scale;

  return (
    <div
      style={{
        opacity: finalOpacity,
        transform: `translate3d(${shakeOffset}px, ${enterPop.y}px, 0) scale(${finalScale})`,
        background: bg,
        border: `4px solid ${borderColor}`,
        borderRadius: 30,
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        gap: 18,
        boxShadow: isCorrect
          ? "0 10px 0 rgba(4, 48, 28, 0.75), inset 0 2px 0 rgba(255,255,255,0.35)"
          : "0 9px 0 rgba(5, 8, 30, 0.55), inset 0 2px 0 rgba(255,255,255,0.15)",
      }}
    >
      {/* Letter badge */}
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 20,
          background: badgeBg,
          color: badgeInk,
          fontFamily: quizDisplay,
          fontWeight: 800,
          fontSize: 42,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {isCorrect ? "✓" : isWrong ? "✕" : letter}
      </div>

      {/* Optional repo avatar */}
      {avatar && (
        <Img
          src={videoAsset(SLUG, avatar)}
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            objectFit: "cover",
            flexShrink: 0,
            border: "2px solid rgba(255,255,255,0.22)",
          }}
        />
      )}

      {/* Label + Detail */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 42,
            lineHeight: 1.1,
            color: C.ink,
          }}
        >
          {label}
        </div>
        {detail && (
          <div
            style={{
              marginTop: 4,
              fontFamily: quizSans,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.18,
              color: isCorrect ? "#D6FFE9" : C.inkSoft,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {detail}
          </div>
        )}
      </div>

      {/* Optional big right-side metric */}
      {rightText && (
        <div
          style={{
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 44,
            color: isCorrect ? C.goldBright : isWrong ? C.redBright : accent,
            fontVariantNumeric: "tabular-nums",
            flexShrink: 0,
            textAlign: "right",
          }}
        >
          {rightText}
        </div>
      )}
    </div>
  );
};

// Huge 3-2-1 TV Quiz Show Countdown with ticking SVG ring
export const CountdownRing: React.FC<{
  startFrame: number;
  stepFrames?: number;
  size?: number;
  poisedBefore?: boolean;
}> = ({ startFrame, stepFrames = 45, size = 250, poisedBefore = false }) => {
  const f = useCurrentFrame();
  if (!poisedBefore && f < startFrame) return null;

  const isPoised = poisedBefore && f < startFrame;
  const elapsed = Math.max(0, f - startFrame);
  const total = stepFrames * 3;
  if (!isPoised && elapsed >= total) return null;

  const stepIdx = isPoised ? 0 : Math.min(2, Math.floor(elapsed / stepFrames));
  const digit = 3 - stepIdx;
  const stepLocal = isPoised ? 0 : elapsed - stepIdx * stepFrames;
  const ringFrac = isPoised ? 1 : 1 - stepLocal / stepFrames;

  const poisedFade = isPoised
    ? interpolate(f, [8, 22], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeOut,
      })
    : 1;

  const digitScale = isPoised
    ? 0.94 + poisedFade * 0.06
    : interpolate(stepLocal, [0, 10], [1.18, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeOut,
      });

  const radius = size * 0.42;
  const stroke = 16;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - ringFrac);

  const ringColor = digit === 1 ? C.redBright : digit === 2 ? C.gold : C.cyan;

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: poisedFade,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}
      >
        {/* Dark studio dial backplate */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="rgba(11, 16, 51, 0.88)"
          stroke="rgba(255, 255, 255, 0.16)"
          strokeWidth={stroke}
        />
        {/* Ticking progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div
        style={{
          fontFamily: quizDisplay,
          fontWeight: 800,
          fontSize: Math.round(size * 0.48),
          lineHeight: 1,
          color: C.ink,
          fontVariantNumeric: "tabular-nums",
          transform: `scale(${digitScale})`,
        }}
      >
        {digit}
      </div>
    </div>
  );
};

// Deterministic Quiz Show Confetti Burst (renders nothing before startFrame!)
const CONFETTI_COLORS = [C.gold, C.greenBright, C.cyan, C.redBright, "#FFFFFF", "#B794FF"];

export const ConfettiBurst: React.FC<{
  startFrame: number;
  originX?: number;
  originY?: number;
  count?: number;
}> = ({ startFrame, originX = 500, originY = 760, count = 36 }) => {
  const f = useCurrentFrame();
  if (f < startFrame) return null;
  const t = (f - startFrame) / FPS; // seconds since burst
  if (t > 2.4) return null;

  const pieces = Array.from({ length: count }, (_, i) => {
    const angle = ((i * 137.5) % 360) * (Math.PI / 180);
    const speed = 420 + ((i * 89) % 440);
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed - 360;
    const gravity = 980;
    const x = originX + vx * t;
    const y = originY + vy * t + 0.5 * gravity * t * t;
    const rot = (i * 47 + t * (240 + (i % 4) * 90)) % 360;
    const opacity = interpolate(t, [1.3, 2.2], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const w = 16 + (i % 3) * 7;
    const h = 10 + (i % 2) * 8;
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    return { x, y, rot, opacity, w, h, color, isCircle: i % 5 === 0 };
  });

  return (
    <svg
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
    >
      {pieces.map((p, i) =>
        p.isCircle ? (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.h * 0.65}
            fill={p.color}
            opacity={p.opacity}
          />
        ) : (
          <rect
            key={i}
            x={-p.w / 2}
            y={-p.h / 2}
            width={p.w}
            height={p.h}
            rx={3}
            fill={p.color}
            opacity={p.opacity}
            transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}
          />
        ),
      )}
    </svg>
  );
};

// Chapters Pacing: crisp 42-frame full-frame TV Quiz Show Chapter Title Card
export const CHAPTER_CARD_DUR = 42;

export const ChapterTitleCard: React.FC<{
  roundLabel: string;
  title: string;
  accent?: string;
}> = ({ roundLabel, title, accent = C.gold }) => {
  const f = useCurrentFrame();
  if (f >= CHAPTER_CARD_DUR) return null;

  const enterP = interpolate(f, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const exitP = interpolate(f, [CHAPTER_CARD_DUR - 9, CHAPTER_CARD_DUR], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const opacity = enterP * (1 - exitP);
  const scale = (0.94 + enterP * 0.06) * (1 + exitP * 0.08);

  return (
    <AbsoluteFill
      style={{
        zIndex: 30,
        opacity,
        background: "radial-gradient(circle at 50% 48%, #2E1F8F 0%, #101548 65%, #070B28 100%)",
        justifyContent: "center",
        alignItems: "center",
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
      }}
    >
      {/* Radiating quiz-show starburst rings */}
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <circle
          cx={500}
          cy={820}
          r={240 + f * 3}
          fill="none"
          stroke={accent}
          strokeWidth={5}
          opacity={0.35}
        />
        <circle
          cx={500}
          cy={820}
          r={360 + f * 4}
          fill="none"
          stroke={C.cyan}
          strokeWidth={3}
          strokeDasharray="18 16"
          opacity={0.28}
        />
      </svg>

      <div
        style={{
          transform: `scale(${scale})`,
          textAlign: "center",
          background: C.panel,
          border: `5px solid ${accent}`,
          borderRadius: 40,
          padding: "44px 48px",
          width: "100%",
          boxShadow: "0 16px 0 rgba(5, 8, 30, 0.7)",
        }}
      >
        <div
          style={{
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 48,
            color: accent,
            lineHeight: 1.1,
          }}
        >
          {roundLabel}
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 78,
            lineHeight: 1.08,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};
