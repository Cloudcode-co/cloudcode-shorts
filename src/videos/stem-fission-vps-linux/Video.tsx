import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import {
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
  C,
  DUR,
  LEN,
  SCENE_IDS,
  SLUG,
  START,
  TOTAL_FRAMES,
  type SceneId,
} from "./theme";
import { Scene3Chunks, Scene1Hook, Scene2Stems } from "./scenes/Hook";
import { Scene4Vram, Scene5Pip, Scene6Uv, Scene7Wav } from "./scenes/Build";
import { Scene8Turn } from "./scenes/Turn";
import { Scene10Compare, Scene11Claims, Scene12Vps, Scene9Evidence } from "./scenes/Reveal";
import { Scene13Outro } from "./scenes/Outro";

// Transition length added after each scene (frames). The next scene still
// starts on its exact timeline.json frame because TransitionSeries overlaps
// the two sequences by this much.
const T: Record<Exclude<SceneId, "s13">, number> = {
  s1: 10,
  s2: 10,
  s3: 12,
  s4: 10,
  s5: 10,
  s6: 10,
  s7: 10,
  s8: 10,
  s9: 10,
  s10: 10,
  s11: 10,
  s12: 12,
};

// Which transition leads out of each scene. Calm dissolves everywhere except
// the quick zoom-punch into the turning point (s8).
const PUNCH_AFTER: SceneId[] = ["s7"];

const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  START[id],
  START[id] + Math.round(DUR[id] * FPS),
]);

const seqLen = (id: SceneId) => (id === "s13" ? LEN.s13 : LEN[id] + T[id]);

const transitionAfter = (id: SceneId) => {
  if (id === "s13") return null;
  const timing = linearTiming({ durationInFrames: T[id] });
  if (PUNCH_AFTER.includes(id)) {
    return <TransitionSeries.Transition presentation={zoomPunch()} timing={timing} />;
  }
  return <TransitionSeries.Transition presentation={fade()} timing={timing} />;
};

const StemFissionDocumentary: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <TransitionSeries>
      {/* s1 — Hook chapter: title card, 7 GB plate, footage */}
      <TransitionSeries.Sequence name="s1 Hook" durationInFrames={seqLen("s1")}>
        <Scene1Hook />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" at={0} volume={0.4} />
        <Sfx id="whoosh" at={84} volume={0.24} />
        <Sfx id="pop" at={84} volume={0.22} />
        <Sfx id="whoosh" at={232} volume={0.24} />
      </TransitionSeries.Sequence>
      {transitionAfter("s1")}

      {/* s2 — 4 stems + MIT */}
      <TransitionSeries.Sequence name="s2 Stems & MIT" durationInFrames={seqLen("s2")}>
        <Scene2Stems />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        {[100, 142, 182, 222].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.2} />
        ))}
        <Sfx id="thud" at={300} volume={0.3} />
        <Sfx id="ding" at={450} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s2")}

      {/* s3 — 8-second chunks */}
      <TransitionSeries.Sequence name="s3 Chunks" durationInFrames={seqLen("s3")}>
        <Scene3Chunks />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        {[42, 74, 106, 138].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.18} />
        ))}
        <Sfx id="thud" at={290} volume={0.3} />
        <Sfx id="ding" at={314} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s3")}

      {/* s4 — Build chapter: VRAM numbers and comparison table */}
      <TransitionSeries.Sequence name="s4 VRAM" durationInFrames={seqLen("s4")}>
        <Scene4Vram />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="thud" at={0} volume={0.4} />
        <Sfx id="whoosh" at={72} volume={0.22} />
        <Sfx id="pop" at={76} volume={0.22} />
        <Sfx id="thud" at={166} volume={0.26} />
        <Sfx id="whoosh" at={232} volume={0.22} />
        <Sfx id="thud" at={242} volume={0.34} />
        <Sfx id="whoosh" at={470} volume={0.22} />
        <Sfx id="pop" at={570} volume={0.26} />
        <Sfx id="ding" at={700} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s4")}

      {/* s5 — pip install */}
      <TransitionSeries.Sequence name="s5 pip" durationInFrames={seqLen("s5")}>
        <Scene5Pip />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="typing" at={0} volume={0.22} frames={68} />
        <Sfx id="pop" at={220} volume={0.2} />
        <Sfx id="pop" at={292} volume={0.2} />
        <Sfx id="whoosh" at={410} volume={0.22} />
        <Sfx id="typing" at={410} volume={0.22} frames={38} />
        <Sfx id="ding" at={472} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s5")}

      {/* s6 — uv path */}
      <TransitionSeries.Sequence name="s6 uv" durationInFrames={seqLen("s6")}>
        <Scene6Uv />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="typing" at={0} volume={0.22} frames={80} />
        <Sfx id="pop" at={138} volume={0.2} />
        <Sfx id="whoosh" at={252} volume={0.22} />
        <Sfx id="typing" at={252} volume={0.22} frames={38} />
        <Sfx id="pop" at={374} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s6")}

      {/* s7 — four WAV files */}
      <TransitionSeries.Sequence name="s7 WAV" durationInFrames={seqLen("s7")}>
        <Scene7Wav />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        {[88, 126, 164, 202].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.18} />
        ))}
        <Sfx id="whoosh" at={270} volume={0.22} />
        <Sfx id="thud" at={274} volume={0.32} />
        <Sfx id="whoosh" at={575} volume={0.22} />
        <Sfx id="pop" at={593} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s7")}

      {/* s8 — Turning point / Drop: quick cuts */}
      <TransitionSeries.Sequence name="s8 Turning point" durationInFrames={seqLen("s8")}>
        <Scene8Turn />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="thud" at={0} volume={0.42} />
        <Sfx id="whoosh" at={67} volume={0.26} />
        {[73, 91, 109, 127].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.2} />
        ))}
        <Sfx id="whoosh" at={187} volume={0.26} />
        <Sfx id="thud" at={189} volume={0.4} />
        <Sfx id="whoosh" at={277} volume={0.26} />
        <Sfx id="typing" at={277} volume={0.22} frames={66} />
        <Sfx id="whoosh" at={397} volume={0.26} />
        <Sfx id="thud" at={401} volume={0.4} />
        <Sfx id="whoosh" at={487} volume={0.26} />
        <Sfx id="typing" at={487} volume={0.22} frames={66} />
      </TransitionSeries.Sequence>
      {transitionAfter("s8")}

      {/* s9 — Reveal chapter: evidence and 14.97 dB */}
      <TransitionSeries.Sequence name="s9 Evidence" durationInFrames={seqLen("s9")}>
        <Scene9Evidence />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="thud" at={0} volume={0.4} />
        <Sfx id="whoosh" at={72} volume={0.22} />
        <Sfx id="pop" at={76} volume={0.2} />
        <Sfx id="pop" at={118} volume={0.2} />
        <Sfx id="pop" at={154} volume={0.2} />
        <Sfx id="whoosh" at={284} volume={0.22} />
        <Sfx id="thud" at={292} volume={0.32} />
        <Sfx id="pop" at={432} volume={0.2} />
        <Sfx id="pop" at={524} volume={0.2} />
        <Sfx id="whoosh" at={644} volume={0.22} />
        <Sfx id="thud" at={684} volume={0.36} />
        {[736, 752, 768, 784].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.18} />
        ))}
        <Sfx id="ding" at={822} volume={0.2} />
      </TransitionSeries.Sequence>
      {transitionAfter("s9")}

      {/* s10 — No head-to-head comparison */}
      <TransitionSeries.Sequence name="s10 Compare" durationInFrames={seqLen("s10")}>
        <Scene10Compare />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        {[4, 16, 28].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.18} />
        ))}
        <Sfx id="whoosh" at={270} volume={0.22} />
        <Sfx id="thud" at={348} volume={0.32} />
        <Sfx id="whoosh" at={570} volume={0.22} />
        {[580, 720, 770, 820, 892].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.18} />
        ))}
      </TransitionSeries.Sequence>
      {transitionAfter("s10")}

      {/* s11 — Author claims */}
      <TransitionSeries.Sequence name="s11 Claims" durationInFrames={seqLen("s11")}>
        <Scene11Claims />
        <Voice slug={SLUG} id="s11" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="pop" at={4} volume={0.2} />
        <Sfx id="ding" at={242} volume={0.22} />
        <Sfx id="whoosh" at={360} volume={0.22} />
        <Sfx id="thud" at={368} volume={0.32} />
        <Sfx id="whoosh" at={520} volume={0.22} />
        <Sfx id="pop" at={524} volume={0.22} />
      </TransitionSeries.Sequence>
      {transitionAfter("s11")}

      {/* s12 — VPS checklist + copyright */}
      <TransitionSeries.Sequence name="s12 VPS" durationInFrames={seqLen("s12")}>
        <Scene12Vps />
        <Voice slug={SLUG} id="s12" />
        <Sfx id="whoosh" at={0} volume={0.22} />
        <Sfx id="pop" at={282} volume={0.2} />
        <Sfx id="pop" at={352} volume={0.2} />
        <Sfx id="whoosh" at={420} volume={0.22} />
        <Sfx id="thud" at={424} volume={0.32} />
      </TransitionSeries.Sequence>
      {transitionAfter("s12")}

      {/* s13 — Outro */}
      <TransitionSeries.Sequence name="s13 Outro" durationInFrames={seqLen("s13")}>
        <Scene13Outro />
        <Voice slug={SLUG} id="s13" />
        <Sfx id="thud" at={0} volume={0.36} />
        <Sfx id="whoosh" at={176} volume={0.22} />
        <Sfx id="ding" at={190} volume={0.22} />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: StemFissionDocumentary,
  durationInFrames: TOTAL_FRAMES,
};
