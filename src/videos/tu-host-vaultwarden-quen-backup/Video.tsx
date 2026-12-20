// The whole video is a group chat: the dev self-hosts Vaultwarden, forgets
// backups, loses everything when the VPS expires, and Google Password Manager
// bails them out. Silent meme format — captions live in the bubbles.
import { AbsoluteFill, Series } from "remotion";
import {
  Brand,
  Music,
  Sfx,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SLUG } from "./palette";
import { S1, S2, S3, S4, S5 } from "./scenes";
import timeline from "./timeline.json";

const FPS = 60;
const fr = (s: number) => Math.round(s * FPS);

// Scene lengths come straight from timeline.json so the music sections land on
// the scene starts (the punchline on the outro drop).
const starts = timeline.scenes as Record<string, { start: number; length: number }>;
const LEN = {
  s1: fr(starts.s1.length),
  s2: fr(starts.s2.length),
  s3: fr(starts.s3.length),
  s4: fr(starts.s4.length),
  s5: fr(starts.s5.length),
};
const TOTAL = fr(timeline.total);

const Chat: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="Hook" durationInFrames={LEN.s1}>
        <S1 />
        <Sfx id="whoosh" />
        <Sfx id="pixel" at={20} volume={0.3} />
        <Brand />
      </Series.Sequence>
      <Series.Sequence name="Build" durationInFrames={LEN.s2}>
        <S2 />
        <Sfx id="whoosh" />
        <Sfx id="typing" at={240} frames={Math.min(72, LEN.s2 - 240)} volume={0.22} />
      </Series.Sequence>
      <Series.Sequence name="Reveal" durationInFrames={LEN.s3}>
        <S3 />
        <Sfx id="whoosh" />
        <Sfx id="thud" at={125} volume={0.5} />
      </Series.Sequence>
      <Series.Sequence name="Reveal" durationInFrames={LEN.s4}>
        <S4 />
        <Sfx id="whoosh" />
        <Sfx id="ding" at={157} volume={0.35} />
      </Series.Sequence>
      <Series.Sequence name="Punchline" durationInFrames={LEN.s5}>
        <S5 />
        <Sfx id="whoosh" />
        <Sfx id="typing" at={100} frames={90} volume={0.22} />
        <Sfx id="pop" at={192} volume={0.3} />
      </Series.Sequence>
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={[]} level={0.55} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Chat,
  durationInFrames: TOTAL,
};
