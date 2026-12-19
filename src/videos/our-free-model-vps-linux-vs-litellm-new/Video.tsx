import {
  linearTiming,
  TransitionSeries,
  type TransitionPresentation,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Fragment } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  flash,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { Scene1, Scene2 } from "./scenes/Chapter1Hook";
import { Scene3, Scene4, Scene5 } from "./scenes/Chapter2Build";
import { Scene6, Scene7, Scene8, Scene9 } from "./scenes/Chapter3Reveal";
import { Scene10, Scene11 } from "./scenes/Chapter4Outro";
import {
  SCENE_IDS,
  SCENE_LEN,
  SCENE_START,
  SLUG,
  TOTAL_FRAMES,
  VOICE_RANGES,
  type SceneId,
} from "./theme";

const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  s1: Scene1,
  s2: Scene2,
  s3: Scene3,
  s4: Scene4,
  s5: Scene5,
  s6: Scene6,
  s7: Scene7,
  s8: Scene8,
  s9: Scene9,
  s10: Scene10,
  s11: Scene11,
};

type TransitionSpec = {
  frames: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  presentation: TransitionPresentation<any>;
};

// Short, art-direction-tuned transitions between scenes.
// Each scene before a transition adds `frames` to its duration so every scene
// still starts on its exact timeline.json `start` frame.
const TRANSITIONS: Partial<Record<SceneId, TransitionSpec>> = {
  s1: { frames: 10, presentation: whip(1) },
  s2: { frames: 10, presentation: fade() },
  s3: { frames: 10, presentation: zoomPunch() },
  s4: { frames: 10, presentation: whip(-1) },
  s5: { frames: 10, presentation: fade() },
  s6: { frames: 10, presentation: whip(1) },
  s7: { frames: 10, presentation: whip(-1) },
  s8: { frames: 10, presentation: flash("#EF4444") },
  s9: { frames: 12, presentation: fade() },
  s10: { frames: 12, presentation: fade() },
};

const OurFreeModelVpsSim: React.FC<VideoProps> = ({ guide }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#040A14" }}>
      <TransitionSeries>
        {SCENE_IDS.map((id) => {
          const Comp = SCENE_COMPONENTS[id];
          const trans = TRANSITIONS[id];
          const duration = SCENE_LEN[id] + (trans ? trans.frames : 0);

          return (
            <Fragment key={id}>
              <TransitionSeries.Sequence name={id} durationInFrames={duration}>
                <Comp />
              </TransitionSeries.Sequence>
              {trans && (
                <TransitionSeries.Transition
                  presentation={trans.presentation}
                  timing={linearTiming({ durationInFrames: trans.frames })}
                />
              )}
            </Fragment>
          );
        })}
      </TransitionSeries>

      {/* Voiceover track aligned exactly to timeline.json scene starts */}
      {SCENE_IDS.map((id) => (
        <Sequence
          key={`vo-${id}`}
          from={SCENE_START[id]}
          durationInFrames={SCENE_LEN[id]}
          layout="none"
          name={`vo-${id}`}
        >
          <Voice slug={SLUG} id={id} />
        </Sequence>
      ))}

      {/* Subtle SFX punctuation synced to chapters, reveals, and the beatmap drop */}
      <Sfx id="thud" at={0} volume={0.32} />
      <Sfx id="pop" at={202} volume={0.26} />
      <Sfx id="whoosh" at={SCENE_START.s2} volume={0.24} />
      <Sfx id="pop" at={SCENE_START.s2 + 231} volume={0.26} />
      <Sfx id="thud" at={SCENE_START.s3} volume={0.3} />
      <Sfx id="thud" at={SCENE_START.s3 + 354} volume={0.44} />
      <Sfx id="whoosh" at={SCENE_START.s4} volume={0.24} />
      <Sfx id="pop" at={SCENE_START.s4 + 324} volume={0.25} />
      <Sfx id="whoosh" at={SCENE_START.s5} volume={0.24} />
      <Sfx id="ding" at={SCENE_START.s5 + 290} volume={0.26} />
      <Sfx id="thud" at={SCENE_START.s6} volume={0.3} />
      <Sfx id="whoosh" at={SCENE_START.s7} volume={0.22} />
      <Sfx id="pop" at={SCENE_START.s7 + 303} volume={0.26} />
      <Sfx id="whoosh" at={SCENE_START.s8} volume={0.22} />
      <Sfx id="pop" at={SCENE_START.s8 + 203} volume={0.25} />
      <Sfx id="thud" at={SCENE_START.s9 + 36} volume={0.36} />
      <Sfx id="whoosh" at={SCENE_START.s10} volume={0.22} />
      <Sfx id="ding" at={SCENE_START.s10 + 246} volume={0.28} />
      <Sfx id="ding" at={SCENE_START.s11 + 259} volume={0.26} />

      <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
      {guide && <TikTokGuide />}
    </AbsoluteFill>
  );
};

export const video: VideoDef = {
  id: SLUG,
  component: OurFreeModelVpsSim,
  durationInFrames: TOTAL_FRAMES,
};
