import { videoAsset } from "../../kit";

export const SLUG = "phonebox-android-stream-deck";

// File under public/videos/phonebox-android-stream-deck/.
export const asset = (p: string) => videoAsset(SLUG, p);

// News-desk palette: navy and white with one red accent, per the direction.
export const C = {
  navy: "#0B1F4B", // broadcast navy
  panel: "#14305f", // lighter navy panel for cards
  deep: "#071531", // near-black navy for ticker / cards
  red: "#E5242B", // the single red accent
  white: "#FFFFFF",
  mist: "#8FA2C9", // muted blue-grey for secondary text
};
