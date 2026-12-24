// Meme skit: one still photo behind the whole scene (a server room while the
// dev builds the mail server, a lamp-lit desk at night for the sad outro), one
// big meme cat acting the line out in the lower half, and the line itself as a
// big yellow outlined caption up top. Every cut is a flash or zoom punch.
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BRAND_SPACE,
  Brand,
  beatmap,
  flash,
  FPS,
  hit,
  Meme,
  MemeCaption,
  Music,
  SAFE,
  Sfx,
  TikTokGuide,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import beatData from "./beatmap.json";
import facts from "./facts.json";
import script from "./script.json";
import timeline from "./timeline.json";

const SLUG = script.slug;
const MAP = beatmap(beatData);
const T = 12; // frames each cut overlaps

// One place held while the story happens there, changed only when the place
// changes: the server room for s1–s3, the desk at night for the sad s4.
const SERVER_BG = "images/server-room-pixabay-1376349.jpg";
const DESK_BG = "images/desk-lamp-computer-dark-room-pixabay-2587598.jpg";

const memeOf = (id: string) => {
  // s4 has a sadder, teary cat than the one in facts.json.
  if (id === "s4") return { file: "memes/sad-crying-cat-giphy-a6TvNMFAJqfTOAGjz4.gif", width: 480, height: 397 };
  const m = facts.memes.find((x) => x.scene === id);
  if (!m) throw new Error(`no meme for ${id}`);
  return { file: m.file, width: m.width, height: m.height };
};

const starts = Object.fromEntries(
  Object.entries(timeline.scenes).map(([id, s]) => [id, Math.round(s.start * FPS)]),
) as Record<string, number>;
const lens = Object.fromEntries(
  Object.entries(timeline.scenes).map(([id, s]) => [id, Math.round(s.length * FPS)]),
) as Record<string, number>;
const TOTAL = Math.round(timeline.total * FPS);

type Shot = {
  id: string;
  start: number;
  len: number;
  caption: string;
  bg: string;
  bgPos: string;
  zoom: [number, number];
  bright: number;
  sat: number;
  capAt: number; // local frame the caption slams in
  catAt: number; // local frame the cat pops in
  left: number;
  top: number;
  width: number;
  tilt: number;
};

// Captions break on meaning, never one short word alone on a line. The drop in
// the music lands 13 frames into s3, so the shocked-cat reveal waits for it.
const SHOTS: Shot[] = [
  {
    id: "s1",
    start: starts.s1,
    len: lens.s1,
    caption: "Dev tự dựng mail server\ncho công ty 5 người, bỏ Gmail",
    bg: SERVER_BG,
    bgPos: "50% 55%",
    zoom: [1.03, 1.1],
    bright: 0.95,
    sat: 1,
    capAt: 0,
    catAt: 8,
    left: 180,
    top: 980,
    width: 720,
    tilt: -2,
  },
  {
    id: "s2",
    start: starts.s2,
    len: lens.s2,
    caption: "Mail nội bộ chạy ngon\nkhách nhận toàn vào spam",
    bg: SERVER_BG,
    bgPos: "50% 50%",
    zoom: [1.05, 1.14],
    bright: 0.85,
    sat: 0.95,
    capAt: 0,
    catAt: 6,
    left: 260,
    top: 870,
    width: 560,
    tilt: 0,
  },
  {
    id: "s3",
    start: starts.s3,
    len: lens.s3,
    caption: "Check blacklist:\nIP dính 3 danh sách\ndomain chẳng ai tin",
    bg: SERVER_BG,
    bgPos: "50% 45%",
    zoom: [1.08, 1.18],
    bright: 0.8,
    sat: 0.9,
    capAt: 13,
    catAt: 17,
    left: 180,
    top: 960,
    width: 720,
    tilt: -3,
  },
  {
    id: "s4",
    start: starts.s4,
    len: lens.s4,
    caption: "Giờ mới hiểu vì sao\nGoogle Workspace\nlấy 6 đô một người",
    bg: DESK_BG,
    bgPos: "50% 50%",
    zoom: [1.06, 1.02],
    bright: 0.6,
    sat: 0.55,
    capAt: 0,
    catAt: 8,
    left: 250,
    top: 940,
    width: 580,
    tilt: -2,
  },
];

// The photo, held still and pushed slowly in for the length of the line,
// breathing with the beats and flaring white on the drop.
const Backdrop: React.FC<{ shot: Shot; local: number; global: number }> = ({ shot, local, global }) => {
  const p = interpolate(local, [0, shot.len], [0, 1], { extrapolateRight: "clamp" });
  const pulse = 0.012 * hit(MAP.beats, global, 8);
  const scale = shot.zoom[0] + (shot.zoom[1] - shot.zoom[0]) * p + pulse;
  const flare = shot.id === "s3" ? 0.4 * Math.exp(-(local - shot.capAt) / 7) : 0;
  const cool = shot.id === "s4" ? interpolate(local, [0, shot.len], [0.6, 0.4], { extrapolateRight: "clamp" }) : shot.sat;
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070b", overflow: "hidden" }}>
      <Img
        src={staticFile(`videos/${SLUG}/${shot.bg}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: shot.bgPos,
          scale,
          filter: `brightness(${(shot.bright + flare).toFixed(3)}) saturate(${cool.toFixed(3)})`,
        }}
      />
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 85% 62% at 50% 46%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.52) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// The caption slams in once per line and is replaced by the next one.
const Caption: React.FC<{ shot: Shot; local: number }> = ({ shot, local }) => {
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, local - shot.capAt + 1),
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.6 },
  });
  return (
    <MemeCaption
      text={shot.caption}
      size={60}
      style={{
        top: SAFE.top + (shot.id === "s1" ? BRAND_SPACE + 6 : 20),
        left: 66,
        right: 66,
        whiteSpace: "pre-line",
        opacity: interpolate(local - shot.capAt, [0, 2], [0, 1], { extrapolateRight: "clamp" }),
        scale: 1 + 0.16 * (1 - pop),
        transformOrigin: "50% 26%",
      }}
    />
  );
};

// One cat, big, acting the line out. It pops in, keeps breathing with the
// track and drifts as the shot builds; the sad cat sinks a little.
const Cat: React.FC<{ shot: Shot; local: number; global: number }> = ({ shot, local, global }) => {
  const { fps } = useVideoConfig();
  const m = memeOf(shot.id);
  const p = interpolate(local, [0, shot.len], [0, 1], { extrapolateRight: "clamp" });
  const pop = spring({
    frame: Math.max(0, local - shot.catAt),
    fps,
    config: { damping: 12, stiffness: shot.id === "s3" ? 300 : 190, mass: 0.7 },
  });
  const beat = hit(MAP.beats, global, 9);
  const bob = Math.sin(global / 26 + SHOTS.indexOf(shot)) * 4;
  const enter = 0.72 + 0.28 * pop;
  let y = bob - 6 * beat;
  let rot = shot.tilt + Math.sin(global / 70) * 1.1;
  let sc = enter * (1 + 0.04 * beat);
  if (shot.id === "s4") {
    y = bob * 0.4 + 12 * p;
    sc = enter * (1 - 0.04 * p);
  }
  if (shot.id === "s3") {
    rot = shot.tilt - 4 * beat;
  }
  return (
    <Meme
      slug={SLUG}
      file={m.file}
      width={m.width}
      height={m.height}
      style={{
        left: shot.left,
        top: shot.top,
        width: shot.width,
        opacity: interpolate(local - shot.catAt, [0, 3], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: sc,
        translate: `${0}px ${y.toFixed(1)}px`,
        rotate: `${rot.toFixed(2)}deg`,
        transformOrigin: "50% 100%",
      }}
    />
  );
};

const SkitShot: React.FC<{ shot: Shot }> = ({ shot }) => {
  const local = useCurrentFrame();
  const global = shot.start + local;
  // The drop shakes the room for a beat.
  const since = local - shot.capAt;
  const shake = shot.id === "s3" && since >= 0 ? Math.exp(-since / 8) : 0;
  const sx = Math.sin(local * 2.4) * 16 * shake;
  const sy = Math.cos(local * 3.1) * 11 * shake;
  const flashP = shot.id === "s3" && since >= 0 ? interpolate(since, [0, 12], [0.5, 0], { extrapolateRight: "clamp" }) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ translate: `${sx.toFixed(1)}px ${sy.toFixed(1)}px` }}>
        <Backdrop shot={shot} local={local} global={global} />
        <Cat shot={shot} local={local} global={global} />
      </AbsoluteFill>
      <Caption shot={shot} local={local} />
      {flashP > 0 && <AbsoluteFill style={{ background: `rgba(255,255,255,${flashP})` }} />}
      {shot.id === "s1" && <Brand />}
    </AbsoluteFill>
  );
};

const timing = linearTiming({ durationInFrames: T });

const Skit: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <TransitionSeries>
      {SHOTS.flatMap((shot, i) => {
        const seq = (
          <TransitionSeries.Sequence
            key={shot.id}
            name={shot.id}
            durationInFrames={i === SHOTS.length - 1 ? shot.len : shot.len + T}
          >
            <SkitShot shot={shot} />
            {i === 0 && <Sfx id="thud" volume={0.5} />}
            {i === 0 && <Sfx id="typing" at={20} frames={80} volume={0.16} />}
            {i === 0 && <Sfx id="pop" at={shot.catAt} volume={0.28} />}
            {i === 1 && <Sfx id="whoosh" volume={0.3} />}
            {i === 1 && <Sfx id="pop" at={shot.catAt} volume={0.28} />}
            {i === 2 && <Sfx id="whoosh" volume={0.28} />}
            {i === 2 && <Sfx id="thud" at={shot.capAt} volume={0.55} />}
            {i === 2 && <Sfx id="pixel" at={shot.capAt} volume={0.22} />}
            {i === 3 && <Sfx id="whoosh" volume={0.24} />}
            {i === 3 && <Sfx id="pop" at={shot.catAt} volume={0.24} />}
          </TransitionSeries.Sequence>
        );
        const trans =
          i >= SHOTS.length - 1 ? null : i === 1 ? (
            <TransitionSeries.Transition key={`t-${shot.id}`} presentation={zoomPunch()} timing={timing} />
          ) : (
            <TransitionSeries.Transition key={`t-${shot.id}`} presentation={flash("#ffffff")} timing={timing} />
          );
        return [seq, trans];
      })}
    </TransitionSeries>
    <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Skit,
  durationInFrames: TOTAL,
};
