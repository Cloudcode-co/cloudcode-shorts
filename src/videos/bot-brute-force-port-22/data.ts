// One still photo per place, one meme animal per line, one caption above it.
// Scene starts and lengths come from timeline.json; the caption is the scene
// headline word for word, broken by meaning into at most three lines.
export const SLUG = "bot-brute-force-port-22";

export type Place = "bedroom" | "server";

export const PLACES: Record<
  Place,
  {
    file: string;
    position: string;
    nightFilter: string;
    nightTint: string;
    dayFilter: string;
    dayTint: string;
  }
> = {
  // The bedroom the VPS owner goes to sleep in: bed, lamp, deep night blue.
  bedroom: {
    file: "images/bedroom-night-lamp-bed-pixabay-6830011.jpg",
    position: "50% 46%",
    nightFilter: "brightness(0.44) saturate(0.62) contrast(1.14)",
    nightTint: "rgba(6, 12, 38, 0.5)",
    dayFilter: "brightness(0.62) saturate(0.8) contrast(1.02)",
    dayTint: "rgba(40, 30, 20, 0.34)",
  },
  // The server corridor where the bots are coming from.
  server: {
    file: "images/server-room-pixabay-1376349.jpg",
    position: "50% 58%",
    nightFilter: "brightness(0.58) saturate(0.72) contrast(1.16)",
    nightTint: "rgba(2, 10, 22, 0.46)",
    dayFilter: "brightness(0.6) saturate(0.8) contrast(1.1)",
    dayTint: "rgba(2, 10, 22, 0.44)",
  },
};

export type CatSpec = {
  file: string;
  width: number;
  height: number;
  /** px in the 1080-wide frame */
  left: number;
  /** px from the bottom of the 1920 frame; the cat sits above TikTok's caption */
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
  place: Place;
  /** The opening shot: it carries <Brand /> and its caption starts BRAND_SPACE lower. */
  opening?: boolean;
  morning?: boolean;
  lines: string[];
  size: number;
  enter: "zoom" | "flash";
  cat: CatSpec;
  /** local frame where the track drops (s3): flash + jolt */
  dropAt?: number;
  /** local frame where the punchline deflates (s5) */
  slumpAt?: number;
};

const vibing: CatSpec = {
  file: "memes/cat-vibing-music-giphy-sTsg7kyZpBE6ecUVof.gif",
  width: 480,
  height: 480,
  left: 250,
  bottom: 470,
  renderedWidth: 620,
  delay: 5,
  tilt: 2,
  bob: 7,
};

const shocked: CatSpec = {
  file: "memes/surprised-cat-giphy-NEmydmd0cXFdj4ZH9m.gif",
  width: 480,
  height: 480,
  left: 220,
  bottom: 560,
  renderedWidth: 660,
  delay: 6,
  tilt: -2,
  bob: 4,
  shake: 2,
};

const panic: CatSpec = {
  file: "memes/cat-panic-giphy-eAot8Ldr85y3peseC3.gif",
  width: 480,
  height: 468,
  left: 90,
  bottom: 430,
  renderedWidth: 800,
  delay: 3,
  tilt: 3,
  bob: 5,
  shake: 1.4,
};

const typing: CatSpec = {
  file: "memes/cat-typing-laptop-giphy-hiJ9ypGI5tIKdwKoK2.gif",
  width: 480,
  height: 296,
  left: 120,
  bottom: 480,
  renderedWidth: 840,
  delay: 8,
  tilt: -1.5,
  bob: 4,
  rate: 1.25,
};

const crying: CatSpec = {
  file: "memes/crying-cat-meme-giphy-qxRMbqPKaXbUYB28Eu.gif",
  width: 466,
  height: 480,
  left: 200,
  bottom: 470,
  renderedWidth: 620,
  delay: 10,
  tilt: -3,
  bob: 3,
  shake: 1.2,
  mirror: true,
};

export const SCENES: SceneSpec[] = [
  {
    id: "s1",
    start: 0,
    len: 270,
    place: "bedroom",
    opening: true,
    lines: ["VPS 50k mới mua,", "vừa mở port 22", "xong đi ngủ"],
    size: 76,
    enter: "zoom",
    cat: vibing,
  },
  {
    id: "s2",
    start: 270,
    len: 288,
    place: "bedroom",
    lines: ["2 tiếng sau mở log ra:", "4000 lần đăng nhập thất bại"],
    size: 60,
    enter: "zoom",
    cat: shocked,
  },
  {
    id: "s3",
    start: 558,
    len: 270,
    place: "server",
    lines: ["Thủ phạm: bot từ khắp nơi,", "chưa cần biết mình là ai"],
    size: 64,
    enter: "flash",
    cat: panic,
    dropAt: 2,
  },
  {
    id: "s4",
    start: 828,
    len: 270,
    place: "server",
    lines: ["Tắt mật khẩu, bật SSH key,", "cài fail2ban trong 10 phút"],
    size: 58,
    enter: "zoom",
    cat: typing,
  },
  {
    id: "s5",
    start: 1098,
    len: 378,
    place: "bedroom",
    morning: true,
    lines: ["Sáng hôm sau log im re,", "tự nhiên thấy hơi cô đơn"],
    size: 62,
    enter: "flash",
    cat: crying,
    slumpAt: 40,
  },
];

export const TOTAL = SCENES.reduce((n, s) => n + s.len, 0);
