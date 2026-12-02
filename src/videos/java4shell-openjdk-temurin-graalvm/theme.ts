import type { CSSProperties } from "react";
import { Easing, interpolate } from "remotion";

// Palette pulled from the subject's own artwork: the Adoptium mark's magenta
// and violet, Duke's orange and steel blue, Amazon's amber, plus the standard
// console status colours.
export const C = {
  bg: "#070B11",
  bgSoft: "#0A1018",
  panel: "#0D1520",
  panelDeep: "#091019",
  inset: "#060B11",
  line: "#1D2C3C",
  lineBright: "#2C4257",
  text: "#E8F0F7",
  dim: "#8CA1B5",
  faint: "#5A6E82",
  pink: "#FF3D7F",
  magenta: "#E4145A",
  violet: "#6E3BC7",
  orange: "#FFA02E",
  amber: "#FFC24B",
  steel: "#7FA9CC",
  green: "#3DE8A4",
  red: "#FF5C6C",
};

export const pAt = (f: number, start: number, dur = 12) =>
  interpolate(f, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });

export const pOut = (f: number, start: number, dur = 8) =>
  1 - pAt(f, start, dur);

export const rise = (p: number, dy = 20): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

export const slide = (p: number, dx = -26): CSSProperties => ({
  opacity: p,
  transform: `translateX(${(1 - p) * dx}px)`,
});

// A slam arrives from slightly too big, never from zero.
export const slam = (p: number, from = 1.08): CSSProperties => ({
  opacity: p,
  transform: `scale(${from - (from - 1) * p})`,
});

export const count = (f: number, start: number, dur: number, to: number) => {
  const p = pAt(f, start, dur);
  return Math.round(to * p);
};

export const tnum: CSSProperties = { fontVariantNumeric: "tabular-nums" };

// A one-off flash that is 0 before it starts, so it never covers the video.
export const flashAt = (f: number, start: number, dur = 6) => {
  if (f < start) return 0;
  return interpolate(f, [start, start + dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
};
