import { AbsoluteFill, Sequence, Series } from "remotion";
import { Brand, Music, Sfx, TikTokGuide, Voice, typingFrames, type VideoDef, type VideoProps } from "../../kit";
import VO from "./durations.json";
import { SLUG } from "./palette";
import { ShotA } from "./scenes/ShotA";
import { ShotB } from "./scenes/ShotB";
import { ShotC } from "./scenes/ShotC";
import { ShotD } from "./scenes/ShotD";
import { ShotE } from "./scenes/ShotE";

// Scene lengths follow timeline.json: each scene starts on its listed second.
const FPS = 60;
const S = {
  s1: 349,
  s2: 450,
  s3: 661,
  s4: 502,
  s5: 570,
  s6: 532,
  s7: 560,
  s8: 637,
  s9: 570,
  s10: 402,
  s11: 529,
};
const START: Record<string, number> = (() => {
  let at = 0;
  const out: Record<string, number> = {};
  for (const id of Object.keys(S) as (keyof typeof S)[]) {
    out[id] = at;
    at += S[id];
  }
  return out;
})();

const SHOT_A = S.s1 + S.s2;
const SHOT_B = S.s3;
const SHOT_C = S.s4 + S.s5;
const SHOT_D = S.s6 + S.s7 + S.s8 + S.s9;
const SHOT_E = S.s10 + S.s11;
const TOTAL = SHOT_A + SHOT_B + SHOT_C + SHOT_D + SHOT_E;

const CMDS = ["npm ci", "npm run dev", "npm run typecheck", "npm test"];

const VOICE: [string, number][] = [
  ["s1", VO.s1],
  ["s2", VO.s2],
  ["s3", VO.s3],
  ["s4", VO.s4],
  ["s5", VO.s5],
  ["s6", VO.s6],
  ["s7", VO.s7],
  ["s8", VO.s8],
  ["s9", VO.s9],
  ["s10", VO.s10],
  ["s11", VO.s11],
];

const VOICE_RANGES: [number, number][] = VOICE.map(([id, secs]) => [
  START[id],
  START[id] + Math.round(secs * FPS),
]);

const AiopstermQuiz: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="Câu hỏi" durationInFrames={SHOT_A}>
        <ShotA />
        <Brand />
      </Series.Sequence>
      <Series.Sequence name="Đáp án" durationInFrames={SHOT_B}>
        <ShotB />
      </Series.Sequence>
      <Series.Sequence name="Phiên SSH" durationInFrames={SHOT_C}>
        <ShotC />
      </Series.Sequence>
      <Series.Sequence name="Năng lực" durationInFrames={SHOT_D}>
        <ShotD />
      </Series.Sequence>
      <Series.Sequence name="Chạy thử" durationInFrames={SHOT_E}>
        <ShotE />
      </Series.Sequence>
    </Series>

    {/* Voice */}
    {VOICE.map(([id]) => (
      <Sequence key={id} from={START[id]} layout="none" name={`voice ${id}`}>
        <Voice slug={SLUG} id={id} />
      </Sequence>
    ))}

    {/* Sound effects, quiet under the voice */}
    <Sfx id="thud" at={8} volume={0.45} />
    <Sfx id="pop" at={45} volume={0.25} />
    <Sfx id="pop" at={150} volume={0.25} />
    <Sfx id="whoosh" at={START.s2} volume={0.3} />
    <Sfx id="pop" at={START.s2 + 38} volume={0.3} />
    <Sfx id="pop" at={START.s2 + 70} volume={0.3} />
    {[489, 569, 649].map((at) => (
      <Sfx key={at} id="ding" at={at} volume={0.22} />
    ))}

    <Sfx id="ding" at={START.s3 + 10} volume={0.4} />
    <Sfx id="pop" at={START.s3 + 88} volume={0.3} />
    <Sfx id="pop" at={START.s3 + 210} volume={0.3} />

    <Sfx id="whoosh" at={START.s4} volume={0.3} />
    <Sfx id="pop" at={START.s4 + 200} volume={0.3} />
    <Sfx id="pop" at={START.s5 + 210} volume={0.3} />
    <Sfx id="ding" at={START.s5 + 400} volume={0.4} />

    <Sfx id="thud" at={START.s6} volume={0.5} />
    <Sfx id="pop" at={START.s6 + 8} volume={0.28} />
    <Sfx id="ding" at={START.s6 + 392} volume={0.35} />

    <Sfx id="whoosh" at={START.s7} volume={0.3} />
    <Sfx id="pop" at={START.s7 + 20} volume={0.3} />
    {[110, 140, 170].map((d) => (
      <Sfx key={d} id="pop" at={START.s7 + d} volume={0.22} />
    ))}

    <Sfx id="whoosh" at={START.s8} volume={0.3} />
    <Sfx id="pop" at={START.s8 + 110} volume={0.28} />
    <Sfx id="pop" at={START.s8 + 170} volume={0.28} />

    <Sfx id="whoosh" at={START.s9} volume={0.3} />
    <Sfx id="pop" at={START.s9 + 130} volume={0.28} />
    <Sfx id="pop" at={START.s9 + 150} volume={0.28} />
    <Sfx id="ding" at={START.s9 + 360} volume={0.3} />

    <Sfx id="whoosh" at={START.s10} volume={0.3} />
    <Sfx
      id="typing"
      at={START.s10 + 16}
      frames={typingFrames(CMDS)}
      volume={0.32}
    />
    <Sfx id="ding" at={START.s11 + 20} volume={0.4} />
    <Sfx id="pop" at={START.s11 + 70} volume={0.3} />
    <Sfx id="pop" at={START.s11 + 150} volume={0.3} />

    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: AiopstermQuiz,
  durationInFrames: TOTAL,
};
