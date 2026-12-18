import { loadFont as loadCondensed } from "@remotion/google-fonts/BarlowCondensed";
import { Easing, interpolate } from "remotion";
import { beatmap, FPS, hit, sectionAt, snap } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import factsJson from "./facts.json";
import scriptJson from "./script.json";
import timelineJson from "./timeline.json";

export const SLUG = scriptJson.slug;

export const condensed = loadCondensed("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const MAP = beatmap(beatmapJson);

export const SCENE_IDS = [
  "s1",
  "s2",
  "s3",
  "s4",
  "s5",
  "s6",
  "s7",
  "s8",
  "s9",
  "s10",
  "s11",
] as const;

export type SceneId = (typeof SCENE_IDS)[number];

export const DURATIONS: Record<SceneId, number> = durationsJson;

// Transitions after each scene (0 for the last scene).
// Short, punchy TikTok transitions (8-12 frames) matching the art direction.
export const TRANSITION_FRAMES: Record<SceneId, number> = {
  s1: 10, // zoomPunch into #5
  s2: 10, // whip into #4
  s3: 8,  // whip within #4
  s4: 10, // zoomPunch into #3 (Drop)
  s5: 8,  // whip within #3
  s6: 10, // whip into #2
  s7: 8,  // whip within #2
  s8: 12, // gold flash into #1
  s9: 8,  // whip within #1
  s10: 10, // fade/whip into Outro
  s11: 0,
};

export const TOTAL_FRAMES = Math.round(timelineJson.total * FPS);

// Exact start frame and nominal length (in frames) for each scene from timeline.json.
export const SCENE_TIMING: Record<
  SceneId,
  { start: number; len: number; seqLen: number; voiceFrames: number }
> = (() => {
  const result = {} as Record<
    SceneId,
    { start: number; len: number; seqLen: number; voiceFrames: number }
  >;
  const scenes = timelineJson.scenes as Record<SceneId, { start: number; length: number }>;
  SCENE_IDS.forEach((id, i) => {
    const start = Math.round(scenes[id].start * FPS);
    const nextStart =
      i < SCENE_IDS.length - 1
        ? Math.round(scenes[SCENE_IDS[i + 1]].start * FPS)
        : TOTAL_FRAMES;
    const len = nextStart - start;
    const seqLen = len + TRANSITION_FRAMES[id];
    const voiceFrames = Math.round(DURATIONS[id] * FPS);
    result[id] = { start, len, seqLen, voiceFrames };
  });
  return result;
})();

export const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  SCENE_TIMING[id].start,
  SCENE_TIMING[id].start + SCENE_TIMING[id].voiceFrames,
]);

export type RankNumber = 5 | 4 | 3 | 2 | 1;

export type RankTheme = {
  rank: RankNumber;
  bg: string;
  bgElevated: string;
  surface: string;
  surfaceBorder: string;
  accent: string;
  accentBright: string;
  accentSoft: string;
  numeralColor: string;
  gridOpacity: number;
  isGold: boolean;
};

// Rising energy: each rank (#5 -> #1) steps up in brightness, contrast, and vibrancy;
// #1 receives a full metallic gold treatment.
export const RANK_THEMES: Record<RankNumber, RankTheme> = {
  5: {
    rank: 5,
    bg: "#0F0A0C",
    bgElevated: "#181014",
    surface: "#1E1418",
    surfaceBorder: "rgba(230, 57, 70, 0.34)",
    accent: "#E63946",
    accentBright: "#FF5C68",
    accentSoft: "rgba(230, 57, 70, 0.16)",
    numeralColor: "rgba(230, 57, 70, 0.16)",
    gridOpacity: 0.06,
    isGold: false,
  },
  4: {
    rank: 4,
    bg: "#130D0E",
    bgElevated: "#1E1416",
    surface: "#25181A",
    surfaceBorder: "rgba(255, 90, 44, 0.38)",
    accent: "#FF5A2C",
    accentBright: "#FF7B54",
    accentSoft: "rgba(255, 90, 44, 0.18)",
    numeralColor: "rgba(255, 90, 44, 0.18)",
    gridOpacity: 0.08,
    isGold: false,
  },
  3: {
    rank: 3,
    bg: "#161114",
    bgElevated: "#231A1F",
    surface: "#2A1F24",
    surfaceBorder: "rgba(255, 140, 26, 0.42)",
    accent: "#FF8C1A",
    accentBright: "#FFA84D",
    accentSoft: "rgba(255, 140, 26, 0.19)",
    numeralColor: "rgba(255, 140, 26, 0.20)",
    gridOpacity: 0.1,
    isGold: false,
  },
  2: {
    rank: 2,
    bg: "#191512",
    bgElevated: "#27201B",
    surface: "#2F261F",
    surfaceBorder: "rgba(255, 178, 36, 0.45)",
    accent: "#FFB224",
    accentBright: "#FFCA63",
    accentSoft: "rgba(255, 178, 36, 0.20)",
    numeralColor: "rgba(255, 178, 36, 0.22)",
    gridOpacity: 0.12,
    isGold: false,
  },
  1: {
    rank: 1,
    bg: "#1E180D",
    bgElevated: "#2E2514",
    surface: "#362B16",
    surfaceBorder: "rgba(255, 212, 59, 0.62)",
    accent: "#FFD43B",
    accentBright: "#FFF099",
    accentSoft: "rgba(255, 212, 59, 0.24)",
    numeralColor: "rgba(255, 212, 59, 0.24)",
    gridOpacity: 0.15,
    isGold: true,
  },
};

export const COLORS = {
  ink: "#FFFFFF",
  inkMuted: "#D5D0C8",
  inkDim: "#A69F96",
  cudaGreen: "#76B900",
  pass: "#4ADE80",
  fail: "#FF4D4F",
  warn: "#FBBF24",
  darkBase: "#0A0B0E",
};

export const REPOS = {
  amda: factsJson.repos[0],
  zluda: factsJson.repos[1],
};

export const FOOTAGE = {
  datacenter: "footage/data-center-server-lights-pixabay-391372.mp4",
  microchip: "footage/computer-hardware-microchip-pixabay-333588.mp4",
  laptop: "footage/linux-developer-typing-laptop-pixabay-10822.mp4",
};

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

// Helper: smooth 0->1 progress starting at local frame `at` over `dur` frames.
export const prog = (frame: number, at: number, dur = 12) =>
  interpolate(frame, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

// Snap a local frame inside a scene to the nearest beat/downbeat while keeping it inside bounds.
export const snapLocal = (
  sceneStart: number,
  localTarget: number,
  marks: number[],
  minLocal = 6,
  maxLocal = 9999,
) => {
  const snapped = snap(marks, sceneStart + localTarget) - sceneStart;
  return Math.max(minLocal, Math.min(maxLocal, snapped));
};

// Restrained background pump (never applied to text).
export const bgPump = (globalFrame: number, voiceTalking = true) => {
  const sec = sectionAt(MAP, globalFrame);
  if (!sec || sec.energy < 0.35) return 0;
  const raw =
    sec.energy > 0.65
      ? 0.024 * hit(MAP.beats, globalFrame, 10) + 0.026 * hit(MAP.downbeats, globalFrame, 12)
      : 0.018 * hit(MAP.downbeats, globalFrame, 12);
  return voiceTalking ? raw * 0.55 : raw;
};
