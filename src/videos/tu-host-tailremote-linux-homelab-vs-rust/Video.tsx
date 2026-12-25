import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import {
  Brand,
  FPS,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import {
  S2_DROP_LOCAL,
  Scene1Hook,
  Scene2WeightAndDrop,
  Scene3NetworkP2P,
} from "./scenes/OpeningScenes";
import {
  Scene4Benchmark,
  Scene5Tradeoffs,
  Scene6LinuxWayland,
} from "./scenes/RevealScenes";
import {
  Scene10FirewallDerp,
  Scene11Outro,
  Scene7Install,
  Scene8Connect,
  Scene9VirtualDisplay,
} from "./scenes/SetupScenes";
import {
  C,
  DURATIONS,
  SCENE_IDS,
  SCENE_LEN,
  SCENE_START,
  SLUG,
  TOTAL_FRAMES,
} from "./theme";

// Transition durations (frames) between consecutive scenes.
// Each scene before a transition extends by T so the next scene still starts
// on its exact timeline.json `start` frame and total duration stays 6660f.
const T = {
  s1: 10, // fade
  s2: 10, // fade
  s3: 10, // zoomPunch into Reveal turning point (s4)
  s4: 10, // fade
  s5: 10, // fade
  s6: 10, // wipe into Setup section (s7)
  s7: 10, // slide Step 1 -> Step 2
  s8: 10, // slide Step 2 -> Step 3
  s9: 10, // fade into Firewall warning (s10)
  s10: 12, // fade into Outro (s11)
} as const;

const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  SCENE_START[id],
  SCENE_START[id] + Math.round(DURATIONS[id] * FPS),
]);

const TailRemoteDocumentary: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <TransitionSeries>
      {/* s1 — Hook */}
      <TransitionSeries.Sequence name="s1 Hook" durationInFrames={SCENE_LEN.s1 + T.s1}>
        <Scene1Hook totalLen={SCENE_LEN.s1 + T.s1} />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" at={0} volume={0.32} />
        <Sfx id="pop" at={85} volume={0.22} />
        <Sfx id="ding" at={166} volume={0.22} />
        <Brand />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T.s1 })}
      />

      {/* s2 — Weight Comparison & Music Drop */}
      <TransitionSeries.Sequence name="s2 Weight & C11" durationInFrames={SCENE_LEN.s2 + T.s2}>
        <Scene2WeightAndDrop totalLen={SCENE_LEN.s2 + T.s2} />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="thud" at={S2_DROP_LOCAL} volume={0.42} />
        <Sfx id="ding" at={S2_DROP_LOCAL + 4} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T.s2 })}
      />

      {/* s3 — Network P2P (7443 & 7444) */}
      <TransitionSeries.Sequence name="s3 Network P2P" durationInFrames={SCENE_LEN.s3 + T.s3}>
        <Scene3NetworkP2P totalLen={SCENE_LEN.s3 + T.s3} />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="pop" at={86} volume={0.22} />
        <Sfx id="pop" at={446} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: T.s3 })}
      />

      {/* s4 — Reveal: 240ms Cross-Continental Benchmark */}
      <TransitionSeries.Sequence name="s4 Benchmark" durationInFrames={SCENE_LEN.s4 + T.s4}>
        <Scene4Benchmark totalLen={SCENE_LEN.s4 + T.s4} />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="thud" at={0} volume={0.34} />
        <Sfx id="ding" at={168} volume={0.28} />
        <Sfx id="pop" at={258} volume={0.24} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T.s4 })}
      />

      {/* s5 — Honest Trade-offs: Gamepad & 4:4:4 */}
      <TransitionSeries.Sequence name="s5 Trade-offs" durationInFrames={SCENE_LEN.s5 + T.s5}>
        <Scene5Tradeoffs totalLen={SCENE_LEN.s5 + T.s5} />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="pop" at={178} volume={0.2} />
        <Sfx id="pop" at={290} volume={0.2} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T.s5 })}
      />

      {/* s6 — Linux & Wayland Requirements */}
      <TransitionSeries.Sequence name="s6 Linux Wayland" durationInFrames={SCENE_LEN.s6 + T.s6}>
        <Scene6LinuxWayland totalLen={SCENE_LEN.s6 + T.s6} />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="thud" at={90} volume={0.28} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: T.s6 })}
      />

      {/* s7 — Setup Step 1: Install .deb */}
      <TransitionSeries.Sequence name="s7 Setup Install" durationInFrames={SCENE_LEN.s7 + T.s7}>
        <Scene7Install totalLen={SCENE_LEN.s7 + T.s7} />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="whoosh" at={0} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: T.s7 })}
      />

      {/* s8 — Setup Step 2: Connect & Direct LAN */}
      <TransitionSeries.Sequence name="s8 Setup Connect" durationInFrames={SCENE_LEN.s8 + T.s8}>
        <Scene8Connect totalLen={SCENE_LEN.s8 + T.s8} />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="whoosh" at={0} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: T.s8 })}
      />

      {/* s9 — Setup Step 3: Headless Virtual Display */}
      <TransitionSeries.Sequence name="s9 Virtual Display" durationInFrames={SCENE_LEN.s9 + T.s9}>
        <Scene9VirtualDisplay totalLen={SCENE_LEN.s9 + T.s9} />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="whoosh" at={0} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T.s9 })}
      />

      {/* s10 — Firewall TCP 7443 + UDP & DERP Relay */}
      <TransitionSeries.Sequence name="s10 Firewall DERP" durationInFrames={SCENE_LEN.s10 + T.s10}>
        <Scene10FirewallDerp totalLen={SCENE_LEN.s10 + T.s10} />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="thud" at={0} volume={0.3} />
        <Sfx id="pop" at={172} volume={0.22} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: T.s10 })}
      />

      {/* s11 — Outro */}
      <TransitionSeries.Sequence name="s11 Outro" durationInFrames={SCENE_LEN.s11}>
        <Scene11Outro totalLen={SCENE_LEN.s11} />
        <Voice slug={SLUG} id="s11" />
        <Sfx id="whoosh" at={0} volume={0.2} />
        <Sfx id="ding" at={90} volume={0.24} />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: TailRemoteDocumentary,
  durationInFrames: TOTAL_FRAMES,
};
