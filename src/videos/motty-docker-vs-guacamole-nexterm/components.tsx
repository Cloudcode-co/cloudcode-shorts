import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  CONTENT_W,
  SAFE,
  TYPE_DELAY,
  mono,
  sans,
  videoAsset,
} from "../../kit";
import {
  EASE_OUT,
  RANKS,
  SLUG,
  bgBeatPump,
  condensed,
  formatStars,
  prog,
  riseStyle,
  slamStyle,
  type RankId,
  type RepoInfo,
} from "./theme";

export const SimpleIcon: React.FC<{
  path: string;
  size?: number;
  color?: string;
}> = ({ path, size = 40, color = "#FFFFFF" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    style={{ display: "block", flexShrink: 0 }}
  >
    <path d={path} fill={color} />
  </svg>
);

export const StarGlyph: React.FC<{ size?: number; color: string }> = ({
  size = 30,
  color,
}) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    style={{ display: "block", flexShrink: 0 }}
  >
    <path
      d="M12 2.4l2.92 6.04 6.66.92-4.84 4.66 1.18 6.62L12 17.46 6.08 20.64l1.18-6.62L2.42 9.36l6.66-.92L12 2.4z"
      fill={color}
    />
  </svg>
);

// 5-dot vertical progress rail (#5 top -> #1 bottom) tucked in the left strip
// between SIDE_CROP (53px) and SAFE.left (103px), keeping it visible on tall
// phones and completely clear of TikTok UI and scene content.
export const ProgressRail: React.FC<{ activeRank: RankId }> = ({
  activeRank,
}) => {
  const frame = useCurrentFrame();
  const order: RankId[] = [5, 4, 3, 2, 1];
  const r = RANKS[activeRank];
  const activeIdx = order.indexOf(activeRank);

  return (
    <div
      style={{
        position: "absolute",
        left: 69,
        top: 660,
        height: 440,
        width: 18,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 8,
        pointerEvents: "none",
      }}
    >
      {/* Spine */}
      <div
        style={{
          position: "absolute",
          top: 12,
          bottom: 12,
          width: 3,
          borderRadius: 2,
          backgroundColor: "rgba(255, 255, 255, 0.14)",
        }}
      />
      {/* Lit progress spine */}
      <div
        style={{
          position: "absolute",
          top: 12,
          height: `${(activeIdx / 4) * 94}%`,
          width: 3,
          borderRadius: 2,
          backgroundColor: r.accent,
        }}
      />
      {order.map((rk, i) => {
        const isCurrent = rk === activeRank;
        const isPassed = i < activeIdx;
        const pulse = isCurrent
          ? 1 + 0.08 * Math.sin(frame * 0.14)
          : 1;
        return (
          <div
            key={rk}
            style={{
              position: "relative",
              width: isCurrent ? 18 : 12,
              height: isCurrent ? 44 : 12,
              borderRadius: 9,
              backgroundColor: isCurrent
                ? r.accent
                : isPassed
                  ? "rgba(255, 255, 255, 0.55)"
                  : "rgba(255, 255, 255, 0.22)",
              boxShadow: isCurrent
                ? `0 0 18px ${r.accent}`
                : "none",
              transform: `scale(${pulse})`,
            }}
          />
        );
      })}
    </div>
  );
};

// Full-frame countdown stage with rising luminance, optional looping footage,
// giant watermark-sized rank numeral behind content, and 5-dot progress rail.
export const RankStage: React.FC<{
  rank: RankId;
  sceneStart: number;
  voiceFrames: number;
  footage?: {
    file: string;
    loopFrames?: number;
    objectPosition?: string;
    darken?: number;
    playbackRate?: number;
  };
  numeralSlam?: boolean;
  numeralY?: number;
  numeralScale?: number;
  hideWatermark?: boolean;
  topOffset?: number;
  children: ReactNode;
}> = ({
  rank,
  sceneStart,
  voiceFrames,
  footage,
  numeralSlam = false,
  numeralY = 190,
  numeralScale = 1,
  hideWatermark = false,
  topOffset = 0,
  children,
}) => {
  const f = useCurrentFrame();
  const globalF = sceneStart + f;
  const r = RANKS[rank];
  const voiceActive = f < voiceFrames;
  const pump = bgBeatPump(globalF, voiceActive);
  const driftScale = 1.02 + Math.min(0.06, f * 0.00012);

  const slamP = numeralSlam ? prog(f, 0, 16) : 1;
  const wmScale = numeralSlam
    ? (1.22 - 0.22 * slamP) * numeralScale * (1 + pump)
    : numeralScale * (1 + pump);

  const videoEl = footage ? (
    <OffthreadVideo
      src={videoAsset(SLUG, footage.file)}
      muted
      playbackRate={footage.playbackRate ?? 1}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: footage.objectPosition ?? "50% 50%",
      }}
    />
  ) : null;

  return (
    <AbsoluteFill style={{ backgroundColor: r.bg, overflow: "hidden" }}>
      {/* Rising-energy directional backdrop */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 65% at 50% 18%, ${r.bgTop} 0%, ${r.bg} 72%)`,
          transform: `scale(${1 + pump * 0.8})`,
        }}
      />

      {/* Optional full-bleed footage, darkened for strong readability */}
      {footage && (
        <AbsoluteFill
          style={{
            transform: `scale(${driftScale + pump * 0.7})`,
            opacity: 1,
          }}
        >
          {footage.loopFrames ? (
            <Loop durationInFrames={footage.loopFrames}>{videoEl}</Loop>
          ) : (
            videoEl
          )}
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, rgba(8,10,16,${footage.darken ?? 0.68}) 0%, rgba(8,10,16,${Math.min(0.88, (footage.darken ?? 0.68) + 0.14)}) 100%)`,
            }}
          />
          {/* Subtle rank color wash over footage */}
          <AbsoluteFill
            style={{
              background: `radial-gradient(90% 55% at 50% 25%, ${r.accentSoft} 0%, transparent 72%)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Subtle architectural vertical grid lines (background texture only) */}
      <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.06 }}>
        {[240, 540, 840].map((x) => (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: r.accent,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Giant watermark-sized rank numeral behind the scene */}
      {!hideWatermark && (
        <div
          style={{
            position: "absolute",
            right: 40,
            top: numeralY,
            fontFamily: condensed,
            fontWeight: 900,
            fontSize: 560,
            lineHeight: 0.82,
            letterSpacing: "-0.04em",
            color: r.accent,
            opacity: r.numeralOpacity * (numeralSlam ? slamP : 1),
            transform: `scale(${wmScale})`,
            transformOrigin: "right top",
            fontVariantNumeric: "tabular-nums",
            pointerEvents: "none",
            userSelect: "none",
            textShadow: r.isGold
              ? "0 0 90px rgba(250, 204, 62, 0.35)"
              : "none",
          }}
        >
          {r.label}
        </div>
      )}

      {/* 5-dot progress rail */}
      <ProgressRail activeRank={rank} />

      {/* Safe-area content container */}
      <AbsoluteFill
        style={{
          fontFamily: sans,
          color: r.text,
          padding: `${SAFE.top + topOffset}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          boxSizing: "border-box",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Chapter title card that slams in the giant rank number + bold condensed title
// at the start of a section, then clears cleanly for quick shots inside it.
export const ChapterCard: React.FC<{
  rank: RankId;
  title: string;
  subtitle: string;
  endFrame: number;
  flash?: boolean;
}> = ({ rank, title, subtitle, endFrame, flash = false }) => {
  const f = useCurrentFrame();
  if (f >= endFrame) return null;

  const r = RANKS[rank];
  const enterNum = prog(f, 0, 10);
  const lineW = prog(f, 0, 12);
  const enterTitle = prog(f, 1, 10);
  const enterSub = prog(f, 2, 12);
  const exit = interpolate(f, [endFrame - 10, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const flashAlpha =
    flash && f < 16
      ? interpolate(f, [0, 4, 16], [0.75, 0.35, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        boxSizing: "border-box",
        opacity: exit,
        transform: `scale(${0.97 + exit * 0.03})`,
        zIndex: 12,
      }}
    >
      {/* Giant slamming rank numeral */}
      <div
        style={{
          fontFamily: condensed,
          fontWeight: 900,
          fontSize: 330,
          lineHeight: 0.84,
          letterSpacing: "-0.03em",
          color: r.accent,
          fontVariantNumeric: "tabular-nums",
          textShadow: r.isGold
            ? "0 12px 60px rgba(250, 204, 62, 0.55)"
            : `0 10px 42px ${r.accentSoft}`,
          transformOrigin: "left center",
          ...slamStyle(enterNum, 1.28),
        }}
      >
        {r.label}
      </div>

      {/* Drawn accent rule */}
      <div
        style={{
          height: 8,
          width: `${lineW * 100}%`,
          maxWidth: 420,
          backgroundColor: r.accent,
          marginTop: 18,
          marginBottom: 28,
          borderRadius: 4,
        }}
      />

      {/* Chapter title */}
      <div
        style={{
          fontFamily: condensed,
          fontWeight: 800,
          fontSize: 82,
          lineHeight: 1.04,
          letterSpacing: "-0.01em",
          color: r.text,
          textWrap: "balance",
          ...riseStyle(enterTitle, 26),
        }}
      >
        {title}
      </div>

      {/* Concise sub-line */}
      <div
        style={{
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 40,
          lineHeight: 1.35,
          color: r.muted,
          marginTop: 18,
          textWrap: "pretty",
          ...riseStyle(enterSub, 20),
        }}
      >
        {subtitle}
      </div>

      {/* Optional #1 gold short flash */}
      {flashAlpha > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#FFF2B2",
            opacity: flashAlpha,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// Repo logo card with real avatar, name, language/license, and real GitHub stars
// with animated tabular-nums count-up.
export const RepoCard: React.FC<{
  repo: RepoInfo;
  rank: RankId;
  delay?: number;
  highlight?: boolean;
  compact?: boolean;
  extraMeta?: string;
  style?: CSSProperties;
}> = ({
  repo,
  rank,
  delay = 0,
  highlight = false,
  compact = false,
  extraMeta,
  style,
}) => {
  const f = useCurrentFrame();
  const r = RANKS[rank];
  const p = prog(f, delay, 14);
  const starP = prog(f, delay + 4, 14);

  const pad = compact ? 20 : 26;
  const avatarSize = compact ? 84 : 108;
  const innerRadius = compact ? 16 : 20;
  const outerRadius = innerRadius + pad;

  return (
    <div
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: pad,
        borderRadius: outerRadius,
        backgroundColor: highlight ? r.surfaceRaised : r.surface,
        border: `2px solid ${highlight ? r.accent : r.border}`,
        boxShadow: highlight
          ? `0 18px 44px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)`
          : `0 12px 32px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08)`,
        display: "flex",
        alignItems: "center",
        gap: compact ? 20 : 24,
        ...riseStyle(p, 22),
        ...style,
      }}
    >
      <Img
        src={videoAsset(SLUG, repo.avatar)}
        style={{
          width: avatarSize,
          height: avatarSize,
          borderRadius: innerRadius,
          objectFit: "cover",
          flexShrink: 0,
          backgroundColor: "#FFFFFF",
          outline: "1px solid rgba(255, 255, 255, 0.16)",
        }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: compact ? 48 : 58,
            lineHeight: 1.04,
            color: r.text,
            letterSpacing: "-0.01em",
          }}
        >
          {repo.name}
        </div>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 34,
            lineHeight: 1.28,
            color: r.muted,
            marginTop: 6,
            textWrap: "balance",
          }}
        >
          {extraMeta ?? `${repo.language} · ${repo.license}`}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          flexShrink: 0,
          opacity: starP,
          transform: `scale(${0.92 + starP * 0.08})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: compact ? 38 : 44,
            color: r.accent,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          <StarGlyph size={compact ? 30 : 34} color={r.accent} />
          <span>{formatStars(repo.stars)}</span>
        </div>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 34,
            color: r.muted,
            marginTop: 6,
            lineHeight: 1,
          }}
        >
          stars
        </div>
      </div>
    </div>
  );
};

// Bold condensed section headline with a drawn underline beneath the baseline.
export const SectionHeading: React.FC<{
  text: string;
  rank: RankId;
  delay?: number;
  size?: number;
  underline?: boolean;
}> = ({ text, rank, delay = 0, size = 76, underline = true }) => {
  const f = useCurrentFrame();
  const r = RANKS[rank];
  const p = prog(f, delay, 15);
  const lineP = prog(f, delay + 5, 18);

  return (
    <div style={{ ...riseStyle(p, 24) }}>
      <div
        style={{
          fontFamily: condensed,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.03,
          letterSpacing: "-0.01em",
          color: r.text,
          textWrap: "balance",
        }}
      >
        {text}
      </div>
      {underline && (
        <div
          style={{
            height: 6,
            width: `${lineP * 100}%`,
            maxWidth: 260,
            borderRadius: 3,
            backgroundColor: r.accent,
            marginTop: 16,
          }}
        />
      )}
    </div>
  );
};

// Multi-line shell command terminal adapted from kit Terminal.tsx, preserving
// TYPE_DELAY and exact character-by-character typing for multi-line commands
// joined with backslash line continuations.
const CHARS_PER_FRAME = 1.5;

export const dockerTypingFrames = (lines: string[]) => {
  const totalChars = lines.reduce((sum, l) => sum + l.length, 0);
  return Math.ceil(totalChars / CHARS_PER_FRAME);
};

export const DockerTerminal: React.FC<{
  lines: string[];
  accent: string;
  bg?: string;
  border?: string;
  fontSize?: number;
  startFrame?: number;
}> = ({
  lines,
  accent,
  bg = "#0C1419",
  border = "rgba(28, 232, 200, 0.35)",
  fontSize = 34,
  startFrame = TYPE_DELAY,
}) => {
  const frame = useCurrentFrame();
  const lineHeight = Math.round(fontSize * 1.4);
  let budget = Math.max(0, frame - startFrame) * CHARS_PER_FRAME;

  const typed = lines.map((line) => {
    const n = Math.max(0, Math.min(line.length, Math.floor(budget)));
    budget -= line.length;
    return line.slice(0, n);
  });

  const active = typed.findIndex((t, i) => t.length < lines[i].length);
  const cursorLine = active === -1 ? lines.length - 1 : active;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <div
      style={{
        width: CONTENT_W,
        fontFamily: mono,
        fontSize,
        lineHeight: `${lineHeight}px`,
        backgroundColor: bg,
        border: `2px solid ${border}`,
        borderRadius: 24,
        padding: "22px 26px 24px 26px",
        boxSizing: "border-box",
        boxShadow:
          "0 20px 50px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Minimal structural window dots */}
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: "#FF5F56",
          }}
        />
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: "#FFBD2E",
          }}
        />
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: "#27C93F",
          }}
        />
      </div>

      {typed.map((text, idx) => {
        if (idx > cursorLine && text.length === 0) return null;
        return (
          <div
            key={idx}
            style={{
              minHeight: lineHeight,
              whiteSpace: "pre",
              color: "#F3FCFA",
            }}
          >
            <span style={{ color: accent, fontWeight: 700 }}>
              {idx === 0 ? "$ " : "  "}
            </span>
            {text}
            {idx === cursorLine && (
              <span
                style={{
                  display: "inline-block",
                  width: "0.55em",
                  height: "1.02em",
                  marginLeft: 4,
                  verticalAlign: "-0.14em",
                  backgroundColor: cursorOn ? accent : "transparent",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
