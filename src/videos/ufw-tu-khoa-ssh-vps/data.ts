// One dark code-screen photo for the whole skit: the place (bedroom at night,
// at the computer) never changes, so the background photo never changes, only
// its grade per act. One meme animal per line acts the line out in the lower
// half while the headline sits above in the kit's yellow MemeCaption, split by
// meaning into at most three lines. Scene starts and lengths come from
// timeline.json; the track's drop (16.068s, 100 frames into s4) carries the
// VNC-console rescue reveal.
export const SLUG = "ufw-tu-khoa-ssh-vps";

// The one background: a dark screen full of code, regraded per act. It shows
// "where the line happens" — the terminal the dev locks himself out of.
export const PLACE = {
  file: "images/programmer-laptop-dark-room-code-pixabay-1568556.jpg",
  position: "50% 46%",
};

export type Grade = {
  filter: string;
  tint: string;
};

export type CatSpec = {
  file: string;
  width: number;
  height: number;
  /** px in the 1080-wide frame */
  left: number;
  /** px from the bottom of the 1920 frame; above TikTok's caption zone */
  bottom: number;
  renderedWidth: number;
  delay: number;
  tilt: number;
  bob: number;
  shake?: number;
  mirror?: boolean;
  rate?: number;
};

export type SceneSpec = {
  id: string;
  start: number;
  len: number;
  /** The opening shot carries <Brand /> and its caption starts BRAND_SPACE lower. */
  opening?: boolean;
  grade: Grade;
  lines: string[];
  size: number;
  cat: CatSpec;
  /** local frame where the track drops (s4): flash + caption slam */
  dropAt?: number;
  /** local frame where the punchline deflates (s5) */
  slumpAt?: number;
};

// The bee at a laptop: the dev following the UFW tutorial step by step.
const typing: CatSpec = {
  file: "memes/cat-typing-laptop-giphy-hiJ9ypGI5tIKdwKoK2.gif",
  width: 480,
  height: 296,
  left: 150,
  bottom: 500,
  renderedWidth: 720,
  delay: 8,
  tilt: -1.5,
  bob: 4,
  rate: 1.25,
};

// The Kiffness vibe cat, bobbing: he just presses "y" without a care.
const vibing: CatSpec = {
  file: "memes/cat-vibing-giphy-UXVwlliac3xStSTsxt.gif",
  width: 943,
  height: 720,
  left: 220,
  bottom: 500,
  renderedWidth: 640,
  delay: 6,
  tilt: 2,
  bob: 8,
};

// The frantic cat: terminal froze, three retries, still locked out.
const panic: CatSpec = {
  file: "memes/cat-panic-giphy-eAot8Ldr85y3peseC3.gif",
  width: 480,
  height: 468,
  left: 190,
  bottom: 480,
  renderedWidth: 640,
  delay: 4,
  tilt: 3,
  bob: 5,
  shake: 1.6,
};

// The wide-eyed shocked cat: remembering the VNC console in time.
const shocked: CatSpec = {
  file: "memes/shocked-cat-giphy-crPtfTE2O00qrDgmm7.gif",
  width: 480,
  height: 302,
  left: 150,
  bottom: 500,
  renderedWidth: 700,
  delay: 6,
  tilt: -2,
  bob: 4,
  shake: 1.1,
};

// The facepalming cat: security so tight even the owner can't get in.
const facepalm: CatSpec = {
  file: "memes/cat-facepalm-giphy-vCUjNFrZOW7kjl9fEO.gif",
  width: 360,
  height: 480,
  left: 260,
  bottom: 470,
  renderedWidth: 560,
  delay: 8,
  tilt: -3,
  bob: 3,
  shake: 1.2,
};

export const SCENES: SceneSpec[] = [
  {
    id: "s1",
    start: 0,
    len: 288,
    opening: true,
    grade: { filter: "brightness(0.52) saturate(0.7) contrast(1.12)", tint: "rgba(4,10,28,0.5)" },
    lines: ["Dev thuê VPS 50k,", "cài UFW theo đúng", "hướng dẫn trên mạng"],
    size: 64,
    cat: typing,
  },
  {
    id: "s2",
    start: 288,
    len: 288,
    grade: { filter: "brightness(0.5) saturate(0.72) contrast(1.14)", tint: "rgba(6,10,30,0.52)" },
    lines: ["Nó hỏi có giữ kết nối SSH", "không, ổng bấm y luôn"],
    size: 62,
    cat: vibing,
  },
  {
    id: "s3",
    start: 576,
    len: 288,
    grade: { filter: "brightness(0.46) saturate(0.85) contrast(1.18)", tint: "rgba(40,6,10,0.42)" },
    lines: ["Mất SSH, terminal", "đứng im, gõ lại ba lần", "vẫn không vào"],
    size: 62,
    cat: panic,
  },
  {
    id: "s4",
    start: 864,
    len: 288,
    grade: { filter: "brightness(0.6) saturate(0.8) contrast(1.05)", tint: "rgba(6,44,56,0.34)" },
    lines: ["Nhớ ra còn VNC", "console, mở lên cứu", "trong 2 phút cuối"],
    size: 64,
    cat: shocked,
    dropAt: 100,
  },
  {
    id: "s5",
    start: 1152,
    len: 342,
    grade: { filter: "brightness(0.62) saturate(0.9) contrast(1.02)", tint: "rgba(44,30,12,0.3)" },
    lines: ["Bảo mật tới mức", "chính chủ cũng", "không vào được"],
    size: 68,
    cat: facepalm,
    slumpAt: 60,
  },
];

export const TOTAL = SCENES.reduce((n, s) => n + s.len, 0);
