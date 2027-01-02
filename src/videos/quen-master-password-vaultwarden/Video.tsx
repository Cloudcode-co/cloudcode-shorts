import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  BRAND_SPACE,
  Brand,
  FPS,
  Meme,
  MemeCaption,
  Music,
  SAFE,
  SIDE_CROP,
  Sfx,
  TikTokGuide,
  beatmap,
  flash,
  hit,
  sectionAt,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import beatmapJson from "./beatmap.json";
import script from "./script.json";
import timeline from "./timeline.json";

const SLUG = script.slug;
const MAP = beatmap(beatmapJson);
const TR = 10;
const easeOut = Easing.bezier(0.23, 1, 0.32, 1);

// One place for the whole skit: a bedroom desk with a laptop at night.
const BG = "images/bedroom-night-computer-desk-lamp-pixabay-6012873.jpg";

type SceneConfig = {
  id: string;
  // Headline split by meaning, at most 2-3 lines, same words as script.json.
  caption: string;
  size: number;
  meme: { file: string; width: number; height: number; w: number; x: number; rotate: number };
  // Section start = chapter title card beat (bigger slam in).
  chapter?: boolean;
  // Music section change lands here.
  sectionStart?: boolean;
  sfxCut?: string;
};

const SCENE_CONFIGS: Record<string, SceneConfig> = {
  s1: {
    id: "s1",
    caption: "Dev dựng Vaultwarden trên VPS\nđể bỏ hẳn mật khẩu trong Chrome",
    size: 58,
    meme: {
      file: "memes/cat-typing-laptop-giphy-hiJ9ypGI5tIKdwKoK2.gif",
      width: 480,
      height: 296,
      w: 760,
      x: 160,
      rotate: -1.5,
    },
    chapter: true,
    sfxCut: "whoosh",
  },
  s2: {
    id: "s2",
    caption: "Cài xong, import hơn 300 mật khẩu,\nbật 2FA, tự thấy mình ngầu",
    size: 56,
    meme: {
      file: "memes/cat-facepalm-giphy-NMORUpMREuyNgMGEEQ.gif",
      width: 480,
      height: 480,
      w: 660,
      x: 210,
      rotate: 2,
    },
    chapter: true,
    sectionStart: true,
    sfxCut: "pop",
  },
  s3: {
    id: "s3",
    caption: "Sáng hôm sau mở app,\nnó hỏi master password",
    size: 66,
    meme: {
      file: "memes/shocked-cat-giphy-crPtfTE2O00qrDgmm7.gif",
      width: 480,
      height: 302,
      w: 960,
      x: 60,
      rotate: -2,
    },
    sfxCut: "whoosh",
  },
  s4: {
    id: "s4",
    caption: "Não đặc. Từ khoá gợi ý...\nhình như nằm trong email công ty cũ",
    size: 56,
    meme: {
      file: "memes/cat-screaming-giphy-Xupjv4xIFnOUj1QvNM.gif",
      width: 480,
      height: 480,
      w: 700,
      x: 190,
      rotate: 0,
    },
    chapter: true,
    sectionStart: true,
    sfxCut: "thud",
  },
  s5: {
    id: "s5",
    caption: "Bot Discord, VPS, domain,\nngân hàng — tất cả nằm trong đó",
    size: 60,
    meme: {
      file: "memes/crying-cat-giphy-a6TvNMFAJqfTOAGjz4.gif",
      width: 480,
      height: 397,
      w: 640,
      x: 220,
      rotate: -1.5,
    },
    sfxCut: "whoosh",
  },
  s6: {
    id: "s6",
    caption: "May quá, vẫn còn file Excel\nmatkhau_cuoi_cung_final_v2.xlsx",
    size: 50,
    meme: {
      file: "memes/cat-facepalm-giphy-vCUjNFrZOW7kjl9fEO.gif",
      width: 360,
      height: 480,
      w: 500,
      x: 290,
      rotate: 1.5,
    },
    chapter: true,
    sectionStart: true,
    sfxCut: "ding",
  },
};

// Beatmap drop falls inside s4 (14.443 s), the moment the panic hits.
const DROP_GLOBAL = MAP.drops[0] ?? Math.round(14.443 * FPS);

const Scene: React.FC<{
  id: string;
  len: number;
  globalStart: number;
  first?: boolean;
}> = ({ id, len, globalStart, first }) => {
  const f = useCurrentFrame();
  const gf = globalStart + f;
  const cfg = SCENE_CONFIGS[id];
  const sec = sectionAt(MAP, gf);
  const hot = sec.energy > 0.65;

  // Beat pump on the background only; stronger through the drop.
  const pump = hot
    ? 0.018 * hit(MAP.beats, gf, 9) + 0.04 * hit(MAP.downbeats, gf, 12)
    : 0.022 * hit(MAP.downbeats, gf, 10);

  // Slow camera drift, a bit tighter on the drop.
  const drift = interpolate(f, [0, len], [1.03, hot ? 1.12 : 1.07]);

  // One-off flash + slam on the beatmap drop inside s4.
  const dropLocal = DROP_GLOBAL - globalStart;
  const dropActive = dropLocal >= 0 && dropLocal < len;
  const dropFlash = dropActive && f >= dropLocal ? interpolate(f - dropLocal, [0, 12], [0.75, 0], { extrapolateRight: "clamp" }) : 0;
  const dropPunch = dropActive ? 0.1 * hit([dropLocal], f, 16) : 0;

  // Caption slams in on every cut; chapter starts land harder.
  const capSlams = f < 14 ? interpolate(f, [0, 10], [cfg.chapter ? 1.3 : 1.14, 1], { extrapolateRight: "clamp", easing: easeOut }) : 1;

  // Meme bounces on the beat and pops in from a little too big.
  const memeIn =
    f < 14
      ? interpolate(f, [0, 12], [1.22, 1], { extrapolateRight: "clamp", easing: easeOut })
      : 1;
  const memeBounce = hot ? 0.05 * hit(MAP.beats, gf, 10) + 0.04 * hit(MAP.downbeats, gf, 12) : 0.04 * hit(MAP.downbeats, gf, 10);
  const shake = dropActive ? 8 * hit([dropLocal], f, 14) : 0;

  // Small idle sway keeps the animal alive between beats.
  const sway = 1.4 * Math.sin((f / 60) * Math.PI * 2 * 1.1);
  const bob = 8 * Math.sin((f / 60) * Math.PI * 2 * 1.1);

  const bottomAnchor = 1920 - SAFE.bottom - 80;
  const capW = 1080 - (SIDE_CROP + 20) * 2;
  const capLeft = (1080 - capW) / 2;
  const capTop = first ? SAFE.top + BRAND_SPACE + 20 : SAFE.top + 20;

  const { meme } = cfg;
  const memeH = Math.round((meme.w * meme.height) / meme.width);
  const memeX = Math.max(SAFE.left - 30, Math.min(1080 - SAFE.right - meme.w + 30, meme.x));
  const memeTop = bottomAnchor - memeH;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070f", overflow: "hidden" }}>
      {/* The bedroom-at-night still: the only backdrop, never cut mid-place */}
      <AbsoluteFill style={{ transform: `scale(${drift + pump + dropPunch})`, transformOrigin: "50% 42%" }}>
        <Img
          src={staticFile(`videos/${SLUG}/${BG}`)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.5) saturate(0.72) contrast(1.06) hue-rotate(-8deg)",
          }}
        />
        {/* Night grade: cool dark blue, lamp glow kept in the middle */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(4,8,26,0.72) 0%, rgba(8,14,38,0.34) 38%, rgba(6,10,28,0.42) 68%, rgba(2,4,14,0.78) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Meme animal acting out the line in the lower half */}
      <Meme
        slug={SLUG}
        file={meme.file}
        width={meme.width}
        height={meme.height}
        style={{
          left: memeX + shake,
          top: memeTop,
          width: meme.w,
          transform: `rotate(${meme.rotate + sway}deg) scale(${memeIn * (1 + memeBounce)})`,
          transformOrigin: "50% 100%",
          translate: `0px ${bob}px`,
        }}
      />

      {/* Big yellow caption with black outline at the top */}
      <MemeCaption
        text={cfg.caption}
        size={cfg.size}
        color="#FFE600"
        outline="#000000"
        style={{
          left: capLeft,
          width: capW,
          top: capTop,
          whiteSpace: "pre-line",
          lineHeight: 1.28,
          scale: capSlams * (1 + dropPunch * 0.8),
          transformOrigin: "50% 20%",
        }}
      />

      {/* Opening shot carries the kit Brand lockup */}
      {first && <Brand />}

      {/* White flash on the music drop */}
      {dropFlash > 0 && <AbsoluteFill style={{ backgroundColor: "#ffffff", opacity: dropFlash }} />}

      {cfg.sfxCut && <Sfx id={cfg.sfxCut} volume={0.26} />}
      {dropActive && (
        <>
          <Sfx id="thud" at={Math.round(dropLocal)} volume={0.3} />
          <Sfx id="pixel" at={Math.round(dropLocal) + 2} volume={0.16} />
        </>
      )}
    </AbsoluteFill>
  );
};

const IDS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;
const LENS = IDS.map((id) => Math.round(timeline.scenes[id].length * FPS));
const TOTAL = LENS.reduce((a, b) => a + b, 0);

const STARTS: number[] = [];
let acc = 0;
for (const len of LENS) {
  STARTS.push(acc);
  acc += len;
}

// flash on section starts (Build, Drop, Punchline), zoomPunch between quick shots
const TRANSITION_KIND: Record<string, "flash" | "zoom"> = {
  s1: "flash", // into Build
  s2: "zoom", // s2 -> s3
  s3: "flash", // into Drop
  s4: "zoom", // s4 -> s5
  s5: "zoom", // into Punchline
};

const QuenMasterPasswordVaultwarden: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <TransitionSeries>
      {IDS.flatMap((id, i) => {
        const isLast = i === IDS.length - 1;
        const duration = LENS[i] + (isLast ? 0 : TR);
        const items = [
          <TransitionSeries.Sequence key={id} name={id} durationInFrames={duration}>
            <Scene id={id} len={duration} globalStart={STARTS[i]} first={i === 0} />
          </TransitionSeries.Sequence>,
        ];
        if (!isLast) {
          const timing = linearTiming({ durationInFrames: TR });
          items.push(
            TRANSITION_KIND[id] === "flash" ? (
              <TransitionSeries.Transition key={`tr-${id}`} presentation={flash("#ffffff")} timing={timing} />
            ) : (
              <TransitionSeries.Transition key={`tr-${id}`} presentation={zoomPunch()} timing={timing} />
            ),
          );
        }
        return items;
      })}
    </TransitionSeries>

    {/* Silent meme skit: music up loud, no voiceover */}
    <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />

    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: QuenMasterPasswordVaultwarden,
  durationInFrames: TOTAL,
};
