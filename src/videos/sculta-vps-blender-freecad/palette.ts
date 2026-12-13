import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadBeViet } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { videoAsset } from "../../kit";

export const SLUG = "sculta-vps-blender-freecad";

// File under public/videos/sculta-vps-blender-freecad/.
export const a = (path: string) => videoAsset(SLUG, path);

// The quiz-show set: a saturated blue-violet studio with warm gold light.
export const C = {
  studio: "#150A3C", // deep indigo floor
  studioUp: "#241160", // lighter top of the studio
  violet: "#2E1B7E", // panel / button idle fill
  gold: "#FFC940", // the show's key light
  goldDeep: "#C8921E", // gold shadow / tick ring base
  green: "#3DDC84", // the winning answer
  red: "#FF5D5D", // a wrong answer's flash
  white: "#FFFFFF",
  paper: "#F4EEDF", // warm question-panel paper
  ink: "#241233", // near-black text on light panels
  cream: "#FFF4D6", // soft light text
  mist: "#B9AEDC", // muted lilac text
  ring: "#6E5BD9", // ticking ring / secondary accents
};

export const display = loadBaloo("normal", {
  weights: ["600", "800"],
  subsets: ["vietnamese", "latin"],
}).fontFamily;

export const sans = loadBeViet("normal", {
  weights: ["500", "700"],
  subsets: ["vietnamese", "latin"],
}).fontFamily;

export const mono = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
}).fontFamily;
