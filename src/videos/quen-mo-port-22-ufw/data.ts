import { beatmap, FPS } from "../../kit";
import beatsJson from "./beatmap.json";
import script from "./script.json";
import timeline from "./timeline.json";

export const SLUG = script.slug;
export const MAP = beatmap(beatsJson);

// Exact scene starts and durations in frames from timeline.json (FPS = 60).
export const S1_START = Math.round(timeline.scenes.s1.start * FPS); // 0
export const S2_START = Math.round(timeline.scenes.s2.start * FPS); // 288
export const S3_START = Math.round(timeline.scenes.s3.start * FPS); // 576
export const S4_START = Math.round(timeline.scenes.s4.start * FPS); // 864
export const S5_START = Math.round(timeline.scenes.s5.start * FPS); // 1152

export const S1_LEN = Math.round(timeline.scenes.s1.length * FPS); // 288
export const S2_LEN = Math.round(timeline.scenes.s2.length * FPS); // 288
export const S3_LEN = Math.round(timeline.scenes.s3.length * FPS); // 288
export const S4_LEN = Math.round(timeline.scenes.s4.length * FPS); // 288
export const S5_LEN = Math.round(timeline.scenes.s5.length * FPS); // 360

export const TOTAL_FRAMES = Math.round(timeline.total * FPS); // 1512

// Transition overlaps (added to preceding scene so each scene starts on exact timeline.json start).
export const T_1_2 = 10;
export const T_2_3 = 10;
export const T_3_4 = 10;
export const T_4_5 = 12;

export const HEADLINES = {
  s1: script.scenes[0].headline,
  s2: script.scenes[1].headline,
  s3: script.scenes[2].headline,
  s4: script.scenes[3].headline,
  s5: script.scenes[4].headline,
} as const;

export const BG_PHOTO = "images/coding-laptop-dark-pixabay-1734494.jpg";

export const MEMES = {
  s1: {
    file: "memes/cat-typing-laptop-giphy-hiJ9ypGI5tIKdwKoK2.gif",
    width: 480,
    height: 296,
  },
  s2: {
    file: "memes/cat-vibing-giphy-sTsg7kyZpBE6ecUVof.gif",
    width: 480,
    height: 480,
  },
  s3: {
    file: "memes/cat-confused-giphy-NEmydmd0cXFdj4ZH9m.gif",
    width: 480,
    height: 480,
  },
  s4: {
    file: "memes/scared-cat-giphy-xl1pVfHSGczTgLL3YQ.gif",
    width: 480,
    height: 480,
  },
  s5: {
    file: "memes/cat-crying-giphy-Xr9TlAqw3S7VPOrftK.gif",
    width: 480,
    height: 398,
  },
} as const;

// Midnight terminal + Ubuntu UFW group-chat palette.
export const PALETTE = {
  bg: "#070C0E",
  surface: "rgba(11, 20, 24, 0.90)",
  surfaceMuted: "rgba(15, 24, 30, 0.88)",
  bubbleMe: "#123C2F",
  bubbleMeBorder: "rgba(56, 229, 157, 0.36)",
  bubbleThem: "#142029",
  bubbleThemBorder: "rgba(255, 255, 255, 0.12)",
  bubbleAlert: "#2E1016",
  bubbleAlertBorder: "rgba(255, 68, 88, 0.55)",
  bubbleSad: "#151E28",
  bubbleSadBorder: "rgba(130, 174, 212, 0.30)",
  ubuntu: "#E95420",
  emerald: "#38E59D",
  amber: "#FFB84D",
  danger: "#FF4458",
  sadIce: "#82AED4",
  text: "#F3F8F6",
  textMuted: "#B7C9C4",
  borderLight: "rgba(255, 255, 255, 0.10)",
  captionYellow: "#FFE600",
} as const;
