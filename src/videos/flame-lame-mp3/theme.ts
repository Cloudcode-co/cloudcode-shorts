import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { videoAsset } from "../../kit";

export const SLUG = "flame-lame-mp3";

// Files live under public/videos/<slug>/.
export const asset = (path: string) => videoAsset(SLUG, path);

// One strong grotesk for the whole bulletin; JetBrains Mono (kit) stays for commands.
export const grotesk = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Navy and white with one red accent, the way a night broadcast desk sets it.
export const C = {
  navy: "#08172E",
  navyDeep: "#040D1C",
  navyMid: "#0D2445",
  navyPanel: "rgba(5, 18, 38, 0.88)",
  white: "#F5F8FD",
  steel: "#A8BAD3",
  steelDim: "#7C93B2",
  red: "#E0243C",
  redSoft: "#FF4A5E",
};
