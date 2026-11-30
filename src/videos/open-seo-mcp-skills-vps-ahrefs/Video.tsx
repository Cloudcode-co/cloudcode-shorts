import { AbsoluteFill, Series } from "remotion";
import {
  FPS,
  Music,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import durations from "./durations.json";
import timeline from "./timeline.json";
import { SLUG } from "./parts";
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10 } from "./scenes";

// Every scene is exactly its timeline length; the story cuts hard inside
// them on the music's beats (see the shot lists in scenes.tsx).
const IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"] as const;
const TL = timeline.scenes as Record<string, { start: number; length: number }>;
const LENS = IDS.map((id) => Math.round(TL[id].length * FPS));
const STARTS = LENS.map((_, i) => LENS.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = LENS.reduce((a, b) => a + b, 0);
const VO = durations as Record<string, number>;

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];

// Frames where the voice is talking, so the music ducks under it.
const VOICE_RANGES: [number, number][] = IDS.map((id, i) => [
  STARTS[i],
  STARTS[i] + Math.round(VO[id] * FPS),
]);

const OpenSeoMcpSkills: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#060607" }}>
    <Series>
      {SCENES.map((Scene, i) => (
        <Series.Sequence key={IDS[i]} durationInFrames={LENS[i]} name={IDS[i]}>
          <Scene len={LENS[i]} />
        </Series.Sequence>
      ))}
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: OpenSeoMcpSkills,
  durationInFrames: TOTAL,
};
