import { linearTiming, TransitionSeries } from "@remotion/transitions";
import type { CSSProperties } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BRAND_SPACE,
  Brand,
  FPS,
  Meme,
  MemeCaption,
  Music,
  SAFE,
  Sfx,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
  beatPhase,
  beatmap,
  buildUp,
  flash,
  hit,
  zoomPunch,
} from "../../kit";
import beats from "./beatmap.json";
import script from "./script.json";
import timeline from "./timeline.json";

const SLUG = script.slug;
const MAP = beatmap(beats);

// Single still place photo ("bedroom at night computer" — glowing code laptop &
// backlit keyboard at 2am), kept consistent across all scenes since every line
// happens at the same computer desk.
const PLACE_BG = "images/programming-code-monitor-pixabay-1568556.jpg";

// Verified animated cat meme stickers from facts.json (transparent GIFs).
const CATS = {
  dancingTrio: {
    file: "memes/cat-dancing-giphy-qlJpTJwsh09rlf6oIr.gif",
    width: 480,
    height: 480,
  },
  happyJump: {
    file: "memes/cat-panic-giphy-eAot8Ldr85y3peseC3.gif",
    width: 480,
    height: 468,
  },
  typingDesk: {
    file: "memes/typing-cat-meme-giphy-8vqF2nBJc24Merhx2R.gif",
    width: 480,
    height: 480,
  },
  typingLaptop: {
    file: "memes/cat-keyboard-giphy-WUlplcMpOCEmTGBtBW.gif",
    width: 480,
    height: 328,
  },
  vibing: {
    file: "memes/cat-vibing-giphy-sTsg7kyZpBE6ecUVof.gif",
    width: 480,
    height: 480,
  },
  huh: {
    file: "memes/cat-huh-giphy-tR1ZZeJXR9RUDvaFVP.gif",
    width: 439,
    height: 360,
  },
  shocked: {
    file: "memes/cat-shocked-giphy-PwiA9yeNye5PPstRdZ.gif",
    width: 480,
    height: 480,
  },
  screaming: {
    file: "memes/screaming-cat-giphy-cVOLDjWXc2WavRzRvq.gif",
    width: 480,
    height: 360,
  },
  angry: {
    file: "memes/angry-cat-giphy-gkX87QFGA3T1AgjQRb.gif",
    width: 480,
    height: 302,
  },
  bananaCry: {
    file: "memes/banana-cat-crying-giphy-dYwQJXd0wr2CcpR3JR.gif",
    width: 480,
    height: 480,
  },
  crying: {
    file: "memes/cat-crying-giphy-Xr9TlAqw3S7VPOrftK.gif",
    width: 480,
    height: 398,
  },
} as const;

type CatKey = keyof typeof CATS;
type Mood = "cozy" | "focus" | "build" | "alarm" | "chaos" | "sad";
type Motion = "dance" | "type" | "huh" | "shock" | "panic" | "cry" | "glare";

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

// Exact timeline.json frame lengths & transition overlap math:
// Each transition overlaps 10 frames, so we add 10 frames to the preceding scene
// so every scene still begins on its exact timeline.json `start` frame.
const TRANS = 10;
const S1_START = Math.round(timeline.scenes.s1.start * FPS); // 0
const S1_LEN = Math.round(timeline.scenes.s1.length * FPS); // 288
const S2_START = Math.round(timeline.scenes.s2.start * FPS); // 288
const S2_LEN = Math.round(timeline.scenes.s2.length * FPS); // 270
const S3_START = Math.round(timeline.scenes.s3.start * FPS); // 558
const S3_LEN = Math.round(timeline.scenes.s3.length * FPS); // 270
const S4_START = Math.round(timeline.scenes.s4.start * FPS); // 828
const S4_LEN = Math.round(timeline.scenes.s4.length * FPS); // 288
const S5_START = Math.round(timeline.scenes.s5.start * FPS); // 1116
const S5_LEN = Math.round(timeline.scenes.s5.length * FPS); // 378
const TOTAL = S1_LEN + S2_LEN + S3_LEN + S4_LEN + S5_LEN; // 1494

const HEADLINE = {
  s1: script.scenes[0].headline,
  s2: script.scenes[1].headline,
  s3: script.scenes[2].headline,
  s4: script.scenes[3].headline,
  s5: script.scenes[4].headline,
};

// Full-bleed place background with per-shot camera crop/zoom, mood grading,
// and beat-synced pump in high-energy sections (never pumps during breakdowns).
const Backdrop: React.FC<{
  globalOffset: number;
  duration: number;
  mood: Mood;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  pumpStrength?: number;
  shake?: number;
}> = ({
  globalOffset,
  duration,
  mood,
  zoomFrom = 1.04,
  zoomTo = 1.1,
  panX = 0,
  panY = 0,
  pumpStrength = 0,
  shake = 0,
}) => {
  const local = useCurrentFrame();
  const g = globalOffset + local;

  const drift = interpolate(local, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beatKick =
    pumpStrength > 0
      ? pumpStrength * (0.55 * hit(MAP.beats, g, 10) + 0.75 * hit(MAP.downbeats, g, 12))
      : 0;
  const rise = mood === "build" ? buildUp(MAP, g, 4) : 0;
  const shakeX = shake > 0 ? Math.sin(g * 2.7) * shake * (0.4 + hit(MAP.beats, g, 14)) : 0;
  const shakeY = shake > 0 ? Math.cos(g * 3.1) * shake * 0.7 * (0.4 + hit(MAP.beats, g, 14)) : 0;

  let filter = "brightness(0.56) contrast(1.12) saturate(0.95)";
  let tint = "rgba(10, 14, 28, 0.24)";

  if (mood === "focus") {
    filter = "brightness(0.52) contrast(1.15) saturate(0.9)";
    tint = "rgba(8, 22, 46, 0.28)";
  } else if (mood === "build") {
    const contrast = (1.15 + rise * 0.28).toFixed(2);
    const bright = (0.52 - rise * 0.12).toFixed(2);
    filter = `brightness(${bright}) contrast(${contrast}) saturate(0.85)`;
    tint = `rgba(155, 18, 18, ${(0.12 + rise * 0.22).toFixed(2)})`;
  } else if (mood === "alarm") {
    const pulse = hit(MAP.beats, g, 12);
    filter = `brightness(${(0.52 + pulse * 0.1).toFixed(2)}) contrast(1.24) saturate(1.05)`;
    tint = `rgba(195, 18, 18, ${(0.28 + pulse * 0.2).toFixed(2)})`;
  } else if (mood === "chaos") {
    const pulse = hit(MAP.beats, g, 10);
    const db = hit(MAP.downbeats, g, 12);
    filter = `brightness(${(0.55 + pulse * 0.14).toFixed(2)}) contrast(${(1.26 + db * 0.15).toFixed(2)}) saturate(1.15)`;
    tint = `rgba(215, 22, 18, ${(0.3 + pulse * 0.22).toFixed(2)})`;
  } else if (mood === "sad") {
    filter = "brightness(0.48) contrast(1.08) saturate(0.18)";
    tint = "rgba(14, 34, 72, 0.42)";
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#07090F", overflow: "hidden" }}>
      <Img
        src={staticFile(`videos/${SLUG}/${PLACE_BG}`)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${panX + shakeX}px, ${panY + shakeY}px) scale(${drift + beatKick + rise * 0.06})`,
          filter,
        }}
      />
      {/* Atmospheric mood tint + dark top/bottom scrim so Brand, MemeCaption & cats pop */}
      <AbsoluteFill style={{ backgroundColor: tint }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,6,12,0.78) 0%, rgba(4,6,12,0.52) 34%, rgba(4,6,12,0.22) 60%, rgba(4,6,12,0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Big outlined yellow meme caption at the top, snappy ease-out entrance (never scale(0)).
const CaptionBar: React.FC<{
  text: string;
  top: number;
  size?: number;
}> = ({ text, top, size = 80 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <MemeCaption
      text={text}
      size={size}
      style={{
        top,
        left: 72,
        right: 72,
        zIndex: 8,
        opacity: 0.25 + p * 0.75,
        transform: `translateY(${(1 - p) * -16}px) scale(${0.93 + p * 0.07})`,
      }}
    />
  );
};

// Animated meme animal in the lower half, instant presence on hard cuts
// (opacity 1 on frame 0 when delay === 0 so no cut frame ever renders blank),
// mirroring when facing another cat, and emotion-tuned beat motion.
const CatActor: React.FC<{
  cat: CatKey;
  globalOffset: number;
  width: number;
  left: number;
  bottom: number;
  flip?: boolean;
  baseRotate?: number;
  motion?: Motion;
  playbackRate?: number;
  delay?: number;
  zIndex?: number;
  slowZoom?: number;
  duration?: number;
}> = ({
  cat,
  globalOffset,
  width,
  left,
  bottom,
  flip = false,
  baseRotate = 0,
  motion = "dance",
  playbackRate = 1,
  delay = 0,
  zIndex = 4,
  slowZoom = 0,
  duration = 90,
}) => {
  const local = useCurrentFrame();
  const g = globalOffset + local;
  const f = Math.max(0, local - delay);

  const pop =
    local < delay
      ? 0
      : interpolate(f, [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        });

  const opacity = delay === 0 ? 1 : pop;

  let tx = 0;
  let ty = (1 - pop) * 18;
  let rot = baseRotate;
  let sc = 0.91 + pop * 0.09;

  if (slowZoom !== 0) {
    sc *= interpolate(local, [0, duration], [1, 1 + slowZoom], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  if (motion === "dance") {
    const phase = beatPhase(MAP, g);
    const bounce = Math.sin(phase * Math.PI);
    ty -= bounce * 22;
    rot += Math.sin(g * 0.14) * 3.5;
    sc *= 1 + 0.03 * hit(MAP.beats, g, 8);
  } else if (motion === "type") {
    tx = Math.sin(g * 1.9) * 4;
    ty += Math.abs(Math.sin(g * 1.4)) * 5;
    rot += Math.sin(g * 0.9) * 1.5;
  } else if (motion === "huh") {
    rot += Math.sin(g * 0.08) * 2;
  } else if (motion === "shock") {
    const k = hit(MAP.beats, g, 12);
    const entryShake = local < 14 ? (1 - local / 14) * 16 : 0;
    tx = Math.sin(g * 2.8) * (entryShake + k * 9);
    ty += Math.cos(g * 3.2) * (entryShake * 0.6 + k * 6);
    sc *= 1 + 0.06 * k;
  } else if (motion === "panic") {
    const k = hit(MAP.beats, g, 10);
    tx = Math.sin(g * 3.3) * (10 + k * 14);
    ty += Math.cos(g * 3.9) * (7 + k * 10);
    rot += Math.sin(g * 2.5) * 4.5;
    sc *= 1 + 0.06 * k;
  } else if (motion === "cry") {
    tx = Math.sin(g * 1.1) * 3;
    ty += Math.sin(g * 0.5) * 4;
  } else if (motion === "glare") {
    ty += Math.sin(g * 0.08) * 3;
  }

  const asset = CATS[cat];
  const style: CSSProperties = {
    left,
    bottom,
    width,
    zIndex,
    opacity,
    transformOrigin: "center bottom",
    transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scaleX(${flip ? -sc : sc}) scaleY(${sc})`,
  };

  return (
    <Meme
      slug={SLUG}
      file={asset.file}
      width={asset.width}
      height={asset.height}
      playbackRate={playbackRate}
      style={style}
    />
  );
};

// One-off impact flash (always 0 before `at`, never clamped before start).
const ImpactFlash: React.FC<{ at: number; color?: string; peak?: number; dur?: number }> = ({
  at,
  color = "#FFFFFF",
  peak = 0.65,
  dur = 10,
}) => {
  const frame = useCurrentFrame();
  const opacity =
    frame < at
      ? 0
      : interpolate(frame - at, [0, 2, dur], [peak, peak * 0.75, 0], {
          extrapolateRight: "clamp",
        });

  if (opacity <= 0.005) return null;
  return (
    <AbsoluteFill
      style={{ backgroundColor: color, opacity, zIndex: 12, pointerEvents: "none" }}
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 1 (0.0s–4.8s, frames 0..288, padded to 298)
// "2h sáng deploy xong bot Discord lên VPS cho hội bạn."
// Cuts on beats 85, 166 (downbeat), 247 — every shot ≤ 1.42s.
// ─────────────────────────────────────────────────────────────────────────────
const Scene1: React.FC = () => (
  <AbsoluteFill>
    {/* Shot 1A (0..85, 1.42s): Giant Happy Happy cat celebrating 2am deploy */}
    <Sequence from={0} durationInFrames={85}>
      <Backdrop globalOffset={S1_START} duration={85} mood="cozy" zoomFrom={1.04} zoomTo={1.09} />
      <CatActor
        cat="happyJump"
        globalOffset={S1_START}
        width={840}
        left={50}
        bottom={515}
        motion="dance"
        playbackRate={1.15}
      />
    </Sequence>

    {/* Shot 1B (85..166, 1.35s): The 3 dancing cats — "cho hội bạn" */}
    <Sequence from={85} durationInFrames={81}>
      <Backdrop
        globalOffset={S1_START + 85}
        duration={81}
        mood="cozy"
        zoomFrom={1.1}
        zoomTo={1.15}
        panX={-14}
      />
      <CatActor
        cat="dancingTrio"
        globalOffset={S1_START + 85}
        width={860}
        left={45}
        bottom={485}
        motion="dance"
        playbackRate={1.2}
      />
    </Sequence>

    {/* Shot 1C (166..247, 1.35s, downbeat 166): Dancing trio + vibing headphone cat facing each other */}
    <Sequence from={166} durationInFrames={81}>
      <Backdrop
        globalOffset={S1_START + 166}
        duration={81}
        mood="cozy"
        zoomFrom={1.06}
        zoomTo={1.12}
        panX={12}
      />
      <CatActor
        cat="dancingTrio"
        globalOffset={S1_START + 166}
        width={560}
        left={45}
        bottom={510}
        motion="dance"
        playbackRate={1.25}
      />
      <CatActor
        cat="vibing"
        globalOffset={S1_START + 166}
        width={480}
        left={440}
        bottom={520}
        flip
        motion="dance"
        playbackRate={1.2}
        delay={4}
      />
    </Sequence>

    {/* Shot 1D (247..298, 0.85s): Tight hype zoom on the 3 dancing cats */}
    <Sequence from={247} durationInFrames={S1_LEN + TRANS - 247}>
      <Backdrop
        globalOffset={S1_START + 247}
        duration={51}
        mood="cozy"
        zoomFrom={1.14}
        zoomTo={1.22}
      />
      <CatActor
        cat="dancingTrio"
        globalOffset={S1_START + 247}
        width={900}
        left={20}
        bottom={470}
        motion="dance"
        playbackRate={1.35}
        slowZoom={0.07}
        duration={51}
      />
    </Sequence>

    <Brand />
    <CaptionBar text={HEADLINE.s1} top={SAFE.top + BRAND_SPACE + 22} size={78} />
  </AbsoluteFill>
);

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 2 (4.8s–9.3s, frames 288..558, padded to 280)
// "Cẩn thận push code lên GitHub backup cho đỡ mất."
// Cuts on beats 77 (g=365), 156 (g=444), 197 (downbeat g=485) — every shot ≤ 1.38s.
// ─────────────────────────────────────────────────────────────────────────────
const Scene2: React.FC = () => (
  <AbsoluteFill>
    {/* Shot 2A (0..77, 1.28s): White-shirt dev cat seriously typing on computer */}
    <Sequence from={0} durationInFrames={77}>
      <Backdrop
        globalOffset={S2_START}
        duration={77}
        mood="focus"
        zoomFrom={1.04}
        zoomTo={1.1}
      />
      <CatActor
        cat="typingDesk"
        globalOffset={S2_START}
        width={830}
        left={54}
        bottom={460}
        motion="type"
        playbackRate={1.25}
      />
    </Sequence>

    {/* Shot 2B (77..156, 1.32s): Reverse angle — black cat typing fast on laptop */}
    <Sequence from={77} durationInFrames={79}>
      <Backdrop
        globalOffset={S2_START + 77}
        duration={79}
        mood="focus"
        zoomFrom={1.12}
        zoomTo={1.18}
        panX={16}
      />
      <CatActor
        cat="typingLaptop"
        globalOffset={S2_START + 77}
        width={820}
        left={55}
        bottom={555}
        flip
        motion="type"
        playbackRate={1.4}
      />
    </Sequence>

    {/* Shot 2C (156..197, 0.68s): Tight close-up slamming git push */}
    <Sequence from={156} durationInFrames={41}>
      <Backdrop
        globalOffset={S2_START + 156}
        duration={41}
        mood="focus"
        zoomFrom={1.18}
        zoomTo={1.25}
        panX={-16}
      />
      <CatActor
        cat="typingDesk"
        globalOffset={S2_START + 156}
        width={880}
        left={48}
        bottom={435}
        motion="type"
        playbackRate={2.0}
        slowZoom={0.08}
        duration={41}
      />
    </Sequence>

    {/* Shot 2D (197..280, 1.38s, downbeat 485): Smug backup done — dev cat & vibing cat */}
    <Sequence from={197} durationInFrames={S2_LEN + TRANS - 197}>
      <Backdrop
        globalOffset={S2_START + 197}
        duration={83}
        mood="focus"
        zoomFrom={1.05}
        zoomTo={1.1}
      />
      <CatActor
        cat="typingDesk"
        globalOffset={S2_START + 197}
        width={560}
        left={52}
        bottom={485}
        motion="type"
        playbackRate={0.95}
      />
      <CatActor
        cat="vibing"
        globalOffset={S2_START + 197}
        width={475}
        left={435}
        bottom={525}
        flip
        motion="dance"
        playbackRate={1.15}
        delay={4}
      />
    </Sequence>

    <CaptionBar text={HEADLINE.s2} top={SAFE.top + 52} size={80} />
  </AbsoluteFill>
);

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 3 (9.3s–13.8s, frames 558..828, padded to 280)
// "Vài phút sau GitHub báo lộ token trong file .env."
// Track DROP lands at global frame 644 (local frame 86)!
// Pre-drop pause at 66..86 (20 frames), then DROP HIT at 86 with flash + huge shock cat!
// Cuts at 66, 86, 166, 206 — every shot ≤ 1.33s.
// ─────────────────────────────────────────────────────────────────────────────
const Scene3: React.FC = () => (
  <AbsoluteFill>
    {/* Shot 3A (0..66, 1.10s): "Huh?!" cat reading GitHub alert as tension builds */}
    <Sequence from={0} durationInFrames={66}>
      <Backdrop
        globalOffset={S3_START}
        duration={66}
        mood="build"
        zoomFrom={1.04}
        zoomTo={1.12}
      />
      <CatActor
        cat="huh"
        globalOffset={S3_START}
        width={780}
        left={80}
        bottom={510}
        motion="huh"
        slowZoom={0.08}
        duration={66}
      />
    </Sequence>

    {/* Pre-drop pause (66..86, 0.33s): Frozen jump-zoom dead stare right before the drop */}
    <Sequence from={66} durationInFrames={20}>
      <Backdrop
        globalOffset={S3_START + 66}
        duration={20}
        mood="build"
        zoomFrom={1.22}
        zoomTo={1.26}
      />
      <CatActor
        cat="huh"
        globalOffset={S3_START + 66}
        width={900}
        left={25}
        bottom={470}
        motion="glare"
        playbackRate={0.05}
      />
    </Sequence>

    {/* Shot 3B (86..166, 1.33s — DROP HIT at global 644!): Giant shocked cat with yellow !!! */}
    <Sequence from={86} durationInFrames={80}>
      <Backdrop
        globalOffset={S3_START + 86}
        duration={80}
        mood="alarm"
        zoomFrom={1.08}
        zoomTo={1.16}
        pumpStrength={0.055}
        shake={8}
      />
      <CatActor
        cat="shocked"
        globalOffset={S3_START + 86}
        width={840}
        left={55}
        bottom={495}
        motion="shock"
      />
    </Sequence>

    {/* Shot 3C (166..206, 0.67s): Shocked + Huh two-cat disbelief face-off */}
    <Sequence from={166} durationInFrames={40}>
      <Backdrop
        globalOffset={S3_START + 166}
        duration={40}
        mood="alarm"
        zoomFrom={1.06}
        zoomTo={1.13}
        panX={-12}
        pumpStrength={0.05}
        shake={6}
      />
      <CatActor
        cat="shocked"
        globalOffset={S3_START + 166}
        width={520}
        left={45}
        bottom={525}
        motion="shock"
      />
      <CatActor
        cat="huh"
        globalOffset={S3_START + 166}
        width={510}
        left={420}
        bottom={535}
        flip
        motion="shock"
      />
    </Sequence>

    {/* Shot 3D (206..280, 1.23s): Frantically typing to revoke token while panicking */}
    <Sequence from={206} durationInFrames={S3_LEN + TRANS - 206}>
      <Backdrop
        globalOffset={S3_START + 206}
        duration={74}
        mood="alarm"
        zoomFrom={1.12}
        zoomTo={1.2}
        panX={12}
        pumpStrength={0.055}
        shake={7}
      />
      <CatActor
        cat="typingDesk"
        globalOffset={S3_START + 206}
        width={565}
        left={52}
        bottom={485}
        motion="panic"
        playbackRate={2.4}
      />
      <CatActor
        cat="shocked"
        globalOffset={S3_START + 206}
        width={450}
        left={445}
        bottom={555}
        flip
        motion="shock"
      />
    </Sequence>

    <ImpactFlash at={86} color="#FFECEC" peak={0.78} dur={10} />
    <CaptionBar text={HEADLINE.s3} top={SAFE.top + 52} size={80} />
  </AbsoluteFill>
);

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 4 (13.8s–18.6s, frames 828..1116, padded to 298)
// "Chưa kịp đổi thì bot đã rao bán coin khắp server."
// High-energy Drop section (energy 0.718): fast chaotic cuts every 1–2 beats!
// Cuts at 55, 135 (downbeat), 175, 216, 255 — every shot ≤ 1.33s.
// ─────────────────────────────────────────────────────────────────────────────
const Scene4: React.FC = () => (
  <AbsoluteFill>
    {/* Shot 4A (0..55, 0.92s): Rogue bot happily bouncing vs dev screaming */}
    <Sequence from={0} durationInFrames={55}>
      <Backdrop
        globalOffset={S4_START}
        duration={55}
        mood="chaos"
        zoomFrom={1.06}
        zoomTo={1.13}
        pumpStrength={0.06}
        shake={8}
      />
      <CatActor
        cat="happyJump"
        globalOffset={S4_START}
        width={540}
        left={35}
        bottom={510}
        baseRotate={-5}
        motion="dance"
        playbackRate={1.9}
      />
      <CatActor
        cat="screaming"
        globalOffset={S4_START}
        width={550}
        left={395}
        bottom={540}
        flip
        baseRotate={4}
        motion="panic"
        playbackRate={1.6}
      />
    </Sequence>

    {/* Shot 4B (55..135, 1.33s): Giant screaming panic meltdown close-up */}
    <Sequence from={55} durationInFrames={80}>
      <Backdrop
        globalOffset={S4_START + 55}
        duration={80}
        mood="chaos"
        zoomFrom={1.12}
        zoomTo={1.22}
        pumpStrength={0.065}
        shake={12}
      />
      <CatActor
        cat="screaming"
        globalOffset={S4_START + 55}
        width={880}
        left={35}
        bottom={515}
        motion="panic"
        playbackRate={1.8}
        slowZoom={0.08}
        duration={80}
      />
    </Sequence>

    {/* Shot 4C (135..175, 0.67s, downbeat 963): Double chaotic happy bots spamming the server */}
    <Sequence from={135} durationInFrames={40}>
      <Backdrop
        globalOffset={S4_START + 135}
        duration={40}
        mood="chaos"
        zoomFrom={1.06}
        zoomTo={1.14}
        panX={-14}
        pumpStrength={0.065}
        shake={9}
      />
      <CatActor
        cat="happyJump"
        globalOffset={S4_START + 135}
        width={600}
        left={10}
        bottom={545}
        baseRotate={-9}
        motion="dance"
        playbackRate={2.2}
      />
      <CatActor
        cat="happyJump"
        globalOffset={S4_START + 135}
        width={600}
        left={355}
        bottom={545}
        flip
        baseRotate={9}
        motion="dance"
        playbackRate={2.2}
      />
    </Sequence>

    {/* Shot 4D (175..216, 0.68s): Keyboard smash despair */}
    <Sequence from={175} durationInFrames={41}>
      <Backdrop
        globalOffset={S4_START + 175}
        duration={41}
        mood="chaos"
        zoomFrom={1.14}
        zoomTo={1.22}
        panX={14}
        pumpStrength={0.06}
        shake={10}
      />
      <CatActor
        cat="typingDesk"
        globalOffset={S4_START + 175}
        width={560}
        left={52}
        bottom={485}
        motion="panic"
        playbackRate={2.8}
      />
      <CatActor
        cat="screaming"
        globalOffset={S4_START + 175}
        width={480}
        left={415}
        bottom={550}
        flip
        motion="panic"
        playbackRate={2.0}
      />
    </Sequence>

    {/* Shot 4E (216..255, 0.65s): Mirrored extreme screaming zoom */}
    <Sequence from={216} durationInFrames={39}>
      <Backdrop
        globalOffset={S4_START + 216}
        duration={39}
        mood="chaos"
        zoomFrom={1.16}
        zoomTo={1.25}
        pumpStrength={0.07}
        shake={13}
      />
      <CatActor
        cat="screaming"
        globalOffset={S4_START + 216}
        width={900}
        left={25}
        bottom={500}
        flip
        motion="panic"
        playbackRate={2.0}
      />
    </Sequence>

    {/* Shot 4F (255..298, 0.72s): Final chaotic gasp before the sad violin cut */}
    <Sequence from={255} durationInFrames={S4_LEN + TRANS - 255}>
      <Backdrop
        globalOffset={S4_START + 255}
        duration={43}
        mood="chaos"
        zoomFrom={1.1}
        zoomTo={1.18}
        pumpStrength={0.06}
        shake={11}
      />
      <CatActor
        cat="shocked"
        globalOffset={S4_START + 255}
        width={520}
        left={45}
        bottom={520}
        motion="shock"
      />
      <CatActor
        cat="screaming"
        globalOffset={S4_START + 255}
        width={530}
        left={400}
        bottom={540}
        flip
        motion="panic"
        playbackRate={2.0}
      />
    </Sequence>

    <CaptionBar text={HEADLINE.s4} top={SAFE.top + 52} size={80} />
  </AbsoluteFill>
);

// ─────────────────────────────────────────────────────────────────────────────
// SCENE 5 (18.6s–24.9s, frames 1116..1494, length 378)
// "Anh em ngủ dậy mất sạch kênh, mình mất luôn bạn."
// Breakdown / Sad Violin Outro (energy 0.2): NO beat pump, cold blue desat,
// dramatic comedic cuts on beats 90, 171 (phrase/downbeat), 254, 322 — every shot ≤ 1.50s.
// ─────────────────────────────────────────────────────────────────────────────
const Scene5: React.FC = () => (
  <AbsoluteFill>
    {/* Shot 5A (0..90, 1.50s, transition occupies 0..10): Furious friend staring at crying dev */}
    <Sequence from={0} durationInFrames={90}>
      <Backdrop
        globalOffset={S5_START}
        duration={90}
        mood="sad"
        zoomFrom={1.04}
        zoomTo={1.08}
      />
      {/* angry GIF has wide transparent horizontal margins, so width 820 @ left -120 places the cat big & squarely on the left */}
      <CatActor
        cat="angry"
        globalOffset={S5_START}
        width={820}
        left={-120}
        bottom={520}
        motion="glare"
      />
      <CatActor
        cat="crying"
        globalOffset={S5_START}
        width={520}
        left={400}
        bottom={520}
        flip
        motion="cry"
        delay={4}
      />
    </Sequence>

    {/* Shot 5B (90..171, 1.35s, beat 1206): Giant Banana Cat waterfall crying */}
    <Sequence from={90} durationInFrames={81}>
      <Backdrop
        globalOffset={S5_START + 90}
        duration={81}
        mood="sad"
        zoomFrom={1.07}
        zoomTo={1.12}
      />
      <CatActor
        cat="bananaCry"
        globalOffset={S5_START + 90}
        width={790}
        left={55}
        bottom={495}
        motion="cry"
        slowZoom={0.05}
        duration={81}
      />
    </Sequence>

    {/* Shot 5C (171..254, 1.38s, phrase/downbeat 1287): Cold glare vs sobbing Banana Cat */}
    <Sequence from={171} durationInFrames={83}>
      <Backdrop
        globalOffset={S5_START + 171}
        duration={83}
        mood="sad"
        zoomFrom={1.05}
        zoomTo={1.1}
        panX={-10}
      />
      <CatActor
        cat="angry"
        globalOffset={S5_START + 171}
        width={820}
        left={-120}
        bottom={520}
        motion="glare"
      />
      <CatActor
        cat="bananaCry"
        globalOffset={S5_START + 171}
        width={540}
        left={390}
        bottom={495}
        flip
        motion="cry"
      />
    </Sequence>

    {/* Shot 5D (254..322, 1.13s, beat 1370): Tragic slow push-in on classic crying cat */}
    <Sequence from={254} durationInFrames={68}>
      <Backdrop
        globalOffset={S5_START + 254}
        duration={68}
        mood="sad"
        zoomFrom={1.1}
        zoomTo={1.18}
      />
      <CatActor
        cat="crying"
        globalOffset={S5_START + 254}
        width={800}
        left={70}
        bottom={505}
        motion="cry"
        slowZoom={0.08}
        duration={68}
      />
    </Sequence>

    {/* Shot 5E (322..378, 0.93s): Extreme watery-eyes punchline close-up */}
    <Sequence from={322} durationInFrames={S5_LEN - 322}>
      <Backdrop
        globalOffset={S5_START + 322}
        duration={56}
        mood="sad"
        zoomFrom={1.2}
        zoomTo={1.28}
      />
      <CatActor
        cat="crying"
        globalOffset={S5_START + 322}
        width={900}
        left={20}
        bottom={480}
        motion="cry"
        slowZoom={0.06}
        duration={56}
      />
    </Sequence>

    <CaptionBar text={HEADLINE.s5} top={SAFE.top + 52} size={80} />
  </AbsoluteFill>
);

const PushNhamEnvBotDiscord: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#07090F" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="s1: 2am deploy" durationInFrames={S1_LEN + TRANS}>
        <Scene1 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS })}
      />

      <TransitionSeries.Sequence name="s2: git push" durationInFrames={S2_LEN + TRANS}>
        <Scene2 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash("#FF2A2A")}
        timing={linearTiming({ durationInFrames: TRANS })}
      />

      <TransitionSeries.Sequence name="s3: github alert" durationInFrames={S3_LEN + TRANS}>
        <Scene3 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS })}
      />

      <TransitionSeries.Sequence name="s4: bot spams coin" durationInFrames={S4_LEN + TRANS}>
        <Scene4 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash("#FFFFFF")}
        timing={linearTiming({ durationInFrames: TRANS })}
      />

      <TransitionSeries.Sequence name="s5: lost friends" durationInFrames={S5_LEN}>
        <Scene5 />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {/* Silent meme format: no Voice, music louder at 0.55 + crisp comedy SFX */}
    <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />
    <Sfx id="whoosh" at={S2_START} volume={0.26} />
    <Sfx id="ding" at={S3_START} volume={0.36} />
    <Sfx id="thud" at={S3_START + 86} volume={0.44} />
    <Sfx id="whoosh" at={S4_START} volume={0.3} />
    <Sfx id="pop" at={S4_START + 135} volume={0.28} />
    <Sfx id="thud" at={S5_START} volume={0.36} />

    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: PushNhamEnvBotDiscord,
  durationInFrames: TOTAL,
};
