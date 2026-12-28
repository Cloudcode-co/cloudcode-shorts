import { AbsoluteFill, Series } from "remotion";
import { Music, Sfx, TikTokGuide, Voice, FPS, type VideoDef, type VideoProps } from "../../kit";
import VO from "./durations.json";
import timeline from "./timeline.json";
import script from "./script.json";
import { SLUG } from "./palette";
import {
  BREW_TYPING,
  CARGO_TYPING,
  S1Hook,
  S2WhatsNew,
  S3HowItDraws,
  S4Numbers,
  S5Brew,
  S6Vps,
  S7Cargo,
  VPS_TYPING,
} from "./scenes/ScenesA";
import {
  RATE_AT,
  RATE_TYPING,
  S8Rate,
  S9Turning,
  S10InputGuard,
  S11Speed,
  S12PerClipScene,
  S13Release,
  S14Outro,
} from "./scenes/ScenesB";

// Scene lengths straight from timeline.json (Math.round(length * FPS)) so the
// music sections land where the story does.
const LEN = Object.fromEntries(
  Object.entries(timeline.scenes).map(([id, s]) => [id, Math.round(s.length * FPS)]),
) as Record<string, number>;

const TOTAL = script.scenes.reduce((sum, s) => sum + LEN[s.id], 0);

// Frames where the voice is talking, for ducking the music.
const VOICE_RANGES: [number, number][] = (() => {
  const out: [number, number][] = [];
  let at = 0;
  for (const s of script.scenes) {
    const secs = (VO as Record<string, number>)[s.id] ?? 0;
    out.push([at, at + Math.round(secs * FPS)]);
    at += LEN[s.id];
  }
  return out;
})();

const SuperGifDoc: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="s1-hook" durationInFrames={LEN.s1}>
        <S1Hook len={LEN.s1} />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" at={0} volume={0.4} />
        <Sfx id="whoosh" at={139} volume={0.24} />
        <Sfx id="thud" at={259} volume={0.48} />
      </Series.Sequence>

      <Series.Sequence name="s2-rust-encoder" durationInFrames={LEN.s2}>
        <S2WhatsNew len={LEN.s2} />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" at={308} volume={0.24} />
        <Sfx id="pop" at={428} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="s3-how-it-draws" durationInFrames={LEN.s3}>
        <S3HowItDraws len={LEN.s3} />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" at={79} volume={0.24} />
        <Sfx id="pop" at={199} volume={0.22} />
        <Sfx id="pop" at={319} volume={0.22} />
        <Sfx id="ding" at={439} volume={0.24} />
      </Series.Sequence>

      <Series.Sequence name="s4-bdr-rate" durationInFrames={LEN.s4}>
        <S4Numbers len={LEN.s4} />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="whoosh" at={206} volume={0.24} />
        <Sfx id="pop" at={326} volume={0.2} />
        <Sfx id="thud" at={446} volume={0.42} />
        <Sfx id="pop" at={566} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s5-homebrew" durationInFrames={LEN.s5}>
        <S5Brew len={LEN.s5} />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="typing" at={16} frames={BREW_TYPING} volume={0.2} />
        <Sfx id="pop" at={223} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s6-vps-linux" durationInFrames={LEN.s6}>
        <S6Vps len={LEN.s6} typingAt={110} />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="pop" at={62} volume={0.2} />
        <Sfx id="typing" at={126} frames={VPS_TYPING} volume={0.2} />
        <Sfx id="pop" at={280} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s7-cargo-build" durationInFrames={LEN.s7}>
        <S7Cargo len={LEN.s7} />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="typing" at={16} frames={CARGO_TYPING} volume={0.2} />
        <Sfx id="pop" at={150} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s8-rate" durationInFrames={LEN.s8}>
        <S8Rate len={LEN.s8} />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="pop" at={140} volume={0.22} />
        <Sfx id="pop" at={250} volume={0.22} />
        <Sfx id="typing" at={RATE_AT + 16} frames={RATE_TYPING} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s9-turning-point" durationInFrames={LEN.s9}>
        <S9Turning len={LEN.s9} />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="whoosh" at={68} volume={0.24} />
        <Sfx id="pop" at={187} volume={0.22} />
        <Sfx id="pop" at={307} volume={0.2} />
        <Sfx id="thud" at={427} volume={0.52} />
        <Sfx id="pop" at={547} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="s10-input-guard" durationInFrames={LEN.s10}>
        <S10InputGuard len={LEN.s10} />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="whoosh" at={130} volume={0.24} />
        <Sfx id="thud" at={252} volume={0.36} />
        <Sfx id="pop" at={320} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s11-speed" durationInFrames={LEN.s11}>
        <S11Speed len={LEN.s11} />
        <Voice slug={SLUG} id="s11" />
        <Sfx id="whoosh" at={150} volume={0.24} />
        <Sfx id="pop" at={190} volume={0.22} />
        <Sfx id="thud" at={250} volume={0.4} />
        <Sfx id="pop" at={430} volume={0.2} />
      </Series.Sequence>

      <Series.Sequence name="s12-per-clip" durationInFrames={LEN.s12}>
        <S12PerClipScene len={LEN.s12} />
        <Voice slug={SLUG} id="s12" />
        <Sfx id="whoosh" at={177} volume={0.24} />
        <Sfx id="thud" at={177} volume={0.46} />
        <Sfx id="pop" at={297} volume={0.22} />
        <Sfx id="thud" at={417} volume={0.34} />
      </Series.Sequence>

      <Series.Sequence name="s13-release" durationInFrames={LEN.s13}>
        <S13Release len={LEN.s13} />
        <Voice slug={SLUG} id="s13" />
        <Sfx id="pop" at={168} volume={0.22} />
        <Sfx id="whoosh" at={409} volume={0.24} />
        <Sfx id="pop" at={449} volume={0.2} />
        <Sfx id="whoosh" at={649} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="s14-outro" durationInFrames={LEN.s14}>
        <S14Outro len={LEN.s14} />
        <Voice slug={SLUG} id="s14" />
        <Sfx id="whoosh" at={304} volume={0.24} />
        <Sfx id="thud" at={414} volume={0.48} />
        <Sfx id="ding" at={564} volume={0.24} />
      </Series.Sequence>
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: SuperGifDoc,
  durationInFrames: TOTAL,
};
