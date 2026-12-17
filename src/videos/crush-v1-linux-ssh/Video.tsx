import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Sequence } from "remotion";
import {
  Brand,
  flash,
  Music,
  Sfx,
  TikTokGuide,
  TYPE_DELAY,
  typingFrames,
  Voice,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SHOT1_REVEAL_AT, Shot1Hook } from "./scenes/Shot1Hook";
import {
  SHOT2_DROP_AT,
  SHOT2_REVEAL_AT,
  SHOT2_TICK_1,
  SHOT2_TICK_2,
  SHOT2_TICK_3,
  Shot2InstallQuiz,
} from "./scenes/Shot2InstallQuiz";
import {
  SHOT3_CAVEAT_AT,
  SHOT3_S6_AT,
  Shot3Architecture,
} from "./scenes/Shot3Architecture";
import {
  SHOT4_KEY_PRESS,
  SHOT4_MCP_AT,
  SHOT4_S8_AT,
  SHOT4_S9_AT,
  Shot4ModelsCompare,
} from "./scenes/Shot4ModelsCompare";
import {
  SHOT5_DROP_CARD_AT,
  SHOT5_FINALE_BEAT,
  Shot5Outro,
} from "./scenes/Shot5Outro";
import {
  PALETTE,
  SCENES,
  SHOT_LENS,
  SHOT_STARTS,
  SLUG,
  TOTAL_FRAMES,
  TRANS_FRAMES,
  VOICE_RANGES,
  type SceneId,
} from "./theme";

const SCENE_IDS: SceneId[] = [
  "s1",
  "s2",
  "s3",
  "s4",
  "s5",
  "s6",
  "s7",
  "s8",
  "s9",
  "s10",
  "s11",
];

const INSTALL_TYPING_FRAMES = typingFrames(["npm install -g @charmland/crush"]);

const CrushV1LinuxSsh: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep }}>
    {/* 5 long shots ("Few long shots: 3–5 shots, each building up in place"),
        aligned to timeline.json music sections via overlapping transitions. */}
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="Shot 1: Quiz Hook (s1-s2)"
        durationInFrames={SHOT_LENS.shot1 + TRANS_FRAMES}
      >
        <Shot1Hook />
        <Brand />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS_FRAMES })}
      />

      <TransitionSeries.Sequence
        name="Shot 2: Install & Env Quiz (s3-s4)"
        durationInFrames={SHOT_LENS.shot2 + TRANS_FRAMES}
      >
        <Shot2InstallQuiz />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANS_FRAMES })}
      />

      <TransitionSeries.Sequence
        name="Shot 3: Unix Socket & Shared LSP (s5-s6)"
        durationInFrames={SHOT_LENS.shot3 + TRANS_FRAMES}
      >
        <Shot3Architecture />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash(PALETTE.gold)}
        timing={linearTiming({ durationInFrames: TRANS_FRAMES })}
      />

      <TransitionSeries.Sequence
        name="Shot 4: Models, Hyper, MCP & Compare (s7-s9)"
        durationInFrames={SHOT_LENS.shot4 + TRANS_FRAMES}
      >
        <Shot4ModelsCompare />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS_FRAMES })}
      />

      <TransitionSeries.Sequence
        name="Shot 5: Timers & Finale (s10-s11)"
        durationInFrames={SHOT_LENS.shot5}
      >
        <Shot5Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {/* Exact timeline.json voiceover tracks */}
    {SCENE_IDS.map((id) => (
      <Sequence
        key={id}
        from={SCENES[id].start}
        durationInFrames={SCENES[id].len}
        layout="none"
        name={`voice-track-${id}`}
      >
        <Voice slug={SLUG} id={id} />
      </Sequence>
    ))}

    {/* Background music track ducked cleanly under every voiceover clip */}
    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />

    {/* Quiet, purposeful sound effects synced to reveals, typing, countdown ticks & drops */}
    <Sfx id="thud" at={0} volume={0.32} />
    <Sfx id="ding" at={SHOT_STARTS.shot1 + SHOT1_REVEAL_AT} volume={0.3} />

    <Sfx id="whoosh" at={SHOT_STARTS.shot2} volume={0.28} />
    <Sfx
      id="typing"
      at={SHOT_STARTS.shot2 + TYPE_DELAY}
      frames={INSTALL_TYPING_FRAMES}
      volume={0.32}
    />
    <Sfx id="thud" at={SHOT_STARTS.shot2 + SHOT2_DROP_AT} volume={0.42} />
    <Sfx id="pixel" at={SHOT_STARTS.shot2 + SHOT2_TICK_3} volume={0.25} />
    <Sfx id="pixel" at={SHOT_STARTS.shot2 + SHOT2_TICK_2} volume={0.25} />
    <Sfx id="pixel" at={SHOT_STARTS.shot2 + SHOT2_TICK_1} volume={0.28} />
    <Sfx id="ding" at={SHOT_STARTS.shot2 + SHOT2_REVEAL_AT} volume={0.34} />

    <Sfx id="whoosh" at={SHOT_STARTS.shot3} volume={0.28} />
    <Sfx id="pop" at={SHOT_STARTS.shot3 + SHOT3_S6_AT} volume={0.26} />
    <Sfx id="thud" at={SHOT_STARTS.shot3 + SHOT3_CAVEAT_AT} volume={0.3} />

    <Sfx id="whoosh" at={SHOT_STARTS.shot4} volume={0.28} />
    <Sfx id="pop" at={SHOT_STARTS.shot4 + SHOT4_KEY_PRESS} volume={0.3} />
    <Sfx id="pop" at={SHOT_STARTS.shot4 + SHOT4_S8_AT} volume={0.24} />
    <Sfx id="pop" at={SHOT_STARTS.shot4 + SHOT4_MCP_AT} volume={0.26} />
    <Sfx id="whoosh" at={SHOT_STARTS.shot4 + SHOT4_S9_AT} volume={0.24} />

    <Sfx id="whoosh" at={SHOT_STARTS.shot5} volume={0.28} />
    <Sfx id="thud" at={SHOT_STARTS.shot5 + SHOT5_DROP_CARD_AT} volume={0.3} />
    <Sfx id="ding" at={SHOT_STARTS.shot5 + SHOT5_FINALE_BEAT} volume={0.32} />

    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: CrushV1LinuxSsh,
  durationInFrames: TOTAL_FRAMES,
};
