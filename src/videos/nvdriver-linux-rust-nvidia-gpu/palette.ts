import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { videoAsset } from "../../kit";

export const SLUG = "nvdriver-linux-rust-nvidia-gpu";

// File under public/videos/nvdriver-linux-rust-nvidia-gpu/.
export const a = (path: string) => videoAsset(SLUG, path);

// Strong broadcast grotesk with a Vietnamese subset; the kit supplies the
// body sans and the mono face.
export const display = loadArchivo("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

// Navy and white with one red accent. NVIDIA's green lives only inside its
// own logo asset; it is never used as a UI colour.
export const C = {
  ink: "#04101E",
  navy: "#07182B",
  navyLift: "#0B2540",
  white: "#F7FAFF",
  steel: "#A9BCD1",
  steelDim: "#6F8398",
  red: "#E11D2E",
  redDark: "#A8101F",
  line: "rgba(247,255,255,0.22)",
  live: "#FF3347",
};

export const PHOTO = {
  server: "images/server-room-datacenter-racks-pixabay-1376349.jpg",
  code: "images/programming-code-on-computer-screen-pixabay-1568556.jpg",
  gpu: "images/graphics-card-gpu-hardware-pixabay-1839080.jpg",
  circuit: "images/circuit-board-macro-technology-pixabay-564811.jpg",
};

export const FOOTAGE_SERVER = "footage/server-room-racks-datacenter-pixabay-171185.mp4";
