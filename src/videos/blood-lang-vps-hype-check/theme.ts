import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { beatmap, FPS } from "../../kit";
import beatmapJson from "./beatmap.json";
import durationsJson from "./durations.json";
import timelineJson from "./timeline.json";

export const SLUG = "blood-lang-vps-hype-check";

// Serif italic for the one-line subtitle per beat; kit fonts cover display,
// sans (labels, units, credit) and mono (terminal).
export const serifItalic = loadNewsreader("italic", {
  weights: ["500", "600"],
  subsets: ["latin", "vietnamese"],
}).fontFamily;

export const MAP = beatmap(beatmapJson);

export const SCENE_IDS = [
  "s1",
  "s2",
  "s3",
  "s4",
  "s5",
  "s6",
  "s7",
  "s8",
  "s9",
  "s10",
  "s11",
  "s12",
  "s13",
] as const;
export type SceneId = (typeof SCENE_IDS)[number];

// Exact scene lengths from timeline.json, laid end to end in order.
export const SCENE_LEN = Object.fromEntries(
  SCENE_IDS.map((id) => [id, Math.round(timelineJson.scenes[id].length * FPS)]),
) as Record<SceneId, number>;

export const SCENE_START = (() => {
  let acc = 0;
  const out = {} as Record<SceneId, number>;
  for (const id of SCENE_IDS) {
    out[id] = acc;
    acc += SCENE_LEN[id];
  }
  return out;
})();

export const TOTAL_FRAMES = SCENE_IDS.reduce((s, id) => s + SCENE_LEN[id], 0);

export const VOICE_FRAMES = Object.fromEntries(
  SCENE_IDS.map((id) => [id, Math.round(durationsJson[id] * FPS)]),
) as Record<SceneId, number>;

export const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  SCENE_START[id],
  SCENE_START[id] + VOICE_FRAMES[id],
]);

export const isVoiceActive = (g: number) =>
  VOICE_RANGES.some(([a, b]) => g >= a && g <= b);

// Five long shots, one per musical section; each builds up in place.
export type ShotId = "shot1" | "shot2" | "shot3" | "shot4" | "shot5";
export const SHOT_DEFS: { id: ShotId; scenes: SceneId[] }[] = [
  { id: "shot1", scenes: ["s1"] },
  { id: "shot2", scenes: ["s2", "s3", "s4", "s5", "s6"] },
  { id: "shot3", scenes: ["s7", "s8", "s9"] },
  { id: "shot4", scenes: ["s10", "s11", "s12"] },
  { id: "shot5", scenes: ["s13"] },
];

export const SHOTS = SHOT_DEFS.map((s) => {
  const start = SCENE_START[s.scenes[0]];
  const last = s.scenes[s.scenes.length - 1];
  const end = SCENE_START[last] + SCENE_LEN[last];
  return { ...s, start, len: end - start, end };
});
export const SHOT: Record<ShotId, { start: number; len: number; end: number }> = Object.fromEntries(
  SHOTS.map((s) => [s.id, { start: s.start, len: s.len, end: s.end }]),
) as Record<ShotId, { start: number; len: number; end: number }>;

// Beatmap drop frames (global): the 0.2 s reveal in s3 and the crypto warning in s9.
export const DROP_0_2 = MAP.drops[0] ?? SCENE_START.s3 + 290;
export const DROP_CRYPTO = MAP.drops[1] ?? SCENE_START.s9 + 99;

// ---------------------------------------------------------------- subtitles
// One short line per beat. Split from the voice text at commas; times follow
// each clip's length by character count.
const RAW_CUES: Record<SceneId, string[]> = {
  s1: ["Nhanh gấp 2,37 lần ripgrep,", "mà vẫn đang pre-alpha."],
  s2: [
    "Blood là ngôn ngữ đa dụng,",
    "biên dịch ra native code",
    "và WebAssembly.",
    "Tức là một repo, hai đích.",
  ],
  s3: [
    "Trong chính codebase",
    "3,6 triệu dòng của nó,",
    "sửa một dòng hàm compiler,",
    "blood check mất khoảng 0,2 giây.",
  ],
  s4: [
    "Thường thì Rust bắt ghi",
    "lifetime annotation.",
    "Còn Blood thì không:",
    "compiler vẫn kiểm tra ownership",
    "lúc compile,",
    "không GC, không lifetime parameter.",
  ],
  s5: [
    "Còn WebAssembly?",
    "Module benchmark của Blood",
    "nhỏ hơn bản Rust 25 đến 27%",
    "sau khi gzip.",
  ],
  s6: [
    "Nhưng Linux x86-64 cần",
    "glibc 2.27+, Clang 16+,",
    "CPU Intel Haswell",
    "hoặc AMD Zen trở lên.",
    "Máy cũ hơn thì đặt",
    "BLOOD_CPU=generic.",
  ],
  s7: ["Cài bằng một dòng curl,", "thêm PATH,", "rồi scaffold, test, run."],
  s8: [
    "Installer kiểm SHA-256",
    "với SHA256SUMS.txt",
    "trước khi giải nén, fail-closed.",
    "Blood không gửi telemetry,",
    "không tự check update,",
    "cache nằm ở ~/.cache/blood.",
  ],
  s9: [
    "Về crypto:",
    "crypto.Unaudited và tls.Unaudited",
    "chưa audit, chỉ dùng cho test.",
    "Muốn thật thì dùng crypto.awslc,",
    "tls.awslc, wrapper AWS-LC",
    "link thẳng vào binary.",
  ],
  s10: [
    "Nhưng issue đang mở:",
    "blood check cần gấp 5 lần bộ nhớ",
    "khi hàm trong package gọi vòng,",
    "Fs chỉ ghi cả file,",
    "không stream hay append.",
  ],
  s11: [
    "Với C và Zig thì nguồn",
    "chưa có benchmark nào,",
    "chỉ so với Rust:",
    "WASM nhỏ hơn 25–27%",
    "và 2,37 lần ripgrep.",
  ],
  s12: [
    "Nên: Blood là pre-alpha,",
    "không hứa tương thích ngược",
    "trước 1.0,",
    "cũng không nhận PR ngoài.",
    "Chơi trên VPS test thì được,",
    "đừng đưa lên production.",
  ],
  s13: [
    "Lưu video lại để thử sau,",
    "follow để xem thêm.",
    "Mà nhớ: 2,37 lần ripgrep,",
    "mà vẫn pre-alpha.",
  ],
};

export type Cue = { start: number; end: number; text: string };

export const CUES: Cue[] = (() => {
  const out: Cue[] = [];
  for (const id of SCENE_IDS) {
    const chunks = RAW_CUES[id];
    const totalChars = chunks.reduce((s, c) => s + c.length, 0);
    const s0 = SCENE_START[id];
    const vf = VOICE_FRAMES[id];
    let acc = 0;
    const starts = chunks.map((c) => {
      const at = s0 + Math.round((acc / totalChars) * vf);
      acc += c.length;
      return at;
    });
    const endScene = s0 + SCENE_LEN[id];
    chunks.forEach((text, i) => {
      let start = starts[i];
      let end = i + 1 < chunks.length ? starts[i + 1] : endScene;
      // Land the 0.2 s line on the beatmap drop.
      if (id === "s3" && i === 3) start = DROP_0_2;
      if (id === "s3" && i === 2) end = DROP_0_2;
      out.push({ start, end, text });
    });
  }
  return out;
})();

export const S9_AWSLC_START =
  CUES.find((c) => c.text.startsWith("Muốn thật"))?.start ?? SCENE_START.s9 + 540;

// ----------------------------------------------------------- live counter
export type CounterSegment = {
  start: number;
  label: string;
  from: number;
  to: number;
  decimals: number;
  unit: string;
  secondary: string;
  roll: number;
  suffix?: string;
  pulseAt?: number;
  danger?: boolean;
};

export const SEGMENTS: CounterSegment[] = [
  {
    start: 0,
    label: "TỐC ĐỘ",
    from: 0,
    to: 2.37,
    decimals: 2,
    unit: "× ripgrep",
    secondary: "pre-alpha · regex trên log 50 MB",
    roll: 44,
  },
  // shot 2 — Build
  {
    start: SCENE_START.s2,
    label: "ĐÍCH BIÊN DỊCH",
    from: 2.37,
    to: 2,
    decimals: 0,
    unit: "đích",
    secondary: "native code + WebAssembly",
    roll: 26,
  },
  {
    start: SCENE_START.s3,
    label: "CODEBASE CỦA BLOOD",
    from: 2,
    to: 3600000,
    decimals: 0,
    unit: "dòng",
    secondary: "sửa 1 dòng hàm compiler",
    roll: 64,
  },
  {
    start: DROP_0_2,
    label: "BLOOD CHECK",
    from: 3600000,
    to: 0.2,
    decimals: 1,
    unit: "giây",
    secondary: "tái dùng kết quả cũ",
    roll: 26,
    pulseAt: DROP_0_2,
  },
  {
    start: SCENE_START.s4,
    label: "LIFETIME ANNOTATION",
    from: 0.2,
    to: 0,
    decimals: 0,
    unit: "phải viết",
    secondary: "compiler check ownership lúc compile",
    roll: 20,
  },
  {
    start: SCENE_START.s5,
    label: "WASM SAU GZIP",
    from: 0,
    to: 27,
    decimals: 0,
    unit: "% nhỏ hơn",
    secondary: "25–27% so với bản Rust",
    roll: 44,
  },
  {
    start: SCENE_START.s6,
    label: "YÊU CẦU LINUX x86-64",
    from: 27,
    to: 16,
    decimals: 0,
    unit: "Clang",
    secondary: "glibc 2.27+ · Haswell / Zen",
    roll: 32,
    suffix: "+",
  },
  // shot 3 — Install
  {
    start: SCENE_START.s7,
    label: "CÀI TRÊN VPS LINUX",
    from: 0,
    to: 1,
    decimals: 0,
    unit: "dòng curl",
    secondary: "rồi thêm PATH · scaffold · test · run",
    roll: 24,
  },
  {
    start: SCENE_START.s8,
    label: "TELEMETRY GỬI ĐI",
    from: 1,
    to: 0,
    decimals: 0,
    unit: "telemetry",
    secondary: "SHA-256 fail-closed · cache ~/.cache/blood",
    roll: 24,
  },
  {
    start: SCENE_START.s9,
    label: "CRYPTO",
    from: 0,
    to: 0,
    decimals: 0,
    unit: "bản đã audit",
    secondary: "crypto.Unaudited / tls.Unaudited chỉ để test",
    roll: 1,
    pulseAt: DROP_CRYPTO,
    danger: true,
  },
  {
    start: S9_AWSLC_START,
    label: "BẢN CẦN DÙNG",
    from: 0,
    to: 2,
    decimals: 0,
    unit: "wrapper AWS-LC",
    secondary: "cần allow_ffi: true trong package.blood",
    roll: 30,
    pulseAt: S9_AWSLC_START,
  },
  // shot 4 — Reality check
  {
    start: SCENE_START.s10,
    label: "BUG #15023 · BLOOD CHECK",
    from: 2,
    to: 5,
    decimals: 0,
    unit: "× bộ nhớ",
    secondary: "khi hàm trong package gọi vòng",
    roll: 28,
    pulseAt: SCENE_START.s10,
    danger: true,
  },
  {
    start: SCENE_START.s11,
    label: "CHƯA CÓ BENCHMARK C / ZIG",
    from: 25,
    to: 27,
    decimals: 0,
    unit: "% nhỏ hơn sau gzip",
    secondary: "chỉ so với Rust · 2,37× ripgrep",
    roll: 36,
    danger: true,
  },
  {
    start: SCENE_START.s12,
    label: "BACKWARD COMPAT TRƯỚC 1.0",
    from: 0,
    to: 0,
    decimals: 0,
    unit: "cam kết",
    secondary: "pre-alpha · không nhận PR ngoài",
    roll: 1,
    danger: true,
  },
  // shot 5 — Outro
  {
    start: SCENE_START.s13,
    label: "TỐC ĐỘ",
    from: 0,
    to: 2.37,
    decimals: 2,
    unit: "× ripgrep",
    secondary: "vẫn pre-alpha",
    roll: 56,
  },
];

export const fmtNum = (n: number, decimals: number) => {
  const fixed = Math.max(0, n).toFixed(decimals);
  const [int, frac] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return frac ? `${grouped},${frac}` : grouped;
};

// ----------------------------------------------------------- colour moods
export type Mood = {
  accent: string;
  text: string;
  muted: string;
  washTop: string;
  washMid: string;
  washBottom: string;
  brightness: number;
  contrast: number;
  saturate: number;
  sepia: number;
  vignette: number;
};

// Thin cold blue up high, warm haze through the install, red when it goes
// wrong, mint for the audited path, warm resolve at the end.
export const MOODS: Record<string, Mood> = {
  frost: {
    accent: "#8FD3FF",
    text: "#F3F9FF",
    muted: "rgba(216,238,255,0.84)",
    washTop: "rgba(16,56,104,0.45)",
    washMid: "rgba(5,14,28,0.2)",
    washBottom: "rgba(2,6,14,0.76)",
    brightness: 0.95,
    contrast: 1.12,
    saturate: 0.85,
    sepia: 0,
    vignette: 0.64,
  },
  steel: {
    accent: "#7DC8F7",
    text: "#F4F9FE",
    muted: "rgba(218,236,252,0.84)",
    washTop: "rgba(14,48,92,0.41)",
    washMid: "rgba(4,12,26,0.2)",
    washBottom: "rgba(2,6,14,0.76)",
    brightness: 0.95,
    contrast: 1.1,
    saturate: 0.86,
    sepia: 0,
    vignette: 0.62,
  },
  haze: {
    accent: "#FFC27D",
    text: "#FFF8EE",
    muted: "rgba(255,234,212,0.86)",
    washTop: "rgba(116,60,18,0.36)",
    washMid: "rgba(34,16,6,0.2)",
    washBottom: "rgba(16,8,3,0.76)",
    brightness: 0.84,
    contrast: 1.06,
    saturate: 1.0,
    sepia: 0.14,
    vignette: 0.6,
  },
  ember: {
    accent: "#FFB36B",
    text: "#FFF7EC",
    muted: "rgba(255,230,204,0.86)",
    washTop: "rgba(124,54,14,0.38)",
    washMid: "rgba(36,14,5,0.2)",
    washBottom: "rgba(16,7,3,0.76)",
    brightness: 0.84,
    contrast: 1.08,
    saturate: 1.02,
    sepia: 0.12,
    vignette: 0.62,
  },
  code: {
    accent: "#7DE8C3",
    text: "#F1FFFA",
    muted: "rgba(216,255,244,0.84)",
    washTop: "rgba(10,74,62,0.38)",
    washMid: "rgba(3,16,14,0.22)",
    washBottom: "rgba(2,8,8,0.76)",
    brightness: 1.0,
    contrast: 1.1,
    saturate: 0.95,
    sepia: 0,
    vignette: 0.62,
  },
  warn: {
    accent: "#FF8A5B",
    text: "#FFF4EF",
    muted: "rgba(255,224,212,0.86)",
    washTop: "rgba(120,28,16,0.41)",
    washMid: "rgba(32,8,5,0.22)",
    washBottom: "rgba(14,4,3,0.76)",
    brightness: 0.86,
    contrast: 1.1,
    saturate: 0.92,
    sepia: 0.04,
    vignette: 0.66,
  },
  mint: {
    accent: "#7DE8C3",
    text: "#F0FFF9",
    muted: "rgba(214,252,240,0.86)",
    washTop: "rgba(12,84,70,0.36)",
    washMid: "rgba(3,18,15,0.22)",
    washBottom: "rgba(2,8,8,0.76)",
    brightness: 0.92,
    contrast: 1.08,
    saturate: 0.96,
    sepia: 0,
    vignette: 0.6,
  },
  blood: {
    accent: "#FF5B4F",
    text: "#FFF2F0",
    muted: "rgba(255,216,210,0.88)",
    washTop: "rgba(132,16,16,0.47)",
    washMid: "rgba(34,6,7,0.23)",
    washBottom: "rgba(16,3,4,0.77)",
    brightness: 0.82,
    contrast: 1.14,
    saturate: 0.9,
    sepia: 0,
    vignette: 0.7,
  },
  sunset: {
    accent: "#FFCB80",
    text: "#FFF8EC",
    muted: "rgba(255,236,212,0.88)",
    washTop: "rgba(150,86,26,0.34)",
    washMid: "rgba(44,24,8,0.19)",
    washBottom: "rgba(18,10,4,0.72)",
    brightness: 0.86,
    contrast: 1.04,
    saturate: 1.04,
    sepia: 0.2,
    vignette: 0.56,
  },
};

export type MoodKey = { at: number; mood: keyof typeof MOODS };
export const MOOD_KEYS: MoodKey[] = [
  { at: 0, mood: "frost" },
  { at: SCENE_START.s2, mood: "steel" },
  { at: SCENE_START.s6 - 30, mood: "steel" },
  { at: SCENE_START.s6 + 20, mood: "haze" },
  { at: SCENE_START.s7, mood: "haze" },
  { at: SCENE_START.s8 - 20, mood: "haze" },
  { at: SCENE_START.s8 + 30, mood: "code" },
  { at: SCENE_START.s9 - 20, mood: "code" },
  { at: DROP_CRYPTO + 10, mood: "warn" },
  { at: S9_AWSLC_START - 14, mood: "warn" },
  { at: S9_AWSLC_START + 20, mood: "mint" },
  { at: SCENE_START.s10 - 20, mood: "mint" },
  { at: SCENE_START.s10 + 24, mood: "blood" },
  { at: SCENE_START.s13 - 20, mood: "blood" },
  { at: SCENE_START.s13 + 30, mood: "sunset" },
];

const parseRgb = (s: string) => {
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (!m) return [0, 0, 0, 1];
  const p = m[1].split(",").map((x) => parseFloat(x));
  return [p[0], p[1], p[2], p[3] ?? 1];
};
const hexRgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const cssRgb = (c: number[], alpha?: number) =>
  `rgb(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])})`;
const cssRgba = (c: number[]) =>
  `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${(c[3] ?? 1).toFixed(3)})`;

export type RenderMood = {
  accent: string;
  text: string;
  muted: string;
  washTop: string;
  washMid: string;
  washBottom: string;
  filter: string;
  vignette: number;
};

export const moodAt = (g: number): RenderMood => {
  let a = MOOD_KEYS[0];
  let b = MOOD_KEYS[MOOD_KEYS.length - 1];
  for (let i = 0; i < MOOD_KEYS.length - 1; i++) {
    if (g >= MOOD_KEYS[i].at && g <= MOOD_KEYS[i + 1].at) {
      a = MOOD_KEYS[i];
      b = MOOD_KEYS[i + 1];
      break;
    }
  }
  if (g <= MOOD_KEYS[0].at) b = MOOD_KEYS[0];
  if (g >= b.at && b === MOOD_KEYS[MOOD_KEYS.length - 1]) a = b;
  const t =
    b.at === a.at ? 1 : Math.min(1, Math.max(0, (g - a.at) / (b.at - a.at)));
  const e = t * t * (3 - 2 * t);
  const A = MOODS[a.mood];
  const B = MOODS[b.mood];
  const accent = cssRgb(mix(hexRgb(A.accent), hexRgb(B.accent), e));
  const text = cssRgb(mix(hexRgb(A.text), hexRgb(B.text), e));
  const muted = cssRgba(mix(parseRgb(A.muted), parseRgb(B.muted), e));
  const washTop = cssRgba(mix(parseRgb(A.washTop), parseRgb(B.washTop), e));
  const washMid = cssRgba(mix(parseRgb(A.washMid), parseRgb(B.washMid), e));
  const washBottom = cssRgba(mix(parseRgb(A.washBottom), parseRgb(B.washBottom), e));
  const brightness = A.brightness + (B.brightness - A.brightness) * e;
  const contrast = A.contrast + (B.contrast - A.contrast) * e;
  const saturate = A.saturate + (B.saturate - A.saturate) * e;
  const sepia = A.sepia + (B.sepia - A.sepia) * e;
  const vignette = A.vignette + (B.vignette - A.vignette) * e;
  return {
    accent,
    text,
    muted,
    washTop,
    washMid,
    washBottom,
    filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)}) saturate(${saturate.toFixed(3)}) sepia(${sepia.toFixed(3)})`,
    vignette,
  };
};

// ----------------------------------------------------------- camera speed
// Shake amplitude grows with the story's speed; keys interpolate linearly.
const SPEED_KEYS: { at: number; v: number }[] = [
  { at: 0, v: 5.2 },
  { at: SCENE_START.s2, v: 2.2 },
  { at: SCENE_START.s3, v: 3.2 },
  { at: DROP_0_2 - 10, v: 4.2 },
  { at: DROP_0_2 + 6, v: 8.5 },
  { at: DROP_0_2 + 70, v: 3.4 },
  { at: SCENE_START.s4, v: 2.6 },
  { at: SCENE_START.s5, v: 3.0 },
  { at: SCENE_START.s6, v: 4.4 },
  { at: SCENE_START.s7, v: 2.2 },
  { at: SCENE_START.s8, v: 3.2 },
  { at: DROP_CRYPTO - 10, v: 3.6 },
  { at: DROP_CRYPTO + 6, v: 7.6 },
  { at: DROP_CRYPTO + 60, v: 4.0 },
  { at: S9_AWSLC_START, v: 3.0 },
  { at: S9_AWSLC_START + 30, v: 2.2 },
  { at: SCENE_START.s10, v: 5.4 },
  { at: SCENE_START.s11, v: 4.6 },
  { at: SCENE_START.s12, v: 5.0 },
  { at: SCENE_START.s13, v: 1.8 },
];

export const speedAt = (g: number) => {
  if (g <= SPEED_KEYS[0].at) return SPEED_KEYS[0].v;
  for (let i = 0; i < SPEED_KEYS.length - 1; i++) {
    const a = SPEED_KEYS[i];
    const b = SPEED_KEYS[i + 1];
    if (g >= a.at && g <= b.at) {
      const t = b.at === a.at ? 1 : (g - a.at) / (b.at - a.at);
      return a.v + (b.v - a.v) * t;
    }
  }
  return SPEED_KEYS[SPEED_KEYS.length - 1].v;
};

export const cameraShake = (frame: number, intensity: number) => {
  const x =
    (Math.sin(frame * 0.67) * 0.55 +
      Math.sin(frame * 1.43 + 1.2) * 0.3 +
      Math.cos(frame * 2.31) * 0.15) *
    intensity;
  const y =
    (Math.cos(frame * 0.79 + 0.5) * 0.55 +
      Math.sin(frame * 1.61 + 2.4) * 0.3 +
      Math.sin(frame * 2.13) * 0.15) *
    intensity;
  const rot = Math.sin(frame * 0.53 + 0.9) * intensity * 0.045;
  return { x, y, rot };
};

// One-off pulse at frame s: 1 at s, decaying to 0 over `decay` frames; 0 before s.
export const pulse = (g: number, s: number, decay: number) =>
  g < s ? 0 : Math.pow(Math.max(0, 1 - (g - s) / decay), 2);
