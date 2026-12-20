import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { sans, videoAsset } from "../../kit";

export { sans };

export const SLUG = "libjpeg-turbo-cjpeg-jpegtran-vs-mozjpeg";
export const a = (path: string) => videoAsset(SLUG, path);

// Bold rounded display for the quiz show; the kit sans stays the body face.
export const display = loadBaloo("normal", {
  weights: ["600", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Saturated studio: deep purple stage with gold lights. The subject (JPEG
// encoders, a terminal tool) brings little colour of its own, so the stage
// carries the look: violet panel glow, gold marquee bulbs, green for the win.
export const C = {
  deep: "#241046", // studio backdrop
  panel: "#331A63", // glowing panel fill
  panelHi: "#47298A",
  violet: "#8A5CF0", // panel border / glow
  gold: "#FFC800",
  amber: "#FFE27A",
  cream: "#FFF3D1",
  ink: "#160B30",
  correct: "#1FB873",
  correctHi: "#4BE59C",
  wrong: "#2E2352",
  red: "#FF5A5F",
  dim: "#9C92BE",
};
