import { loadFont as loadSerif } from "@remotion/google-fonts/Newsreader";
import { beatmap, FPS, mono, sans } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "stem-fission-vps-linux";

export const serif = loadSerif("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const serifItalic = loadSerif("italic", {
  weights: ["400", "600"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export { mono, sans };

// Documentary palette: cinema black and archival warm ink, with accents taken
// from the subject's own avatars — Meta blue (Stem Fission / Demucs), Spleeter
// violet, UVR6 teal — plus an amber used for the drums stem and cautions.
export const C = {
  black: "#050607",
  bg: "#0A0C0F",
  panel: "#11151B",
  ink: "#F3EFE6",
  inkSoft: "#CFC9BC",
  inkMuted: "#9AA1AB",
  rule: "rgba(243, 239, 230, 0.22)",
  blue: "#3E9BFF",
  violet: "#9E6BFF",
  teal: "#33C2C8",
  amber: "#ECB25B",
  red: "#E5604E",
  white: "#FFFFFF",
  vocals: "#4CA6FF",
  drums: "#EDB45C",
  bass: "#9E6BFF",
  other: "#38C2C4",
} as const;

export const AV = {
  meta: "repos/facebookresearch.png",
  spleeter: "repos/deezer.png",
  moseca: "repos/fabiogra.png",
  separator: "repos/nomadkaraoke.png",
  uvr: "repos/Anjok07.png",
} as const;

export type Clip = { file: string; dur: number };

// Stock clips under public/videos/<slug>/ with their real durations in seconds.
export const FOOT = {
  devNight: { file: "footage/developer-laptop-code-night-pixabay-369865.mp4", dur: 10 },
  singer: { file: "footage/singer-microphone-studio-pixabay-123642.mp4", dur: 8 },
  waveform: { file: "footage/audio-waveform-screen-pixabay-122784.mp4", dur: 5 },
  band: { file: "footage/guitar-bass-drums-band-pixabay-45446.mp4", dur: 10 },
  racks: { file: "footage/server-room-racks-pixabay-377885.mp4", dur: 43 },
  typing: { file: "footage/typing-keyboard-laptop-closeup-pixabay-8246.mp4", dur: 16 },
  mixer: { file: "footage/music-studio-mixing-console-pixabay-308134.mp4", dur: 6 },
  engineer: { file: "footage/sound-engineer-studio-pixabay-123637.mp4", dur: 5 },
  producer: { file: "footage/music-producer-headphones-pixabay-123647.mp4", dur: 9 },
  headphones: { file: "footage/headphones-on-desk-pixabay-201676.mp4", dur: 13 },
  tech: { file: "footage/server-room-technician-pixabay-14900.mp4", dur: 24 },
} as const satisfies Record<string, Clip>;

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
  "s12",
  "s13",
] as const;

export type SceneId = (typeof SCENE_IDS)[number];

type TimelineEntry = { start: number; length: number };
const TIMELINE = timelineJson.scenes as Record<SceneId, TimelineEntry>;
export const DUR = durationsJson as Record<SceneId, number>;

export const TOTAL_FRAMES = Math.round(timelineJson.total * FPS);

const START_LIST = SCENE_IDS.map((id) => Math.round(TIMELINE[id].start * FPS));

// Every scene begins exactly on its timeline.json start; the last one ends at
// round(total * FPS) = 9000 frames (150.0 s).
export const START = Object.fromEntries(
  SCENE_IDS.map((id, i) => [id, START_LIST[i]]),
) as Record<SceneId, number>;

export const LEN = Object.fromEntries(
  SCENE_IDS.map((id, i) => [
    id,
    (i < SCENE_IDS.length - 1 ? START_LIST[i + 1] : TOTAL_FRAMES) - START_LIST[i],
  ]),
) as Record<SceneId, number>;

// Snap a local target frame inside a scene to a musical mark, clamped safely.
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
