import type { ReactNode } from "react";
import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  Brand,
  Meme,
  MemeCaption,
  Music,
  Sfx,
  TikTokGuide,
  beatmap,
  buildUp,
  flash,
  hit,
  sectionAt,
  videoAsset,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import beats from "./beatmap.json";

const SLUG = "cron-backup-3h-sang";
const MAP = beatmap(beats);
// Transition length: a quick zoomPunch or flash, never a slow fade.
const D = 10;

// One still photo per place, swapped only when the place changes.
const PLACES = {
  bedroom: "images/gaming-setup-rgb-night-pixabay-289470.jpg",
  server: "images/server-room-racks-pixabay-1376349.jpg",
} as const;

type Cat = {
  file: string;
  nw: number; // native GIF width
  nh: number; // native GIF height
  dw: number; // display width
  dh: number; // display height
  left: number;
  top: number;
  mirror?: boolean;
};

const sq = (file: string, left = 280, top = 900, dw = 520): Cat => ({
  file,
  nw: 480,
  nh: 480,
  dw,
  dh: dw,
  left,
  top,
});

type SceneCfg = {
  id: string;
  caption: string;
  place: keyof typeof PLACES;
  cats: Cat[];
  hits: { at: number; id: string; volume: number }[];
};

const SCENES: SceneCfg[] = [
  {
    id: "s1",
    caption: "Dev đặt cron backup database lúc 3h sáng rồi đi ngủ",
    place: "bedroom",
    cats: [sq("memes/cat-typing-laptop-giphy-cmCEsJZHYBPels360q.gif")],
    hits: [],
  },
  {
    id: "s2",
    caption: "Không khoá lock, không timeout, nghĩ cron tự biết lo",
    place: "bedroom",
    cats: [sq("memes/cat-vibing-giphy-sTsg7kyZpBE6ecUVof.gif")],
    hits: [],
  },
  {
    id: "s3",
    caption: "3h sáng job chạy, 3h05 job cũ vẫn chưa xong",
    place: "server",
    cats: [
      {
        file: "memes/cat-panicking-giphy-cVOLDjWXc2WavRzRvq.gif",
        nw: 480,
        nh: 360,
        dw: 520,
        dh: 390,
        left: 280,
        top: 965,
      },
    ],
    hits: [{ at: 110, id: "thud", volume: 0.35 }],
  },
  {
    id: "s4",
    caption: "Sáng ra 14 tiến trình mysqldump chạy chồng lên nhau",
    place: "server",
    cats: [
      {
        file: "memes/shocked-cat-surprised-giphy-NEmydmd0cXFdj4ZH9m.gif",
        nw: 480,
        nh: 480,
        dw: 320,
        dh: 320,
        left: 210,
        top: 1000,
      },
      {
        file: "memes/shocked-cat-surprised-giphy-NEmydmd0cXFdj4ZH9m.gif",
        nw: 480,
        nh: 480,
        dw: 320,
        dh: 320,
        left: 550,
        top: 1000,
        mirror: true,
      },
    ],
    hits: [],
  },
  {
    id: "s5",
    caption: "Ổ 40GB đầy trong 20 phút, web sập, load average 38",
    place: "server",
    cats: [sq("memes/cat-crying-tears-giphy-W4RizlO6qZWQRYw9mb.gif")],
    hits: [{ at: 0, id: "thud", volume: 0.4 }],
  },
  {
    id: "s6",
    caption: "Xoá sạch backup, tắt cron, hứa lần sau sẽ đọc docs",
    place: "bedroom",
    cats: [sq("memes/facepalm-cat-giphy-JHZEBffplZMCLeajaK.gif")],
    hits: [],
  },
];

// Scene lengths in frames from timeline.json (60 fps), in order.
const LENS: Record<string, number> = {
  s1: 270,
  s2: 234,
  s3: 252,
  s4: 234,
  s5: 288,
  s6: 342,
};
const STARTS: number[] = [];
{
  let acc = 0;
  for (const cfg of SCENES) {
    STARTS.push(acc);
    acc += LENS[cfg.id];
  }
}
const TOTAL = SCENES.reduce((sum, cfg) => sum + LENS[cfg.id], 0);

// Biggest caption that still wraps into at most 3 lines across the safe width.
const CAP_W = 940;
const sizeFor = (text: string) => {
  const n = text.length;
  for (const size of [84, 78, 72, 66, 60, 54]) {
    const perLine = Math.floor(CAP_W / (0.52 * size));
    if (Math.ceil(n / perLine) <= 3) return size;
  }
  return 50;
};

const Scene: React.FC<{ cfg: SceneCfg; start: number; brand?: boolean }> = ({
  cfg,
  start,
  brand,
}) => {
  const f = useCurrentFrame();
  const g = f + start; // frame of the whole video, for the beatmap
  const energy = sectionAt(MAP, g).energy;
  // Pump only through the build and drop; the hook and the sad outro stay still.
  const pump =
    energy >= 0.6 ? 0.02 * hit(MAP.beats, g) + 0.03 * hit(MAP.downbeats, g) : 0;
  const rise = buildUp(MAP, g, 8);
  // The cat slams on the music's drop (3h sáng, the jobs fire).
  const slam = 0.1 * hit(MAP.drops, g, 12);
  const size = sizeFor(cfg.caption);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d12" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${1 + pump})`,
          filter: `contrast(${1 + rise * 0.35})`,
        }}
      >
        <Img
          src={videoAsset(SLUG, PLACES[cfg.place])}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.42)" }} />
      {cfg.cats.map((cat, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: cat.left,
            top: cat.top,
            transform: cat.mirror ? `scaleX(-1) scale(${1 + slam})` : `scale(${1 + slam})`,
          }}
        >
          <Meme
            slug={SLUG}
            file={cat.file}
            width={cat.nw}
            height={cat.nh}
            style={{ width: cat.dw, height: cat.dh }}
          />
        </div>
      ))}
      <MemeCaption
        text={cfg.caption}
        size={size}
        style={{ left: 70, right: 70, top: brand ? 380 : 300 }}
      />
      {brand && <Brand />}
      {cfg.hits.map((s) => (
        <Sfx key={s.at} id={s.id} at={s.at} volume={s.volume} />
      ))}
    </AbsoluteFill>
  );
};

const CronBackup: React.FC<VideoProps> = ({ guide }) => {
  const nodes: ReactNode[] = [];
  SCENES.forEach((cfg, i) => {
    // Add the transition's length to the scene before it, so every scene still
    // lands on its timeline.json start and the music changes on the cut.
    const len = LENS[cfg.id] + (i < SCENES.length - 1 ? D : 0);
    nodes.push(
      <TransitionSeries.Sequence key={cfg.id} name={cfg.id} durationInFrames={len}>
        <Scene cfg={cfg} start={STARTS[i]} brand={i === 0} />
        <Sfx id={i === 0 ? "thud" : "whoosh"} volume={i === 0 ? 0.5 : 0.3} />
      </TransitionSeries.Sequence>,
    );
    if (i < SCENES.length - 1) {
      nodes.push(
        <TransitionSeries.Transition
          key={`t-${i}`}
          presentation={(i % 2 === 0 ? flash("#FFFFFF") : zoomPunch()) as never}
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
  component: CronBackup,
  durationInFrames: TOTAL,
};
