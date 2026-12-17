import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  beatmap,
  Brand,
  BRAND_SPACE,
  easeOut,
  flash,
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
const BG_PHOTO = "images/bedroom-desk-pixabay-6012873.jpg";

// Exact scene starts & total from timeline.json (at 60 fps).
const TOTAL = Math.round(timeline.total * FPS); // 1422
const S1_START = Math.round(timeline.scenes.s1.start * FPS); // 0
const S2_START = Math.round(timeline.scenes.s2.start * FPS); // 270
const S3_START = Math.round(timeline.scenes.s3.start * FPS); // 540
const S4_START = Math.round(timeline.scenes.s4.start * FPS); // 792
const S5_START = Math.round(timeline.scenes.s5.start * FPS); // 1062

// Chapter cards open each timeline.json section (Hook, Build, Punchline),
// cutting to the meme scene right on a beat from beatmap.json.
const CH1_END = MAP.beats[1]; // f59 (0.975s)
const CH2_END = MAP.beats[18]; // f603 (10.054s)
const CH3_END = MAP.beats[26]; // f860 (14.327s)

// Beat-synced internal quick-shot cuts.
const S1_SHOT2 = MAP.downbeats[0]; // f123 (2.043s — phrase 0)
const S2_SHOT2 = MAP.downbeats[2]; // f379 (6.316s)
const S3_SHOT2 = MAP.beats[21]; // f699 (11.656s)
const S4_SHOT2 = MAP.beats[29]; // f956 (15.929s)
const S4_SHOT3 = MAP.downbeats[7]; // f1020 (16.997s)
const S5_DROP = MAP.phrases[1]; // f1155 (19.249s — sad violin breakdown, energy 0.293)

// Transition overlaps (8–10 frames, snappy TikTok cuts).
const T_FLASH = 8;
const T_PUNCH = 10;

const MEMES = {
  vibing: { file: "memes/cat-vibing-giphy-sTsg7kyZpBE6ecUVof.gif", w: 480, h: 480 },
  happy: { file: "memes/cat-panic-giphy-eAot8Ldr85y3peseC3.gif", w: 480, h: 468 },
  typing: { file: "memes/cat-keyboard-giphy-WUlplcMpOCEmTGBtBW.gif", w: 480, h: 328 },
  squad: { file: "memes/cat-dancing-giphy-qlJpTJwsh09rlf6oIr.gif", w: 480, h: 480 },
  huh: { file: "memes/cat-huh-giphy-tR1ZZeJXR9RUDvaFVP.gif", w: 439, h: 360 },
  staring: { file: "memes/surprised-cat-giphy-NEmydmd0cXFdj4ZH9m.gif", w: 480, h: 480 },
  crying: { file: "memes/cat-crying-giphy-Xr9TlAqw3S7VPOrftK.gif", w: 480, h: 398 },
  banana: { file: "memes/banana-cat-giphy-dYwQJXd0wr2CcpR3JR.gif", w: 480, h: 480 },
  sheep: { file: "memes/sheep-giphy-YnSebeBoymPGY26KlD.gif", w: 480, h: 418 },
} as const;

const HEADLINES = Object.fromEntries(script.scenes.map((s) => [s.id, s.headline])) as Record<
  string,
  string
>;

type Mood = "cozyNight" | "late3am" | "hypeParty" | "shockCold" | "lonelyBleak";

const MOOD_STYLES: Record<Mood, { tint: string; vignette: string; imgFilter?: string }> = {
  cozyNight: {
    tint: "rgba(10, 16, 40, 0.56)",
    vignette: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 35%, rgba(4,8,20,0.68) 100%)",
  },
  late3am: {
    tint: "rgba(7, 18, 46, 0.66)",
    vignette: "radial-gradient(ellipse at 50% 55%, rgba(36,110,180,0.12) 0%, rgba(3,7,18,0.82) 100%)",
  },
  hypeParty: {
    tint: "rgba(18, 14, 38, 0.44)",
    vignette: "radial-gradient(ellipse at 50% 50%, rgba(255,200,90,0.08) 0%, rgba(8,6,20,0.58) 100%)",
  },
  shockCold: {
    tint: "rgba(12, 18, 30, 0.62)",
    vignette: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 25%, rgba(4,6,14,0.84) 100%)",
    imgFilter: "saturate(0.45) contrast(1.12)",
  },
  lonelyBleak: {
    tint: "rgba(8, 12, 22, 0.72)",
    vignette: "radial-gradient(ellipse at 50% 56%, rgba(0,0,0,0) 20%, rgba(2,4,10,0.92) 100%)",
    imgFilter: "saturate(0.18) contrast(1.08)",
  },
};

// Same bedroom-at-night still photo behind every meme shot (only mood & framing shift).
const BedroomBackdrop: React.FC<{
  mood: Mood;
  globalFrame: number;
  baseScale?: number;
  allowPump?: boolean;
}> = ({ mood, globalFrame, baseScale = 1.03, allowPump = true }) => {
  const sec = sectionAt(MAP, globalFrame);
  const pump =
    allowPump && sec.energy > 0.65
      ? 0.022 * hit(MAP.beats, globalFrame, 10) + 0.024 * hit(MAP.downbeats, globalFrame, 12)
      : 0;
  const cfg = MOOD_STYLES[mood];

  return (
    <AbsoluteFill style={{ backgroundColor: "#080B14", overflow: "hidden" }}>
      <Img
        src={videoAsset(SLUG, BG_PHOTO)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "52% 45%",
          transform: `scale(${baseScale + pump})`,
          filter: cfg.imgFilter,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: cfg.tint }} />
      <AbsoluteFill style={{ backgroundImage: cfg.vignette }} />
    </AbsoluteFill>
  );
};

// Centered yellow meme caption at the top, strictly inside safe bounds and max 3 lines.
const TopCaption: React.FC<{ text: string; size?: number }> = ({ text, size = 64 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <MemeCaption
      text={text}
      size={size}
      style={{
        left: 96,
        right: 96,
        top: SAFE.top + 18,
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px) scale(${0.93 + p * 0.07})`,
      }}
    />
  );
};

// Minimal meme-style chapter title card: no boxes, icons or chrome, just bold MemeCaption.
const ChapterCard: React.FC<{
  part: string;
  title: string;
  opening?: boolean;
  startFrame: number;
  darkTint?: string;
}> = ({ part, title, opening = false, startFrame, darkTint = "rgba(7, 9, 16, 0.84)" }) => {
  const frame = useCurrentFrame();
  const globalFrame = startFrame + frame;
  const pPart = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const pTitle = interpolate(frame, [4, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const sec = sectionAt(MAP, globalFrame);
  const bgScale =
    1.04 +
    (sec.energy > 0.65 ? 0.02 * hit(MAP.beats, globalFrame, 10) : 0) +
    interpolate(frame, [0, 70], [0, 0.03], { extrapolateRight: "clamp" });

  // Sit cleanly below Brand lockup (SAFE.top + BRAND_SPACE = 334) and fully above
  // TikTok's right-hand button column (which begins at y = 820).
  const partTop = opening ? SAFE.top + BRAND_SPACE + 190 : 515;
  const titleTop = partTop + 82;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A12", overflow: "hidden" }}>
      <Img
        src={videoAsset(SLUG, BG_PHOTO)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "52% 45%",
          transform: `scale(${bgScale})`,
          filter: "saturate(0.35)",
        }}
      />
      <AbsoluteFill style={{ backgroundColor: darkTint }} />
      {opening && <Brand />}
      <MemeCaption
        text={part}
        size={52}
        color="#FFFFFF"
        style={{
          left: 96,
          right: 96,
          top: partTop,
          opacity: pPart,
          transform: `translateY(${(1 - pPart) * 14}px) scale(${0.94 + pPart * 0.06})`,
        }}
      />
      <MemeCaption
        text={title}
        size={86}
        color="#FFE600"
        style={{
          left: 96,
          right: 96,
          top: titleTop,
          opacity: pTitle,
          transform: `translateY(${(1 - pTitle) * 18}px) scale(${0.92 + pTitle * 0.08})`,
        }}
      />
    </AbsoluteFill>
  );
};

// Scene 1: Discord friends inviting to start a Minecraft survival server.
// Shot A (wide): vibing headphones cat (left) + happy jumping cat mirrored (right) facing each other.
// Shot B (on downbeat 0 / phrase 0): tighter hype zoom-in as both bounce on the beat.
const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const g = CH1_END + frame;
  const shot2 = g >= S1_SHOT2;
  const beatKick = hit(MAP.beats, g, 10);
  const downKick = hit(MAP.downbeats, g, 12);
  const intro = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  const stageScale = shot2 ? 1.07 : 1.0;
  const bounceY = -16 * beatKick - 10 * downKick;

  return (
    <AbsoluteFill>
      <BedroomBackdrop mood="cozyNight" globalFrame={g} baseScale={shot2 ? 1.11 : 1.03} />
      <TopCaption text={HEADLINES.s1} size={64} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${stageScale})`,
          transformOrigin: "44% 64%",
        }}
      >
        <Meme
          slug={SLUG}
          file={MEMES.vibing.file}
          width={MEMES.vibing.w}
          height={MEMES.vibing.h}
          style={{
            left: shot2 ? 84 : 68,
            bottom: SAFE.bottom + 115,
            width: 440,
            opacity: intro,
            transform: `translateY(${(1 - intro) * 36 + bounceY}px) rotate(${-2 + 4 * beatKick}deg)`,
          }}
        />
        <Meme
          slug={SLUG}
          file={MEMES.happy.file}
          width={MEMES.happy.w}
          height={MEMES.happy.h}
          style={{
            left: shot2 ? 410 : 418,
            bottom: SAFE.bottom + 40,
            width: 500,
            opacity: intro,
            transform: `scaleX(-1) translateY(${(1 - intro) * 36 + bounceY * 1.15}px) rotate(${-3 * beatKick}deg)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Staying up until 3am renting a VPS and installing mods for the group.
// Solo wide layout: giant black cat pounding a laptop at 3am, punching in tighter on downbeat 2.
const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const g = S2_START + frame;
  const shot2 = g >= S2_SHOT2;
  const beatKick = hit(MAP.beats, g, 8);
  const intro = interpolate(frame, [0, 11], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  // Rapid 3am typing rock synced to the beat.
  const rock = Math.sin(g * 0.42) * (shot2 ? 2.2 : 1.3);
  const scale = (shot2 ? 1.08 : 1.0) + 0.025 * beatKick;

  return (
    <AbsoluteFill>
      <BedroomBackdrop mood="late3am" globalFrame={g} baseScale={shot2 ? 1.12 : 1.04} />
      <TopCaption text={HEADLINES.s2} size={66} />

      <Meme
        slug={SLUG}
        file={MEMES.typing.file}
        width={MEMES.typing.w}
        height={MEMES.typing.h}
        playbackRate={1.35}
        style={{
          left: shot2 ? 124 : 112,
          bottom: SAFE.bottom + 165,
          width: 700,
          opacity: intro,
          transform: `translateY(${(1 - intro) * 28 - 10 * beatKick}px) scale(${scale}) rotate(${rock}deg)`,
          transformOrigin: "54% 55%",
        }}
      />
    </AbsoluteFill>
  );
};

// Scene 3: First two days everyone builds houses and grinds happily together.
// Shot A: the 3 dancing cats squad big in the center-left.
// Shot B (on beat 21): mirrored squad + happy jumping cat popping in on the right!
const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const g = CH2_END + frame;
  const shot2 = g >= S3_SHOT2;
  const beatKick = hit(MAP.beats, g, 10);
  const downKick = hit(MAP.downbeats, g, 12);
  const intro = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const popIn2 =
    g < S3_SHOT2
      ? 0
      : interpolate(g - S3_SHOT2, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  const bounce = -18 * beatKick - 12 * downKick;

  return (
    <AbsoluteFill>
      <BedroomBackdrop mood="hypeParty" globalFrame={g} baseScale={shot2 ? 1.1 : 1.03} />
      <TopCaption text={HEADLINES.s3} size={66} />

      <Meme
        slug={SLUG}
        file={MEMES.squad.file}
        width={MEMES.squad.w}
        height={MEMES.squad.h}
        style={{
          left: shot2 ? 64 : 92,
          bottom: SAFE.bottom + 82,
          width: shot2 ? 545 : 755,
          opacity: intro,
          transform: `scaleX(${shot2 ? -1 : 1}) translateY(${(1 - intro) * 32 + bounce}px) scale(${1 + 0.03 * downKick})`,
        }}
      />

      {shot2 && (
        <Meme
          slug={SLUG}
          file={MEMES.happy.file}
          width={MEMES.happy.w}
          height={MEMES.happy.h}
          style={{
            left: 480,
            bottom: SAFE.bottom + 42,
            width: 420,
            opacity: popIn2,
            transform: `scaleX(-1) translateY(${(1 - popIn2) * 30 + bounce * 1.2}px) scale(${0.92 + popIn2 * 0.08})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 4: Day four, the whole squad moves over to Valorant.
// Shot A (860..956): "Huh?" cat looking in disbelief.
// Shot B/C (956..1062, beat 29 & downbeat 7): hard cut to wide-eyed traumatized staring cat crashing closer!
const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const g = CH3_END + frame;
  const stage = g >= S4_SHOT3 ? 3 : g >= S4_SHOT2 ? 2 : 1;

  // One-off impact shake on entry and on each crash-zoom cut (always 0 before trigger).
  const entryShake =
    frame < 14 ? Math.sin(frame * 2.1) * (1 - frame / 14) * 12 : 0;
  const cut2Shake =
    g < S4_SHOT2 || g >= S4_SHOT2 + 12
      ? 0
      : Math.sin((g - S4_SHOT2) * 2.4) * (1 - (g - S4_SHOT2) / 12) * 12;
  const cut3Shake =
    g < S4_SHOT3 || g >= S4_SHOT3 + 12
      ? 0
      : Math.sin((g - S4_SHOT3) * 2.6) * (1 - (g - S4_SHOT3) / 12) * 14;

  const shakeX = entryShake + cut2Shake + cut3Shake;
  const bgScale = stage === 3 ? 1.2 : stage === 2 ? 1.12 : 1.04;

  const intro = interpolate(frame, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <BedroomBackdrop
        mood="shockCold"
        globalFrame={g}
        baseScale={bgScale}
        allowPump={false}
      />
      <TopCaption text={HEADLINES.s4} size={64} />

      {stage === 1 ? (
        <Meme
          slug={SLUG}
          file={MEMES.huh.file}
          width={MEMES.huh.w}
          height={MEMES.huh.h}
          style={{
            left: 112,
            bottom: SAFE.bottom + 115,
            width: 685,
            opacity: intro,
            transform: `translateX(${shakeX}px) scale(${0.94 + intro * 0.06})`,
            transformOrigin: "48% 50%",
          }}
        />
      ) : (
        <Meme
          slug={SLUG}
          file={MEMES.staring.file}
          width={MEMES.staring.w}
          height={MEMES.staring.h}
          style={{
            left: 130,
            bottom: SAFE.bottom + 75,
            width: 640,
            transform: `translateX(${shakeX}px) scale(${stage === 3 ? 1.14 : 1.0})`,
            transformOrigin: "48% 48%",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 5: Standing alone on the empty server listening to sheep baa.
// Shot A (1062..1155): iconic watery-eyed crying cat (left) + sheep facing it (right).
// Shot B (1155..1422, right on phrase 1 / low-energy sad violin breakdown):
// hard cut to Banana Cat crying fountains + goofy sheep staring quietly, slow lonely push-in, NO beat pump.
const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = S5_START + frame;
  const afterDrop = g >= S5_DROP;

  const intro = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  // Slow melancholic zoom after the sad violin hits (zero beat pump in low-energy section).
  const sadDrift =
    g < S5_DROP
      ? 0
      : interpolate(g - S5_DROP, [0, 4.45 * fps], [0, 0.045], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Brief dark impact dip right at the sad violin phrase cut (0 before S5_DROP).
  const dropDip =
    g < S5_DROP
      ? 0
      : interpolate(g - S5_DROP, [0, 3, 9], [0.55, 0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Subtle slow sad sob trembling for Banana Cat.
  const sobY = afterDrop ? Math.sin((g - S5_DROP) * 0.35) * 4 : 0;

  return (
    <AbsoluteFill>
      <BedroomBackdrop
        mood="lonelyBleak"
        globalFrame={g}
        baseScale={1.04 + sadDrift}
        allowPump={false}
      />
      <TopCaption text={HEADLINES.s5} size={64} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${1 + sadDrift})`,
          transformOrigin: "50% 64%",
        }}
      >
        {!afterDrop ? (
          <>
            <Meme
              slug={SLUG}
              file={MEMES.crying.file}
              width={MEMES.crying.w}
              height={MEMES.crying.h}
              style={{
                left: 80,
                bottom: SAFE.bottom + 125,
                width: 465,
                opacity: intro,
                transform: `translateY(${(1 - intro) * 20}px)`,
              }}
            />
            <Meme
              slug={SLUG}
              file={MEMES.sheep.file}
              width={MEMES.sheep.w}
              height={MEMES.sheep.h}
              playbackRate={0.65}
              style={{
                left: 535,
                bottom: SAFE.bottom + 108,
                width: 330,
                opacity: intro,
                transform: `translateY(${(1 - intro) * 20}px)`,
              }}
            />
          </>
        ) : (
          <>
            <Meme
              slug={SLUG}
              file={MEMES.banana.file}
              width={MEMES.banana.w}
              height={MEMES.banana.h}
              style={{
                left: 92,
                bottom: SAFE.bottom + 72,
                width: 485,
                transform: `translateY(${sobY}px)`,
              }}
            />
            <Meme
              slug={SLUG}
              file={MEMES.sheep.file}
              width={MEMES.sheep.w}
              height={MEMES.sheep.h}
              playbackRate={0.5}
              style={{
                left: 552,
                bottom: SAFE.bottom + 115,
                width: 300,
              }}
            />
          </>
        )}
      </div>

      {dropDip > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#000000",
            opacity: dropDip,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

const Main: React.FC<VideoProps> = ({ guide }) => {
  // Overlap-compensated durations so every timeline.json section and scene
  // starts on its exact frame and total equals 1422 frames.
  const dCh1 = CH1_END - S1_START + T_FLASH; // 59 + 8 = 67
  const dS1 = S2_START - CH1_END + T_PUNCH; // 211 + 10 = 221
  const dS2 = S3_START - S2_START + T_FLASH; // 270 + 8 = 278
  const dCh2 = CH2_END - S3_START + T_PUNCH; // 63 + 10 = 73
  const dS3 = S4_START - CH2_END + T_FLASH; // 189 + 8 = 197
  const dCh3 = CH3_END - S4_START + T_PUNCH; // 68 + 10 = 78
  const dS4 = S5_START - CH3_END + T_FLASH; // 202 + 8 = 210
  const dS5 = TOTAL - S5_START; // 360

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A12" }}>
      <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />

      {/* Quiet comedic SFX accents on chapter cuts, typing, and heartbreak drop */}
      <Sfx id="pop" at={CH1_END - 2} volume={0.28} />
      <Sfx id="whoosh" at={S2_START - 4} volume={0.26} />
      <Sfx id="typing" at={S2_START + 18} frames={110} volume={0.22} />
      <Sfx id="whoosh" at={S3_START - 4} volume={0.26} />
      <Sfx id="pop" at={CH2_END - 2} volume={0.3} />
      <Sfx id="thud" at={S4_START - 2} volume={0.34} />
      <Sfx id="thud" at={CH3_END - 2} volume={0.36} />
      <Sfx id="whoosh" at={S5_START - 4} volume={0.24} />
      <Sfx id="ding" at={S5_DROP} volume={0.2} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={dCh1}>
          <ChapterCard part="Phần 1" title="Mở server Minecraft" opening startFrame={S1_START} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flash("#FFFFFF")}
          timing={linearTiming({ durationInFrames: T_FLASH })}
        />

        <TransitionSeries.Sequence durationInFrames={dS1}>
          <Scene1 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={dS2}>
          <Scene2 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flash("#FFFFFF")}
          timing={linearTiming({ durationInFrames: T_FLASH })}
        />

        <TransitionSeries.Sequence durationInFrames={dCh2}>
          <ChapterCard part="Phần 2" title="Hai hôm đầu" startFrame={S3_START} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={dS3}>
          <Scene3 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flash("#000000")}
          timing={linearTiming({ durationInFrames: T_FLASH })}
        />

        <TransitionSeries.Sequence durationInFrames={dCh3}>
          <ChapterCard
            part="Phần 3"
            title="Ngày thứ tư..."
            startFrame={S4_START}
            darkTint="rgba(5, 7, 14, 0.9)"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={zoomPunch()}
          timing={linearTiming({ durationInFrames: T_PUNCH })}
        />

        <TransitionSeries.Sequence durationInFrames={dS4}>
          <Scene4 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flash("#FFFFFF")}
          timing={linearTiming({ durationInFrames: T_FLASH })}
        />

        <TransitionSeries.Sequence durationInFrames={dS5}>
          <Scene5 />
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
