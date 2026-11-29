import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadSans } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { videoAsset } from "../../kit";

export const SLUG = "aiopsterm-open-source-ai-terminal";

// File under public/videos/aiopsterm-open-source-ai-terminal/.
export const a = (path: string) => videoAsset(SLUG, path);

// Bold and rounded: the TV-quiz lettering.
export const quiz = loadBaloo("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const sans = loadSans("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const mono = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
}).fontFamily;

// Studio palette: deep violet stage, gold trim, and the project's own green
// (the aiopsterm pixel mark) as the "correct answer" colour.
export const C = {
  night: "#120A33", // back wall
  stage: "#1B1049", // stage body
  panel: "#271860", // raised panel
  panelHi: "#3A2580", // lit panel
  gold: "#FFC53D",
  goldHot: "#FFE79B",
  goldDeep: "#C4860C",
  green: "#5FC94B", // aiopsterm logo
  greenHot: "#9BF283",
  greenDeep: "#2F7C24",
  teal: "#2BC0AF", // JumpServer
  blue: "#5B8CFF", // Kubernetes
  red: "#FF5A6E",
  cream: "#FFF7E6",
  mute: "#B7A9E4",
  ink: "#160C36",
};

export const FONT_QUIZ = quiz;
