import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import { FPS, Music, TikTokGuide, flash, zoomPunch, type VideoDef, type VideoProps } from "../../kit";
import durations from "./durations.json";
import timeline from "./timeline.json";
import { SLUG } from "./theme";
import { IntroStage, RankStage } from "./stage";
import type { SceneId } from "./plan";

const T = 10; // transition frames
const START: Record<SceneId, number> = (() => {
  const out = {} as Record<SceneId, number>;
  for (const s of Object.keys(timeline.scenes) as SceneId[]) out[s] = Math.round(timeline.scenes[s].start * FPS);
  return out;
})();
const TOTAL = Math.round(timeline.total * FPS);
const END: Record<SceneId, number> = {
  s1: START.s2,
  s2: START.s3,
  s3: START.s4,
  s4: START.s5,
  s5: START.s6,
  s6: START.s7,
  s7: START.s8,
  s8: START.s9,
  s9: START.s10,
  s10: TOTAL,
};
const LEN = (id: SceneId) => END[id] - START[id];
const OFF = (base: SceneId, id: SceneId) => START[id] - START[base];

const VOICE_RANGES: [number, number][] = (Object.keys(timeline.scenes) as SceneId[]).map((id) => [
  START[id],
  START[id] + Math.round((durations as Record<string, number>)[id] * FPS),
]);

const Picgrep: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ background: "#0A0A0C" }}>
    <TransitionSeries>
      {/* Intro / Hook */}
      <TransitionSeries.Sequence durationInFrames={LEN("s1") + T}>
        <IntroStage span={LEN("s1")} sceneLen={LEN("s1")} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={zoomPunch()} timing={linearTiming({ durationInFrames: T })} />

      {/* #5 — ripgrep cho ảnh, cài một lệnh */}
      <TransitionSeries.Sequence durationInFrames={LEN("s2") + LEN("s3") + T}>
        <RankStage
          rank={5}
          span={LEN("s2") + LEN("s3")}
          scenes={[
            { id: "s2", local: 0, global: START.s2, len: LEN("s2"), voices: [{ id: "s2", at: 0 }] },
            { id: "s3", local: OFF("s2", "s3"), global: START.s3, len: LEN("s3"), voices: [{ id: "s3", at: OFF("s2", "s3") }] },
          ]}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={zoomPunch()} timing={linearTiming({ durationInFrames: T })} />

      {/* #4 — đếm object, OCR regex + vị trí */}
      <TransitionSeries.Sequence durationInFrames={LEN("s4") + LEN("s5") + T}>
        <RankStage
          rank={4}
          span={LEN("s4") + LEN("s5")}
          scenes={[
            { id: "s4", local: 0, global: START.s4, len: LEN("s4"), voices: [{ id: "s4", at: 0 }] },
            { id: "s5", local: OFF("s4", "s5"), global: START.s5, len: LEN("s5"), voices: [{ id: "s5", at: OFF("s4", "s5") }] },
          ]}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={zoomPunch()} timing={linearTiming({ durationInFrames: T })} />

      {/* #3 — số đo v0.2.1 + cơ chế */}
      <TransitionSeries.Sequence durationInFrames={LEN("s6") + LEN("s7") + T}>
        <RankStage
          rank={3}
          span={LEN("s6") + LEN("s7")}
          scenes={[
            { id: "s6", local: 0, global: START.s6, len: LEN("s6"), voices: [{ id: "s6", at: 0 }] },
            { id: "s7", local: OFF("s6", "s7"), global: START.s7, len: LEN("s7"), voices: [{ id: "s7", at: OFF("s6", "s7") }] },
          ]}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={zoomPunch()} timing={linearTiming({ durationInFrames: T })} />

      {/* #2 — loại trừ & trùng ảnh */}
      <TransitionSeries.Sequence durationInFrames={LEN("s8") + T}>
        <RankStage rank={2} span={LEN("s8")} scenes={[{ id: "s8", local: 0, global: START.s8, len: LEN("s8"), voices: [{ id: "s8", at: 0 }] }]} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={flash("#FFE08A")} timing={linearTiming({ durationInFrames: T })} />

      {/* #1 — agent + offline, gold */}
      <TransitionSeries.Sequence durationInFrames={LEN("s9") + T}>
        <RankStage rank={1} span={LEN("s9")} scenes={[{ id: "s9", local: 0, global: START.s9, len: LEN("s9"), voices: [{ id: "s9", at: 0 }] }]} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={flash("#FFF1C2")} timing={linearTiming({ durationInFrames: T })} />

      {/* Outro */}
      <TransitionSeries.Sequence durationInFrames={LEN("s10")}>
        <RankStage rank={1} outro span={LEN("s10")} scenes={[{ id: "s10", local: 0, global: START.s10, len: LEN("s10"), voices: [{ id: "s10", at: 0 }] }]} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Picgrep,
  durationInFrames: TOTAL,
};
