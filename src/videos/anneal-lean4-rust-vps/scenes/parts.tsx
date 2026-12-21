import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { SAFE, enter, type RepoFact } from "../../../kit";
import { a, C } from "../palette";

// 0 → 1 with a calm ease-out, from a frame local to the scene's Sequence.
export const inFrames = (frame: number, delay = 0, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t: number) => 1 - Math.pow(1 - t, 3),
  });

// A block of text that fades up once and settles, in the documentary serif.
export const Rise: React.FC<{
  p: number;
  dy?: number;
  children: ReactNode;
  style?: CSSProperties;
}> = ({ p, dy = 26, children, style }) => (
  <div style={{ ...enter(p, dy), ...style }}>{children}</div>
);

// A repo avatar chip with the real GitHub stars from facts.json.
export const RepoChip: React.FC<{
  repo: RepoFact;
  p: number;
  big?: boolean;
}> = ({ repo, p, big = false }) => (
  <div
    style={{
      ...enter(p, 30),
      display: "flex",
      alignItems: "center",
      gap: 20,
      background: "rgba(12,17,23,0.72)",
      borderRadius: 24,
      padding: big ? "22px 30px" : "16px 22px",
      border: "1px solid rgba(255,255,255,0.10)",
      alignSelf: "flex-start",
    }}
  >
    <Img
      src={a(repo.avatar as string)}
      style={{ width: big ? 96 : 72, height: big ? 96 : 72, borderRadius: big ? 24 : 18, background: "#fff" }}
    />
    <div style={{ fontFamily: C.serif }}>
      <div style={{ fontSize: big ? 52 : 42, fontWeight: 600, color: C.paper, lineHeight: 1.1 }}>{repo.name}</div>
      <div style={{ fontSize: big ? 40 : 34, color: C.gold }}>{repo.stars.toLocaleString("en-US")} sao GitHub</div>
    </div>
  </div>
);

// A flat, desaturated documentary bed for scenes without a fitting clip:
// a soft cyan light and a vignette over near-black, with the content centred
// in the safe area so the frame stays full top to bottom.
export const Flat: React.FC<{
  len: number;
  children: ReactNode;
  style?: CSSProperties;
}> = ({ len, children, style }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 55% at 50% ${28 + drift * 6}%, rgba(143,214,227,0.12), rgba(0,0,0,0) 72%)`,
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 42%, rgba(0,0,0,0.58) 100%)" }}
      />
      <AbsoluteFill
        style={{
          fontFamily: C.serif,
          padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          ...style,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
