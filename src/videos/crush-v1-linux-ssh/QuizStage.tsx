import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, interpolate, Loop, OffthreadVideo, useCurrentFrame } from "remotion";
import { hit, SAFE, sectionAt, videoAsset } from "../../kit";
import { EASE_OUT, MAP, PALETTE, prog, quizDisplay, quizSans, SLUG } from "./theme";

// Saturated TV Quiz Show studio backdrop shared across all 5 long shots so the
// explanation scenes stay inside the exact same broadcast set.
export const StudioBackdrop: React.FC<{
  shotStart: number;
  footage?: {
    file: string;
    loopFrames?: number;
    opacity?: number;
    objectPosition?: string;
    startAt?: number;
  };
  accentTint?: string;
  rise?: number;
}> = ({ shotStart, footage, accentTint = PALETTE.charmViolet, rise = 0 }) => {
  const localFrame = useCurrentFrame();
  const globalFrame = shotStart + localFrame;
  const sec = sectionAt(MAP, globalFrame);
  const highEnergy = sec.energy > 0.65;
  // Restrained studio lighting pulse on beats in high-energy sections only; text never scales.
  const beatKick = highEnergy ? 0.018 * hit(MAP.beats, globalFrame, 10) : 0;
  const barKick = highEnergy ? 0.028 * hit(MAP.downbeats, globalFrame, 14) : 0;
  const stageScale = 1 + beatKick + barKick + rise * 0.04;
  const beamSweep = Math.sin(globalFrame * 0.015) * 6;
  const bulbPhase = Math.floor(globalFrame / 15);

  const footageFade =
    footage && footage.startAt !== undefined
      ? prog(localFrame, footage.startAt, 20)
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      {/* Optional real footage layered behind the studio lighting, darkened & purple-graded */}
      {footage && footageFade > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: (footage.opacity ?? 0.34) * footageFade,
            transform: `scale(${1.04 + (localFrame / 1200) * 0.05})`,
          }}
        >
          {footage.loopFrames ? (
            <Loop durationInFrames={footage.loopFrames}>
              <OffthreadVideo
                src={videoAsset(SLUG, footage.file)}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: footage.objectPosition ?? "50% 50%",
                }}
              />
            </Loop>
          ) : (
            <OffthreadVideo
              src={videoAsset(SLUG, footage.file)}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: footage.objectPosition ?? "50% 50%",
              }}
            />
          )}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(18,11,46,0.82) 0%, rgba(28,17,69,0.68) 45%, rgba(18,11,46,0.92) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Animated TV studio spotlight geometry (lightweight SVG, zero expensive blur filters) */}
      <AbsoluteFill
        style={{
          transform: `scale(${stageScale})`,
          transformOrigin: "50% 42%",
        }}
      >
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="quizStageGlow" cx="50%" cy="38%" r="58%">
              <stop offset="0%" stopColor={accentTint} stopOpacity={0.34 + barKick * 1.4} />
              <stop offset="55%" stopColor="#2A1766" stopOpacity="0.18" />
              <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="goldRimGlow" cx="50%" cy="10%" r="48%">
              <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.18 + rise * 0.16} />
              <stop offset="100%" stopColor={PALETTE.gold} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beamL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PALETTE.gold} stopOpacity="0.14" />
              <stop offset="100%" stopColor={PALETTE.gold} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamR" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={PALETTE.pink} stopOpacity="0.12" />
              <stop offset="100%" stopColor={PALETTE.pink} stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1080" height="1920" fill="url(#quizStageGlow)" />
          <rect width="1080" height="900" fill="url(#goldRimGlow)" />

          {/* Sweeping broadcast studio spotlight beams */}
          <g transform={`rotate(${beamSweep}, 180, -80)`}>
            <polygon points="80,-80 280,-80 760,1650 320,1650" fill="url(#beamL)" />
          </g>
          <g transform={`rotate(${-beamSweep * 0.8}, 900, -80)`}>
            <polygon points="800,-80 1000,-80 720,1650 280,1650" fill="url(#beamR)" />
          </g>

          {/* Subtle quiz-stage perspective arch rings behind the podium */}
          <ellipse
            cx="540"
            cy="780"
            rx="590"
            ry="590"
            fill="none"
            stroke={PALETTE.charmVioletBright}
            strokeOpacity="0.14"
            strokeWidth="3"
          />
          <ellipse
            cx="540"
            cy="780"
            rx="460"
            ry="460"
            fill="none"
            stroke={PALETTE.gold}
            strokeOpacity={0.12 + barKick * 1.2}
            strokeWidth="2"
            strokeDasharray="14 18"
          />

          {/* Studio marquee light bulbs along top & bottom bleed edges (outside SAFE) */}
          {Array.from({ length: 13 }, (_, i) => {
            const x = 60 + i * 80;
            const lit = (i + bulbPhase) % 2 === 0;
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={208}
                  r={lit ? 6.5 : 4.5}
                  fill={lit ? PALETTE.gold : PALETTE.charmVioletBright}
                  fillOpacity={lit ? 0.85 : 0.3}
                />
                <circle
                  cx={x}
                  cy={1468}
                  r={!lit ? 6.5 : 4.5}
                  fill={!lit ? PALETTE.gold : PALETTE.charmVioletBright}
                  fillOpacity={!lit ? 0.7 : 0.25}
                />
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Safe-area content stage wrapper (exact TikTok SAFE padding).
export const QuizSafeArea: React.FC<{
  topOffset?: number;
  children: ReactNode;
  style?: CSSProperties;
}> = ({ topOffset = 0, children, style }) => (
  <AbsoluteFill
    style={{
      paddingTop: SAFE.top + topOffset,
      paddingRight: SAFE.right,
      paddingBottom: SAFE.bottom,
      paddingLeft: SAFE.left,
      display: "flex",
      flexDirection: "column",
      fontFamily: quizSans,
      color: PALETTE.ink,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Big glowing TV quiz question panel with golden double-bevel frame.
export const QuestionPanel: React.FC<{
  children: ReactNode;
  accent?: string;
  enterAt?: number;
  style?: CSSProperties;
}> = ({ children, accent = PALETTE.gold, enterAt = 0, style }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, enterAt, 16);
  const scale = 0.94 + p * 0.06;
  const y = (1 - p) * 22;

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 32,
        padding: "26px 30px",
        background: `linear-gradient(180deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
        border: `4px solid ${accent}`,
        boxShadow: `0 12px 0 rgba(8, 4, 24, 0.72), 0 0 0 6px rgba(107, 80, 255, 0.26)`,
        opacity: p,
        transform: `translateY(${y}px) scale(${scale})`,
        boxSizing: "border-box",
        ...style,
      }}
    >
      {/* Subtle golden top rim highlight */}
      <div
        style={{
          position: "absolute",
          top: 8,
          left: 28,
          right: 28,
          height: 4,
          borderRadius: 4,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: 0.65,
        }}
      />
      {children}
    </div>
  );
};

export type QuizButtonState = "idle" | "focus" | "correct" | "wrong";

// Chunky TV quiz answer button (A / B / C / D) with tactile 3D bottom lip,
// emerald correct glow, or dimmed + shaking wrong state.
export const QuizButton: React.FC<{
  letter: string;
  label: string;
  sublabel?: string;
  state: QuizButtonState;
  enterAt?: number;
  revealAt?: number;
  monoLabel?: boolean;
  compact?: boolean;
}> = ({
  letter,
  label,
  sublabel,
  state,
  enterAt = 0,
  revealAt = 0,
  monoLabel = false,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, enterAt, 14);
  const entryScale = 0.92 + p * 0.08;
  const entryY = (1 - p) * 24;

  // Deterministic shake ONLY after revealAt when state === "wrong"
  const sinceReveal = frame - revealAt;
  const shakeEnv =
    state === "wrong" && sinceReveal >= 0 && sinceReveal < 24
      ? Math.pow(1 - sinceReveal / 24, 1.5)
      : 0;
  const shakeX = shakeEnv * Math.sin(sinceReveal * 1.65) * 18;

  // Pop pulse ONLY after revealAt when state === "correct"
  const correctBump =
    state === "correct" && sinceReveal >= 0 && sinceReveal < 18
      ? Math.sin((sinceReveal / 18) * Math.PI) * 0.045
      : 0;

  const isCorrect = state === "correct";
  const isWrong = state === "wrong";
  const isFocus = state === "focus";

  const bg = isCorrect
    ? `linear-gradient(180deg, #136341 0%, ${PALETTE.greenBg} 100%)`
    : isWrong
      ? PALETTE.wrongBg
      : isFocus
        ? `linear-gradient(180deg, #3D2891 0%, #271966 100%)`
        : `linear-gradient(180deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelMid} 100%)`;

  const border = isCorrect
    ? PALETTE.green
    : isWrong
      ? PALETTE.wrongBorder
      : isFocus
        ? PALETTE.gold
        : PALETTE.charmVioletBright;

  const lipColor = isCorrect
    ? PALETTE.greenEdge
    : isWrong
      ? "#120D26"
      : isFocus
        ? PALETTE.goldDeep
        : "#120B30";

  const badgeBg = isCorrect
    ? PALETTE.green
    : isWrong
      ? PALETTE.wrongRed
      : PALETTE.gold;

  const badgeInk = isWrong ? "#FFFFFF" : "#120B2E";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: compact ? "16px 22px" : "20px 24px",
        borderRadius: 26,
        background: bg,
        border: `4px solid ${border}`,
        boxShadow: isCorrect
          ? `0 8px 0 ${lipColor}, 0 0 0 6px rgba(34, 229, 138, 0.25)`
          : `0 8px 0 ${lipColor}`,
        opacity: p,
        transform: `translate(${shakeX}px, ${entryY}px) scale(${entryScale + correctBump})`,
        boxSizing: "border-box",
      }}
    >
      {/* Concentric rounded A/B/C/D lozenge (outer 26, padding 16 -> inner ~14) */}
      <div
        style={{
          width: compact ? 62 : 68,
          height: compact ? 62 : 68,
          borderRadius: 16,
          backgroundColor: badgeBg,
          color: badgeInk,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: quizDisplay,
          fontWeight: 800,
          fontSize: compact ? 40 : 44,
          flexShrink: 0,
          opacity: isWrong ? 0.55 : 1,
        }}
      >
        {letter}
      </div>

      <div style={{ flex: 1, minWidth: 0, opacity: isWrong ? 0.5 : 1 }}>
        <div
          style={{
            fontFamily: monoLabel ? "JetBrains Mono, monospace" : quizDisplay,
            fontWeight: 800,
            fontSize: compact ? 42 : 44,
            lineHeight: 1.16,
            color: isWrong ? PALETTE.inkDim : PALETTE.ink,
            textDecoration: isWrong ? "line-through" : "none",
          }}
        >
          {label}
        </div>
        {sublabel && (
          <div
            style={{
              marginTop: 4,
              fontFamily: quizSans,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.24,
              color: isCorrect ? PALETTE.lime : isWrong ? PALETTE.inkDim : PALETTE.inkSoft,
            }}
          >
            {sublabel}
          </div>
        )}
      </div>

      {/* Static cue alongside color: check or X SVG icon */}
      {(isCorrect || isWrong) && (
        <svg width="46" height="46" viewBox="0 0 46 46" style={{ flexShrink: 0 }}>
          {isCorrect ? (
            <>
              <circle cx="23" cy="23" r="21" fill={PALETTE.green} />
              <path
                d="M14 23.5 L20.5 30 L33 16.5"
                fill="none"
                stroke="#0B3D29"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <circle cx="23" cy="23" r="21" fill={PALETTE.wrongRed} />
              <path
                d="M16 16 L30 30 M30 16 L16 30"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      )}
    </div>
  );
};

// Huge TV-Quiz circular ticking countdown ring with tabular-nums display.
export const CountdownRing: React.FC<{
  size: number;
  progress: number; // 1 -> 0 as time counts down
  valueText: string;
  unitText?: string;
  ringColor?: string;
  tickPulse?: number; // 0..1 bump on each tick
}> = ({
  size,
  progress,
  valueText,
  unitText,
  ringColor = PALETTE.gold,
  tickPulse = 0,
}) => {
  const stroke = 16;
  const r = (size - stroke - 16) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, progress));
  const dashOffset = circ * (1 - clamped);

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${1 + tickPulse * 0.06})`,
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Outer tick marks */}
        {Array.from({ length: 24 }, (_, i) => {
          const angle = (i / 24) * Math.PI * 2 - Math.PI / 2;
          const active = i / 24 <= clamped;
          const x1 = cx + Math.cos(angle) * (r + 12);
          const y1 = cy + Math.sin(angle) * (r + 12);
          const x2 = cx + Math.cos(angle) * (r + 19);
          const y2 = cy + Math.sin(angle) * (r + 19);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={active ? ringColor : PALETTE.panelHi}
              strokeWidth="4"
              strokeLinecap="round"
              opacity={active ? 0.9 : 0.4}
            />
          );
        })}
        {/* Dark core disc */}
        <circle cx={cx} cy={cy} r={r - 6} fill={PALETTE.panelDark} />
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={PALETTE.panelHi}
          strokeWidth={stroke}
        />
        {/* Active progress arc */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={ringColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${cx} ${cy})`}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: unitText ? Math.round(size * 0.3) : Math.round(size * 0.48),
            lineHeight: 1,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {valueText}
        </div>
        {unitText && (
          <div
            style={{
              marginTop: 4,
              fontFamily: quizSans,
              fontWeight: 800,
              fontSize: 36,
              lineHeight: 1.1,
              color: ringColor,
            }}
          >
            {unitText}
          </div>
        )}
      </div>
    </div>
  );
};

// Deterministic studio confetti burst (strictly hidden before triggerAt!).
const CONFETTI_COLORS = [
  PALETTE.gold,
  PALETTE.green,
  PALETTE.lime,
  PALETTE.pink,
  PALETTE.cyan,
  "#FFFFFF",
];

export const ConfettiBurst: React.FC<{
  triggerAt: number;
  originX?: number;
  originY?: number;
  count?: number;
}> = ({ triggerAt, originX = 540, originY = 820, count = 36 }) => {
  const frame = useCurrentFrame();
  if (frame < triggerAt) return null;
  const elapsed = frame - triggerAt;
  if (elapsed > 95) return null;

  const t = elapsed / 60; // seconds since burst
  const fadeOut = interpolate(elapsed, [58, 95], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }, (_, i) => {
        // Deterministic pseudo-random per piece
        const seed = (i * 137.508) % 360;
        const angle = ((-155 + (i / count) * 130) * Math.PI) / 180;
        const speed = 420 + ((i * 97) % 440);
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed - 180;
        const gravity = 980;
        const x = originX + vx * t;
        const y = originY + vy * t + 0.5 * gravity * t * t;
        const rot = seed + elapsed * (6 + (i % 7) * 2);
        const w = 14 + (i % 3) * 6;
        const h = 24 + (i % 2) * 10;
        const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: w,
              height: h,
              borderRadius: 4,
              backgroundColor: color,
              opacity: fadeOut,
              transform: `rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// One-off studio spotlight flash (strictly 0 before triggerAt!).
export const StageFlash: React.FC<{
  triggerAt: number;
  color?: string;
  peak?: number;
  dur?: number;
}> = ({ triggerAt, color = PALETTE.gold, peak = 0.34, dur = 16 }) => {
  const frame = useCurrentFrame();
  if (frame < triggerAt) return null;
  const opacity = interpolate(frame - triggerAt, [0, dur], [peak, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  if (opacity <= 0.002) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};
