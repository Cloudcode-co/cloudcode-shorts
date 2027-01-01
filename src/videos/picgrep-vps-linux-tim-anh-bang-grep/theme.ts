import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { Easing, interpolate } from "remotion";

export const SLUG = "picgrep-vps-linux-tim-anh-bang-grep";

export const anton = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const oswald = loadOswald("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const INK = "#0A0A0C";
export const PAPER = "#F5F5F2";
export const MUTED = "#A9A9AE";
export const PANEL = "#17171C";
export const PANEL_LINE = "rgba(245,245,242,0.16)";
export const RED = "#FF5B5B";
export const GOLD = "#FFC81E";

// Rank heat ramp: each step brighter, #1 gold.
export type RankLook = { accent: string; bg: string; glow: string; soft: string };
export const RANKS: Record<number, RankLook> = {
  5: { accent: "#C9503A", bg: "#130D0D", glow: "#2E1512", soft: "#E7B3A6" },
  4: { accent: "#EE6C2C", bg: "#1A100B", glow: "#40200F", soft: "#F2BE9C" },
  3: { accent: "#FF8E1F", bg: "#20140A", glow: "#512C0E", soft: "#F5CE9C" },
  2: { accent: "#FFAE26", bg: "#27190A", glow: "#5E3A10", soft: "#F7DCA6" },
  1: { accent: "#FFC81E", bg: "#302008", glow: "#7A520B", soft: "#FBE9A8" },
};

// Layout inside TikTok's safe area (SAFE: 250 top, 480 bottom, 103 left, 200 right).
export const CARD = { left: 180, top: 262, width: 700, height: 146 };
export const BODY = { left: 180, top: 428, width: 700, height: 1012 };
export const RAIL_X = 112;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.23, 1, 0.32, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const prog = (f: number, from: number, dur: number, easing = easeOut) =>
  interpolate(f, [from, from + dur], [0, 1], { ...clamp, easing });

// Slam = scale from big to 1 while fading in fast; 0 before `from`.
export const slam = (f: number, from = 0, dur = 12) => {
  const p = prog(f, from, dur);
  return { opacity: p, scale: 1.45 - 0.45 * p, y: (1 - p) * 26 };
};
