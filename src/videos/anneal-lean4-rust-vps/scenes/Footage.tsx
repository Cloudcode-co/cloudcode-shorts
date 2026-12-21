import type { ReactNode } from "react";
import { AbsoluteFill, Loop, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../../../kit";
import { C, SLUG } from "../palette";

// Clips shorter than their shot loop instead of freezing on their last frame.
const LOOP_SECONDS: Record<string, number> = {
  "footage/engineers-reviewing-code-together-pixabay-245932.mp4": 7,
  "footage/friends-gaming-on-couch-pixabay-185888.mp4": 6,
  "footage/magnifying-glass-inspecting-document-pixabay-123759.mp4": 7,
  "footage/mountain-landscape-fog-aerial-pixabay-191735.mp4": 8,
};

// Full-frame documentary footage, graded slightly desaturated with a soft
// vignette and a slow push-in. The grade is flat overlay layers (no WebGL,
// no per-frame filter), so it stays cheap on a CPU render. `overlay` is the
// amount of dark scrim behind text, raised for footage that must stay readable.
export const Footage: React.FC<{
  file: string;
  len: number;
  push?: number;
  dark?: number;
  position?: string;
  children?: ReactNode;
}> = ({ file, len, push = 0.06, dark = 0.5, position = "50% 50%", children }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, len], [1, 1 + push], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t: number) => 1 - Math.pow(1 - t, 2),
  });
  const loopSeconds = LOOP_SECONDS[file];
  const clip = (
    <OffthreadVideo
      muted
      src={staticFile(`videos/${SLUG}/${file}`)}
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
        {loopSeconds ? (
          <Loop durationInFrames={Math.round(loopSeconds * FPS)}>{clip}</Loop>
        ) : (
          clip
        )}
        <AbsoluteFill style={{ backgroundColor: "rgba(130,130,130,0.20)", mixBlendMode: "saturation" }} />
        <AbsoluteFill style={{ backgroundColor: "rgba(34,40,50,0.16)" }} />
        <AbsoluteFill style={{ background: `rgba(7,9,13,${dark})` }} />
        <AbsoluteFill
          style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.62) 100%)" }}
        />
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

// Lower-third caption in the documentary serif, plus a small date/place stamp.
// Sits just above the caption strip, so it never fights bottom content.
export const LowerThird: React.FC<{
  title: string;
  sub?: string;
  stamp?: string;
  delay?: number;
}> = ({ title, sub, stamp, delay = 8 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", pointerEvents: "none" }}>
      <div style={{ opacity: p, padding: "0 96px 540px", display: "flex", flexDirection: "column", gap: 14 }}>
        {stamp && (
          <div
            style={{
              fontFamily: C.serif,
              fontSize: 38,
              color: C.paperDim,
              letterSpacing: "0.06em",
              lineHeight: 1.1,
            }}
          >
            {stamp}
          </div>
        )}
        <div style={{ width: 140, height: 4, background: C.gold }} />
        <div
          style={{
            fontFamily: C.serif,
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.12,
            color: C.paper,
            textWrap: "balance",
            maxWidth: 820,
          }}
        >
          {title}
        </div>
        {sub && (
          <div style={{ fontFamily: C.serif, fontSize: 42, color: C.paperDim, lineHeight: 1.25, maxWidth: 820 }}>
            {sub}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
