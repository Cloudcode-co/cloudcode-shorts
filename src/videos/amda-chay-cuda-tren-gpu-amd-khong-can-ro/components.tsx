import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame } from "remotion";
import { FPS, mono, SAFE, sans, videoAsset } from "../../kit";
import {
  bgPump,
  COLORS,
  condensed,
  EASE_OUT,
  prog,
  RANK_THEMES,
  SLUG,
  type RankNumber,
} from "./theme";

// Right margin reserved inside SAFE for the 5-dot vertical progress rail.
export const RAIL_RESERVE = 64;
export const INNER_W = 1080 - SAFE.left - SAFE.right - RAIL_RESERVE; // 713px

// 5-dot progress rail along the right edge of the safe zone (x ~ 844..874, y ~ 430..770),
// completely clear of TikTok's right-side buttons (which start at x=880, y=820).
export const ProgressRail: React.FC<{
  activeRank: RankNumber | 0; // 0 = hook (none active yet), 5..1 = current rank
  allLit?: boolean;
}> = ({ activeRank, allLit = false }) => {
  const ranks: RankNumber[] = [5, 4, 3, 2, 1];
  const theme = activeRank === 0 ? RANK_THEMES[5] : RANK_THEMES[activeRank];

  return (
    <div
      style={{
        position: "absolute",
        right: SAFE.right + 8,
        top: SAFE.top + 170,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
        zIndex: 20,
      }}
    >
      {/* Subtle vertical connecting track */}
      <div
        style={{
          position: "absolute",
          top: 10,
          bottom: 10,
          width: 3,
          background: "rgba(255,255,255,0.14)",
          borderRadius: 2,
        }}
      />
      {ranks.map((r) => {
        const isCurrent = !allLit && activeRank === r;
        const isPassed = allLit || (activeRank !== 0 && r > activeRank);
        const dotColor =
          allLit || r === 1
            ? RANK_THEMES[1].accent
            : isCurrent
              ? theme.accentBright
              : isPassed
                ? RANK_THEMES[r].accent
                : "rgba(255,255,255,0.22)";

        const h = isCurrent ? 44 : 18;
        const w = isCurrent ? 18 : 18;

        return (
          <div
            key={r}
            style={{
              position: "relative",
              width: w,
              height: h,
              borderRadius: 9,
              backgroundColor: isCurrent || isPassed ? dotColor : "#121014",
              border: `3px solid ${dotColor}`,
              boxShadow:
                isCurrent || allLit
                  ? `0 0 18px ${dotColor}`
                  : "none",
              zIndex: 2,
            }}
          />
        );
      })}
    </div>
  );
};

// Giant watermark-sized rank numeral behind the scene (#5 ... #1).
// Slams in with crisp spring momentum on rank introduction, or settles smoothly on part-2 scenes.
export const WatermarkNumeral: React.FC<{
  rank: RankNumber;
  slam?: boolean;
  slamAt?: number;
  position?: "top-right" | "bottom-right" | "center-right" | "bottom-left";
}> = ({ rank, slam = true, slamAt = 0, position = "top-right" }) => {
  const frame = useCurrentFrame();
  const theme = RANK_THEMES[rank];

  const slamSpring = slam
    ? spring({
        frame: Math.max(0, frame - slamAt),
        fps: FPS,
        config: { damping: 14, stiffness: 220, mass: 0.9 },
      })
    : 1;

  // Starts slightly oversized (1.35 -> 1.0) for a real kinetic slam, never from scale(0)
  const scale = slam
    ? interpolate(slamSpring, [0, 1], [1.38, 1])
    : interpolate(prog(frame, 0, 16), [0, 1], [1.06, 1]);

  // Brief brighter flash at slam impact, settling into watermark opacity behind the content
  const impactGlow =
    slam && frame >= slamAt
      ? interpolate(frame - slamAt, [0, 8, 22], [0.55, 0.35, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })
      : 0;

  const posStyle: CSSProperties =
    position === "top-right"
      ? { top: SAFE.top - 90, right: SAFE.right - 20 }
      : position === "bottom-right"
        ? { bottom: SAFE.bottom + 12, right: SAFE.right - 24 }
        : position === "bottom-left"
          ? { bottom: SAFE.bottom + 12, left: SAFE.left - 36 }
          : { top: SAFE.top + 180, right: SAFE.right - 16 };

  return (
    <div
      style={{
        position: "absolute",
        ...posStyle,
        fontFamily: condensed,
        fontWeight: 900,
        fontSize: 540,
        lineHeight: 0.82,
        letterSpacing: "-0.04em",
        fontVariantNumeric: "tabular-nums",
        color: theme.numeralColor,
        WebkitTextStroke: theme.isGold
          ? "3px rgba(255, 224, 102, 0.34)"
          : `2px ${theme.surfaceBorder}`,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        opacity: frame < slamAt ? 0 : 1,
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 1,
      }}
    >
      #{rank}
      {impactGlow > 0.01 && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            color: theme.accentBright,
            opacity: impactGlow,
          }}
        >
          #{rank}
        </span>
      )}
    </div>
  );
};

// Reusable Countdown Scene Shell:
// Rising energy ground, subtle geometric technical grid, giant watermark numeral,
// 5-dot progress rail, and optional short gold flash (for #1).
export const CountdownFrame: React.FC<{
  rank: RankNumber;
  startFrame: number;
  slam?: boolean;
  slamAt?: number;
  numeralPos?: "top-right" | "bottom-right" | "center-right" | "bottom-left";
  flashAt?: number;
  bgSlot?: ReactNode;
  children: ReactNode;
}> = ({
  rank,
  startFrame,
  slam = true,
  slamAt = 0,
  numeralPos = "top-right",
  flashAt,
  bgSlot,
  children,
}) => {
  const frame = useCurrentFrame();
  const globalFrame = frame + startFrame;
  const theme = RANK_THEMES[rank];
  const pump = bgPump(globalFrame, true);

  // One-off flash: strictly 0 before flashAt!
  const flashOpacity =
    flashAt !== undefined && frame >= flashAt
      ? interpolate(frame - flashAt, [0, 3, 18], [0.72, 0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg, overflow: "hidden" }}>
      {/* Background artwork / footage slot with subtle beat pump */}
      <AbsoluteFill
        style={{
          transform: `scale(${1 + pump})`,
          transformOrigin: "center center",
        }}
      >
        {bgSlot}
        {/* Subtle technical architectural grid, brighter as rank rises */}
        <svg
          width={1080}
          height={1920}
          style={{
            position: "absolute",
            inset: 0,
            opacity: theme.gridOpacity,
            pointerEvents: "none",
          }}
        >
          <defs>
            <pattern
              id={`grid-${rank}`}
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke={theme.isGold ? "#FFD43B" : "#FFFFFF"}
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect width={1080} height={1920} fill={`url(#grid-${rank})`} />
        </svg>

        {/* Directional energy accent bar along top edge of viewport (rising warmth) */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: theme.accent,
          }}
        />
      </AbsoluteFill>

      {/* Watermark-sized giant rank numeral behind content */}
      <WatermarkNumeral
        rank={rank}
        slam={slam}
        slamAt={slamAt}
        position={numeralPos}
      />

      {/* Safe content zone (reserving right column for the 5-dot rail) */}
      <AbsoluteFill
        style={{
          padding: `${SAFE.top}px ${SAFE.right + RAIL_RESERVE}px ${SAFE.bottom}px ${SAFE.left}px`,
          fontFamily: sans,
          color: COLORS.ink,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 5,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Side 5-dot progress rail */}
      <ProgressRail activeRank={rank} />

      {/* Champion #1 short flash */}
      {flashOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: theme.isGold ? "#FFF2B2" : "#FFFFFF",
            opacity: flashOpacity,
            pointerEvents: "none",
            zIndex: 30,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// Repo logo card with real GitHub avatar, name, real stars, and language.
// Uses concentric border radius (outer 22px, padding 14px -> inner avatar 8px)
// and pure white 10% outline on dark mode per make-interfaces-feel-better.
export const RepoCard: React.FC<{
  repo: {
    repo: string;
    name: string;
    stars: number;
    language: string;
    avatar: string;
  };
  accent: string;
  surface: string;
  borderColor: string;
  delay?: number;
  compact?: boolean;
  isGold?: boolean;
  subtitle?: string;
}> = ({
  repo,
  accent,
  surface,
  borderColor,
  delay = 4,
  compact = false,
  isGold = false,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, 12);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: compact ? 16 : 20,
        padding: compact ? "14px 18px" : "18px 22px",
        borderRadius: 24,
        backgroundColor: surface,
        border: `2px solid ${borderColor}`,
        boxShadow: isGold
          ? "0 14px 34px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,240,160,0.28)"
          : "0 12px 28px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.08)",
        opacity: p,
        transform: `translateY(${(1 - p) * 18}px) scale(${0.95 + p * 0.05})`,
      }}
    >
      <Img
        src={videoAsset(SLUG, repo.avatar)}
        style={{
          width: compact ? 68 : 80,
          height: compact ? 68 : 80,
          borderRadius: 12,
          objectFit: "cover",
          outline: "1px solid rgba(255, 255, 255, 0.14)",
          flexShrink: 0,
        }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: compact ? 40 : 46,
            lineHeight: 1.05,
            color: COLORS.ink,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {repo.repo}
        </div>
        <div
          style={{
            marginTop: 4,
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            lineHeight: 1.15,
            color: COLORS.inkMuted,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              color: accent,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <svg width={28} height={28} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {repo.stars.toLocaleString("vi-VN")}
          </span>
          <span style={{ color: COLORS.inkMuted }}>{subtitle ?? repo.language}</span>
        </div>
      </div>
    </div>
  );
};

// Simple-icons SVG glyph with crisp sizing.
export const BrandGlyph: React.FC<{
  icon: { path: string; hex: string; title: string };
  size?: number;
  color?: string;
}> = ({ icon, size = 44, color }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    style={{ flexShrink: 0 }}
  >
    <path d={icon.path} fill={color ?? `#${icon.hex}`} />
  </svg>
);

// Rank header row: compact bold condensed "#5" rank stamp (not a pill — pure typographic anchor)
// paired with the scene's bold condensed Vietnamese headline.
export const RankHeadline: React.FC<{
  rank: RankNumber;
  headline: string;
  delay?: number;
  fontSize?: number;
}> = ({ rank, headline, delay = 4, fontSize = 68 }) => {
  const frame = useCurrentFrame();
  const theme = RANK_THEMES[rank];
  const p = prog(frame, delay, 12);

  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: condensed,
            fontWeight: 900,
            fontSize: 64,
            lineHeight: 0.9,
            color: theme.accentBright,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "-0.02em",
          }}
        >
          #{rank}
        </span>
        <div
          style={{
            height: 4,
            flex: 1,
            backgroundColor: theme.accent,
            opacity: 0.8,
            transformOrigin: "left center",
            transform: `scaleX(${p})`,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: condensed,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.06,
          color: COLORS.ink,
          textWrap: "balance",
          letterSpacing: "-0.01em",
        }}
      >
        {headline}
      </div>
    </div>
  );
};

// Monospace path/code line without background pill — uses color and crisp weight.
export const CodeToken: React.FC<{ children: ReactNode; color?: string }> = ({
  children,
  color = "#FFD43B",
}) => (
  <span
    style={{
      fontFamily: mono,
      fontWeight: 700,
      color,
    }}
  >
    {children}
  </span>
);
