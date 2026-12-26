import { loadFont as loadCondensed } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadSerif } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadGeo } from "@remotion/google-fonts/SpaceGrotesk";
import { Easing, interpolate } from "remotion";
import { CONTENT_W, beatmap, FPS } from "../../kit";
import beatJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "chonk-cpp-vs-llamacpp-ik-llamacpp";
// Extra 24px breathing margin from TikTok's right-hand button rail.
export const STAGE_W = CONTENT_W - 24;

export const numFont = loadCondensed("normal", {
  weights: ["600", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const serifItalic = loadSerif("italic", {
  weights: ["400", "500"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const geoFont = loadGeo("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const MAP = beatmap(beatJson);

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

export const PALETTE = {
  void: "#050911",
  coldBlue: "#7DD3FC",
  deepCold: "#0B2440",
  streamTeal: "#3EE8B5",
  deepTeal: "#072B26",
  breachRed: "#FF5252",
  deepRed: "#42090B",
  warmAmber: "#F7BA52",
  deepAmber: "#3A2006",
  ink: "#F5F9FC",
  inkSoft: "rgba(232, 241, 250, 0.78)",
  inkDim: "rgba(218, 232, 245, 0.56)",
  hairline: "rgba(230, 242, 255, 0.22)",
};

export type SceneId = "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s7" | "s8" | "s9" | "s10";

const rawScenes = timelineJson.scenes as Record<SceneId, { start: number; length: number }>;

export const SCENES = Object.fromEntries(
  (Object.keys(rawScenes) as SceneId[]).map((id) => {
    const start = Math.round(rawScenes[id].start * FPS);
    const len = Math.round(rawScenes[id].length * FPS);
    return [id, { start, len, end: start + len }];
  }),
) as Record<SceneId, { start: number; len: number; end: number }>;

export const TOTAL_FRAMES = SCENES.s10.end; // 5204 frames

export const VOICE_RANGES: [number, number][] = (Object.keys(SCENES) as SceneId[]).map((id) => {
  const s = SCENES[id].start;
  const dur = Math.ceil((durationsJson as Record<SceneId, number>)[id] * FPS);
  return [s, s + dur];
});

export const TRANSITION_FRAMES = 10;

// Five long shots spanning all 10 scenes, locked to exact SCENES start frames (sum = TOTAL_FRAMES):
// Shot 1: s1 + s2 (0 -> 911)
// Shot 2: s3 + s4 (911 -> 1873)
// Shot 3: s5 + s6 (1873 -> 2887)
// Shot 4: s7      (2887 -> 3591)
// Shot 5: s8..s10 (3591 -> 5204)
export const SHOTS = {
  fit: { start: SCENES.s1.start, len: SCENES.s3.start - SCENES.s1.start },
  stream: { start: SCENES.s3.start, len: SCENES.s5.start - SCENES.s3.start },
  trap: { start: SCENES.s5.start, len: SCENES.s7.start - SCENES.s5.start },
  spec: { start: SCENES.s7.start, len: SCENES.s8.start - SCENES.s7.start },
  launch: { start: SCENES.s8.start, len: TOTAL_FRAMES - SCENES.s8.start },
};

// Deterministic cinematic micro camera shake scaled by speed/stress intensity (0..1).
export const cameraShake = (globalFrame: number, intensity: number) => {
  const amp = 1.6 + intensity * 6.8;
  const x =
    (Math.sin(globalFrame * 0.13) * 0.55 +
      Math.sin(globalFrame * 0.37 + 1.1) * 0.3 +
      Math.cos(globalFrame * 0.79) * 0.15) *
    amp;
  const y =
    (Math.cos(globalFrame * 0.17 + 0.6) * 0.55 +
      Math.sin(globalFrame * 0.43 + 2.3) * 0.3 +
      Math.sin(globalFrame * 0.89) * 0.15) *
    amp;
  const rot = Math.sin(globalFrame * 0.11 + 0.4) * (0.12 + intensity * 0.42);
  return { x, y, rot };
};

export const fadeIn = (f: number, start: number, dur = 16) =>
  interpolate(f, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

export const fadeWindow = (f: number, start: number, end: number, fadeDur = 14) => {
  if (f < start || f > end) return 0;
  const enter = interpolate(f, [start, start + fadeDur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const exit = interpolate(f, [end - fadeDur, end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  return Math.min(enter, exit);
};
