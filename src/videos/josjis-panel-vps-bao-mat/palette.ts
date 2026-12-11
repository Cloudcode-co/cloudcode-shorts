import { loadFont } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { videoAsset } from "../../kit";

export const SLUG = "josjis-panel-vps-bao-mat";

// File under public/videos/josjis-panel-vps-bao-mat/.
export const a = (path: string) => videoAsset(SLUG, path);

// Headlines: a wide, clean grotesk (ops-console, not the channel default).
export const display = loadFont("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Data: a mono with the vietnamese subset so any note renders diacritics.
export const mono = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Palette lifted from josjis' own artwork: the blue robot face (#4898E8),
// deep data-centre blue-blacks, and terminal status colours.
export const C = {
  ink: "#070B12",
  panel: "#0E141D",
  panel2: "#121C2A",
  line: "#1E2E40",
  line2: "#2A3E54",
  txt: "#E9F3FC",
  steel: "#9DB2C7",
  dim: "#5F7690",
  blue: "#4898E8",
  cyan: "#5BC0F5",
  green: "#39DF8F",
  red: "#FF5C66",
  amber: "#FFB84D",
};
