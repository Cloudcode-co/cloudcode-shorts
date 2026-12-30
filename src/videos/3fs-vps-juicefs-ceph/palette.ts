import { loadFont as loadSerif } from "@remotion/google-fonts/Lora";
import script from "./script.json";

export const SLUG = script.slug;

// Pulled from the three projects' own marks: DeepSeek's blue whale (3FS),
// JuiceFS's green mark, Ceph's coral rings — pushed into a night-simulation
// palette over near-black navy.
export const INK = "#050810";
export const DEEP = "#0A1220";
export const WHITE = "#F4F8FF";
export const MUTED = "rgba(226,238,255,0.58)";
export const FS_BLUE = "#4D6BFE";
export const JUICE_GREEN = "#2E9B6E";
export const JUICE_MINT = "#7CCBB0";
export const CEPH_CORAL = "#ED5A53";

// Cinematic subtitle: serif italic that carries Vietnamese diacritics.
export const serif = loadSerif("italic", {
  weights: ["500", "600"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export type Tone = "cold" | "warm" | "warning" | "green" | "ceph" | "dusk" | "dawn";

export const TONE: Record<
  Tone,
  { accent: string; accent2: string; glow: string; haze: string; grade: string }
> = {
  cold: {
    accent: "#8CA8FF",
    accent2: "#C9D6FF",
    glow: "#1E3A8A",
    haze: "rgba(64,110,255,0.26)",
    grade: "saturate(0.55) contrast(1.16) brightness(0.6)",
  },
  warm: {
    accent: "#FFB05C",
    accent2: "#FFD9A8",
    glow: "#8A4A17",
    haze: "rgba(255,150,60,0.24)",
    grade: "saturate(0.78) sepia(0.26) contrast(1.1) brightness(0.6)",
  },
  warning: {
    accent: "#FF6154",
    accent2: "#FFB3A8",
    glow: "#7A1710",
    haze: "rgba(255,60,40,0.3)",
    grade: "saturate(0.62) contrast(1.26) brightness(0.5) hue-rotate(-16deg)",
  },
  green: {
    accent: "#4FE3A1",
    accent2: "#B6FFD9",
    glow: "#0C6B4A",
    haze: "rgba(30,220,140,0.22)",
    grade: "saturate(0.66) contrast(1.1) brightness(0.6)",
  },
  ceph: {
    accent: "#FF7A70",
    accent2: "#FFC2BA",
    glow: "#8A2620",
    haze: "rgba(255,96,76,0.24)",
    grade: "saturate(0.76) sepia(0.12) contrast(1.12) brightness(0.56)",
  },
  dusk: {
    accent: "#A79BFF",
    accent2: "#D5CEFF",
    glow: "#3B2A7A",
    haze: "rgba(110,100,230,0.22)",
    grade: "saturate(0.58) contrast(1.14) brightness(0.58)",
  },
  dawn: {
    accent: "#FFC98A",
    accent2: "#FFE7C4",
    glow: "#8A5520",
    haze: "rgba(255,170,110,0.24)",
    grade: "saturate(0.84) sepia(0.18) contrast(1.05) brightness(0.68)",
  },
};
