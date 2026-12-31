import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { beatmap, FPS } from "../../kit";
import beatmapJson from "./beatmap.json";
import durations from "./durations.json";
import timeline from "./timeline.json";

export const SLUG = "trapman-vs-endlessh-cowrie";

export const displayFont = loadBaloo("normal", {
  weights: ["700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const bodyFont = loadNunito("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const COLORS = {
  // Deep royal studio indigo/purple + Colombo cobalt + Quiz Show Gold
  bgDeep: "#0E0729",
  bgMid: "#1B104B",
  bgPanel: "#221563",
  bgPanelDark: "#140C3D",
  cobalt: "#4A5EE8",
  gold: "#FFD028",
  goldDark: "#B87D00",
  goldSoft: "#FFE680",
  cyan: "#38BDF8",
  cyanDark: "#0369A1",
  green: "#22C55E",
  greenDark: "#15803D",
  red: "#EF4444",
  redDark: "#991B1B",
  white: "#FFFFFF",
  muted: "#B8B2E0",
  dimText: "#8982B8",
};

export const MAP = beatmap(beatmapJson);

// Exact frame boundaries matching timeline.json (6162 frames @ 60fps = 102.7s)
export const SCENE_FRAMES = {
  s1: { start: Math.round(timeline.scenes.s1.start * FPS), len: Math.round(timeline.scenes.s1.length * FPS) },
  s2: { start: Math.round(timeline.scenes.s2.start * FPS), len: Math.round(timeline.scenes.s2.length * FPS) },
  s3: { start: Math.round(timeline.scenes.s3.start * FPS), len: Math.round(timeline.scenes.s3.length * FPS) },
  s4: { start: Math.round(timeline.scenes.s4.start * FPS), len: Math.round(timeline.scenes.s4.length * FPS) },
  s5: { start: Math.round(timeline.scenes.s5.start * FPS), len: Math.round(timeline.scenes.s5.length * FPS) },
  s6: { start: Math.round(timeline.scenes.s6.start * FPS), len: Math.round(timeline.scenes.s6.length * FPS) },
  s7: { start: Math.round(timeline.scenes.s7.start * FPS), len: Math.round(timeline.scenes.s7.length * FPS) },
  s8: { start: Math.round(timeline.scenes.s8.start * FPS), len: Math.round(timeline.scenes.s8.length * FPS) },
  s9: { start: Math.round(timeline.scenes.s9.start * FPS), len: Math.round(timeline.scenes.s9.length * FPS) },
  s10: { start: Math.round(timeline.scenes.s10.start * FPS), len: Math.round(timeline.scenes.s10.length * FPS) },
  s11: { start: Math.round(timeline.scenes.s11.start * FPS), len: Math.round(timeline.scenes.s11.length * FPS) },
} as const;

export const TRANSITION_FRAMES = 10;

// 4 long shots aligned to the 4 sections in timeline.json
export const SHOT_STARTS = {
  shot1: 0,
  shot2: 1485,
  shot3: 3698,
  shot4: 5709,
} as const;

export const SHOT_LENS = {
  shot1: 1485,
  shot2: 2213,
  shot3: 2011,
  shot4: 453,
} as const;

export const TOTAL_FRAMES = 6162;

export const VOICE_RANGES: [number, number][] = (
  Object.keys(SCENE_FRAMES) as (keyof typeof SCENE_FRAMES)[]
).map((id) => [
  SCENE_FRAMES[id].start,
  SCENE_FRAMES[id].start + Math.round(durations[id] * FPS),
]);
