import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, useCurrentFrame } from "remotion";
import {
  Brand,
  CONTENT_W,
  SAFE,
  beatmap,
  hit,
  mono,
  sans,
  sectionAt,
  type BeatmapJson,
} from "../../kit";
import { C, display, a } from "./palette";
import beats from "./beatmap.json";

const MAP = beatmap(beats as BeatmapJson);

export const EASE = Easing.bezier(0.23, 1, 0.32, 1);
const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export const pAt = (f: number, at: number, dur = 12) =>
  interpolate(f, [at, at + dur], [0, 1], { ...CLAMP, easing: EASE });

// ---------------------------------------------------------------------------
// Background

export type BgShot = {
  src: string;
  from: number;
  to: number;
  video?: boolean;
  pos?: string;
  zoom?: [number, number];
};

export const Backdrop: React.FC<{ shots: BgShot[]; dark?: number }> = ({ shots, dark = 0.52 }) => {
  const f = useCurrentFrame();
  const shot = shots.find((s) => f >= s.from && f < s.to) ?? shots[shots.length - 1];
  const dur = Math.max(1, shot.to - shot.from);
  const [z0, z1] = shot.zoom ?? [1.06, 1.16];
  const scale = interpolate(f - shot.from, [0, dur], [z0, z1], CLAMP);
  const media: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: shot.pos ?? "50% 42%",
    transform: `scale(${scale})`,
  };
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, overflow: "hidden" }}>
      {shot.video ? (
        <OffthreadVideo src={a(shot.src)} muted style={media} />
      ) : (
        <Img src={a(shot.src)} style={{ ...media, filter: "saturate(0.55) contrast(1.06)" }} />
      )}
      <AbsoluteFill style={{ background: `rgba(3,9,18,${dark})` }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,9,18,0.76) 0%, rgba(3,9,18,0.10) 30%, rgba(3,9,18,0.12) 62%, rgba(3,9,18,0.86) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Broadcast furniture: breaking bar, ticker, story counter

const TICKER_CHAR = 20.4;

const Ticker: React.FC<{ items: string[]; abs: number; label: string }> = ({ items, abs, label }) => {
  const text = `${items.join("   •   ")}   •   `;
  const unit = Math.max(1, text.length * TICKER_CHAR);
  const x = -((abs * 1.45) % unit);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: SAFE.bottom + 8,
        height: 54,
        display: "flex",
        alignItems: "stretch",
        background: "rgba(4,13,26,0.95)",
        borderTop: `3px solid ${C.red}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: C.red,
          color: C.white,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 34,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            transform: `translateX(${x}px)`,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 34,
            color: C.white,
          }}
        >
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
    </div>
  );
};

const StoryCounter: React.FC<{
  story: 1 | 2 | 3;
  storyStart: number;
  abs: number;
  label: string;
  top: number;
}> = ({ story, storyStart, abs, label, top }) => {
  // The big counter punches in at the story start, then hands over to the
  // small index in the breaking bar so it never sits over the scene content.
  const local = abs - storyStart;
  const EXIT = 150;
  const p = pAt(local, 0, 14);
  const out = interpolate(local, [EXIT - 10, EXIT], [1, 0], CLAMP);
  if (local > EXIT) return null;
  return (
    <div
      style={{
        position: "absolute",
        right: SAFE.right,
        top,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        opacity: p * out,
        transform: `translateX(${(1 - p) * 28 + (1 - out) * 24}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
        <span
          style={{
            fontFamily: display,
            fontWeight: 900,
            fontSize: 96,
            lineHeight: 0.8,
            color: C.white,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {story}
        </span>
        <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 44, color: C.red, lineHeight: 1 }}>/3</span>
      </div>
      <div style={{ marginTop: 10, height: 4, width: 118, background: C.red, transform: `scaleX(${p})`, transformOrigin: "right" }} />
      <div style={{ marginTop: 9, fontFamily: mono, fontWeight: 700, fontSize: 34, color: C.white }}>{label}</div>
    </div>
  );
};

export const Broadcast: React.FC<{
  story: 0 | 1 | 2 | 3;
  storyStart: number;
  abs: number;
  barText: string;
  barOffset?: number;
  storyLabel?: string;
  ticker: string[];
  counterTop?: number;
}> = ({ story, storyStart, abs, barText, barOffset = 0, storyLabel = "", ticker, counterTop }) => {
  const f = useCurrentFrame();
  // Already in place on a scene's first frame, so a still at a scene start
  // never catches an empty breaking bar.
  const textP = pAt(f, -10, 10);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: SAFE.top + barOffset,
          width: CONTENT_W,
          height: 56,
          display: "flex",
          alignItems: "stretch",
          background: "rgba(4,13,26,0.93)",
          borderBottom: `2px solid ${C.line}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: C.red,
            color: C.white,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            padding: "0 12px",
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
          }}
        >
          {story ? "TIN NÓNG" : "LƯU Ý"}
        </div>
        {story ? (
          <div
            style={{
              width: 66,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRight: `2px solid ${C.line}`,
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 34,
              color: C.white,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {story}/3
          </div>
        ) : null}
        <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", padding: "0 12px", overflow: "hidden" }}>
          <div
            key={barText}
            style={{
              fontFamily: display,
              fontWeight: 700,
              fontSize: 34,
              color: C.white,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              width: "100%",
              opacity: textP,
              transform: `translateY(${(1 - textP) * 14}px)`,
            }}
          >
            {barText}
          </div>
        </div>
      </div>
      {story !== 0 ? (
        <StoryCounter
          story={story}
          storyStart={storyStart}
          abs={abs}
          label={storyLabel}
          top={counterTop ?? SAFE.top + 72}
        />
      ) : null}
      <Ticker items={ticker} abs={abs} label="TIN NHANH" />
    </>
  );
};

// ---------------------------------------------------------------------------
// Scene stage: picture, safe area, broadcast furniture

export const Stage: React.FC<{
  shots: BgShot[];
  story: 0 | 1 | 2 | 3;
  start: number;
  storyStart: number;
  barText: string;
  barOffset?: number;
  storyLabel?: string;
  ticker: string[];
  children: ReactNode;
  pump?: boolean;
  dark?: number;
  brand?: boolean;
  counterTop?: number;
}> = ({ shots, story, start, storyStart, barText, barOffset, storyLabel, ticker, children, pump, dark, brand, counterTop }) => {
  const f = useCurrentFrame();
  const abs = start + f;
  const energy = sectionAt(MAP, abs).energy;
  const pumpAmt =
    pump && energy > 0.42
      ? 0.018 * hit(MAP.beats, abs, 9) + 0.024 * hit(MAP.downbeats, abs, 12)
      : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <AbsoluteFill style={{ transform: `scale(${1 + pumpAmt})` }}>
        <Backdrop shots={shots} dark={dark} />
      </AbsoluteFill>
      <AbsoluteFill style={{ fontFamily: sans }}>
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            top: SAFE.top,
            width: CONTENT_W,
            height: 1190,
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
      {brand ? <Brand /> : null}
      <Broadcast
        story={story}
        storyStart={storyStart}
        abs={abs}
        barText={barText}
        barOffset={barOffset}
        storyLabel={storyLabel}
        ticker={ticker}
        counterTop={counterTop}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Content pieces

export const StarIcon: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = C.red }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: "block" }}>
    <path
      d="M12 2.2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 20.7l1.3-6.7-5-4.7 6.8-.9L12 2.2z"
      fill={color}
    />
  </svg>
);

export const CheckMark: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = C.red }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: "block" }}>
    <path d="M3.5 12.5l5.3 5.3L20.5 5.6" fill="none" stroke={color} strokeWidth={3.4} strokeLinecap="square" />
  </svg>
);

export const BrandMark: React.FC<{ path: string; color: string; size: number }> = ({ path, color, size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: "block", flexShrink: 0 }}>
    <path d={path} fill={color} />
  </svg>
);

export const ProjectCard: React.FC<{
  at: number;
  until?: number;
  name: string;
  owner: string;
  avatar: string;
  avatarFit?: CSSProperties["objectFit"];
  stars: number;
  language: string;
  top: number;
  nameSize?: number;
}> = ({ at, until, name, owner, avatar, avatarFit = "contain", stars, language, top, nameSize = 66 }) => {
  const f = useCurrentFrame();
  const p = pAt(f, at, 15);
  const out = until ? interpolate(f, [until - 8, until], [1, 0], CLAMP) : 1;
  if (f < at || (until !== undefined && f > until)) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top,
        width: CONTENT_W,
        boxSizing: "border-box",
        background: C.white,
        color: C.navy,
        borderTop: `10px solid ${C.red}`,
        padding: "24px 26px",
        display: "flex",
        gap: 22,
        alignItems: "center",
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        opacity: out,
        transform: `translateY(${(1 - p) * 16}px) scale(${1.035 - p * 0.035})`,
        transformOrigin: "left top",
      }}
    >
      <Img
        src={a(avatar)}
        style={{
          width: 168,
          height: 168,
          objectFit: avatarFit,
          background: C.white,
          border: `2px solid ${C.navy}`,
          flexShrink: 0,
        }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.steelDim, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {owner}
        </div>
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: nameSize,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: C.navy,
            marginTop: 8,
            wordBreak: "break-word",
          }}
        >
          {name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
          <StarIcon size={34} color={C.red} />
          <span style={{ fontFamily: display, fontWeight: 800, fontSize: 44, fontVariantNumeric: "tabular-nums" }}>
            {stars.toLocaleString("en-US")}
          </span>
          <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 34, color: C.steelDim }}>sao</span>
          <span style={{ width: 2, height: 36, background: "rgba(7,24,43,0.22)" }} />
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.navy }}>{language}</span>
        </div>
      </div>
    </div>
  );
};

export const LowerThird: React.FC<{
  at: number;
  until?: number;
  label: string;
  title: string;
  lines?: string[];
  bottom?: number;
  titleSize?: number;
}> = ({ at, until, label, title, lines, bottom = 80, titleSize = 58 }) => {
  const f = useCurrentFrame();
  const p = pAt(f, at, 12);
  const out = until ? interpolate(f, [until - 6, until], [1, 0], CLAMP) : 1;
  if (f < at || (until !== undefined && f > until)) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom,
        background: "rgba(4,13,26,0.93)",
        borderLeft: `10px solid ${C.red}`,
        padding: "20px 26px 24px",
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        opacity: out,
      }}
    >
      <div style={{ transform: `translateX(${(1 - p) * -18}px)` }}>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>{label}</div>
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: titleSize,
            lineHeight: 1.02,
            color: C.white,
            marginTop: 8,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        {lines?.map((line) => (
          <div key={line} style={{ fontFamily: sans, fontWeight: 500, fontSize: 40, lineHeight: 1.28, color: C.steel, marginTop: 8 }}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

const fmt = (value: number, decimals: number, plain = false) =>
  plain
    ? value.toFixed(decimals)
    : value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const BigStat: React.FC<{
  at: number;
  until?: number;
  value: number;
  unit: string;
  label: string;
  top: number;
  size?: number;
  decimals?: number;
  prefix?: string;
  plain?: boolean;
  sub?: string;
  align?: "left" | "center";
}> = ({ at, until, value, unit, label, top, size = 210, decimals = 0, prefix = "", plain = false, sub, align = "center" }) => {
  const f = useCurrentFrame();
  const p = pAt(f, at, 16);
  const out = until ? interpolate(f, [until - 8, until], [1, 0], CLAMP) : 1;
  if (f < at || (until !== undefined && f > until)) return null;
  const shown = value * p;
  const justify = align === "center" ? "center" : "flex-start";
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        opacity: out * Math.min(1, p * 2),
        transform: `scale(${1.12 - p * 0.12})`,
        transformOrigin: align === "center" ? "50% 40%" : "0% 40%",
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red, textAlign: align }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: justify, gap: 12, marginTop: 6 }}>
        {prefix ? <span style={{ fontFamily: mono, fontWeight: 700, fontSize: size * 0.62, color: C.red }}>{prefix}</span> : null}
        <span
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: size,
            lineHeight: 0.92,
            color: C.white,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "-0.04em",
          }}
        >
          {fmt(shown, decimals, plain)}
        </span>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: Math.round(size * 0.3), color: C.steel }}>{unit}</span>
      </div>
      {sub ? <div style={{ fontFamily: sans, fontSize: 40, fontWeight: 500, color: C.steel, marginTop: 14, textAlign: align }}>{sub}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Wipe between stories: a red broadcaster's wipe with a white leading edge.

type WipeProps = { color: string };

const NewsWipe: React.FC<TransitionPresentationComponentProps<WipeProps>> = ({
  children,
  presentationProgress,
  presentationDirection,
  passedProps,
}) => {
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const inset = (1 - presentationProgress) * 100;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${inset}% 0 0)` }}>{children}</AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${presentationProgress * 100}%`,
          width: 22,
          background: passedProps.color,
          boxShadow: `0 0 0 3px ${C.white}`,
        }}
      />
    </AbsoluteFill>
  );
};

export const newsWipe = (color = C.red): TransitionPresentation<WipeProps> => ({
  component: NewsWipe,
  props: { color },
});
