import { loadFont as loadSaira } from "@remotion/google-fonts/SairaCondensed";
import { videoAsset } from "../../kit";

export const SLUG = "keystone-ai-key-unifi-tu-host";

// File under public/videos/keystone-ai-key-unifi-tu-host/.
export const a = (path: string) => videoAsset(SLUG, path);

// Narrow technical sans for every label and dimension on the drawing.
export const label = loadSaira("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Blueprint palette: blue paper, white linework, one bright technical blue for
// callouts and dimension text, plus amber and a warm red for the two things
// that must pop (price / warning). Paper lifted from the seeARMS avatar navy.
export const C = {
  paper: "#12335B",
  deep: "#0B2140",
  line: "#EAF3FF", // white linework
  faint: "#9FBCDE", // secondary linework
  accent: "#7CC7FF", // dimension lines + technical labels
  amber: "#FFC657", // price, key numbers
  warn: "#FF8A75", // red-ink warnings
  grid: "rgba(158, 193, 232, 0.10)",
  gridStrong: "rgba(158, 193, 232, 0.18)",
  frame: "rgba(158, 193, 232, 0.30)",
};
