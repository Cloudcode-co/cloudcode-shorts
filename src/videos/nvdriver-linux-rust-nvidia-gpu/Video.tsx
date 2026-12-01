import type { ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import {
  FPS,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  flash,
  typingFrames,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { C } from "./palette";
import { newsWipe } from "./components";
import { S1, S2, S3, S4, S5 } from "./scenes-a";
import { COMMANDS, S10, S6, S7, S8, S9 } from "./scenes-b";
import VO from "./durations.json";
import TIMELINE from "./timeline.json";

export const SLUG = "nvdriver-linux-rust-nvidia-gpu";

type SceneId = keyof typeof VO;
type Scene = { id: SceneId; Component: React.FC<{ len: number; start: number }> };

const SCENES: Scene[] = [
  { id: "s1", Component: S1 },
  { id: "s2", Component: S2 },
  { id: "s3", Component: S3 },
  { id: "s4", Component: S4 },
  { id: "s5", Component: S5 },
  { id: "s6", Component: S6 },
  { id: "s7", Component: S7 },
  { id: "s8", Component: S8 },
  { id: "s9", Component: S9 },
  { id: "s10", Component: S10 },
];

// Start on the exact frame Math.round(timeline.start * 60). Summing rounded
// per-scene lengths drifts a frame behind by s6, so a still taken at a scene's
// timeline start would show the tail of the scene before it.
const STARTS = SCENES.map((scene) => Math.round(TIMELINE.scenes[scene.id].start * FPS));
const TOTAL = Math.round(TIMELINE.total * FPS);
// Visible length of each scene: up to the next scene's start (the last one runs
// to the end). Transitions overlap the two scenes and add their length back.
const LENGTHS = SCENES.map((_, i) => (i === SCENES.length - 1 ? TOTAL - STARTS[i] : STARTS[i + 1] - STARTS[i]));

// Story changes are wipes; the drop from s5 into s6 is a red flash; the cut
// into the outro is hard so s10 never opens on the previous scene's terminal.
const T = 12;
const WIPE_AFTER = new Set([1]);
const FLASH_AFTER = new Set([4]);
const hasTransitionAfter = (i: number) => WIPE_AFTER.has(i) || FLASH_AFTER.has(i);
const SEQUENCE_LENGTHS = LENGTHS.map((len, i) => len + (hasTransitionAfter(i) ? T : 0));

const VOICE_RANGES: [number, number][] = SCENES.map((scene, i) => [
  STARTS[i],
  STARTS[i] + Math.round(VO[scene.id] * FPS),
]);

type Cue = { id: string; at: number; volume?: number; frames?: number };

const SFX: Cue[][] = [
  [{ id: "thud", at: 0, volume: 0.5 }, { id: "pixel", at: 35, volume: 0.3 }],
  [{ id: "pop", at: 229, volume: 0.28 }, { id: "thud", at: 300, volume: 0.3 }],
  [
    { id: "whoosh", at: 0, volume: 0.32 },
    { id: "pop", at: 264, volume: 0.3 },
    { id: "thud", at: 394, volume: 0.3 },
  ],
  [
    { id: "pop", at: 60, volume: 0.25 },
    { id: "thud", at: 264, volume: 0.3 },
    { id: "ding", at: 330, volume: 0.3 },
  ],
  [{ id: "ding", at: 250, volume: 0.25 }, { id: "pop", at: 543, volume: 0.3 }],
  [
    { id: "thud", at: 6, volume: 0.55 },
    { id: "pop", at: 263, volume: 0.3 },
    { id: "pop", at: 395, volume: 0.3 },
    { id: "thud", at: 525, volume: 0.4 },
    { id: "ding", at: 656, volume: 0.25 },
  ],
  [
    { id: "pop", at: 160, volume: 0.25 },
    { id: "whoosh", at: 291, volume: 0.3 },
    { id: "ding", at: 422, volume: 0.25 },
  ],
  [
    { id: "ding", at: 60, volume: 0.2 },
    { id: "ding", at: 278, volume: 0.3 },
    { id: "pop", at: 409, volume: 0.3 },
  ],
  [
    { id: "typing", at: 16, volume: 0.28, frames: typingFrames(COMMANDS) },
    { id: "ding", at: 227, volume: 0.25 },
  ],
  [
    { id: "thud", at: 0, volume: 0.4 },
    { id: "ding", at: 40, volume: 0.3 },
  ],
];

const Timeline: React.FC = () => {
  const children: ReactNode[] = [];
  SCENES.forEach((scene, i) => {
    const { Component } = scene;
    children.push(
      <TransitionSeries.Sequence key={`scene-${scene.id}`} durationInFrames={SEQUENCE_LENGTHS[i]}>
        <Component len={LENGTHS[i]} start={STARTS[i]} />
      </TransitionSeries.Sequence>,
    );
    if (WIPE_AFTER.has(i)) {
      children.push(
        <TransitionSeries.Transition
          key={`wipe-${scene.id}`}
          presentation={newsWipe()}
          timing={linearTiming({ durationInFrames: T })}
        />,
      );
    }
    if (FLASH_AFTER.has(i)) {
      children.push(
        <TransitionSeries.Transition
          key={`flash-${scene.id}`}
          presentation={flash(C.red)}
          timing={linearTiming({ durationInFrames: T })}
        />,
      );
    }
  });
  return <TransitionSeries>{children}</TransitionSeries>;
};

const Nvdriver: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <Timeline />
    {SCENES.map((scene, i) => (
      <Sequence key={`voice-${scene.id}`} from={STARTS[i]} durationInFrames={LENGTHS[i]} name={`voice ${scene.id}`}>
        <Voice slug={SLUG} id={scene.id} />
      </Sequence>
    ))}
    {SCENES.map((scene, i) => (
      <Sequence key={`sfx-${scene.id}`} from={STARTS[i]} durationInFrames={LENGTHS[i]} name={`sfx ${scene.id}`}>
        {SFX[i].map((cue, k) => (
          <Sfx key={k} id={cue.id} at={cue.at} volume={cue.volume} frames={cue.frames} />
        ))}
      </Sequence>
    ))}
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide ? <TikTokGuide /> : null}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Nvdriver,
  durationInFrames: TOTAL,
};
