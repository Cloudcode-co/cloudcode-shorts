import { linearTiming, TransitionSeries } from "@remotion/transitions";
import type { CSSProperties } from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import {
  beatmap,
  Brand,
  BRAND_SPACE,
  easeOut,
  FPS,
  hit,
  Meme,
  MemeCaption,
  Music,
  SAFE,
  sectionAt,
  Sfx,
  TikTokGuide,
  videoAsset,
  type VideoDef,
  type VideoProps,
  zoomPunch,
} from "../../kit";
import beatData from "./beatmap.json";
import script from "./script.json";
import timeline from "./timeline.json";

const SLUG = script.slug;
const MAP = beatmap(beatData);
const BG_PHOTO = "images/cozy-desk-room-night-lamp-pixabay-6544382.jpg";

// Timeline grid (seconds -> frames at 60fps). Every scene starts on its
// timeline.json start; the music's sections open with a chapter card.
const TOTAL = Math.round(timeline.total * FPS); // 1650
const S1 = 0;
const S2 = Math.round(timeline.scenes.s2.start * FPS); // 270
const S3 = Math.round(timeline.scenes.s3.start * FPS); // 510
const S4 = Math.round(timeline.scenes.s4.start * FPS); // 780
const S5 = Math.round(timeline.scenes.s5.start * FPS); // 1050
const S6 = Math.round(timeline.scenes.s6.start * FPS); // 1290

// Chapter card ends, snapped to beats inside each section's opening scene.
const CH1_END = MAP.beats[2]; // f49 (0.815s)
const CH2_END = MAP.beats[14]; // f319 (5.317s)
const CH3_END = MAP.downbeats[9]; // f836 (13.932s)
const CH4_END = MAP.beats[59]; // f1332 (22.198s)

// Caption swaps and quick shots land on beats / downbeats from beatmap.json.
const S1_SWAP = MAP.beats[6]; // f139 (2.322s)
const S2_SWAP = MAP.downbeats[4]; // f386 (6.432s)
const S3_SWAP = MAP.downbeats[6]; // f566 (9.427s)
const S3_CUT2 = MAP.downbeats[7]; // f656 (10.937s)
const S4_SWAP = MAP.downbeats[10]; // f926 (15.441s)
const S5_DROP = MAP.drops[0]; // f1106 (18.437s, first drop)
const S5_CUT2 = MAP.downbeats[13]; // f1197 (19.946s)
const S6_SWAP = MAP.beats[63]; // f1421 (23.684s)

// Transition overlaps (8–10 frames, snappy TikTok cuts).
const T_PUNCH = 10;

const MEMES = {
  catWorking: {
    file: "memes/cat-typing-giphy-cmCEsJZHYBPels360q.gif",
    w: 480,
    h: 480,
  },
  blackCatTyping: {
    file: "memes/cat-typing-laptop-giphy-WUlplcMpOCEmTGBtBW.gif",
    w: 480,
    h: 328,
  },
  panic: {
    file: "memes/cat-panic-giphy-6uz28iLsZgyWu95ydQ.gif",
    w: 480,
    h: 480,
  },
  shocked: {
    file: "memes/shocked-cat-giphy-crPtfTE2O00qrDgmm7.gif",
    w: 480,
    h: 302,
  },
  crying: {
    file: "memes/cat-crying-meme-giphy-a6TvNMFAJqfTOAGjz4.gif",
    w: 480,
    h: 397,
  },
  facepalm: {
    file: "memes/facepalm-cat-giphy-gdMVgHHHJ29POk86mP.gif",
    w: 368,
    h: 480,
  },
} as const;

type MemeCfg = { file: string; w: number; h: number };

// The one still photo (cozy bedroom desk at night) behind every shot. Only the
// framing, dim and a light beat pump change; the place never changes.
const Backdrop: React.FC<{ globalFrame: number; scale?: number; dim?: number }> = ({
  globalFrame,
  scale = 1.04,
  dim = 0.48,
}) => {
  const sec = sectionAt(MAP, globalFrame);
  const pump =
    (sec.energy > 0.65 ? 0.03 * hit(MAP.beats, globalFrame, 10) : 0) +
    0.012 * hit(MAP.downbeats, globalFrame, 12);
  return (
    <AbsoluteFill style={{ backgroundColor: "#07090F", overflow: "hidden" }}>
      <Img
        src={videoAsset(SLUG, BG_PHOTO)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 44%",
          transform: `scale(${scale + pump})`,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: `rgba(6, 9, 18, ${dim})` }} />
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 30%, rgba(3,5,12,0.72) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Big yellow outlined caption at the top, centred, max 3 lines. A quick pop,
// never a slow fade.
const TopCaption: React.FC<{ text: string; size: number; style?: CSSProperties }> = ({
  text,
  size,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <MemeCaption
      text={text}
      size={size}
      style={{
        left: 88,
        right: 88,
        top: SAFE.top + 18,
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px) scale(${0.94 + p * 0.06})`,
        ...style,
      }}
    />
  );
};

// Chapter title card: no boxes or icons, just outlined caption text over the
// same darkened night room.
const ChapterCard: React.FC<{
  part: string;
  title: string;
  opening?: boolean;
  startFrame: number;
}> = ({ part, title, opening = false, startFrame }) => {
  const frame = useCurrentFrame();
  const pPart = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const pTitle = interpolate(frame, [1, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const partTop = opening ? SAFE.top + BRAND_SPACE + 180 : 540;
  const titleTop = partTop + 86;

  return (
    <AbsoluteFill>
      <Backdrop globalFrame={startFrame + frame} scale={1.06} dim={0.66} />
      {opening && <Brand />}
      <MemeCaption
        text={part}
        size={52}
        color="#FFFFFF"
        style={{
          left: 88,
          right: 88,
          top: partTop,
          opacity: pPart,
          transform: `translateY(${(1 - pPart) * 12}px) scale(${0.94 + pPart * 0.06})`,
        }}
      />
      <MemeCaption
        text={title}
        size={86}
        style={{
          left: 88,
          right: 88,
          top: titleTop,
          opacity: pTitle,
          transform: `translateY(${(1 - pTitle) * 16}px) scale(${0.92 + pTitle * 0.08})`,
        }}
      />
    </AbsoluteFill>
  );
};

// One meme skit shot: photo background, caption at top, cat sticker acting
// out the line in the lower half.
const SkitShot: React.FC<{
  startFrame: number;
  caption: string;
  captionSize: number;
  meme: MemeCfg;
  bgScale?: number;
  dim?: number;
  memeStyle: CSSProperties;
  memeScaleFrom?: number;
  bob?: boolean;
  playbackRate?: number;
  outroFlash?: boolean;
}> = ({
  startFrame,
  caption,
  captionSize,
  meme,
  bgScale = 1.04,
  dim = 0.48,
  memeStyle,
  memeScaleFrom = 0.92,
  bob = true,
  playbackRate = 1,
  outroFlash = false,
}) => {
  const frame = useCurrentFrame();
  const g = startFrame + frame;
  const intro = interpolate(frame, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const beatKick = hit(MAP.beats, g, 9);
  const downKick = hit(MAP.downbeats, g, 12);
  const sec = sectionAt(MAP, g);
  const energy = sec.energy;
  const bounce = bob ? (energy > 0.65 ? -18 : -7) * beatKick - 8 * downKick : 0;
  // Quick white pop on the drop frame (only for this shot's opening frames).
  const flashOut = outroFlash
    ? interpolate(frame, [0, 5], [0.85, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill>
      <Backdrop globalFrame={g} scale={bgScale} dim={dim} />
      <TopCaption text={caption} size={captionSize} />
      <Meme
        slug={SLUG}
        file={meme.file}
        width={meme.w}
        height={meme.h}
        playbackRate={playbackRate}
        style={{
          ...memeStyle,
          opacity: intro,
          transform:
            `${memeStyle.transform ? `${memeStyle.transform} ` : ""}` +
            `translateY(${(1 - intro) * 34 + bounce}px) scale(${memeScaleFrom + intro * (1 - memeScaleFrom)})`,
          transformOrigin: "50% 70%",
        }}
      />
      {flashOut > 0 && (
        <AbsoluteFill
          style={{ backgroundColor: "#FFFFFF", opacity: flashOut, pointerEvents: "none" }}
        />
      )}
    </AbsoluteFill>
  );
};

const Main: React.FC<VideoProps> = ({ guide }) => {
  // Overlap-compensated segment durations: every cut still lands on its exact
  // timeline/beat frame and the total stays 1650 frames.
  const len = (start: number, end: number, t = 0) => end - start + t;

  return (
    <AbsoluteFill style={{ backgroundColor: "#07090F" }}>
      <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />

      {/* Quiet comedic SFX on chapter beats, typing and the drop */}
      <Sfx id="pop" at={CH1_END - 22} volume={0.22} />
      <Sfx id="whoosh" at={S2 - 4} volume={0.24} />
      <Sfx id="typing" at={S1_SWAP} frames={90} volume={0.16} />
      <Sfx id="pop" at={S3_SWAP - 4} volume={0.24} />
      <Sfx id="whoosh" at={S3_CUT2 - 4} volume={0.22} />
      <Sfx id="whoosh" at={S4 - 4} volume={0.24} />
      <Sfx id="pop" at={S4_SWAP - 4} volume={0.26} />
      <Sfx id="thud" at={S5_DROP} volume={0.4} />
      <Sfx id="whoosh" at={S5_CUT2 - 4} volume={0.22} />
      <Sfx id="pop" at={S6 - 4} volume={0.24} />
      <Sfx id="ding" at={S6_SWAP - 2} volume={0.2} />

      <TransitionSeries>
        {/* ===== Hook: s1 ===== */}
        <TransitionSeries.Sequence durationInFrames={len(S1, CH1_END, T_PUNCH)}>
          <ChapterCard part="Phần 1" title="Nửa đêm viết script" opening startFrame={S1} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(CH1_END, S1_SWAP, T_PUNCH)}>
          <SkitShot
            startFrame={CH1_END}
            caption="Dev homelab 2h sáng viết script rsync"
            captionSize={78}
            meme={MEMES.catWorking}
            memeStyle={{ left: 150, bottom: SAFE.bottom + 150, width: 700 }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S1_SWAP, S2, T_PUNCH)}>
          <SkitShot
            startFrame={S1_SWAP}
            caption="backup 4TB phim với ảnh gia đình"
            captionSize={78}
            meme={MEMES.catWorking}
            bgScale={1.09}
            memeStyle={{ left: 110, bottom: SAFE.bottom + 110, width: 760 }}
            playbackRate={1.2}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        {/* ===== Build: s2 ===== */}
        <TransitionSeries.Sequence durationInFrames={len(S2, CH2_END, T_PUNCH)}>
          <ChapterCard part="Phần 2" title="Đảo nguồn với đích" startFrame={S2} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(CH2_END, S2_SWAP, T_PUNCH)}>
          <SkitShot
            startFrame={CH2_END}
            caption="Đảo nguồn với đích,"
            captionSize={90}
            meme={MEMES.blackCatTyping}
            memeStyle={{ left: 110, bottom: SAFE.bottom + 230, width: 780 }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S2_SWAP, S3, T_PUNCH)}>
          <SkitShot
            startFrame={S2_SWAP}
            caption={"vẫn thêm \u2011\u2011delete cho chắc"}
            captionSize={78}
            meme={MEMES.blackCatTyping}
            bgScale={1.1}
            memeStyle={{ left: 80, bottom: SAFE.bottom + 150, width: 860 }}
            playbackRate={1.3}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        {/* ===== Build cont.: s3 ===== */}
        <TransitionSeries.Sequence durationInFrames={len(S3, S3_SWAP, T_PUNCH)}>
          <SkitShot
            startFrame={S3}
            caption="Enter một cái,"
            captionSize={90}
            meme={MEMES.panic}
            memeStyle={{ left: 150, bottom: SAFE.bottom + 170, width: 720 }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S3_SWAP, S3_CUT2, T_PUNCH)}>
          <SkitShot
            startFrame={S3_SWAP}
            caption="màn hình chạy 12 tiếng không báo lỗi"
            captionSize={78}
            meme={MEMES.panic}
            bgScale={1.1}
            memeStyle={{ left: 110, bottom: SAFE.bottom + 140, width: 800 }}
            playbackRate={1.2}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S3_CUT2, S4, T_PUNCH)}>
          <SkitShot
            startFrame={S3_CUT2}
            caption="màn hình chạy 12 tiếng không báo lỗi"
            captionSize={78}
            meme={MEMES.panic}
            bgScale={1.16}
            memeStyle={{ left: 70, bottom: SAFE.bottom + 110, width: 880 }}
            playbackRate={1.45}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        {/* ===== Reveal: s4 ===== */}
        <TransitionSeries.Sequence durationInFrames={len(S4, CH3_END, T_PUNCH)}>
          <ChapterCard part="Phần 3" title="Sáng ra mở NAS" startFrame={S4} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(CH3_END, S4_SWAP, T_PUNCH)}>
          <SkitShot
            startFrame={CH3_END}
            caption="Sáng ra mở NAS: 4TB còn đúng 0 byte,"
            captionSize={74}
            meme={MEMES.shocked}
            bgScale={1.08}
            dim={0.56}
            memeStyle={{ left: -260, bottom: SAFE.bottom + 20, width: 1500 }}
            bob={false}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S4_SWAP, S5, T_PUNCH)}>
          <SkitShot
            startFrame={S4_SWAP}
            caption="ảnh cưới cũng đi"
            captionSize={96}
            meme={MEMES.shocked}
            bgScale={1.16}
            dim={0.6}
            memeStyle={{ left: -340, bottom: SAFE.bottom - 60, width: 1750 }}
            bob={false}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        {/* ===== Reveal cont.: s5 ===== */}
        <TransitionSeries.Sequence durationInFrames={len(S5, S5_DROP, T_PUNCH)}>
          <SkitShot
            startFrame={S5}
            caption="Tra Google mới biết"
            captionSize={82}
            meme={MEMES.crying}
            bgScale={1.06}
            dim={0.56}
            memeStyle={{ left: 170, bottom: SAFE.bottom + 160, width: 700 }}
            bob={false}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S5_DROP, S5_CUT2, T_PUNCH)}>
          <SkitShot
            startFrame={S5_DROP}
            caption={"rsync \u2011\u2011delete làm đúng chức năng"}
            captionSize={78}
            meme={MEMES.crying}
            bgScale={1.12}
            dim={0.58}
            memeStyle={{ left: 110, bottom: SAFE.bottom + 150, width: 800 }}
            bob={false}
            outroFlash
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S5_CUT2, S6, T_PUNCH)}>
          <SkitShot
            startFrame={S5_CUT2}
            caption={"rsync \u2011\u2011delete làm đúng chức năng"}
            captionSize={78}
            meme={MEMES.crying}
            bgScale={1.2}
            dim={0.62}
            memeStyle={{ left: 60, bottom: SAFE.bottom + 100, width: 900 }}
            bob={false}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        {/* ===== Punchline: s6 ===== */}
        <TransitionSeries.Sequence durationInFrames={len(S6, CH4_END, T_PUNCH)}>
          <ChapterCard part="Phần 4" title="Bài học: --dry-run" startFrame={S6} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(CH4_END, S6_SWAP, T_PUNCH)}>
          <SkitShot
            startFrame={CH4_END}
            caption="Bài học: luôn --dry-run,"
            captionSize={80}
            meme={MEMES.facepalm}
            bgScale={1.06}
            dim={0.52}
            memeStyle={{ left: 210, bottom: SAFE.bottom + 100, width: 660 }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={len(S6_SWAP, TOTAL)}>
          <SkitShot
            startFrame={S6_SWAP}
            caption="còn cron 3h sáng vẫn chạy đều"
            captionSize={80}
            meme={MEMES.facepalm}
            bgScale={1.12}
            dim={0.54}
            memeStyle={{ left: 190, bottom: SAFE.bottom + 60, width: 700 }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {guide && <TikTokGuide />}
    </AbsoluteFill>
  );
};

export const video: VideoDef = {
  id: SLUG,
  component: Main,
  durationInFrames: TOTAL,
};
