import { beatmap, snap, type BeatmapJson, FPS } from "../../kit";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";
import beatmapJson from "./beatmap.json";

export const IDS = [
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
  "s12",
  "s13",
] as const;
export type SceneId = (typeof IDS)[number];

const T = timelineJson.scenes as Record<SceneId, { start: number; length: number }>;
export const VO = durationsJson as Record<SceneId, number>;

// Rounded from the timeline so every scene starts where the voice does.
export const START = IDS.map((id) => Math.round(T[id].start * FPS));
export const END = IDS.map((id) => Math.round((T[id].start + T[id].length) * FPS));
export const LEN = END.map((end, i) => end - START[i]);
export const TOTAL = END[END.length - 1];

export const MAP = beatmap(beatmapJson as BeatmapJson);

export const VOICE_RANGES: [number, number][] = IDS.map((id, i) => [
  START[i],
  START[i] + Math.round(VO[id] * FPS),
]);

// Broadcast wipes on the three story seams. They overlap the cut, so the scene
// before each one gets those frames extra and the next still starts on its
// timeline frame.
export const TRANSITION_AFTER: Partial<Record<SceneId, number>> = {
  s3: 12,
  s9: 12,
  s12: 10,
};

// Story 1: s1-s3 (FLAME là gì) · Story 2: s4-s9 (Số đo) · Story 3: s10-s12 (Giới hạn) · 4: outro.
export const storyAt = (globalFrame: number) =>
  globalFrame < START[3] ? 1 : globalFrame < START[9] ? 2 : globalFrame < START[12] ? 3 : 4;

export const storyStart = (story: number) =>
  story === 1 ? 0 : story === 2 ? START[3] : story === 3 ? START[9] : START[12];

// Title card length and the quick slide that uncovers the shot underneath.
export const TITLE = 38;
export const TITLE_EXIT = 8;

// Nearest downbeat / beat to a scene-local frame, clamped into the scene.
export const downbeatIn = (sceneIdx: number, local: number) => {
  const lo = START[sceneIdx];
  const hi = END[sceneIdx] - 1;
  const s = snap(MAP.downbeats, lo + local);
  return Math.min(hi, Math.max(lo, s)) - lo;
};

export const beatIn = (sceneIdx: number, local: number) => {
  const lo = START[sceneIdx];
  const hi = END[sceneIdx] - 1;
  const s = snap(MAP.beats, lo + local);
  return Math.min(hi, Math.max(lo, s)) - lo;
};
