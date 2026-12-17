import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { Easing, interpolate } from "remotion";
import { beatmap, FPS, mono, snap } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "crush-v1-linux-ssh";

export const quizDisplay = loadBaloo("normal", {
  weights: ["700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const quizSans = loadNunito("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const quizMono = mono;

// Saturated TV Quiz Show studio palette anchored to Charmbracelet's star artwork
// (#6B50FF electric violet, #E6FF99 luminous star lime, #FF6EE5 pink beam) + broadcast gold.
export const PALETTE = {
  bgDeep: "#120B2E",
  bgStage: "#1C1145",
  panelDark: "#19103F",
  panelMid: "#241759",
  panelHi: "#2E1E6E",
  charmViolet: "#6B50FF",
  charmVioletBright: "#8A73FF",
  gold: "#FFD147",
  goldDeep: "#C98B00",
  lime: "#E6FF99",
  pink: "#FF6EE5",
  cyan: "#4DA8FF",
  green: "#22E58A",
  greenBg: "#0B3D29",
  greenEdge: "#14995E",
  wrongRed: "#FF5277",
  wrongBg: "#1D1538",
  wrongBorder: "#4A3B75",
  ink: "#FFFFFF",
  inkSoft: "#D6CEF7",
  inkDim: "#9E93C9",
} as const;

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

export const MAP = beatmap(beatmapJson);

const toFrames = (sec: number) => Math.round(sec * FPS);

export type SceneId = keyof typeof timelineJson.scenes;

export const SCENES: Record<SceneId, { start: number; len: number; voiceLen: number }> = {
  s1: {
    start: toFrames(timelineJson.scenes.s1.start),
    len: toFrames(timelineJson.scenes.s1.length),
    voiceLen: toFrames(durationsJson.s1),
  },
  s2: {
    start: toFrames(timelineJson.scenes.s2.start),
    len: toFrames(timelineJson.scenes.s2.length),
    voiceLen: toFrames(durationsJson.s2),
  },
  s3: {
    start: toFrames(timelineJson.scenes.s3.start),
    len: toFrames(timelineJson.scenes.s3.length),
    voiceLen: toFrames(durationsJson.s3),
  },
  s4: {
    start: toFrames(timelineJson.scenes.s4.start),
    len: toFrames(timelineJson.scenes.s4.length),
    voiceLen: toFrames(durationsJson.s4),
  },
  s5: {
    start: toFrames(timelineJson.scenes.s5.start),
    len: toFrames(timelineJson.scenes.s5.length),
    voiceLen: toFrames(durationsJson.s5),
  },
  s6: {
    start: toFrames(timelineJson.scenes.s6.start),
    len: toFrames(timelineJson.scenes.s6.length),
    voiceLen: toFrames(durationsJson.s6),
  },
  s7: {
    start: toFrames(timelineJson.scenes.s7.start),
    len: toFrames(timelineJson.scenes.s7.length),
    voiceLen: toFrames(durationsJson.s7),
  },
  s8: {
    start: toFrames(timelineJson.scenes.s8.start),
    len: toFrames(timelineJson.scenes.s8.length),
    voiceLen: toFrames(durationsJson.s8),
  },
  s9: {
    start: toFrames(timelineJson.scenes.s9.start),
    len: toFrames(timelineJson.scenes.s9.length),
    voiceLen: toFrames(durationsJson.s9),
  },
  s10: {
    start: toFrames(timelineJson.scenes.s10.start),
    len: toFrames(timelineJson.scenes.s10.length),
    voiceLen: toFrames(durationsJson.s10),
  },
  s11: {
    start: toFrames(timelineJson.scenes.s11.start),
    len: toFrames(timelineJson.scenes.s11.length),
    voiceLen: toFrames(durationsJson.s11),
  },
};

export const TOTAL_FRAMES = toFrames(timelineJson.total);

// 5 long shots ("Few long shots: 3–5 shots, each building up in place"),
// aligned cleanly to timeline.json's music sections.
export const TRANS_FRAMES = 10;

export const SHOT_STARTS = {
  shot1: SCENES.s1.start, // 0 (Hook: s1 + s2)
  shot2: SCENES.s3.start, // 824 (Build Pt.1: s3 + s4)
  shot3: SCENES.s5.start, // 1638 (Build Pt.2: s5 + s6)
  shot4: SCENES.s7.start, // 2816 (Reveal: s7 + s8 + s9)
  shot5: SCENES.s10.start, // 4430 (Outro: s10 + s11)
} as const;

export const SHOT_LENS = {
  shot1: SHOT_STARTS.shot2 - SHOT_STARTS.shot1, // 824
  shot2: SHOT_STARTS.shot3 - SHOT_STARTS.shot2, // 814
  shot3: SHOT_STARTS.shot4 - SHOT_STARTS.shot3, // 1178
  shot4: SHOT_STARTS.shot5 - SHOT_STARTS.shot4, // 1614
  shot5: TOTAL_FRAMES - SHOT_STARTS.shot5, // 1022
} as const;

export const VOICE_RANGES: [number, number][] = (Object.keys(SCENES) as SceneId[]).map((id) => [
  SCENES[id].start,
  SCENES[id].start + SCENES[id].voiceLen,
]);

// Helper: clamp progress 0 -> 1 over [start, start + dur] with strong ease-out.
export const prog = (frame: number, start: number, dur = 16, easing = EASE_OUT) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// Snap a global frame to the nearest beat/downbeat while staying strictly inside [minGlobal, maxGlobal].
export const snapLocal = (
  marks: number[],
  shotStart: number,
  targetLocal: number,
  minLocal: number,
  maxLocal: number,
) => {
  const snappedGlobal = snap(marks, shotStart + targetLocal);
  const local = snappedGlobal - shotStart;
  return Math.max(minLocal, Math.min(maxLocal, local));
};
