import type { CSSProperties } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BRAND_SPACE,
  CONTENT_W,
  Meme,
  MemeCaption,
  SAFE,
  beatmap,
  hit,
  sectionAt,
} from "../../kit";
import beatJson from "./beatmap.json";
import { PLACE, SLUG, type CatSpec, type SceneSpec } from "./data";

const MAP = beatmap(beatJson);
const CAPTION_TOP = SAFE.top + 96;
// The opening shot carries <Brand /> (lockup at SAFE.top, ~48px tall), so its
// caption starts a full lockup zone lower plus a visible gap: the first line
// clears the logo instead of crowding the same top-left corner. The other
// shots keep the usual top.
const OPENING_CAPTION_TOP = SAFE.top + BRAND_SPACE + 170;
const easeOut = Easing.bezier(0.23, 1, 0.32, 1);

// The one dark code-screen photo, regraded per act so the caption and the
// animal own the frame. It only pumps lightly on the music; the cuts move.
const Background: React.FC<{ spec: SceneSpec; g: number }> = ({ spec, g }) => {
  const energy = sectionAt(MAP, g).energy;
  const pump =
    energy > 0.6 ? 0.012 * hit(MAP.beats, g, 8) + 0.009 * hit(MAP.downbeats, g, 12) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#04060c", transform: `scale(${1 + pump})` }}>
      <Img
        src={staticFile(`videos/${SLUG}/${PLACE.file}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: PLACE.position,
          filter: spec.grade.filter,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: spec.grade.tint }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.16) 30%, rgba(0,0,0,0) 46%, rgba(0,0,0,0.28) 78%, rgba(0,0,0,0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// One line of the caption, popping in so the sentence reads line by line.
// The kit's yellow caption and its black outline are untouched.
const CaptionLine: React.FC<{ text: string; size: number; f: number; at: number }> = ({
  text,
  size,
  f,
  at,
}) => {
  const p = interpolate(f, [at, at + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <MemeCaption
      text={text}
      size={size}
      style={{
        position: "relative",
        width: "100%",
        opacity: p,
        transform: `translateY(${(1 - p) * 26}px) scale(${1.05 - p * 0.05})`,
        transformOrigin: "center top",
      }}
    />
  );
};

const Caption: React.FC<{ spec: SceneSpec; f: number }> = ({ spec, f }) => (
  <div
    style={{
      position: "absolute",
      // The opening shot carries the Cloudcode lockup, so its caption starts
      // a full BRAND_SPACE below the lockup zone; other shots keep the usual top.
      top: spec.opening ? OPENING_CAPTION_TOP : CAPTION_TOP,
      left: SAFE.left,
      width: CONTENT_W,
      zIndex: 6,
    }}
  >
    {spec.lines.map((line, i) => (
      <CaptionLine key={line} text={line} size={spec.size} f={f} at={4 + i * 11} />
    ))}
  </div>
);

// The meme animal acting the line out: it lands with a spring, floats, and
// gets a kick from the music where the track is loud.
const Cat: React.FC<{
  cat: CatSpec;
  g: number;
  f: number;
  dropAt?: number;
  slumpAt?: number;
}> = ({ cat, g, f, dropAt, slumpAt }) => {
  const { fps } = useVideoConfig();
  if (f < cat.delay) return null;

  const appear = spring({
    frame: f - cat.delay,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.7 },
    durationInFrames: 22,
  });
  const visible = interpolate(f, [cat.delay, cat.delay + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const energy = sectionAt(MAP, g).energy;
  const beatKick =
    energy > 0.6 ? 0.03 * hit(MAP.beats, g, 9) + 0.026 * hit(MAP.downbeats, g, 12) : 0;

  const phase = g / 24;
  const bob = Math.sin(phase) * cat.bob;
  const drift = Math.sin(phase * 0.6 + 1.1) * 1.6;
  const tremor = cat.shake ? Math.sin((f - cat.delay) * 1.9) * cat.shake : 0;

  // The drop (the VNC rescue) jolts the shocked cat and slams the caption.
  const jolt =
    dropAt === undefined
      ? 0
      : Math.max(0, 1 - Math.max(0, f - dropAt) / 9) * (f >= dropAt ? 1 : 0);

  // The punchline sinks: deflating outro, deflating cat.
  const sink =
    slumpAt === undefined
      ? 0
      : interpolate(f, [slumpAt, slumpAt + 90], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.4, 0, 0.6, 1),
        });

  const scale =
    (0.86 + 0.14 * appear) * (1 + beatKick + jolt * 0.08) * (1 - 0.04 * sink);
  const style: CSSProperties = {
    left: cat.left,
    bottom: cat.bottom,
    width: cat.renderedWidth,
    opacity: visible,
    filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.5))",
    transformOrigin: "50% 100%",
    transform: `${cat.mirror ? "scaleX(-1) " : ""}translateX(${tremor}px) translateY(${
      (1 - appear) * 36 + bob + sink * 18 - jolt * 26
    }px) rotate(${cat.tilt + drift * (1 - sink) + sink * 3}deg) scale(${scale})`,
  };

  return (
    <Meme
      slug={SLUG}
      file={cat.file}
      width={cat.width}
      height={cat.height}
      playbackRate={cat.rate}
      style={style}
    />
  );
};

// The music drop (the VNC rescue reveal): one white hit over the new shot.
const DropFlash: React.FC<{ f: number; at?: number }> = ({ f, at }) => {
  if (at === undefined || f < at || f > at + 7) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        opacity: 0.55 * (1 - (f - at) / 8),
        zIndex: 8,
      }}
    />
  );
};

export const Scene: React.FC<{ spec: SceneSpec }> = ({ spec }) => {
  const f = useCurrentFrame();
  const g = spec.start + f;

  // A short settle on the photo so each cut lands hard, never fades.
  const enter = interpolate(f, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const zoom = 1.06 - 0.06 * enter;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04060c", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Background spec={spec} g={g} />
        <Cat cat={spec.cat} g={g} f={f} dropAt={spec.dropAt} slumpAt={spec.slumpAt} />
      </AbsoluteFill>
      <Caption spec={spec} f={f} />
      <DropFlash f={f} at={spec.dropAt} />
    </AbsoluteFill>
  );
};
