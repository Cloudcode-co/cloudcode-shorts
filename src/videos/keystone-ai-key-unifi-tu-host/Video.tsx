import { AbsoluteFill, Series } from "remotion";
import {
  Brand,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  FPS,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SLUG } from "./palette";
import durations from "./durations.json";
import timeline from "./timeline.json";
import { Adopt } from "./scenes/Adopt";
import { Caveats } from "./scenes/Caveats";
import { Cpu } from "./scenes/Cpu";
import { Extras } from "./scenes/Extras";
import { Hook } from "./scenes/Hook";
import { Install, INSTALL_TYPING } from "./scenes/Install";
import { Keystone } from "./scenes/Keystone";
import { Local } from "./scenes/Local";
import { Outro } from "./scenes/Outro";
import { Search } from "./scenes/Search";
import { Yolox } from "./scenes/Yolox";

const SCENES = [
  { id: "s1", Comp: Hook },
  { id: "s2", Comp: Keystone },
  { id: "s3", Comp: Adopt },
  { id: "s4", Comp: Search },
  { id: "s5", Comp: Yolox },
  { id: "s6", Comp: Extras },
  { id: "s7", Comp: Local },
  { id: "s8", Comp: Cpu },
  { id: "s9", Comp: Install },
  { id: "s10", Comp: Caveats },
  { id: "s11", Comp: Outro },
] as const;

// One shot per scene, timed exactly to timeline.json. The last shot holds a
// little longer so the sign-off lands and breathes.
const LENS = SCENES.map(({ id }) => {
  const length = (timeline.scenes as Record<string, { length: number }>)[id].length;
  return Math.round(length * FPS);
});

const TOTAL = LENS.reduce((sum, n) => sum + n, 0);

// Frames where the voice talks, for ducking the music under it.
const VOICE_RANGES: [number, number][] = (() => {
  const ranges: [number, number][] = [];
  let at = 0;
  SCENES.forEach(({ id }, i) => {
    ranges.push([at, at + Math.round(((durations as Record<string, number>)[id] ?? 0) * FPS)]);
    at += LENS[i];
  });
  return ranges;
})();

const KeystoneVideo: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      {SCENES.map(({ id, Comp }, i) => (
        <Series.Sequence key={id} name={id} durationInFrames={LENS[i]}>
          <Comp len={LENS[i]} />
          <Voice slug={SLUG} id={id} />
          {i === 0 && <Brand />}
          {i === 0 && <Sfx id="thud" volume={0.5} />}
          {i > 0 && <Sfx id={i === 3 ? "pop" : "whoosh"} volume={i === 3 ? 0.5 : 0.35} />}
          {id === "s9" && (
            <Sfx id="typing" at={16} frames={INSTALL_TYPING} volume={0.25} />
          )}
        </Series.Sequence>
      ))}
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: KeystoneVideo,
  durationInFrames: TOTAL,
};
