import type { ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  BRAND_SPACE,
  Brand,
  Meme,
  MemeCaption,
  Music,
  SAFE,
  Sfx,
  TikTokGuide,
  beatmap,
  flash,
  hit,
  sectionAt,
  videoAsset,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import beats from "./beatmap.json";

const SLUG = "tu-host-pihole-mat-mang";
const MAP = beatmap(beats);
// Quick zoom punch or flash between caption cuts, never a slow fade.
const D = 10;
const TOTAL = 1548;

// Bedroom for the home scenes, server room for the VPS scene.
const BG = "images/computer-desk-bedroom-night-pixabay-7911525.jpg";
const SERVER_BG = "images/server-room-pixabay-1376349.jpg";

type GifRef = { file: string; nw: number; nh: number };
const VIBING: GifRef = { file: "memes/cat-vibing-giphy-TXAA5G0GaioBMOjeR9.gif", nw: 480, nh: 480 };
const PANIC: GifRef = { file: "memes/cat-panic-giphy-eAot8Ldr85y3peseC3.gif", nw: 480, nh: 468 };
const TYPING: GifRef = { file: "memes/cat-typing-laptop-giphy-hiJ9ypGI5tIKdwKoK2.gif", nw: 480, nh: 296 };
const DANCING: GifRef = { file: "memes/cat-dancing-giphy-qlJpTJwsh09rlf6oIr.gif", nw: 480, nh: 480 };
const CRYING: GifRef = { file: "memes/cat-crying-giphy-Xr9TlAqw3S7VPOrftK.gif", nw: 480, nh: 398 };
const FACEPALM: GifRef = { file: "memes/cat-facepalm-giphy-vCUjNFrZOW7kjl9fEO.gif", nw: 360, nh: 480 };
const SHOCKED: GifRef = { file: "memes/shocked-cat-giphy-crPtfTE2O00qrDgmm7.gif", nw: 480, nh: 302 };
const SHOCKED2: GifRef = { file: "memes/cat-shocked-giphy-cVOLDjWXc2WavRzRvq.gif", nw: 480, nh: 360 };

type Cat = GifRef & { left: number; top: number; width: number; mirror?: boolean };
const cat = (g: GifRef, left: number, top: number, width: number, mirror = false): Cat => ({
  ...g,
  left,
  top,
  width,
  mirror,
});

type Change = { at: number; cats: Cat[]; sfx?: { id: string; volume: number } };
type ShotCfg = {
  start: number;
  end: number;
  caption: string;
  cats: Cat[];
  change?: Change;
  brand?: boolean;
  slam?: boolean;
  sfx?: { id: string; volume: number };
  flashIn?: boolean;
  bg?: string;
  bgZoom?: number;
  bgPos?: string;
};

// Shot table, in frames at 60fps. Scene starts follow timeline.json
// (0, 234, 486, 738, 954, 1206); cuts inside a scene sit near the beatmap's
// beats, and every shot is 1.5 s or under. Caption chunks concatenate to each
// scene's headline word for word.
const SHOTS: ShotCfg[] = [
  // s1: Dev tự host Pi-hole chặn quảng cáo cho cả nhà
  {
    start: 0,
    end: 90,
    caption: "Dev tự host Pi-hole",
    brand: true,
    cats: [cat(VIBING, 250, 780, 600)],
    sfx: { id: "thud", volume: 0.4 },
    bgZoom: 1.05,
    bgPos: "50% 50%",
  },
  {
    start: 90,
    end: 174,
    caption: "chặn quảng cáo",
    cats: [cat(VIBING, 190, 730, 700)],
    sfx: { id: "whoosh", volume: 0.28 },
    bgZoom: 1.09,
    bgPos: "50% 55%",
  },
  {
    start: 174,
    end: 234,
    caption: "cho cả nhà",
    cats: [cat(DANCING, 180, 700, 720)],
    sfx: { id: "pop", volume: 0.3 },
    bgZoom: 1.07,
    bgPos: "50% 50%",
  },
  // s2: Mẹ gọi: YouTube không vào được, mạng nhà sao vậy con
  {
    start: 234,
    end: 302,
    caption: "Mẹ gọi:",
    cats: [cat(SHOCKED2, 90, 800, 620, true)],
    sfx: { id: "pop", volume: 0.3 },
    flashIn: true,
    bgZoom: 1.08,
    bgPos: "50% 55%",
  },
  {
    start: 302,
    end: 379,
    caption: "YouTube không vào được,",
    cats: [cat(SHOCKED2, 50, 880, 460, true), cat(PANIC, 570, 880, 460)],
    sfx: { id: "whoosh", volume: 0.26 },
    bgZoom: 1.1,
    bgPos: "50% 50%",
  },
  {
    start: 379,
    end: 486,
    caption: "mạng nhà sao vậy con",
    cats: [cat(SHOCKED2, 40, 900, 440, true), cat(PANIC, 480, 820, 480)],
    sfx: { id: "whoosh", volume: 0.26 },
    // The music's first drop slams in the shocked cat on "sao vậy con".
    change: {
      at: 52,
      cats: [cat(SHOCKED, 40, 760, 1000)],
      sfx: { id: "thud", volume: 0.4 },
    },
    bgZoom: 1.08,
    bgPos: "50% 58%",
  },
  // s3: Dev SSH vào VPS, thấy Pi-hole chết vì hết RAM
  {
    start: 486,
    end: 576,
    caption: "Dev SSH vào VPS,",
    cats: [cat(TYPING, 150, 880, 780)],
    sfx: { id: "pop", volume: 0.3 },
    flashIn: true,
    bg: SERVER_BG,
    bgZoom: 1.08,
    bgPos: "50% 55%",
  },
  {
    start: 576,
    end: 663,
    caption: "thấy Pi-hole chết",
    cats: [cat(SHOCKED, 60, 780, 960)],
    sfx: { id: "whoosh", volume: 0.28 },
    bg: SERVER_BG,
    bgZoom: 1.1,
    bgPos: "50% 52%",
  },
  {
    start: 663,
    end: 738,
    caption: "vì hết RAM",
    cats: [cat(CRYING, 130, 800, 700)],
    sfx: { id: "pop", volume: 0.3 },
    bg: SERVER_BG,
    bgZoom: 1.07,
    bgPos: "50% 55%",
  },
  // s4: Cài lại, thêm DNS dự phòng, hứa lần này ổn
  {
    start: 738,
    end: 791,
    caption: "Cài lại,",
    cats: [cat(TYPING, 190, 880, 700)],
    sfx: { id: "pop", volume: 0.3 },
    flashIn: true,
    bgZoom: 1.09,
    bgPos: "50% 55%",
  },
  {
    start: 791,
    end: 869,
    caption: "thêm DNS dự phòng,",
    cats: [cat(TYPING, 190, 880, 700)],
    // Second DNS server lands on the music's drop: a mirrored twin cat.
    change: {
      at: 52,
      cats: [cat(TYPING, 90, 930, 400), cat(TYPING, 500, 930, 400, true)],
      sfx: { id: "pop", volume: 0.32 },
    },
    bgZoom: 1.08,
    bgPos: "50% 58%",
  },
  {
    start: 869,
    end: 954,
    caption: "hứa lần này ổn",
    cats: [cat(DANCING, 170, 700, 740)],
    sfx: { id: "ding", volume: 0.3 },
    bgZoom: 1.11,
    bgPos: "50% 50%",
  },
  // s5 (drop): Sáng ra router reboot trước Pi-hole, mạng chết cả tiếng
  {
    start: 954,
    end: 1044,
    caption: "Sáng ra router reboot",
    cats: [cat(SHOCKED, 40, 760, 1000)],
    slam: true,
    sfx: { id: "thud", volume: 0.5 },
    flashIn: true,
    bgZoom: 1.13,
    bgPos: "50% 52%",
  },
  {
    start: 1044,
    end: 1099,
    caption: "trước Pi-hole,",
    cats: [cat(CRYING, 120, 800, 720)],
    sfx: { id: "whoosh", volume: 0.28 },
    bgZoom: 1.1,
    bgPos: "50% 55%",
  },
  {
    start: 1099,
    end: 1152,
    caption: "mạng chết",
    cats: [cat(CRYING, 70, 950, 420), cat(CRYING, 520, 950, 420, true)],
    sfx: { id: "pop", volume: 0.3 },
    bgZoom: 1.08,
    bgPos: "50% 58%",
  },
  {
    start: 1152,
    end: 1206,
    caption: "cả tiếng",
    cats: [cat(FACEPALM, 200, 760, 680)],
    sfx: { id: "pop", volume: 0.3 },
    bgZoom: 1.12,
    bgPos: "50% 50%",
  },
  // s6 (outro): Cả nhà xài 4G, dev lặng lẽ trỏ DNS về nhà mạng
  {
    start: 1206,
    end: 1284,
    caption: "Cả nhà xài 4G,",
    cats: [cat(PANIC, 70, 900, 440), cat(SHOCKED2, 540, 880, 440, true)],
    sfx: { id: "pop", volume: 0.3 },
    flashIn: true,
    bgZoom: 1.08,
    bgPos: "50% 55%",
  },
  {
    start: 1284,
    end: 1362,
    caption: "dev lặng lẽ",
    cats: [cat(FACEPALM, 220, 770, 660)],
    sfx: { id: "whoosh", volume: 0.26 },
    bgZoom: 1.07,
    bgPos: "50% 50%",
  },
  {
    start: 1362,
    end: 1440,
    caption: "trỏ DNS về",
    cats: [cat(TYPING, 150, 860, 780)],
    sfx: { id: "pop", volume: 0.3 },
    bgZoom: 1.09,
    bgPos: "50% 58%",
  },
  {
    start: 1440,
    end: 1548,
    caption: "nhà mạng",
    cats: [cat(FACEPALM, 200, 760, 680)],
    change: {
      at: 54,
      cats: [cat(FACEPALM, 60, 880, 400), cat(FACEPALM, 470, 880, 400)],
      sfx: { id: "pop", volume: 0.3 },
    },
    sfx: { id: "pop", volume: 0.26 },
    bgZoom: 1.08,
    bgPos: "50% 55%",
  },
];

// Largest caption size that keeps the chunk in at most 2 lines (3 at worst)
// across the 952px caption width.
const CAP_W = 952;
const sizeFor = (text: string) => {
  const n = text.length;
  for (const size of [120, 112, 104, 96, 88, 80, 72, 64]) {
    const perLine = Math.floor(CAP_W / (0.52 * size));
    if (Math.ceil(n / perLine) <= 2) return size;
  }
  for (const size of [88, 80, 72, 64, 56]) {
    const perLine = Math.floor(CAP_W / (0.52 * size));
    if (Math.ceil(n / perLine) <= 3) return size;
  }
  return 56;
};

const CatSprite: React.FC<{ c: Cat; local: number; pump: number; slam: boolean }> = ({
  c,
  local,
  pump,
  slam,
}) => {
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: local,
    fps,
    config: slam ? { damping: 11, stiffness: 240, mass: 0.6 } : { damping: 14, stiffness: 220, mass: 0.55 },
    durationInFrames: 18,
  });
  const from = slam ? 1.32 : 1.1;
  const scale = from + (1 - from) * pop + pump;
  const height = (c.width * c.nh) / c.nw;
  return (
    <Meme
      slug={SLUG}
      file={c.file}
      width={c.nw}
      height={c.nh}
      style={{
        left: c.left,
        top: c.top,
        width: c.width,
        height,
        transform: `${c.mirror ? "scaleX(-1) " : ""}scale(${scale})`,
        transformOrigin: "50% 78%",
      }}
    />
  );
};

const ShotView: React.FC<{ shot: ShotCfg }> = ({ shot }) => {
  const f = useCurrentFrame();
  const g = shot.start + f;
  const sec = sectionAt(MAP, g);
  // Pump only in the high-energy sections; the quiet hook and outro hold still.
  const heat = sec.energy > 0.6 ? 0.03 * hit(MAP.beats, g, 10) + 0.03 * hit(MAP.downbeats, g, 12) : 0;
  const bgScale = (shot.bgZoom ?? 1.07) + f * 0.0005 + heat;
  const changed = shot.change && f >= shot.change.at;
  const cats = changed ? shot.change!.cats : shot.cats;
  const local = changed ? f - shot.change!.at : f;
  const catPump = heat * 0.5;
  const size = sizeFor(shot.caption);
  const capTop = shot.brand ? SAFE.top + BRAND_SPACE + 40 : 290;
  const changeFlash =
    shot.change && f >= shot.change.at
      ? interpolate(f - shot.change.at, [0, 1, 4], [0, 0.8, 0], { extrapolateRight: "clamp" })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0f1a", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${bgScale})` }}>
        <Img
          src={videoAsset(SLUG, shot.bg ?? BG)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: shot.bgPos ?? "50% 55%",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${shot.brand ? 0.72 : 0.46})` }} />
      {cats.map((c, i) => (
        <CatSprite key={`${i}-${c.file}-${c.left}`} c={c} local={local} pump={catPump} slam={Boolean(shot.slam)} />
      ))}
      <MemeCaption text={shot.caption} size={size} style={{ left: 64, right: 64, top: capTop }} />
      {shot.brand && <Brand />}
      {changeFlash > 0 && <AbsoluteFill style={{ backgroundColor: "#ffffff", opacity: changeFlash }} />}
      {shot.sfx && <Sfx id={shot.sfx.id} at={0} volume={shot.sfx.volume} />}
      {shot.change?.sfx && <Sfx id={shot.change.sfx.id} at={shot.change.at} volume={shot.change.sfx.volume} />}
    </AbsoluteFill>
  );
};

const PiholeMeme: React.FC<VideoProps> = ({ guide }) => {
  const nodes: ReactNode[] = [];
  SHOTS.forEach((shot, i) => {
    const len = shot.end - shot.start;
    const last = i === SHOTS.length - 1;
    nodes.push(
      <TransitionSeries.Sequence key={shot.start} name={`${shot.start}-${shot.end}`} durationInFrames={len + (last ? 0 : D)}>
        <ShotView shot={shot} />
      </TransitionSeries.Sequence>,
    );
    if (!last) {
      nodes.push(
        <TransitionSeries.Transition
          key={`t-${shot.start}`}
          presentation={(SHOTS[i + 1].flashIn ? flash("#FFFFFF") : zoomPunch()) as never}
          timing={linearTiming({ durationInFrames: D })}
        />,
      );
    }
  });
  return (
    <AbsoluteFill>
      <TransitionSeries>{nodes}</TransitionSeries>
      <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />
      {guide && <TikTokGuide />}
    </AbsoluteFill>
  );
};

export const video: VideoDef = {
  id: SLUG,
  component: PiholeMeme,
  durationInFrames: TOTAL,
};
