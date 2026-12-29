import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { beatmap, FPS, sans as kitSans, videoAsset } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "pcp-tu-host-vps-link-https";

// File under public/videos/<slug>/.
export const a = (path: string) => videoAsset(SLUG, path);

// Vietnamese-capable monospace for terminal output (the kit mono loads only
// the latin subset; commands are ASCII but our output lines carry diacritics).
export const mono = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;
export const sans = kitSans;

// Dark editor palette; the single accent is the blue of the PCP repo avatar
// (#0C25F1), lifted a little for contrast on the dark surface.
export const C = {
  bg: "#070A10",
  panel: "#0D131D",
  bar: "#111A28",
  border: "#1F2C42",
  cell: "#27364F",
  fg: "#EEF3FB",
  dim: "#8C9BB5",
  accent: "#5B7CFF",
  accentDeep: "#0C25F1",
  green: "#3FB950",
};

export const MAP = beatmap(beatmapJson);
export const TRANSITION = 10;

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
  "s12",
  "s13",
] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const LEN: Record<SceneId, number> = Object.fromEntries(
  SCENE_IDS.map((id) => [
    id,
    Math.round((timelineJson.scenes as Record<string, { length: number }>)[id].length * FPS),
  ]),
) as Record<SceneId, number>;

export const STARTS: Record<SceneId, number> = (() => {
  let at = 0;
  const out = {} as Record<SceneId, number>;
  for (const id of SCENE_IDS) {
    out[id] = at;
    at += LEN[id];
  }
  return out;
})();

export const TOTAL = SCENE_IDS.reduce((sum, id) => sum + LEN[id], 0);

export const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  STARTS[id],
  STARTS[id] + Math.round((durationsJson as Record<string, number>)[id] * FPS),
]);

// Second terminal-local frame where the music drops (s12 big 404).
export const DROP_LOCAL_S12 = MAP.drops[0] - STARTS.s12;
