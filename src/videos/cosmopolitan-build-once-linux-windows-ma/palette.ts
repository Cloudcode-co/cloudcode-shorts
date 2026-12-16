import { videoAsset } from "../../kit";

export const SLUG = "cosmopolitan-build-once-linux-windows-ma";

export const a = (path: string) => videoAsset(SLUG, path);

// The accent is the teal of jart/cosmopolitan's own mark: the monitors behind
// the author in the repo avatar. Everything else is a dark editor surface.
export const C = {
  bg: "#090D11",
  panel: "#0F161C",
  panelTop: "#141C23",
  line: "#1F2A33",
  lineSoft: "#182129",
  text: "#E7EEF4",
  white: "#FFFFFF",
  muted: "#93A1AF",
  dim: "#5E6B78",
  accent: "#5FBFC2",
  accentDeep: "#1E3B3E",
  green: "#48C97C",
};

// Geometry. SAFE.top is 250, SAFE.bottom 480, so the readable band runs from
// y=250 to y=1440. The panel bleeds past the bottom; text never does.
export const SAFE_TOP = 320;
export const HEAD_GAP = 30;
export const PANEL_PAD = 44;
export const TEXT_L = 140;
export const TEXT_R = 880;
export const INNER_W = TEXT_R - TEXT_L; // 740
export const VISIBLE_BOTTOM = 1440;

// Scene lengths straight from timeline.json, in frames (60fps).
export const LEN = [416, 484, 646, 469, 623, 408, 628, 609, 981, 551, 723, 532, 695, 669];

export const START: number[] = LEN.reduce<number[]>((acc, n) => {
  acc.push(acc.length ? acc[acc.length - 1] + n : 0);
  return acc;
}, []);

export const TOTAL = LEN.reduce((a, b) => a + b, 0);
