import { videoAsset } from "../../kit";

export const SLUG = "antigravity-cli-tren-vps-linux";

// File under public/videos/<slug>/.
export const a = (path: string) => videoAsset(SLUG, path);

// Colour from the Antigravity mark: the blue the logo settles into at the
// bottom, on a near-black editor surface. Green is kept for success checks
// and for Aider's own logo in the comparison; nothing else carries colour.
export const C = {
  bg: "#05070A",
  bgUp: "#080C12",
  term: "#0B1017",
  termUp: "#101823",
  line: "#1E2A38",
  lineSoft: "#16202C",
  text: "#E8EEF7",
  white: "#FFFFFF",
  muted: "#7F8DA1",
  dim: "#526070",
  accent: "#4D8DFF",
  accentDim: "#1A2C4D",
  green: "#3ED598",
  aider: "#14E08A",
};

export const HEAD = 66;
export const CONTENT_W = 777;
