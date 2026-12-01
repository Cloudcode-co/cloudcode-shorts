import { AbsoluteFill } from "remotion";
import type { TransitionPresentation } from "@remotion/transitions";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  FPS,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  typingFrames,
  zoomPunch,
  whip,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SLUG } from "./palette";
import VO from "./durations.json";
import { Auth } from "./scenes/Auth";
import { Compare } from "./scenes/Compare";
import { Hook } from "./scenes/Hook";
import { Install } from "./scenes/Install";
import { Models } from "./scenes/Models";
import { Outro } from "./scenes/Outro";
import { Privacy } from "./scenes/Privacy";
import { Remote } from "./scenes/Remote";
import { Subagents } from "./scenes/Subagents";

// Scene lengths straight from timeline.json.
const LEN = [325, 584, 430, 584, 579, 551, 695, 628, 606];

// Each cut overlaps the next scene by this many frames; the length is added
// to the outgoing scene so every scene still opens on its timeline start.
const CUT = [10, 12, 8, 10, 10, 8, 10];
// s8 → s9 is a hard cut: the end card has to sit fully in frame from its
// first frame, with nothing scaled into TikTok's top strip.
const LINK = [true, true, true, true, true, true, true, false];

const START = LEN.map((_, i) =>
  LEN.slice(0, i).reduce((sum, n) => sum + n, 0),
);

const TOTAL = LEN.reduce((sum, n) => sum + n, 0);

const IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"] as const;

const VOICE_RANGES: [number, number][] = IDS.map((id, i) => [
  START[i],
  START[i] + Math.round(VO[id] * FPS),
]);

const SCENES = [
  { id: "s1", name: "Hook", C: Hook },
  { id: "s2", name: "Remote SSH", C: Remote },
  { id: "s3", name: "Install", C: Install },
  { id: "s4", name: "Auth", C: Auth },
  { id: "s5", name: "Models", C: Models },
  { id: "s6", name: "Subagents", C: Subagents },
  { id: "s7", name: "Compare", C: Compare },
  { id: "s8", name: "Privacy", C: Privacy },
  { id: "s9", name: "Outro", C: Outro },
] as const;

const T = (i: number): TransitionPresentation<Record<string, unknown>> =>
  (i === 0
    ? fade()
    : i === 1
      ? zoomPunch()
      : i === 2
        ? fade()
        : i === 3
          ? slide({ direction: "from-right" })
          : i === 4
            ? whip(1)
            : i === 5
              ? fade()
              : i === 6
                ? slide({ direction: "from-right" })
                : zoomPunch()) as TransitionPresentation<Record<string, unknown>>;

const AntigravityVps: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <TransitionSeries>
      {SCENES.flatMap((scene, i) => {
        const Scene = scene.C;
        return [
          <TransitionSeries.Sequence
            key={scene.id}
            name={scene.name}
            durationInFrames={LEN[i] + (LINK[i] ? CUT[i] : 0)}
          >
            <Scene />
            <Voice slug={SLUG} id={scene.id} />
            {i === 0 && <Sfx id="thud" volume={0.4} />}
            {i === 0 && <Sfx id="pixel" at={16} volume={0.24} />}
            {i === 0 && <Sfx id="pop" at={158} volume={0.22} />}
            {i === 1 && <Sfx id="whoosh" volume={0.28} />}
            {i === 1 && <Sfx id="pop" at={20} volume={0.2} />}
            {i === 1 && <Sfx id="pop" at={104} volume={0.2} />}
            {i === 1 && <Sfx id="pop" at={200} volume={0.2} />}
            {i === 1 && <Sfx id="thud" at={400} volume={0.22} />}
            {i === 2 && <Sfx id="whoosh" volume={0.26} />}
            {i === 2 && (
              <Sfx
                id="typing"
                at={16}
                frames={typingFrames(["curl -fsSL https://antigravity.google/cli/install.sh | bash"])}
                volume={0.28}
              />
            )}
            {i === 2 && <Sfx id="ding" at={70} volume={0.3} />}
            {i === 2 && <Sfx id="pop" at={152} volume={0.22} />}
            {i === 2 && <Sfx id="typing" at={168} frames={typingFrames(["agy"])} volume={0.2} />}
            {i === 2 && <Sfx id="ding" at={192} volume={0.26} />}
            {i === 2 && <Sfx id="thud" at={300} volume={0.3} />}
            {i === 3 && <Sfx id="whoosh" volume={0.24} />}
            {i === 3 && <Sfx id="pop" at={18} volume={0.2} />}
            {i === 3 && <Sfx id="pop" at={66} volume={0.2} />}
            {i === 3 && <Sfx id="whoosh" at={180} volume={0.26} />}
            {i === 3 && <Sfx id="ding" at={214} volume={0.24} />}
            {i === 3 && <Sfx id="pop" at={380} volume={0.22} />}
            {i === 4 && <Sfx id="whoosh" volume={0.26} />}
            {i === 4 && <Sfx id="pop" at={30} volume={0.18} />}
            {i === 4 && <Sfx id="pop" at={96} volume={0.18} />}
            {i === 4 && <Sfx id="pop" at={162} volume={0.18} />}
            {i === 4 && <Sfx id="pop" at={234} volume={0.2} />}
            {i === 4 && <Sfx id="thud" at={320} volume={0.34} />}
            {i === 4 && <Sfx id="pop" at={378} volume={0.2} />}
            {i === 5 && <Sfx id="whoosh" volume={0.26} />}
            {i === 5 && <Sfx id="typing" at={16} frames={typingFrames(["/agents"])} volume={0.2} />}
            {i === 5 && <Sfx id="ding" at={56} volume={0.24} />}
            {i === 5 && <Sfx id="pop" at={190} volume={0.22} />}
            {i === 5 && <Sfx id="thud" at={390} volume={0.3} />}
            {i === 5 && <Sfx id="pop" at={480} volume={0.2} />}
            {i === 6 && <Sfx id="whoosh" volume={0.26} />}
            {i === 6 && <Sfx id="pop" at={70} volume={0.18} />}
            {i === 6 && <Sfx id="pop" at={132} volume={0.18} />}
            {i === 6 && <Sfx id="pop" at={194} volume={0.18} />}
            {i === 6 && <Sfx id="whoosh" at={330} volume={0.24} />}
            {i === 6 && <Sfx id="pop" at={360} volume={0.18} />}
            {i === 6 && <Sfx id="pop" at={420} volume={0.18} />}
            {i === 6 && <Sfx id="pop" at={480} volume={0.18} />}
            {i === 6 && <Sfx id="pop" at={560} volume={0.2} />}
            {i === 7 && <Sfx id="whoosh" volume={0.24} />}
            {i === 7 && <Sfx id="pop" at={170} volume={0.2} />}
            {i === 7 && <Sfx id="typing" at={186} frames={typingFrames(["/config"])} volume={0.2} />}
            {i === 7 && <Sfx id="ding" at={286} volume={0.26} />}
            {i === 7 && <Sfx id="whoosh" at={390} volume={0.24} />}
            {i === 7 && <Sfx id="pop" at={520} volume={0.22} />}
            {i === 7 && <Sfx id="ding" at={528} volume={0.22} />}
            {i === 8 && <Sfx id="whoosh" volume={0.22} />}
            {i === 8 && <Sfx id="pop" at={49} volume={0.22} />}
            {i === 8 && <Sfx id="pop" at={170} volume={0.2} />}
            {i === 8 && (
              <Sfx
                id="typing"
                at={186}
                frames={typingFrames(["curl -fsSL https://antigravity.google/cli/install.sh | bash"])}
                volume={0.24}
              />
            )}
            {i === 8 && <Sfx id="ding" at={240} volume={0.26} />}
            {i === 8 && <Sfx id="pop" at={400} volume={0.22} />}
          </TransitionSeries.Sequence>,
          LINK[i] && (
            <TransitionSeries.Transition
              key={`${scene.id}-cut`}
              presentation={T(i)}
              timing={linearTiming({ durationInFrames: CUT[i] })}
            />
          ),
        ];
      })}
    </TransitionSeries>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: AntigravityVps,
  durationInFrames: TOTAL,
};
