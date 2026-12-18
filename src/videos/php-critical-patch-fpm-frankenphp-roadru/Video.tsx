import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, Sequence } from "remotion";
import {
  Brand,
  FPS,
  Music,
  Sfx,
  snap,
  TikTokGuide,
  Voice,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import durations from "./durations.json";
import {
  C,
  LEN,
  MAP,
  SCENE_IDS,
  SLUG,
  START,
  TOTAL_FRAMES,
  type SceneId,
} from "./palette";
import { Scene1, Scene2 } from "./scenes/Chapter1";
import { Scene3, Scene4 } from "./scenes/Chapter2";
import { Scene5, Scene6, Scene7 } from "./scenes/Chapter3Franken";
import { Scene8, Scene9 } from "./scenes/Chapter3RoadRunner";
import { Scene10, Scene11 } from "./scenes/Chapter4";

// Transition durations (frames) after each scene; added to the preceding
// sequence's durationInFrames so every scene still begins at its exact
// timeline.json START frame and stays locked to the music sections.
const TRANS: Record<SceneId, number> = {
  s1: 10,
  s2: 8,
  s3: 10,
  s4: 10, // Turning point into Chapter III (zoomPunch)
  s5: 8,
  s6: 10, // Pivot to caveats (whip)
  s7: 10, // Pivot to RoadRunner (whip)
  s8: 8,
  s9: 12, // Calm dissolve into Chapter IV
  s10: 14, // Slow documentary dissolve into closing
  s11: 0,
};

// Exact frame ranges where voiceover speaks, used to duck background music.
const VOICE_RANGES: [number, number][] = SCENE_IDS.map((id) => [
  START[id],
  START[id] + Math.round(durations[id] * FPS),
]);

// Key internal hit frames for restrained documentary SFX accents.
const S1_CUT = snap(MAP.beats, START.s1 + 152);
const S2_CUT = snap(MAP.beats, START.s2 + 210);
const S5_ONE_CUT = snap(MAP.downbeats, START.s5 + 286);
const S9_CRASH = START.s9 + 62;

const PhpCriticalPatchVideo: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="s1: Hook — 5 PHP branches CRITICAL"
        durationInFrames={LEN.s1 + TRANS.s1}
      >
        <Scene1 len={LEN.s1 + TRANS.s1} />
        <Brand />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s1 })}
      />

      <TransitionSeries.Sequence
        name="s2: Non-default config & PHP <= 8.1 EOL"
        durationInFrames={LEN.s2 + TRANS.s2}
      >
        <Scene2 len={LEN.s2 + TRANS.s2} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s2 })}
      />

      <TransitionSeries.Sequence
        name="s3: Chapter II — Build php-src on Ubuntu"
        durationInFrames={LEN.s3 + TRANS.s3}
      >
        <Scene3 len={LEN.s3 + TRANS.s3} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s3 })}
      />

      <TransitionSeries.Sequence
        name="s4: Stack comparison & Nginx + PHP-FPM"
        durationInFrames={LEN.s4 + TRANS.s4}
      >
        <Scene4 len={LEN.s4 + TRANS.s4} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={zoomPunch()}
        timing={linearTiming({ durationInFrames: TRANS.s4 })}
      />

      <TransitionSeries.Sequence
        name="s5: Chapter III — FrankenPHP single binary"
        durationInFrames={LEN.s5 + TRANS.s5}
      >
        <Scene5 len={LEN.s5 + TRANS.s5} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s5 })}
      />

      <TransitionSeries.Sequence
        name="s6: FrankenPHP 00:00 UTC daily builds & verify"
        durationInFrames={LEN.s6 + TRANS.s6}
      >
        <Scene6 len={LEN.s6 + TRANS.s6} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={whip(1)}
        timing={linearTiming({ durationInFrames: TRANS.s6 })}
      />

      <TransitionSeries.Sequence
        name="s7: FrankenPHP caveats — 2x threads & wall time"
        durationInFrames={LEN.s7 + TRANS.s7}
      >
        <Scene7 len={LEN.s7 + TRANS.s7} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={whip(-1)}
        timing={linearTiming({ durationInFrames: TRANS.s7 })}
      />

      <TransitionSeries.Sequence
        name="s8: RoadRunner — Go process manager & Goridge RPC"
        durationInFrames={LEN.s8 + TRANS.s8}
      >
        <Scene8 len={LEN.s8 + TRANS.s8} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s8 })}
      />

      <TransitionSeries.Sequence
        name="s9: RoadRunner fault tolerance & install"
        durationInFrames={LEN.s9 + TRANS.s9}
      >
        <Scene9 len={LEN.s9 + TRANS.s9} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s9 })}
      />

      <TransitionSeries.Sequence
        name="s10: Chapter IV — Choosing the VPS stack"
        durationInFrames={LEN.s10 + TRANS.s10}
      >
        <Scene10 len={LEN.s10 + TRANS.s10} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANS.s10 })}
      />

      <TransitionSeries.Sequence
        name="s11: Documentary closing & reminder"
        durationInFrames={LEN.s11}
      >
        <Scene11 len={LEN.s11} />
      </TransitionSeries.Sequence>
    </TransitionSeries>

    {/* Exact timeline-locked voiceover track */}
    {SCENE_IDS.map((id) => (
      <Sequence
        key={id}
        from={START[id]}
        durationInFrames={LEN[id]}
        layout="none"
        name={`vo-${id}`}
      >
        <Voice slug={SLUG} id={id} />
      </Sequence>
    ))}

    {/* Restrained documentary SFX accents on chapter turns & key numbers */}
    <Sfx id="thud" at={0} volume={0.32} />
    <Sfx id="pop" at={S1_CUT} volume={0.22} />
    <Sfx id="thud" at={S2_CUT} volume={0.28} />
    <Sfx id="whoosh" at={START.s3} volume={0.22} />
    <Sfx id="whoosh" at={START.s5} volume={0.3} />
    <Sfx id="ding" at={S5_ONE_CUT} volume={0.22} />
    <Sfx id="whoosh" at={START.s7} volume={0.22} />
    <Sfx id="whoosh" at={START.s8} volume={0.22} />
    <Sfx id="thud" at={S9_CRASH} volume={0.28} />
    <Sfx id="whoosh" at={START.s10} volume={0.2} />
    <Sfx id="ding" at={START.s11} volume={0.2} />

    {/* Background music ducked cleanly under voiceover */}
    <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />

    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: PhpCriticalPatchVideo,
  durationInFrames: TOTAL_FRAMES,
};
