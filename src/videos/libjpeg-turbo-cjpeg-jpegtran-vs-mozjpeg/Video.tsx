import { AbsoluteFill, Sequence, Series } from "remotion";
import {
  Brand,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SLUG } from "./palette";
import { AT, LEN, SHOT, TOTAL, VOICE } from "./timing";
import { Build } from "./scenes/Build";
import { Guess } from "./scenes/Guess";
import { Method } from "./scenes/Method";
import { Outro } from "./scenes/Outro";
import { Question } from "./scenes/Question";

// Five long shots, each building in place. Hard cuts between them; the reveal
// lands on the music's drop inside the guess shot (its local frame 118).
const START = {
  hook: 0,
  guess: SHOT.hook,
  tools: SHOT.hook + SHOT.guess,
  method: SHOT.hook + SHOT.guess + SHOT.tools,
  out: SHOT.hook + SHOT.guess + SHOT.tools + SHOT.method,
};

// Voice ranges in global frames, for ducking the music under the voice.
const VOICE_RANGES: [number, number][] = [
  [START.hook, START.hook + VOICE.s1],
  [START.guess, START.guess + VOICE.s2],
  [START.tools, START.tools + VOICE.s3],
  [START.tools + LEN.s3, START.tools + LEN.s3 + VOICE.s4],
  [START.method, START.method + VOICE.s5],
  [START.method + LEN.s5, START.method + LEN.s5 + VOICE.s6],
  [START.method + LEN.s5 + LEN.s6, START.method + LEN.s5 + LEN.s6 + VOICE.s7],
  [START.method + LEN.s5 + LEN.s6 + LEN.s7, START.method + LEN.s5 + LEN.s6 + LEN.s7 + VOICE.s8],
  [START.out, START.out + VOICE.s9],
  [START.out + LEN.s9, START.out + LEN.s9 + VOICE.s10],
];

// A voice clip placed at its scene's local start inside a shot.
const Say: React.FC<{ id: string; at: number }> = ({ id, at }) => (
  <Sequence from={at} layout="none" name={`voice: ${id}`}>
    <Voice slug={SLUG} id={id} />
  </Sequence>
);

const QuizShow: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="Question" durationInFrames={SHOT.hook}>
        <Question start={START.hook} />
        <Say id="s1" at={AT.hook.s1} />
        <Sfx id="thud" volume={0.5} />
        {[14, 23, 32, 41].map((at) => (
          <Sfx key={at} id="pop" at={at} volume={0.22} />
        ))}
        <Brand />
      </Series.Sequence>

      <Series.Sequence name="Guess" durationInFrames={SHOT.guess}>
        <Guess start={START.guess} />
        <Say id="s2" at={AT.guess.s2} />
        <Sfx id="whoosh" volume={0.3} />
        {/* Countdown ticks and the reveal slam on the drop. */}
        <Sfx id="pixel" at={16} volume={0.2} />
        <Sfx id="pixel" at={50} volume={0.2} />
        <Sfx id="pixel" at={84} volume={0.2} />
        <Sfx id="ding" at={118} volume={0.32} />
      </Series.Sequence>

      <Series.Sequence name="Tools" durationInFrames={SHOT.tools}>
        <Build start={START.tools} />
        <Say id="s3" at={AT.tools.s3} />
        <Say id="s4" at={AT.tools.s4} />
        <Sfx id="whoosh" volume={0.3} />
        <Sfx id="pop" at={AT.tools.s3 + 8} volume={0.22} />
        <Sfx id="pop" at={AT.tools.s4 + 8} volume={0.22} />
      </Series.Sequence>

      <Series.Sequence name="Method" durationInFrames={SHOT.method}>
        <Method start={START.method} />
        <Say id="s5" at={AT.method.s5} />
        <Say id="s6" at={AT.method.s6} />
        <Say id="s7" at={AT.method.s7} />
        <Say id="s8" at={AT.method.s8} />
        <Sfx id="whoosh" volume={0.3} />
        {[AT.method.s5, AT.method.s6, AT.method.s7, AT.method.s8].map((at) => (
          <Sfx key={at} id="pop" at={at + 8} volume={0.2} />
        ))}
      </Series.Sequence>

      <Series.Sequence name="Outro" durationInFrames={SHOT.out}>
        <Outro start={START.out} />
        <Say id="s9" at={AT.out.s9} />
        <Say id="s10" at={AT.out.s10} />
        <Sfx id="whoosh" volume={0.3} />
        <Sfx id="ding" at={AT.out.s10 + 8} volume={0.26} />
      </Series.Sequence>
    </Series>

    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: QuizShow,
  durationInFrames: TOTAL,
};
