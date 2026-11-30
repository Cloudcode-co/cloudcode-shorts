import { videoAsset } from "../../kit";

export const SLUG = "gpui-linux-rust-slint-iced";

// File under public/videos/gpui-linux-rust-slint-iced/.
export const a = (path: string) => videoAsset(SLUG, path);

// A broadcast desk: navy and white, one red accent. The project logos bring
// their own blue, so the chrome stays monochrome otherwise.
export const C = {
  navy: "#061426",
  deep: "#030A15",
  mid: "#0B2240",
  panel: "#081A31",
  white: "#F5F8FD",
  steel: "#A7BAD4",
  dim: "#7188A7",
  red: "#E2192F",
  redDeep: "#A80F20",
};

// Vietnamese thousands separator: 2.718.
export const fmt = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
