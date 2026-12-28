import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Loop,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { BRAND_SPACE, Brand, FPS, SAFE, easeOut } from "../../kit";
import { C, SLUG, serif } from "./palette";

export const enter = (p: number, dy = 20): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

export const ease = (f: number, at: number, dur = 16) =>
  interpolate(f, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

// Full-frame stock footage, graded slightly desaturated with a soft vignette
// and a slow push-in. `from` trims the clip in frames; `loop` (seconds) loops
// clips shorter than their shot.
export const Footage: React.FC<{
  file: string;
  len: number;
  from?: number;
  push?: number;
  dark?: number;
  position?: string;
  loop?: number;
  children?: ReactNode;
}> = ({ file, len, from = 0, push = 0.08, dark = 0.26, position = "50% 50%", loop, children }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, len], [1.02, 1.02 + push], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clip = (
    <OffthreadVideo
      muted
      src={staticFile(`videos/${SLUG}/${file}`)}
      trimBefore={from}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: position,
        transform: `scale(${zoom})`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {loop ? <Loop durationInFrames={Math.round(loop * FPS)}>{clip}</Loop> : clip}
        {/* grade: pull saturation down, warm the shadows, darken for text */}
        <AbsoluteFill style={{ backgroundColor: "rgba(146,140,132,0.24)", mixBlendMode: "saturation" }} />
        <AbsoluteFill style={{ backgroundColor: "rgba(38,30,22,0.10)" }} />
        <AbsoluteFill style={{ backgroundColor: `rgba(11,10,9,${dark})` }} />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(11,10,9,0.55) 0%, rgba(11,10,9,0) 24%, rgba(11,10,9,0) 52%, rgba(11,10,9,0.86) 100%)",
          }}
        />
        <AbsoluteFill
          style={{
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 36%, rgba(0,0,0,0.68) 100%)",
          }}
        />
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

// Lower-third caption in the documentary serif, with an optional small date
// and place stamp. Uses scene-local frame numbers.
export const LowerThird: React.FC<{
  title: string;
  sub?: string;
  stamp?: string;
  delay?: number;
}> = ({ title, sub, stamp, delay = 10 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", pointerEvents: "none" }}>
      <div
        style={{
          opacity: p,
          transform: `translateY(${(1 - p) * 18}px)`,
          padding: `0 ${SAFE.right}px ${SAFE.bottom + 28}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {stamp && (
          <div style={{ fontFamily: serif, fontSize: 36, color: C.dim, letterSpacing: "0.05em", lineHeight: 1.1 }}>
            {stamp}
          </div>
        )}
        <div style={{ width: 104, height: 4, background: C.rust }} />
        <div
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.14,
            color: C.paper,
            textWrap: "balance",
            maxWidth: 760,
          }}
        >
          {title}
        </div>
        {sub && (
          <div style={{ fontFamily: serif, fontSize: 42, lineHeight: 1.25, color: C.dim, maxWidth: 740 }}>
            {sub}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// A full-frame chapter title card on black, with optional Cloudcode lockup
// (opening shot only).
export const ChapterCard: React.FC<{
  label: string;
  title: string;
  sub?: string;
  stamp?: string;
  size?: number;
  brand?: boolean;
  start?: number;
}> = ({ label, title, sub, stamp, size = 136, brand = false, start = 0 }) => {
  const f = useCurrentFrame();
  const p1 = ease(f, start + 2, 18);
  const p2 = ease(f, start + 10, 22);
  const p3 = ease(f, start + 24, 20);
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(221,124,78,0.11) 0%, rgba(11,10,9,0) 60%)",
        }}
      />
      {brand && <Brand />}
      <AbsoluteFill
        style={{
          padding: `${SAFE.top + (brand ? BRAND_SPACE : 0)}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ ...enter(p1, 14), fontFamily: serif, fontSize: 48, color: C.rust, marginBottom: 26 }}>
          {label}
        </div>
        <div
          style={{
            ...enter(p2, 26),
            fontFamily: serif,
            fontWeight: 600,
            fontSize: size,
            lineHeight: 1.03,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        <div
          style={{
            height: 4,
            width: interpolate(p2, [0, 1], [0, 150]),
            background: C.rust,
            margin: "38px 0 32px",
          }}
        />
        {sub && (
          <div
            style={{
              ...enter(p3, 18),
              fontFamily: serif,
              fontSize: 50,
              lineHeight: 1.25,
              color: C.dim,
              maxWidth: 760,
              textWrap: "balance",
            }}
          >
            {sub}
          </div>
        )}
        {stamp && (
          <div
            style={{
              ...enter(p3, 14),
              marginTop: 52,
              fontFamily: serif,
              fontSize: 38,
              color: C.dim,
              letterSpacing: "0.05em",
            }}
          >
            {stamp}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// A quiet dip to black at scene edges: the transition between chapters.
export const Dip: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 7], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b = interpolate(f, [len - 8, len - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const o = Math.max(a, b);
  if (o <= 0.001) return null;
  return <AbsoluteFill style={{ backgroundColor: C.ink, opacity: o, pointerEvents: "none" }} />;
};

// A vertical-safe full-frame content box on the black bed.
export const Bed: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ backgroundColor: C.ink, overflow: "hidden" }}>
    <AbsoluteFill
      style={{
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);
