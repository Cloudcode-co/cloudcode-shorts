import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill } from "remotion";
import { Music, Sfx, TikTokGuide, Voice, type VideoDef, type VideoProps } from "../../kit";
import { Desk } from "./bits";
import { S1, S2, S3 } from "./scenes/Story1";
import { S4, S5, S6, S7, S8, S9, TYPING } from "./scenes/Story2";
import { S10, S11, S12, S13 } from "./scenes/Story3";
import type { SceneProps } from "./scenes/Story1";
import { C, SLUG, grotesk } from "./theme";
import {
  IDS,
  LEN,
  START,
  TOTAL,
  TRANSITION_AFTER,
  VOICE_RANGES,
  type SceneId,
} from "./timing";
import { deskWipe } from "./wipe";

const SCENES: Record<SceneId, React.FC<SceneProps>> = {
  s1: S1,
  s2: S2,
  s3: S3,
  s4: S4,
  s5: S5,
  s6: S6,
  s7: S7,
  s8: S8,
  s9: S9,
  s10: S10,
  s11: S11,
  s12: S12,
  s13: S13,
};

const SFX: Partial<
  Record<SceneId, { id: string; at?: number; volume?: number; frames?: number }[]>
> = {
  s1: [
    { id: "thud", volume: 0.38 },
    { id: "whoosh", at: 36, volume: 0.26 },
    { id: "pop", at: 44, volume: 0.26 },
    { id: "pop", at: 193, volume: 0.22 },
  ],
  s2: [
    { id: "whoosh", at: 298, volume: 0.28 },
    { id: "pop", at: 330, volume: 0.22 },
    { id: "pop", at: 468, volume: 0.22 },
  ],
  s3: [
    { id: "thud", volume: 0.34 },
    { id: "whoosh", at: 36, volume: 0.24 },
    { id: "pop", at: 58, volume: 0.22 },
    { id: "pop", at: 316, volume: 0.22 },
  ],
  s4: [
    { id: "thud", volume: 0.36 },
    { id: "whoosh", at: 36, volume: 0.24 },
    { id: "whoosh", at: 407, volume: 0.26 },
    { id: "pop", at: 440, volume: 0.2 },
    { id: "thud", at: 639, volume: 0.34 },
  ],
  s5: [
    { id: "pop", at: 397, volume: 0.24 },
    { id: "ding", at: 424, volume: 0.26 },
    { id: "pop", at: 757, volume: 0.24 },
  ],
  s6: [
    { id: "pop", at: 229, volume: 0.22 },
    { id: "ding", at: 421, volume: 0.3 },
  ],
  s7: [
    { id: "pop", at: 208, volume: 0.24 },
    { id: "pop", at: 388, volume: 0.24 },
    { id: "whoosh", at: 601, volume: 0.3 },
  ],
  s8: [
    { id: "typing", at: TYPING.s8, volume: 0.22, frames: TYPING.s8Frames },
    { id: "pop", at: 30, volume: 0.2 },
  ],
  s9: [
    { id: "typing", at: TYPING.s9, volume: 0.22, frames: TYPING.s9Frames },
    { id: "ding", at: 190, volume: 0.26 },
  ],
  s10: [
    { id: "thud", volume: 0.4 },
    { id: "pop", at: 50, volume: 0.22 },
    { id: "pop", at: 146, volume: 0.22 },
    { id: "pop", at: 360, volume: 0.2 },
    { id: "pop", at: 564, volume: 0.22 },
  ],
  s11: [
    { id: "pop", at: 20, volume: 0.22 },
    { id: "pop", at: 190, volume: 0.22 },
    { id: "pop", at: 313, volume: 0.22 },
    { id: "ding", at: 547, volume: 0.28 },
  ],
  s12: [
    { id: "pop", at: 76, volume: 0.2 },
    { id: "pop", at: 116, volume: 0.2 },
    { id: "whoosh", at: 354, volume: 0.28 },
    { id: "pop", at: 360, volume: 0.2 },
  ],
  s13: [
    { id: "thud", volume: 0.38 },
    { id: "whoosh", at: 36, volume: 0.26 },
    { id: "pop", at: 150, volume: 0.22 },
    { id: "pop", at: 260, volume: 0.24 },
  ],
};

const nodes: React.ReactNode[] = [];
IDS.forEach((id, i) => {
  const Scene = SCENES[id];
  const t = TRANSITION_AFTER[id] ?? 0;
  nodes.push(
    <TransitionSeries.Sequence key={id} name={id} durationInFrames={LEN[i] + t}>
      <Scene start={START[i]} len={LEN[i]} />
      <Voice slug={SLUG} id={id} />
      {(SFX[id] ?? []).map((sfx, k) => (
        <Sfx key={k} id={sfx.id} at={sfx.at} volume={sfx.volume} frames={sfx.frames} />
      ))}
    </TransitionSeries.Sequence>,
  );
  if (t > 0) {
    nodes.push(
      <TransitionSeries.Transition
        key={`wipe-${id}`}
        presentation={deskWipe()}
        timing={linearTiming({ durationInFrames: t })}
      />,
    );
  }
});

const FlameLameMp3: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: C.navyDeep, fontFamily: grotesk }}>
    <TransitionSeries>{nodes}</TransitionSeries>
    <Desk />
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide ? <TikTokGuide /> : null}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: FlameLameMp3,
  durationInFrames: TOTAL,
};
