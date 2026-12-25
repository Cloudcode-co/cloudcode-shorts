import { loadFont as loadSerif } from "@remotion/google-fonts/SourceSerif4";
import { beatmap, FPS, mono, sans } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "tu-host-tailremote-linux-homelab-vs-rust";

export const serif = loadSerif("normal", {
  weights: ["400", "600", "700", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const serifItalic = loadSerif("italic", {
  weights: ["400", "600"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export { mono, sans };

// Documentary cinema palette derived from TailRemote (monochrome + P2P emerald),
// Sunshine (solar vermilion), and RustDesk (electric blue).
// Validated via dataviz/scripts/validate_palette.js on #080A0D (all 5 checks pass).
export const C = {
  black: "#060709",       // Pure cinema obsidian for huge-on-black key numbers
  bg: "#080A0D",          // Documentary ground
  surface: "#11151B",     // Raised data panel / terminal container
  surfaceAlt: "#161B23",  // Secondary panel
  ink: "#F2F0EB",         // Archival warm paper-white ink
  inkMuted: "#A3A8B2",    // Secondary ink (>7.5:1 on #080A0D)
  inkSoft: "#C8CDD6",     // Body subtitle ink
  rule: "rgba(242, 240, 235, 0.2)",
  outline: "rgba(255, 255, 255, 0.12)", // Pure white alpha per dark-mode polish rule

  // Brand-derived, CVD-validated series & semantic accents
  tailremote: "#10B981",  // TailRemote Direct P2P emerald
  sunshine: "#EA580C",    // Sunshine vermilion / DERP relay orange
  rustdesk: "#3B82F6",    // RustDesk electric blue
  warning: "#EA580C",     // DERP relay / firewall alert
  white: "#FFFFFF",
} as const;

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

type TimelineEntry = { start: number; length: number };
const TIMELINE = timelineJson.scenes as Record<SceneId, TimelineEntry>;
export const DURATIONS = durationsJson as Record<SceneId, number>;

// Exact start frame and nominal frame length from timeline.json.
export const SCENE_START: Record<SceneId, number> = Object.fromEntries(
  SCENE_IDS.map((id) => [id, Math.round(TIMELINE[id].start * FPS)]),
) as Record<SceneId, number>;

// Compute exact integer lengths so consecutive scenes match timeline starts cleanly
// and total matches timeline.json (6660 frames = 111.00s).
export const SCENE_LEN: Record<SceneId, number> = (() => {
  const out = {} as Record<SceneId, number>;
  SCENE_IDS.forEach((id, i) => {
    if (i < SCENE_IDS.length - 1) {
      out[id] = SCENE_START[SCENE_IDS[i + 1]] - SCENE_START[id];
    } else {
      out[id] = Math.round(timelineJson.total * FPS) - SCENE_START[id];
    }
  });
  return out;
})();

export const TOTAL_FRAMES = Math.round(timelineJson.total * FPS);

// Helper: snap a local target frame inside a scene to a musical mark (beats/downbeats),
// clamped safely inside [minLocal, maxLocal].
export const snapLocal = (
  marks: number[],
  sceneStart: number,
  targetLocal: number,
  minLocal: number,
  maxLocal: number,
): number => {
  const targetGlobal = sceneStart + targetLocal;
  let best = targetGlobal;
  let bestDist = Infinity;
  for (const m of marks) {
    const local = m - sceneStart;
    if (local < minLocal || local > maxLocal) continue;
    const dist = Math.abs(m - targetGlobal);
    if (dist < bestDist) {
      bestDist = dist;
      best = m;
    }
  }
  return best - sceneStart;
};

// Footage file paths under public/videos/<slug>/
export const FOOTAGE = {
  monitorNight: "footage/programmer-computer-monitor-night-pixabay-345077.mp4", // 10s, 2560x1440
  terminalNight: "footage/developer-desk-night-terminal-pixabay-14214.mp4",     // 40s, 1920x1080
  microchip: "footage/circuit-board-microchip-dark-pixabay-17086.mp4",          // 9s, 1920x1080
  serverRack: "footage/home-server-rack-blinking-pixabay-14900.mp4",            // 24s, 2560x1440
  tokyoNight: "footage/tokyo-night-city-skyline-pixabay-201282.mp4",            // 14s, 1440x2560
  gamer: "footage/gamer-playing-with-controller-pixabay-312473.mp4",            // 16s, 1080x1936
  devDesk: "footage/developer-coding-at-desk-pixabay-136268.mp4",               // 5s, 2560x1440
} as const;

export const AVATARS = {
  tailremote: "repos/LewisOrton.png",
  rustdesk: "repos/rustdesk.png",
  sunshine: "repos/SunshineStream.png",
} as const;
