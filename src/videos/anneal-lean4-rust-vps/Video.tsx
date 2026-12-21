import { AbsoluteFill, Series } from "remotion";
import { Brand, Music, Sfx, TikTokGuide, Voice, FPS, type VideoDef, type VideoProps } from "../../kit";
import VO from "./durations.json";
import script from "./script.json";
import { SLUG } from "./palette";
import { Hook } from "./scenes/Hook";
import { Turn } from "./scenes/Turn";
import {
  Alpha,
  Anchors,
  Explain,
  Nix,
  NIX_TYPING,
  Outro,
  Rivals,
  Rocq,
  Sandbox,
  Scoped,
  SpecTrap,
  Tcb,
  Three,
} from "./scenes/Scenes";

// Scene lengths straight from timeline.json so the music lands on the story:
// every scene starts on its `start`, the big moment on the Reveal's first frame.
const LEN: Record<string, number> = {
  s1: 297,
  s2: 574,
  s3: 705,
  s4: 783,
  s5: 460,
  s6: 522,
  s7: 542,
  s8: 546,
  s9: 718,
  s10: 738,
  s11: 546,
  s12: 872,
  s13: 589,
  s14: 497,
};
// The outro holds a beat longer after its line.
LEN.s14 += 90;

const TOTAL = Object.values(LEN).reduce((sum, n) => sum + n, 0);

const ranges = (() => {
  const out: [number, number][] = [];
  let at = 0;
  for (const s of script.scenes) {
    const len = LEN[s.id] ?? 300;
    out.push([at, at + Math.round((VO[s.id as keyof typeof VO] ?? 0) * FPS)]);
    at += len;
  }
  return out;
})();

const Anneal: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="s1-hook" durationInFrames={LEN.s1}>
        <Hook len={LEN.s1} />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" volume={0.5} />
        <Sfx id="pop" at={150} volume={0.22} />
        <Brand />
      </Series.Sequence>

      <Series.Sequence name="s2-explain" durationInFrames={LEN.s2}>
        <Explain len={LEN.s2} />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" />
        <Sfx id="pop" at={290} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="s3-three" durationInFrames={LEN.s3}>
        <Three len={LEN.s3} />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" />
        <Sfx id="pop" at={300} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="s4-nix" durationInFrames={LEN.s4}>
        <Nix len={LEN.s4} />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="whoosh" />
        <Sfx id="typing" at={60} frames={NIX_TYPING} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="s5-scoped" durationInFrames={LEN.s5}>
        <Scoped len={LEN.s5} />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s6-fail" durationInFrames={LEN.s6}>
        <Turn len={LEN.s6} />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="thud" volume={0.6} />
        <Sfx id="pixel" at={2} volume={0.28} />
      </Series.Sequence>

      <Series.Sequence name="s7-tcb" durationInFrames={LEN.s7}>
        <Tcb len={LEN.s7} />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s8-anchors" durationInFrames={LEN.s8}>
        <Anchors len={LEN.s8} />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s9-sandbox" durationInFrames={LEN.s9}>
        <Sandbox len={LEN.s9} />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s10-alpha" durationInFrames={LEN.s10}>
        <Alpha len={LEN.s10} />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s11-trap" durationInFrames={LEN.s11}>
        <SpecTrap len={LEN.s11} />
        <Voice slug={SLUG} id="s11" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s12-rivals" durationInFrames={LEN.s12}>
        <Rivals len={LEN.s12} />
        <Voice slug={SLUG} id="s12" />
        <Sfx id="whoosh" />
        <Sfx id="pop" at={120} volume={0.2} />
        <Sfx id="pop" at={300} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s13-rocq" durationInFrames={LEN.s13}>
        <Rocq len={LEN.s13} />
        <Voice slug={SLUG} id="s13" />
        <Sfx id="whoosh" />
      </Series.Sequence>

      <Series.Sequence name="s14-outro" durationInFrames={LEN.s14}>
        <Outro len={LEN.s14} />
        <Voice slug={SLUG} id="s14" />
        <Sfx id="whoosh" />
        <Sfx id="ding" at={28} volume={0.3} />
      </Series.Sequence>
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={ranges} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Anneal,
  durationInFrames: TOTAL,
};
