import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { beatmap, FPS, mono, SAFE, CONTENT_W } from "../../kit";
import beatsJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "freehand-vs-claude-code-opencode";

export const quizDisplay = loadBaloo("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const quizSans = loadNunito("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const quizMono = mono;

export { SAFE, CONTENT_W, FPS };

// Saturated TV Quiz Show studio palette grounded in Microsoft + Anthropic + OpenCode logos
export const C = {
  bgDeep: "#0B1033",
  bgMid: "#19155C",
  bgStage: "#261B7A",
  panel: "#131C52",
  panelHi: "#1B276E",
  panelBorder: "#3F54CC",
  gold: "#FFC933",
  goldBright: "#FFE58F",
  goldDeep: "#C98900",
  cyan: "#29D3FF",
  cyanDeep: "#0B7FA8",
  greenFill: "#0D7A48",
  greenBright: "#18F08D",
  greenDark: "#063D24",
  redFill: "#7A152C",
  redBright: "#FF4D6A",
  coral: "#FF785A",
  ink: "#FFFFFF",
  inkSoft: "#D0DBFF",
  inkMuted: "#9BA9E0",
  dimBg: "#0D133B",
} as const;

export const MAP = beatmap(beatsJson);

export const SCENE_IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const DURATIONS = durationsJson as Record<SceneId, number>;

// Exact global start frames and nominal lengths derived directly from timeline.json
const rawStarts = SCENE_IDS.map((id) =>
  Math.round(timelineJson.scenes[id].start * FPS),
);
export const TOTAL_FRAMES = Math.round(timelineJson.total * FPS);

export const SCENE_START: Record<SceneId, number> = {} as Record<SceneId, number>;
export const SCENE_LEN: Record<SceneId, number> = {} as Record<SceneId, number>;

SCENE_IDS.forEach((id, i) => {
  SCENE_START[id] = rawStarts[i];
  const nextStart = i < SCENE_IDS.length - 1 ? rawStarts[i + 1] : TOTAL_FRAMES;
  SCENE_LEN[id] = nextStart - rawStarts[i];
});

// Transition overlap frames between scene[i] and scene[i+1]
export const TRANS_DUR: readonly number[] = [
  10, // s1 -> s2 (Build / Chapter 1)
  10, // s2 -> s3
  10, // s3 -> s4 (Reveal / Chapter 2)
  10, // s4 -> s5
  10, // s5 -> s6
  10, // s6 -> s7
  10, // s7 -> s8 (Outro / Chapter 3)
  10, // s8 -> s9
];

// Snap a desired local frame inside a scene to a musical mark (beat or downbeat),
// clamped safely inside [minLocal, maxLocal].
export const snapLocal = (
  sceneId: SceneId,
  marks: number[],
  approxLocal: number,
  minLocal = 0,
  maxLocal = SCENE_LEN[sceneId] - 30,
): number => {
  const start = SCENE_START[sceneId];
  const targetGlobal = start + approxLocal;
  let best = marks[0] ?? targetGlobal;
  let bestDist = Math.abs(best - targetGlobal);
  for (const m of marks) {
    if (m < start + minLocal || m > start + maxLocal) continue;
    const d = Math.abs(m - targetGlobal);
    if (d < bestDist) {
      best = m;
      bestDist = d;
    }
  }
  const local = best - start;
  if (local < minLocal || local > maxLocal) {
    return Math.max(minLocal, Math.min(maxLocal, approxLocal));
  }
  return local;
};

// Voice ranges for <Music> ducking
export const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  SCENE_START[id],
  SCENE_START[id] + Math.round(DURATIONS[id] * FPS),
]);
