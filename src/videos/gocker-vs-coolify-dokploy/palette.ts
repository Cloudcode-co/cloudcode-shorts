import { loadFont as loadAnybody } from "@remotion/google-fonts/Anybody";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { videoAsset } from "../../kit";

export const SLUG = "gocker-vs-coolify-dokploy";

export const a = (path: string) => videoAsset(SLUG, path);

// Wide grotesk for headlines (Vietnamese subset included).
export const display = loadAnybody("normal", {
  weights: ["700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Mono for data, counters and logs (Vietnamese subset so accents never fall back).
export const mono = loadMono("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Ops-console ink palette. Accents come from the subjects' own marks:
// Gocker is a Go binary (Go blue), Coolify's avatar is violet on near-black,
// Dokploy has no artwork in the sources so it gets a neutral warning amber.
export const C = {
  bg: "#05090F",
  bg2: "#08101A",
  panel: "#0B141F",
  panel2: "#101B29",
  line: "#1B2B3D",
  line2: "#2B425C",
  text: "#E9F1F9",
  dim: "#8C9FB4",
  faint: "#56687C",
  gocker: "#24D6F2",
  coolify: "#8B5CF6",
  dokploy: "#F59E0B",
  ok: "#3DDC97",
  warn: "#FFB020",
  bad: "#FF5C5C",
};

export const AVATAR = {
  gocker: "repos/boracomet.png",
  coolify: "repos/coollabsio.png",
};
