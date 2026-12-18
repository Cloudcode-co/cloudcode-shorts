import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import {
  Brand,
  flash,
  FPS,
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
import { Scene3Kfd, Scene4Shim } from "./scenes/ArchScenes";
import { Scene5AllReduce, Scene6Llama } from "./scenes/BenchScenes";
import { Scene7Zluda, Scene8Hardware } from "./scenes/CompareScenes";
import {
  S10_CMDS,
  S9_CMDS,
  Scene10Run,
  Scene11Outro,
  Scene9Install,
} from "./scenes/FinaleScenes";
import { Scene1Hook, Scene2Size } from "./scenes/OpeningScenes";
import {
  MAP,
  SCENE_TIMING,
  SLUG,
  TOTAL_FRAMES,
  TRANSITION_FRAMES,
  VOICE_RANGES,
} from "./theme";

const S3_DROP_LOCAL = Math.max(18, Math.round(MAP.drops[0] - SCENE_TIMING.s3.start));
const S8_PEAK_LOCAL = Math.round(80.062 * FPS) - SCENE_TIMING.s8.start;

const AmdaVideo: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0B0E" }}>
    <TransitionSeries>
      {/* S1: HOOK */}
      <TransitionSeries.Sequence name="s1 Hook" durationInFrames={SCENE_TIMING.s1.seqLen}>
        <Scene1Hook />
        <Voice slug={SLUG} id="s1" />
        <Brand />
        <Sfx id="thud" at={24} volume={0.34} />
        <Sfx id="pop" at={34} volume={0.24} />
        <Sfx id="pop" at={126} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s1 })}
      />

      {/* S2: RANK #5 — 7,21 MiB RUST */}
      <TransitionSeries.Sequence name="s2 #5 Size" durationInFrames={SCENE_TIMING.s2.seqLen}>
        <Scene2Size />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="thud" at={0} volume={0.4} />
        <Sfx id="pop" at={165} volume={0.26} />
        <Sfx id="pop" at={355} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s2 })}
      />

      {/* S3: RANK #4 — /dev/kfd (Beatmap Drop at local frame 35) */}
      <TransitionSeries.Sequence name="s3 #4 /dev/kfd" durationInFrames={SCENE_TIMING.s3.seqLen}>
        <Scene3Kfd />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" at={0} volume={0.24} />
        <Sfx id="thud" at={S3_DROP_LOCAL} volume={0.44} />
        <Sfx id="pop" at={290} volume={0.22} />
        <Sfx id="pixel" at={515} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s3 })}
      />

      {/* S4: RANK #4 PT.2 — SHIM PYTORCH / VLLM */}
      <TransitionSeries.Sequence name="s4 #4 Shim" durationInFrames={SCENE_TIMING.s4.seqLen}>
        <Scene4Shim />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="whoosh" at={0} volume={0.24} />
        <Sfx id="pop" at={224} volume={0.22} />
        <Sfx id="pop" at={322} volume={0.22} />
        <Sfx id="pop" at={412} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s4 })}
      />

      {/* S5: RANK #3 — ALLREDUCE 9,5x (Timeline Drop!) */}
      <TransitionSeries.Sequence name="s5 #3 AllReduce" durationInFrames={SCENE_TIMING.s5.seqLen}>
        <Scene5AllReduce />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="thud" at={0} volume={0.44} />
        <Sfx id="pop" at={56} volume={0.24} />
        <Sfx id="ding" at={250} volume={0.32} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s5 })}
      />

      {/* S6: RANK #3 PT.2 — QWEN2.5 vs QWEN4 */}
      <TransitionSeries.Sequence name="s6 #3 Llama" durationInFrames={SCENE_TIMING.s6.seqLen}>
        <Scene6Llama />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="whoosh" at={0} volume={0.24} />
        <Sfx id="ding" at={130} volume={0.26} />
        <Sfx id="thud" at={396} volume={0.34} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s6 })}
      />

      {/* S7: RANK #2 — AMDA vs ZLUDA */}
      <TransitionSeries.Sequence name="s7 #2 ZLUDA" durationInFrames={SCENE_TIMING.s7.seqLen}>
        <Scene7Zluda />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="thud" at={0} volume={0.4} />
        <Sfx id="pop" at={134} volume={0.24} />
        <Sfx id="pop" at={224} volume={0.22} />
        <Sfx id="pop" at={326} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s7 })}
      />

      {/* S8: RANK #2 PT.2 — RX 9070 XT WARNING */}
      <TransitionSeries.Sequence name="s8 #2 Hardware" durationInFrames={SCENE_TIMING.s8.seqLen}>
        <Scene8Hardware />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="whoosh" at={0} volume={0.24} />
        <Sfx id="thud" at={S8_PEAK_LOCAL} volume={0.4} />
        <Sfx id="pixel" at={316} volume={0.24} />
      </TransitionSeries.Sequence>

      {/* Champion Gold Flash into #1! */}
      <TransitionSeries.Transition
        presentation={flash("#FFF099")}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s8 })}
      />

      {/* S9: RANK #1 (GOLD) — INSTALL + amda doctor */}
      <TransitionSeries.Sequence name="s9 #1 Install" durationInFrames={SCENE_TIMING.s9.seqLen}>
        <Scene9Install />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="ding" at={0} volume={0.36} />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(S9_CMDS)} volume={0.3} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s9 })}
      />

      {/* S10: RANK #1 PT.2 (GOLD) — amda-run */}
      <TransitionSeries.Sequence name="s10 #1 amda-run" durationInFrames={SCENE_TIMING.s10.seqLen}>
        <Scene10Run />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="whoosh" at={0} volume={0.24} />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(S10_CMDS)} volume={0.3} />
        <Sfx id="pop" at={248} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES.s10 })}
      />

      {/* S11: OUTRO / CTA */}
      <TransitionSeries.Sequence name="s11 Outro" durationInFrames={SCENE_TIMING.s11.seqLen}>
        <Scene11Outro />
        <Voice slug={SLUG} id="s11" />
        <Sfx id="ding" at={24} volume={0.28} />
        <Sfx id="pop" at={240} volume={0.24} />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: AmdaVideo,
  durationInFrames: TOTAL_FRAMES,
};
