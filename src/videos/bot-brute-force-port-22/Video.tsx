import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import {
  Brand,
  Music,
  Sfx,
  TikTokGuide,
  flash,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SCENES, SLUG, TOTAL } from "./data";
import { Scene } from "./Scene";

// A silent meme skit: one place photo per act, one cat acting out each line,
// one yellow caption above it. Cuts are quick zoom punches and flashes, so
// each caption replaces the last instead of fading. Every scene keeps its
// timeline.json length, so the track's drop lands on s3 and the violin sting
// on s5. The transition overlaps the shots, so each shot carries its length
// plus the transition and still starts on its timeline frame.
const TRANSITION = 8;
const PRESENTATIONS = [
  zoomPunch(),
  flash("#FFFFFF"),
  zoomPunch(),
  flash("#FFF1D0"),
];

const BotBruteForce: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <TransitionSeries>
      {SCENES.map((spec, i) => (
        <TransitionSeries.Sequence
          key={spec.id}
          name={spec.id}
          durationInFrames={i === SCENES.length - 1 ? spec.len : spec.len + TRANSITION}
        >
          <Scene spec={spec} />
          {i === 0 && <Brand />}
        </TransitionSeries.Sequence>
      ))
        .flatMap((sequence, i) =>
          i === 0
            ? [sequence]
            : [
                <TransitionSeries.Transition
                  key={`transition-${i}`}
                  presentation={PRESENTATIONS[i - 1] as never}
                  timing={linearTiming({ durationInFrames: TRANSITION })}
                />,
                sequence,
              ],
        )}
    </TransitionSeries>

    {/* Caption lines and cuts, quietly under the track. */}
    <Sfx id="thud" at={0} volume={0.32} />
    <Sfx id="pop" at={4} volume={0.2} />
    <Sfx id="pop" at={15} volume={0.2} />
    <Sfx id="pop" at={26} volume={0.2} />
    <Sfx id="whoosh" at={270} volume={0.26} />
    <Sfx id="pop" at={274} volume={0.22} />
    <Sfx id="pop" at={285} volume={0.22} />
    <Sfx id="thud" at={560} volume={0.34} />
    <Sfx id="pop" at={562} volume={0.22} />
    <Sfx id="pop" at={573} volume={0.22} />
    <Sfx id="whoosh" at={828} volume={0.24} />
    <Sfx id="typing" at={836} volume={0.14} />
    <Sfx id="pop" at={832} volume={0.2} />
    <Sfx id="pop" at={843} volume={0.2} />
    <Sfx id="pop" at={854} volume={0.2} />
    <Sfx id="thud" at={1098} volume={0.26} />
    <Sfx id="pop" at={1102} volume={0.2} />
    <Sfx id="pop" at={1113} volume={0.2} />
    <Sfx id="ding" at={1360} volume={0.2} />

    <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: BotBruteForce,
  durationInFrames: TOTAL,
};
