import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import {
  Music,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
  flash,
  whip,
  zoomPunch,
} from "../../kit";
import {
  S1_LEN,
  S2_LEN,
  S3_LEN,
  S4_LEN,
  S5_LEN,
  SLUG,
  TOTAL_FRAMES,
  T_1_2,
  T_2_3,
  T_3_4,
  T_4_5,
} from "./data";
import {
  Scene1Hook,
  Scene2Build,
  Scene3Reveal,
  Scene4Panic,
  Scene5Reinstall,
} from "./scenes";

const QuenMoPort22Ufw: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#070C0E" }}>
    {/* Silent meme format: no Voice, music loud at 0.55 */}
    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={[]} level={0.55} />

    {/* Each preceding scene adds its transition overlap so every scene starts on its exact timeline.json start. */}
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={S1_LEN + T_1_2}>
        <Scene1Hook />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: T_1_2 })}
      />

      <TransitionSeries.Sequence durationInFrames={S2_LEN + T_2_3}>
        <Scene2Build />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash("#FFFFFF")}
        timing={linearTiming({ durationInFrames: T_2_3 })}
      />

      <TransitionSeries.Sequence durationInFrames={S3_LEN + T_3_4}>
        <Scene3Reveal />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: T_3_4 })}
      />

      <TransitionSeries.Sequence durationInFrames={S4_LEN + T_4_5}>
        <Scene4Panic />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T_4_5 })}
      />

      <TransitionSeries.Sequence durationInFrames={S5_LEN}>
        <Scene5Reinstall />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: QuenMoPort22Ufw,
  durationInFrames: TOTAL_FRAMES,
};
