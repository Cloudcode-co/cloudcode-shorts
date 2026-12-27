import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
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
import { CHAPTER_CARD_DUR } from "./StudioKit";
import { S4_DROP_LOCAL, SceneBenchmarkDrop, SceneOpenCodeRace } from "./scenes/SceneBenchmarks";
import { SceneFreehandDesign, SceneSelfControl } from "./scenes/SceneDesign";
import { SceneHook } from "./scenes/SceneHook";
import { INSTALL_COMMANDS, SceneFinale, SceneInstall } from "./scenes/SceneOutro";
import { SceneTradeoffs, SceneVpsWarning } from "./scenes/SceneTradeoffs";
import { SCENE_LEN, SLUG, TOTAL_FRAMES, TRANS_DUR, VOICE_RANGES } from "./theme";

const TYPING_LEN = typingFrames(INSTALL_COMMANDS);

// Every scene gets its exact timeline.json nominal duration PLUS the overlap of
// the transition following it, so every scene starts on its exact timeline.json
// start frame and lands on the music section changes.
const seqDur = (idx: number, nominal: number) =>
  nominal + (idx < TRANS_DUR.length ? TRANS_DUR[idx] : 0);

const FreehandVsClaudeCodeOpenCode: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <TransitionSeries>
      {/* s1: Hook (Section 1 — 0.00s) */}
      <TransitionSeries.Sequence name="s1: Hook" durationInFrames={seqDur(0, SCENE_LEN.s1)}>
        <SceneHook />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" at={0} volume={0.35} />
        <Sfx id="pop" at={34} volume={0.22} />
        <Sfx id="pop" at={90} volume={0.22} />
        <Sfx id="pop" at={146} volume={0.25} />
        <Brand />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash("#FFE58F")}
        timing={linearTiming({ durationInFrames: TRANS_DUR[0] })}
      />

      {/* s2: Build / Chapter 1 — Freehand 1 bash + 200 words (4.061s) */}
      <TransitionSeries.Sequence name="s2: Freehand Design" durationInFrames={seqDur(1, SCENE_LEN.s2)}>
        <SceneFreehandDesign />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" at={0} volume={0.3} />
        <Sfx id="ding" at={294} volume={0.34} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANS_DUR[1] })}
      />

      {/* s3: Model Self-Control (13.869s) */}
      <TransitionSeries.Sequence name="s3: Self Control" durationInFrames={seqDur(2, SCENE_LEN.s3)}>
        <SceneSelfControl />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="pop" at={175} volume={0.24} />
        <Sfx id="ding" at={345} volume={0.28} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS_DUR[2] })}
      />

      {/* s4: Reveal / Chapter 2 — -45% & Terminal-Bench 4 DROP JACKPOT (23.285s) */}
      <TransitionSeries.Sequence name="s4: Benchmark Drop" durationInFrames={seqDur(3, SCENE_LEN.s4)}>
        <SceneBenchmarkDrop />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="whoosh" at={0} volume={0.3} />
        <Sfx id="pop" at={S4_DROP_LOCAL - 155} volume={0.25} />
        <Sfx id="pop" at={S4_DROP_LOCAL - 108} volume={0.25} />
        <Sfx id="pop" at={S4_DROP_LOCAL - 61} volume={0.28} />
        <Sfx id="ding" at={S4_DROP_LOCAL} volume={0.42} />
        <Sfx id="thud" at={S4_DROP_LOCAL} volume={0.38} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANS_DUR[3] })}
      />

      {/* s5: OpenCode vs Freehand PDF 78 Pages Race (35.914s) */}
      <TransitionSeries.Sequence name="s5: OpenCode Race" durationInFrames={seqDur(4, SCENE_LEN.s5)}>
        <SceneOpenCodeRace />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="thud" at={225} volume={0.26} />
        <Sfx id="ding" at={540} volume={0.34} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANS_DUR[4] })}
      />

      {/* s6: Claude Code & OpenCode Strengths + Lower-Tier Reversal (49.980s) */}
      <TransitionSeries.Sequence name="s6: Tradeoffs" durationInFrames={seqDur(5, SCENE_LEN.s6)}>
        <SceneTradeoffs />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="pop" at={60} volume={0.22} />
        <Sfx id="pop" at={315} volume={0.22} />
        <Sfx id="ding" at={540} volume={0.3} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS_DUR[5] })}
      />

      {/* s7: VPS Linux No-Sandbox Security Warning (63.471s) */}
      <TransitionSeries.Sequence name="s7: VPS Warning" durationInFrames={seqDur(6, SCENE_LEN.s7)}>
        <SceneVpsWarning />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="thud" at={0} volume={0.35} />
        <Sfx id="thud" at={150} volume={0.3} />
        <Sfx id="ding" at={380} volume={0.32} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash("#29D3FF")}
        timing={linearTiming({ durationInFrames: TRANS_DUR[6] })}
      />

      {/* s8: Outro / Chapter 3 — 3 Linux Install Commands (73.697s) */}
      <TransitionSeries.Sequence name="s8: Install" durationInFrames={seqDur(7, SCENE_LEN.s8)}>
        <SceneInstall />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="whoosh" at={0} volume={0.28} />
        <Sfx
          id="typing"
          at={CHAPTER_CARD_DUR + TYPE_DELAY}
          frames={TYPING_LEN}
          volume={0.28}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANS_DUR[7] })}
      />

      {/* s9: Audience Poll Finale (81.990s) */}
      <TransitionSeries.Sequence name="s9: Finale" durationInFrames={seqDur(8, SCENE_LEN.s9)}>
        <SceneFinale />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="whoosh" at={0} volume={0.24} />
        <Sfx id="ding" at={250} volume={0.3} />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: FreehandVsClaudeCodeOpenCode,
  durationInFrames: TOTAL_FRAMES,
};
