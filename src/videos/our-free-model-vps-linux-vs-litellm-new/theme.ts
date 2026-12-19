import { loadFont as loadNewsreaderItalic } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { beatmap, FPS } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "our-free-model-vps-linux-vs-litellm-new";

// Load fonts with Vietnamese diacritic support.
export const displayFont = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const serifItalicFont = loadNewsreaderItalic("italic", {
  weights: ["500", "600"],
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

// Exact scene start and duration frames derived directly from timeline.json.
const startsList = SCENE_IDS.map((id) =>
  Math.round(timelineJson.scenes[id].start * FPS),
);
export const TOTAL_FRAMES = Math.round(timelineJson.total * FPS);

export const SCENE_START: Record<SceneId, number> = Object.fromEntries(
  SCENE_IDS.map((id, i) => [id, startsList[i]]),
) as Record<SceneId, number>;

export const SCENE_LEN: Record<SceneId, number> = Object.fromEntries(
  SCENE_IDS.map((id, i) => {
    const next = i + 1 < SCENE_IDS.length ? startsList[i + 1] : TOTAL_FRAMES;
    return [id, next - startsList[i]];
  }),
) as Record<SceneId, number>;

// Voiceover active frame intervals for music ducking and pump restraint.
export const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => {
  const start = SCENE_START[id];
  const dur = Math.round(durationsJson[id] * FPS);
  return [start, start + dur];
});

export const isVoiceActive = (globalFrame: number): boolean =>
  VOICE_RANGES.some(([s, e]) => globalFrame >= s && globalFrame <= e);

// Atmospheric colour grades that shift across the simulation's narrative arc.
export type SimMood =
  | "stratosphere" // Thin cold stratospheric blue (Hook s1-s2)
  | "cobalt" // Deep technical blue (Build s3 start, s4)
  | "crimson" // Emergency red when stream drops or 429 hits (s3 drop, s9)
  | "emerald" // Electric cyan-emerald compression/routing (s5)
  | "amber" // Warm atmospheric haze for VPS deployment (s6-s8)
  | "dawn"; // Warm golden-hour resolving finish (s10-s11)

export const MOOD_PALETTE: Record<
  SimMood,
  {
    bg: string;
    tintTop: string;
    tintBottom: string;
    accent: string;
    secondary: string;
    text: string;
    muted: string;
    glow: string;
  }
> = {
  stratosphere: {
    bg: "#040A14",
    tintTop: "rgba(10, 36, 72, 0.54)",
    tintBottom: "rgba(3, 8, 18, 0.78)",
    accent: "#7DD3FC",
    secondary: "#C4B5FD",
    text: "#F8FAFC",
    muted: "rgba(224, 242, 254, 0.80)",
    glow: "rgba(125, 211, 252, 0.35)",
  },
  cobalt: {
    bg: "#050B1A",
    tintTop: "rgba(15, 40, 96, 0.52)",
    tintBottom: "rgba(4, 9, 22, 0.78)",
    accent: "#60A5FA",
    secondary: "#93C5FD",
    text: "#F8FAFC",
    muted: "rgba(219, 234, 254, 0.82)",
    glow: "rgba(96, 165, 250, 0.38)",
  },
  crimson: {
    bg: "#160407",
    tintTop: "rgba(153, 27, 27, 0.56)",
    tintBottom: "rgba(24, 4, 8, 0.80)",
    accent: "#F87171",
    secondary: "#FCA5A5",
    text: "#FEF2F2",
    muted: "rgba(254, 202, 202, 0.86)",
    glow: "rgba(248, 113, 113, 0.45)",
  },
  emerald: {
    bg: "#041214",
    tintTop: "rgba(6, 60, 68, 0.52)",
    tintBottom: "rgba(3, 16, 18, 0.78)",
    accent: "#34D399",
    secondary: "#38BDF8",
    text: "#ECFDF5",
    muted: "rgba(209, 250, 229, 0.84)",
    glow: "rgba(52, 211, 153, 0.38)",
  },
  amber: {
    bg: "#120D07",
    tintTop: "rgba(82, 48, 14, 0.52)",
    tintBottom: "rgba(14, 10, 6, 0.78)",
    accent: "#FBBF24",
    secondary: "#FDE68A",
    text: "#FFFBEB",
    muted: "rgba(254, 243, 199, 0.84)",
    glow: "rgba(251, 191, 36, 0.36)",
  },
  dawn: {
    bg: "#140E0A",
    tintTop: "rgba(96, 56, 22, 0.48)",
    tintBottom: "rgba(16, 11, 8, 0.76)",
    accent: "#FCD34D",
    secondary: "#FDBA74",
    text: "#FFFBEB",
    muted: "rgba(254, 243, 199, 0.86)",
    glow: "rgba(252, 211, 77, 0.34)",
  },
};

// Deterministic subtle camera shake driven by frame + intensity (px).
export const cameraShake = (frame: number, intensity: number) => {
  if (intensity <= 0.01) return { x: 0, y: 0, rot: 0 };
  const x =
    (Math.sin(frame * 0.67) * 0.55 +
      Math.sin(frame * 1.43 + 1.2) * 0.3 +
      Math.cos(frame * 2.31) * 0.15) *
    intensity;
  const y =
    (Math.cos(frame * 0.79 + 0.5) * 0.55 +
      Math.sin(frame * 1.61 + 2.4) * 0.3 +
      Math.sin(frame * 2.13) * 0.15) *
    intensity;
  const rot = Math.sin(frame * 0.53 + 0.9) * intensity * 0.045;
  return { x, y, rot };
};

// Format numbers cleanly with tabular stability.
export const fmtInt = (n: number) => Math.round(n).toLocaleString("en-US");
