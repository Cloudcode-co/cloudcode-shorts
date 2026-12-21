import { loadFont } from "@remotion/google-fonts/SourceSerif4";
import { videoAsset } from "../../kit";

export const SLUG = "anneal-lean4-rust-vps";

// File under public/videos/anneal-lean4-rust-vps/.
export const a = (path: string) => videoAsset(SLUG, path);

// The documentary's serif, for lower-thirds and the big numbers on black.
export const serif = loadFont("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// A slightly desaturated grade, lifted from Anneal's own artwork: the repo
// avatar is ink-dark with a cyan core and a warm gold. Kept muted, not neon.
export const C = {
  ink: "#07090D", // near-black for number cards and scene beds
  ink2: "#0C1117", // raised dark for footage-backed panels
  paper: "#ECE6D8", // warm off-white
  paperDim: "#B9B2A1", // quiet supporting text
  cyan: "#8FD6E3", // Anneal blue
  gold: "#C99A3F", // Anneal amber
  red: "#D9554A", // the FAIL
  green: "#6BB37E", // the OK
  serif, // the documentary's serif
};
