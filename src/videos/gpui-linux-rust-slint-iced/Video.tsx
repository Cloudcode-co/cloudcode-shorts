import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import {
  Music,
  Sfx,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { Desk, broadcastWipe } from "./bits";
import { ShotGpui } from "./scenes/Gpui";
import { ShotIced } from "./scenes/Iced";
import { ShotOutro } from "./scenes/Outro";
import { ShotSlint } from "./scenes/Slint";
import { SLUG } from "./theme";
import {
  LEN,
  SC,
  TOTAL,
  TRANSITION,
  VOICE_RANGES,
  beatIn,
} from "./timing";

const A = LEN[0] + LEN[1] + LEN[2] + LEN[3] + LEN[4] + LEN[5] + TRANSITION;
const B = LEN[6] + TRANSITION;
const C = LEN[7] + LEN[8] + TRANSITION;
const D = LEN[9];

const GpuiStory: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#030A15" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="GPUI 1/3" durationInFrames={A}>
        <ShotGpui />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={broadcastWipe()}
        timing={linearTiming({ durationInFrames: TRANSITION })}
      />
      <TransitionSeries.Sequence name="Slint 2/3" durationInFrames={B}>
        <ShotSlint />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={broadcastWipe()}
        timing={linearTiming({ durationInFrames: TRANSITION })}
      />
      <TransitionSeries.Sequence name="Iced 3/3" durationInFrames={C}>
        <ShotIced />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={broadcastWipe()}
        timing={linearTiming({ durationInFrames: TRANSITION })}
      />
      <TransitionSeries.Sequence name="Outro" durationInFrames={D}>
        <ShotOutro />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    <Desk />
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />

    <Sfx id="thud" at={0} volume={0.34} />
    <Sfx id="pop" at={8} volume={0.22} />
    <Sfx id="pop" at={SC.s2 + 10} volume={0.22} />
    <Sfx id="whoosh" at={SC.s7} volume={0.28} />
    <Sfx id="ding" at={SC.s7 + 26} volume={0.3} />
    <Sfx id="pop" at={SC.s7 + 100} volume={0.2} />
    <Sfx id="whoosh" at={SC.s8} volume={0.28} />
    <Sfx id="pop" at={SC.s8 + 34} volume={0.2} />
    {[0.12, 0.45, 0.72].map((frac) => (
      <Sfx key={frac} id="pop" at={SC.s9 + beatIn("s9", frac)} volume={0.2} />
    ))}
    <Sfx id="whoosh" at={SC.s10} volume={0.3} />
    <Sfx id="ding" at={SC.s10 + 70} volume={0.3} />

    {guide ? <TikTokGuide /> : null}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: GpuiStory,
  durationInFrames: TOTAL,
};
