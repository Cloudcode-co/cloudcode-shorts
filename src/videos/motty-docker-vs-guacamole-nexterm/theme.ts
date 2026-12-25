import { loadFont as loadCondensed } from "@remotion/google-fonts/BarlowCondensed";
import type { CSSProperties } from "react";
import { Easing, interpolate } from "remotion";
import {
  beatmap,
  hit,
  mono,
  sans,
  sectionAt,
  snap,
  FPS,
} from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import factsJson from "./facts.json";
import timelineJson from "./timeline.json";

export const SLUG = "motty-docker-vs-guacamole-nexterm";

export const condensed = loadCondensed("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export { mono, sans };

export const MAP = beatmap(beatmapJson);

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

// 5-step countdown energy palette — derived from Motty (obsidian + lavender),
// Apache Guacamole (gold / flame orange / crimson / plum), and Nexterm (crisp ink).
// Each rank steps brighter and hotter, culminating in #1 gold.
export type RankId = 5 | 4 | 3 | 2 | 1;

export type RankStyle = {
  rank: RankId;
  label: string;
  bg: string;
  bgTop: string;
  surface: string;
  surfaceRaised: string;
  border: string;
  accent: string;
  accentSoft: string;
  secondary: string;
  numeralOpacity: number;
  text: string;
  muted: string;
  isGold?: boolean;
};

export const RANKS: Record<RankId, RankStyle> = {
  5: {
    rank: 5,
    label: "#5",
    bg: "#0A0E16",
    bgTop: "#131C2E",
    surface: "rgba(18, 26, 42, 0.90)",
    surfaceRaised: "rgba(26, 38, 60, 0.94)",
    border: "rgba(110, 185, 255, 0.24)",
    accent: "#5BB5FF",
    accentSoft: "rgba(91, 181, 255, 0.18)",
    secondary: "#C4B5FD",
    numeralOpacity: 0.12,
    text: "#F4F7FC",
    muted: "#A6B7CE",
  },
  4: {
    rank: 4,
    label: "#4",
    bg: "#091519",
    bgTop: "#112A32",
    surface: "rgba(14, 34, 41, 0.90)",
    surfaceRaised: "rgba(20, 48, 58, 0.94)",
    border: "rgba(28, 232, 200, 0.28)",
    accent: "#1CE8C8",
    accentSoft: "rgba(28, 232, 200, 0.18)",
    secondary: "#4CC3FF",
    numeralOpacity: 0.14,
    text: "#F3FCFA",
    muted: "#A3C8C6",
  },
  3: {
    rank: 3,
    label: "#3",
    bg: "#160F0C",
    bgTop: "#2A1A12",
    surface: "rgba(35, 22, 16, 0.90)",
    surfaceRaised: "rgba(49, 31, 22, 0.94)",
    border: "rgba(255, 128, 64, 0.30)",
    accent: "#FF7E3D",
    accentSoft: "rgba(255, 126, 61, 0.20)",
    secondary: "#FFB85C",
    numeralOpacity: 0.15,
    text: "#FFF7F2",
    muted: "#D4B3A2",
  },
  2: {
    rank: 2,
    label: "#2",
    bg: "#190D16",
    bgTop: "#31162A",
    surface: "rgba(40, 20, 35, 0.90)",
    surfaceRaised: "rgba(56, 28, 49, 0.94)",
    border: "rgba(248, 72, 114, 0.34)",
    accent: "#F84872",
    accentSoft: "rgba(248, 72, 114, 0.22)",
    secondary: "#D8A6FF",
    numeralOpacity: 0.16,
    text: "#FFF4F7",
    muted: "#D6B0C0",
  },
  1: {
    rank: 1,
    label: "#1",
    bg: "#1A1306",
    bgTop: "#36260B",
    surface: "rgba(43, 31, 11, 0.92)",
    surfaceRaised: "rgba(61, 44, 15, 0.95)",
    border: "rgba(250, 204, 62, 0.45)",
    accent: "#FACC3E",
    accentSoft: "rgba(250, 204, 62, 0.24)",
    secondary: "#FFF0A6",
    numeralOpacity: 0.20,
    text: "#FFFDF5",
    muted: "#E0CE9E",
    isGold: true,
  },
};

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
] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const TRANSITION_DURATIONS: Record<SceneId, number> = {
  s1: 10,
  s2: 12,
  s3: 10,
  s4: 10,
  s5: 12,
  s6: 10,
  s7: 12,
  s8: 10,
  s9: 14, // Gold flash into #1!
  s10: 0,
};

export const TOTAL_FRAMES = Math.round(timelineJson.total * FPS);

// Exact start frame and nominal frame length for each scene from timeline.json.
export const SCENE_TIMING: Record<
  SceneId,
  { start: number; nominal: number; seqDur: number; voiceFrames: number }
> = (() => {
  const out = {} as Record<
    SceneId,
    { start: number; nominal: number; seqDur: number; voiceFrames: number }
  >;
  SCENE_IDS.forEach((id, idx) => {
    const start = Math.round(timelineJson.scenes[id].start * FPS);
    const nextStart =
      idx < SCENE_IDS.length - 1
        ? Math.round(timelineJson.scenes[SCENE_IDS[idx + 1]].start * FPS)
        : TOTAL_FRAMES;
    const nominal = nextStart - start;
    const seqDur = nominal + TRANSITION_DURATIONS[id];
    const voiceFrames = Math.round(durationsJson[id] * FPS);
    out[id] = { start, nominal, seqDur, voiceFrames };
  });
  return out;
})();

export const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  SCENE_TIMING[id].start,
  SCENE_TIMING[id].start + SCENE_TIMING[id].voiceFrames,
]);

export type RepoInfo = {
  repo: string;
  name: string;
  stars: number;
  license: string;
  language: string;
  avatar: string;
};

export const REPOS: Record<"motty" | "guacamole" | "nexterm", RepoInfo> = {
  motty: factsJson.repos[0],
  guacamole: factsJson.repos[1],
  nexterm: factsJson.repos[2],
};

// Format stars in Vietnamese dot-grouped format: 5526 -> "5.526"
export const formatStars = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Clamped ease-out entrance 0 -> 1.
export const prog = (f: number, from: number, dur = 16) =>
  interpolate(f, [from, from + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

// Entrance from gentle scale + y-offset (never from scale(0)).
export const riseStyle = (p: number, dy = 28): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px) scale(${0.95 + p * 0.05})`,
});

// Slam entrance from oversized to settled (for countdown numerals & chapter hits).
export const slamStyle = (p: number, fromScale = 1.24): CSSProperties => ({
  opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
  transform: `scale(${fromScale - (fromScale - 1) * p})`,
});

// Snap a desired local frame inside a scene to the nearest beat or downbeat,
// safely clamped inside [minLocal, maxLocal].
export const snapLocal = (
  sceneStart: number,
  targetLocal: number,
  marks: number[],
  minLocal: number,
  maxLocal: number,
) => {
  const snappedGlobal = snap(marks, sceneStart + targetLocal);
  const local = snappedGlobal - sceneStart;
  return Math.max(minLocal, Math.min(maxLocal, local));
};

// Restrained DJ beat pump for background layers only (never text!).
// Halved while voice is talking, 0 in low-energy sections (< 0.35).
export const bgBeatPump = (globalFrame: number, voiceActive: boolean) => {
  const sec = sectionAt(MAP, globalFrame);
  if (!sec || sec.energy < 0.35) return 0;
  const raw =
    sec.energy > 0.65
      ? 0.022 * hit(MAP.beats, globalFrame, 10) +
        0.024 * hit(MAP.downbeats, globalFrame, 12)
      : 0.018 * hit(MAP.downbeats, globalFrame, 12);
  return voiceActive ? raw * 0.5 : raw;
};
