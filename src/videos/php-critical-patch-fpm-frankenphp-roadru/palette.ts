import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { beatmap, FPS } from "../../kit";
import beatsJson from "./beatmap.json";
import timelineJson from "./timeline.json";

export const SLUG = "php-critical-patch-fpm-frankenphp-roadru";

// Documentary serif with full Vietnamese diacritic support.
export const serif = loadNewsreader("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const serifItalic = loadNewsreader("italic", {
  weights: ["400", "600"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Palette anchored in php.png (#777BB4), roadrunner-server.png (#184E68 -> #2ED3B7),
// documentary film black (#06070A), and restrained editorial crimson (#D94848).
export const C = {
  black: "#06070A",
  surface: "#0D1018",
  panel: "rgba(10, 13, 21, 0.88)",
  panelBorder: "rgba(242, 243, 247, 0.14)",
  ink: "#F2F3F7",
  inkMuted: "#AEB6C7",
  inkDim: "#778094",
  rule: "rgba(242, 243, 247, 0.22)",
  // Subject accents
  php: "#777BB4",
  phpBright: "#9DA2DC",
  crimson: "#D94848",
  crimsonSoft: "rgba(217, 72, 72, 0.18)",
  caddy: "#38BDF8",
  rrDeep: "#184E68",
  rrTeal: "#2ED3B7",
  rrTealSoft: "rgba(46, 211, 183, 0.16)",
  amber: "#E59A3C",
};

export const MAP = beatmap(beatsJson);

export type SceneId =
  | "s1"
  | "s2"
  | "s3"
  | "s4"
  | "s5"
  | "s6"
  | "s7"
  | "s8"
  | "s9"
  | "s10"
  | "s11";

export const SCENE_IDS: SceneId[] = [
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
];

// Exact scene lengths from timeline.json so audio and music sections stay locked.
export const LEN: Record<SceneId, number> = {
  s1: Math.round(timelineJson.scenes.s1.length * FPS),
  s2: Math.round(timelineJson.scenes.s2.length * FPS),
  s3: Math.round(timelineJson.scenes.s3.length * FPS),
  s4: Math.round(timelineJson.scenes.s4.length * FPS),
  s5: Math.round(timelineJson.scenes.s5.length * FPS),
  s6: Math.round(timelineJson.scenes.s6.length * FPS),
  s7: Math.round(timelineJson.scenes.s7.length * FPS),
  s8: Math.round(timelineJson.scenes.s8.length * FPS),
  s9: Math.round(timelineJson.scenes.s9.length * FPS),
  s10: Math.round(timelineJson.scenes.s10.length * FPS),
  s11: Math.round(timelineJson.scenes.s11.length * FPS),
};

// Cumulative scene start frames (exact match to timeline.json start * 60).
export const START: Record<SceneId, number> = (() => {
  const out = {} as Record<SceneId, number>;
  let acc = 0;
  for (const id of SCENE_IDS) {
    out[id] = acc;
    acc += LEN[id];
  }
  return out;
})();

export const TOTAL_FRAMES = SCENE_IDS.reduce((sum, id) => sum + LEN[id], 0);
