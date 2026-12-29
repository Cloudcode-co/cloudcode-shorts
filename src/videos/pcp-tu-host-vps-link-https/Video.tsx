import { Fragment } from "react";
import { TransitionSeries, linearTiming, type TransitionPresentation } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import {
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  flash,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { Scene } from "./scenes";
import {
  C,
  DROP_LOCAL_S12,
  LEN,
  SCENE_IDS,
  SLUG,
  STARTS,
  TOTAL,
  TRANSITION,
  VOICE_RANGES,
} from "./theme";

const TRANSITIONS = [
  () => whip(1),
  () => whip(-1),
  () => zoomPunch(),
  () => whip(1),
  () => whip(-1),
  () => zoomPunch(),
  () => whip(1),
  () => zoomPunch(),
  () => whip(-1),
  () => zoomPunch(),
  () => flash("#FFFFFF"),
  () => zoomPunch(),
];

const PcpTutorial: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <TransitionSeries>
      {SCENE_IDS.map((id, i) => {
        const last = i === SCENE_IDS.length - 1;
        const tail = last ? 0 : TRANSITION;
        return (
          <Fragment key={id}>
            <TransitionSeries.Sequence
              name={`${id} (${(LEN[id] / 60).toFixed(1)}s)`}
              durationInFrames={LEN[id] + tail}
            >
              <Scene id={id} sceneStart={STARTS[id]} tail={tail} />
              <Voice slug={SLUG} id={id} />
              <Sfx id="whoosh" at={0} volume={0.2} />
              {id === "s12" && (
                <>
                  <Sfx id="thud" at={DROP_LOCAL_S12} volume={0.5} />
                  <Sfx id="ding" at={DROP_LOCAL_S12 + 6} volume={0.22} />
                </>
              )}
            </TransitionSeries.Sequence>
            {!last && (
              <TransitionSeries.Transition
                presentation={TRANSITIONS[i]() as TransitionPresentation<Record<string, never>>}
                timing={linearTiming({ durationInFrames: TRANSITION })}
              />
            )}
          </Fragment>
        );
      })}
    </TransitionSeries>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: PcpTutorial,
  durationInFrames: TOTAL,
};
