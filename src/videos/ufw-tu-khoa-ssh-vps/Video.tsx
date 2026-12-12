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

// A silent meme skit: one dark code-screen photo for the whole skit (the place
// never changes), one meme animal acting out each line, one yellow caption
// above it. Cuts are quick zoom punches and flashes so each caption replaces
// the last instead of fading. Every scene keeps its timeline.json length, so
// the track's drop lands 100 frames into s4 (the VNC-console rescue) and the
// violin-sting punchline on s5. The transition overlaps the shots, so each shot
// carries its length plus the transition and still starts on its timeline frame.
const TRANSITION = 8;
const PRESENTATIONS = [
  zoomPunch(),
  flash("#FFFFFF"),
  zoomPunch(),
  flash("#FFF1D0"),
];

const UfwTuKhoaSshVps: React.FC<VideoProps> = ({ guide }) => (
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
    <Sfx id="thud" at={0} volume={0.34} />
    <Sfx id="pop" at={4} volume={0.2} />
    <Sfx id="pop" at={15} volume={0.2} />
    <Sfx id="pop" at={26} volume={0.2} />
    <Sfx id="whoosh" at={280} volume={0.26} />
    <Sfx id="pop" at={284} volume={0.2} />
    <Sfx id="pop" at={295} volume={0.2} />
    <Sfx id="whoosh" at={568} volume={0.26} />
    <Sfx id="pop" at={572} volume={0.2} />
    <Sfx id="pop" at={583} volume={0.2} />
    <Sfx id="pop" at={594} volume={0.2} />
    <Sfx id="whoosh" at={856} volume={0.26} />
    <Sfx id="pop" at={860} volume={0.2} />
    <Sfx id="pop" at={871} volume={0.2} />
    <Sfx id="pop" at={882} volume={0.2} />
    <Sfx id="thud" at={964} volume={0.34} />
    <Sfx id="whoosh" at={1144} volume={0.24} />
    <Sfx id="pop" at={1148} volume={0.2} />
    <Sfx id="pop" at={1159} volume={0.2} />
    <Sfx id="ding" at={1210} volume={0.22} />

    <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: UfwTuKhoaSshVps,
  durationInFrames: TOTAL,
};
