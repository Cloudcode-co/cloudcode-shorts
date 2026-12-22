import { videoAsset } from "../../kit";

export const SLUG = "robotic-chan-anthropic-robots-txt-vs-fir";

// File under public/videos/<slug>/.
export const a = (path: string) => videoAsset(SLUG, path);

// Dark editor theme. The accent is the block-red lifted from ai.robots.txt's
// own logo (the tool that actually ships the configs); green is the "verified /
// allowed" check, amber the [WARN] line, blue a hint for CrowdSec.
export const C = {
  ink: "#0B0E14", // page background
  surface: "#12161F", // terminal window
  surface2: "#181E29", // raised rows inside the terminal
  border: "#24303F", // terminal outline
  fg: "#E9EFF7", // near-white text
  muted: "#8492A4", // secondary text
  accent: "#F0503A", // block red (ai.robots.txt logo)
  ok: "#3FB950", // success check
  warn: "#D29922", // [WARN]
  blue: "#58A6FF", // links / CrowdSec hint
};

// The five music sections, as chapters with a step counter above the terminal.
export type Chapter = { n: number; title: string; sub: string; scenes: string[] };

export const CHAPTERS: Chapter[] = [
  { n: 1, title: "Mở đề", sub: "Repo hứa chặn Anthropic, README trống", scenes: ["s1"] },
  { n: 2, title: "robots.txt", sub: "Lời đề nghị, không cưỡng chế", scenes: ["s2", "s3"] },
  { n: 3, title: "Chặn bằng config", sub: "Một repo, sáu file cho sáu stack", scenes: ["s4", "s5", "s6", "s7", "s8"] },
  { n: 4, title: "Firewall theo hành vi", sub: "Log, ban, proof-of-work", scenes: ["s9", "s10", "s11", "s12", "s13"] },
  { n: 5, title: "Tổng kết", sub: "Lưu lại, thử sau", scenes: ["s14"] },
];

export const chapterOf = (id: string) =>
  CHAPTERS.find((c) => c.scenes.includes(id)) as Chapter;
