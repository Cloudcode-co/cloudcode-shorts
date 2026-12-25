import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import {
  Brand,
  Music,
  Sfx,
  TYPE_DELAY,
  TikTokGuide,
  Voice,
  flash,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import {
  MOTTY_TYPING_FRAMES,
  S3_DROP_LOCAL,
  Scene3AllInOne,
  Scene4Docker,
  Scene5Security,
} from "./scenes/AllInOneAndDeploy";
import { Scene8Guacamole, Scene9Nexterm } from "./scenes/CompareRivals";
import { Scene10Outro } from "./scenes/GoldOutro";
import { Scene1Hook, Scene2Problem } from "./scenes/HookAndProblem";
import { Scene6Tunnels, Scene7AIMcp } from "./scenes/TunnelsAndAI";
import {
  SCENE_TIMING,
  SLUG,
  TOTAL_FRAMES,
  TRANSITION_DURATIONS,
  VOICE_RANGES,
} from "./theme";

const MottyDockerVsGuacamoleNexterm: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0E16" }}>
    <TransitionSeries>
      {/* s1: Hook (#5) — carries <Brand /> on dark background */}
      <TransitionSeries.Sequence name="s1 Hook" durationInFrames={SCENE_TIMING.s1.seqDur}>
        <Scene1Hook />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" at={0} volume={0.42} />
        <Sfx id="pop" at={45} volume={0.25} />
        <Sfx id="pop" at={118} volume={0.25} />
        <Brand />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s1 })}
      />

      {/* s2: Motty Go & App Sprawl (#5) */}
      <TransitionSeries.Sequence name="s2 Problem" durationInFrames={SCENE_TIMING.s2.seqDur}>
        <Scene2Problem />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="pop" at={266} volume={0.26} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s2 })}
      />

      {/* s3: Chapter #4 + Music Drop All-in-one Workbench */}
      <TransitionSeries.Sequence name="s3 AllInOne" durationInFrames={SCENE_TIMING.s3.seqDur}>
        <Scene3AllInOne />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="thud" at={0} volume={0.40} />
        <Sfx id="thud" at={S3_DROP_LOCAL} volume={0.48} />
        <Sfx id="ding" at={S3_DROP_LOCAL + 4} volume={0.28} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s3 })}
      />

      {/* s4: 1-line Docker Deploy (#4) with exact Terminal typing SFX */}
      <TransitionSeries.Sequence name="s4 Docker" durationInFrames={SCENE_TIMING.s4.seqDur}>
        <Scene4Docker />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="typing" at={TYPE_DELAY} frames={MOTTY_TYPING_FRAMES} volume={0.28} />
        <Sfx id="pop" at={180} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s4 })}
      />

      {/* s5: Vault & TLS Security (#4) */}
      <TransitionSeries.Sequence name="s5 Security" durationInFrames={SCENE_TIMING.s5.seqDur}>
        <Scene5Security />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="ding" at={350} volume={0.26} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s5 })}
      />

      {/* s6: Chapter #3 — Tunnels & VNC/RDP */}
      <TransitionSeries.Sequence name="s6 Tunnels" durationInFrames={SCENE_TIMING.s6.seqDur}>
        <Scene6Tunnels />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="thud" at={0} volume={0.42} />
        <Sfx id="pop" at={355} volume={0.24} />
        <Sfx id="pop" at={390} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s6 })}
      />

      {/* s7: AI Risk-Graded & MCP Loopback (#3) */}
      <TransitionSeries.Sequence name="s7 AI MCP" durationInFrames={SCENE_TIMING.s7.seqDur}>
        <Scene7AIMcp />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="whoosh" at={0} volume={0.26} />
        <Sfx id="pop" at={205} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s7 })}
      />

      {/* s8: Chapter #2 — Compare Apache Guacamole */}
      <TransitionSeries.Sequence name="s8 Guacamole" durationInFrames={SCENE_TIMING.s8.seqDur}>
        <Scene8Guacamole />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="thud" at={0} volume={0.44} />
        <Sfx id="pop" at={76} volume={0.26} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s8 })}
      />

      {/* s9: Compare Nexterm (#2) */}
      <TransitionSeries.Sequence name="s9 Nexterm" durationInFrames={SCENE_TIMING.s9.seqDur}>
        <Scene9Nexterm />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="whoosh" at={0} volume={0.28} />
        <Sfx id="pop" at={440} volume={0.25} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={flash("#FFE694")}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATIONS.s9 })}
      />

      {/* s10: Chapter #1 Gold Treatment & Final Verdict */}
      <TransitionSeries.Sequence name="s10 Outro" durationInFrames={SCENE_TIMING.s10.seqDur}>
        <Scene10Outro />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="thud" at={0} volume={0.46} />
        <Sfx id="ding" at={68} volume={0.34} />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: MottyDockerVsGuacamoleNexterm,
  durationInFrames: TOTAL_FRAMES,
};
