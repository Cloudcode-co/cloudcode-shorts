import type { CSSProperties, ReactNode } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { C, label } from "./palette";

export const EASE = Easing.bezier(0.23, 1, 0.32, 1);

// 0 -> 1 over `dur` frames from `delay`, strong ease-out, clamped before 0.
export const useIn = (delay = 0, dur = 14) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
};

export const enter = (p: number, dy = 16): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

// The blueprint paper: blue field with a light grid, a full-frame bounding
// line and corner ticks, like the sheet a technical drawing is printed on.
export const Sheet: React.FC<{
  children: ReactNode;
  grid?: boolean;
  vignette?: number;
}> = ({ children, grid = true, vignette = 0.55 }) => {
  const frame = useCurrentFrame();
  // A barely-moving grid keeps the drawing alive but never distracts.
  const drift = interpolate(frame, [0, 480], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: C.paper, overflow: "hidden" }}>
      {grid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(${C.grid} 2px, transparent 2px), linear-gradient(90deg, ${C.grid} 2px, transparent 2px)`,
            backgroundSize: "110px 110px",
            backgroundPosition: `${drift * -55}px ${drift * -55}px`,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 34,
          border: `3px solid ${C.frame}`,
        }}
      />
      {[
        { left: 18, top: 18 },
        { right: 18, top: 18 },
        { left: 18, bottom: 18 },
        { right: 18, bottom: 18 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 30,
            height: 30,
            ...pos,
            borderLeft: i % 2 === 0 ? `3px solid ${C.frame}` : undefined,
            borderTop: i < 2 ? `3px solid ${C.frame}` : undefined,
            borderRight: i % 2 === 1 ? `3px solid ${C.frame}` : undefined,
            borderBottom: i >= 2 ? `3px solid ${C.frame}` : undefined,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(120% 80% at 50% 30%, rgba(9,26,51,0) 55%, rgba(9,26,51,${vignette}) 100%)`,
        }}
      />
      {children}
    </div>
  );
};

// The title block of a real technical drawing, bottom corner.
export const TitleBlock: React.FC<{ title: string; sub: string }> = ({ title, sub }) => (
  <div
    style={{
      position: "absolute",
      right: 70,
      bottom: 520,
      border: `3px solid ${C.faint}`,
      borderTop: `3px solid ${C.accent}`,
      padding: "18px 26px",
      textAlign: "right",
      fontFamily: label,
    }}
  >
    <div style={{ fontSize: 40, fontWeight: 700, color: C.line, letterSpacing: "0.02em" }}>
      {title}
    </div>
    <div style={{ fontSize: 30, fontWeight: 400, color: C.faint, letterSpacing: "0.04em" }}>{sub}</div>
  </div>
);

// White linework that draws itself on from `delay`: dashed if `dashed`, in the
// accent colour when `accent`, with small end ticks when `tick`.
export const Draw: React.FC<{
  from: { x: number; y: number };
  to: { x: number; y: number };
  delay: number;
  dur?: number;
  color?: string;
  width?: number;
  dashed?: string;
  tick?: boolean;
  style?: CSSProperties;
}> = ({ from, to, delay, dur = 16, color = C.line, width = 3, dashed, tick, style }) => {
  const p = useIn(delay, dur);
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const grow = len * p;
  return (
    <div
      style={{
        position: "absolute",
        left: from.x,
        top: from.y,
        width: grow,
        height: width,
        background: color,
        borderTop: dashed ? `${width}px dashed ${color}` : undefined,
        backgroundClip: dashed ? undefined : "border-box",
        transform: `rotate(${ang}deg)`,
        transformOrigin: "0 50%",
        opacity: p > 0 ? 1 : 0,
        ...style,
      }}
    >
      {tick && p >= 1 && (
        <>
          <div
            style={{
              position: "absolute",
              left: -width,
              top: -width * 3,
              width: width * 2.4,
              height: width * 6,
              background: color,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: len - width,
              top: -width * 3,
              width: width * 2.4,
              height: width * 6,
              background: color,
            }}
          />
        </>
      )}
    </div>
  );
};

// A label that appears when its line has drawn. `anchor` aligns the text to the
// point (e.g. "left" puts the text to the right of it, "right" to the left).
export const Label: React.FC<{
  at: { x: number; y: number };
  children: ReactNode;
  delay: number;
  color?: string;
  size?: number;
  anchor?: "left" | "right" | "center";
  align?: "left" | "right" | "center";
  style?: CSSProperties;
}> = ({ at, children, delay, color = C.line, size = 40, anchor = "left", align = "left", style }) => {
  const p = useIn(delay, 10);
  const alignMap = {
    left: { textAlign: "left" as const, transform: "translateX(0)" },
    right: { textAlign: "right" as const, transform: "translateX(-100%)" },
    center: { textAlign: "center" as const, transform: "translateX(-50%)" },
  }[anchor];
  return (
    <div
      style={{
        position: "absolute",
        left: at.x,
        top: at.y,
        fontFamily: label,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1.15,
        letterSpacing: "0.01em",
        color,
        textAlign: alignMap.textAlign,
        transform: alignMap.transform,
        opacity: p,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
