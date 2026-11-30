import { FPS, beatmap, snap } from "../../kit";
import beatmapJson from "./beatmap.json";
import durations from "./durations.json";
import timeline from "./timeline.json";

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
] as const;
export type SceneId = (typeof IDS)[number];

const T = timeline.scenes as Record<SceneId, { start: number; length: number }>;
export const VO = durations as Record<SceneId, number>;
export const MAP = beatmap(beatmapJson);

// Every scene plays its own rounded timeline length, in order, so the voice
// stays on the track and the total is the timeline's 106.37 s.
export const LEN = IDS.map((id) => Math.round(T[id].length * FPS));
export const START: number[] = [];
{
  let at = 0;
  for (const len of LEN) {
    START.push(at);
    at += len;
  }
}
export const TOTAL = START[START.length - 1] + LEN[LEN.length - 1];

export const SC = {
  s1: START[0],
  s2: START[1],
  s3: START[2],
  s4: START[3],
  s5: START[4],
  s6: START[5],
  s7: START[6],
  s8: START[7],
  s9: START[8],
  s10: START[9],
} as const;

// Four long shots, each with its scenes building up in place.
export const SHOT = {
  gpui: { start: SC.s1, len: LEN[0] + LEN[1] + LEN[2] + LEN[3] + LEN[4] + LEN[5] },
  slint: { start: SC.s7, len: LEN[6] },
  iced: { start: SC.s8, len: LEN[7] + LEN[8] },
  outro: { start: SC.s10, len: LEN[9] },
};
export const TRANSITION = 12;

export const STORY_START = [SC.s2, SC.s7, SC.s8, SC.s10];
export const STORY_END = [SC.s7, SC.s8, SC.s10, TOTAL];

export const storyAt = (globalFrame: number) =>
  globalFrame < SC.s7 ? 0 : globalFrame < SC.s8 ? 1 : globalFrame < SC.s10 ? 2 : 3;

export const VOICE_RANGES: [number, number][] = IDS.map((id, i) => [
  START[i],
  START[i] + Math.round(VO[id] * FPS),
]);

// A reveal estimated from the line, then snapped to the nearest beat inside
// the scene. Returns a scene-local frame.
export const beatIn = (scene: SceneId, frac: number, pad = 24) => {
  const start = SC[scene];
  const end = start + LEN[IDS.indexOf(scene)];
  const target = start + Math.round(VO[scene] * FPS * frac);
  const lo = start + pad;
  const hi = end - pad;
  const at = snap(MAP.beats, Math.min(hi, Math.max(lo, target)));
  return Math.max(lo, Math.min(hi, at)) - start;
};

export { FPS };
