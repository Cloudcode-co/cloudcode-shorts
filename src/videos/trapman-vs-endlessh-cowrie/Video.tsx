import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill, Sequence } from "remotion";
import { Brand, Music, Sfx, TikTokGuide, Voice, flash, whip, zoomPunch, type VideoDef, type VideoProps } from "../../kit";
import {
  COLORS,
  SCENE_FRAMES,
  SHOT_LENS,
  SLUG,
  TOTAL_FRAMES,
  TRANSITION_FRAMES,
  VOICE_RANGES,
} from "./palette";
import { Shot1Quiz } from "./shots/Shot1Quiz";
import { Shot2Maze } from "./shots/Shot2Maze";
import { Shot3Intel } from "./shots/Shot3Intel";
import { Shot4Outro } from "./shots/Shot4Outro";

const SCENE_IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11"] as const;

const TrapmanQuizVideo: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Shot 1: Quiz & Contenders" durationInFrames={SHOT_LENS.shot1 + TRANSITION_FRAMES}>
        <Shot1Quiz />
        <Brand />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={flash(COLORS.goldSoft)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence name="Shot 2: Reveal & Endless Maze" durationInFrames={SHOT_LENS.shot2 + TRANSITION_FRAMES}>
        <Shot2Maze />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence name="Shot 3: AI Intel & Install" durationInFrames={SHOT_LENS.shot3 + TRANSITION_FRAMES}>
        <Shot3Intel />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence name="Shot 4: Outro" durationInFrames={SHOT_LENS.shot4}>
        <Shot4Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {/* Exact timeline-locked voiceovers */}
    {SCENE_IDS.map((id) => (
      <Sequence
        key={id}
        name={`VO ${id}`}
        from={SCENE_FRAMES[id].start}
        durationInFrames={SCENE_FRAMES[id].len}
        layout="none"
      >
        <Voice slug={SLUG} id={id} />
      </Sequence>
    ))}

    {/* Sound effects */}
    <Sfx id="thud" at={0} volume={0.45} />
    <Sfx id="pop" at={96} volume={0.22} />
    <Sfx id="pop" at={127} volume={0.22} />
    <Sfx id="pop" at={158} volume={0.22} />
    <Sfx id="whoosh" at={425} volume={0.22} />
    <Sfx id="whoosh" at={948} volume={0.22} />
    <Sfx id="pixel" at={1324} volume={0.28} />
    <Sfx id="pixel" at={1385} volume={0.28} />
    <Sfx id="pixel" at={1446} volume={0.28} />
    <Sfx id="ding" at={1485} volume={0.38} />
    <Sfx id="pop" at={1485} volume={0.28} />
    <Sfx id="thud" at={2915} volume={0.45} />
    <Sfx id="whoosh" at={3698} volume={0.25} />
    <Sfx id="ding" at={4626} volume={0.25} />
    <Sfx id="whoosh" at={5709} volume={0.25} />

    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: TrapmanQuizVideo,
  durationInFrames: TOTAL_FRAMES,
};
