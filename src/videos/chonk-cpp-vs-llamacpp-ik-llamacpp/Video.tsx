import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, Sequence } from "remotion";
import {
  flash,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { Shot1Fit } from "./Shot1Fit";
import { Shot2Stream } from "./Shot2Stream";
import { Shot3Trap } from "./Shot3Trap";
import { Shot4Spec } from "./Shot4Spec";
import { Shot5Launch } from "./Shot5Launch";
import {
  MAP,
  PALETTE,
  SCENES,
  SHOTS,
  SLUG,
  TOTAL_FRAMES,
  TRANSITION_FRAMES,
  VOICE_RANGES,
  type SceneId,
} from "./styles";

const SCENE_IDS: SceneId[] = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"];

const ChonkSimulation: React.FC<VideoProps> = ({ guide }) => {
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.void }}>
      {/* Five continuous long shots matching timeline.json sections and exact scene starts */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SHOTS.fit.len + TRANSITION_FRAMES}>
          <Shot1Fit />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={zoomPunch()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={SHOTS.stream.len + TRANSITION_FRAMES}>
          <Shot2Stream />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={SHOTS.trap.len + TRANSITION_FRAMES}>
          <Shot3Trap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={t} />

        <TransitionSeries.Sequence durationInFrames={SHOTS.spec.len + TRANSITION_FRAMES}>
          <Shot4Spec />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={flash("#E0F2FE")} timing={t} />

        <TransitionSeries.Sequence durationInFrames={SHOTS.launch.len}>
          <Shot5Launch />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Global voiceover clips locked to exact timeline.json scene starts */}
      {SCENE_IDS.map((id) => (
        <Sequence
          key={id}
          from={SCENES[id].start}
          durationInFrames={SCENES[id].len}
          layout="none"
          name={`voice-${id}`}
        >
          <Voice slug={SLUG} id={id} />
        </Sequence>
      ))}

      {/* Background music ducked automatically under every voiceover line */}
      <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />

      {/* Subtle SFX on transitions, big beatmap drop, and server health ready */}
      <Sfx id="whoosh" at={SHOTS.stream.start - 4} volume={0.26} />
      <Sfx id="thud" at={MAP.drops[0]} volume={0.34} />
      <Sfx id="whoosh" at={SHOTS.spec.start - 4} volume={0.24} />
      <Sfx id="ding" at={SHOTS.launch.start} volume={0.26} />
      <Sfx id="ding" at={SCENES.s9.start + 135} volume={0.24} />

      {guide && <TikTokGuide />}
    </AbsoluteFill>
  );
};

export const video: VideoDef = {
  id: SLUG,
  component: ChonkSimulation,
  durationInFrames: TOTAL_FRAMES,
};
