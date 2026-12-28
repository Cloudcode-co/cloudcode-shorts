import { loadFont as loadSerif } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadNums } from "@remotion/google-fonts/PlayfairDisplay";
import { videoAsset } from "../../kit";

export const SLUG = "supergif-vs-gifsicle-gif-nho-hon";

// Asset under public/videos/<slug>/.
export const a = (path: string) => videoAsset(SLUG, path);

// Documentary serif for lower-thirds, chapter cards and body lines.
export const serif = loadSerif("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// High-contrast editorial numerals for the key numbers set huge on black.
export const nums = loadNums("normal", {
  weights: ["700", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Warm near-black, bone paper and a rust accent taken from the Rust encoder
// subject; cool slate for the tools it is measured against.
export const C = {
  ink: "#0B0A09",
  ink2: "#17140F",
  paper: "#EDE4D3",
  dim: "#B6AB98",
  rust: "#DD7C4E",
  rustSoft: "rgba(221,124,78,0.14)",
  slate: "#93A9B5",
  red: "#DB6050",
  moss: "#A3BA90",
  line: "rgba(237,228,211,0.16)",
  lineStrong: "rgba(237,228,211,0.32)",
};
