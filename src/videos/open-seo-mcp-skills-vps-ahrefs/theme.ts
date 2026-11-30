import { loadFont } from "@remotion/google-fonts/Literata";
import { Easing, interpolate } from "remotion";

// A documentary is narrated in a serif. Literata is sturdy enough for phone
// captions and carries the Vietnamese diacritics the script needs.
const normal = loadFont("normal", {
  weights: ["400", "600", "900"],
  subsets: ["latin", "vietnamese"],
});
loadFont("italic", { weights: ["400"], subsets: ["latin", "vietnamese"] });

export const serif = normal.fontFamily;

// Sampled from the Ryze artwork: the signal orange of its bar chart, held
// against soot, bone and the grey of graded stock.
export const C = {
  black: "#060607",
  soot: "#0C0D0F",
  coal: "#141619",
  slate: "#24282D",
  bone: "#EDE5D8",
  dim: "#B7AD9D",
  ash: "#7B828A",
  signal: "#F04E10",
  signalDeep: "#9C3209",
  white: "#FFFFFF",
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.23, 1, 0.32, 1);

// 0 → 1 from frame `at`, strong ease-out.
export const rise = (f: number, at: number, dur = 16) =>
  interpolate(f - at, [0, dur], [0, 1], { ...clamp, easing: ease });

// Slow, constant camera drift: the documentary push-in.
export const pushIn = (f: number, len: number, from = 1.035, to = 1.09) =>
  interpolate(f, [0, len], [from, to], clamp);

// Number cards: a hard cut in, the figure already there. Only the rule and
// the caption line arrive, a few frames after the cut.
export const countUp = (f: number, at: number, value: number) =>
  Math.round(interpolate(f, [at, at + 26], [0, value], { ...clamp, easing: ease }));

export const fmt = (n: number) => n.toLocaleString("vi-VN").replace(/\./g, ".");
