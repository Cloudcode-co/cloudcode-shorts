import React from "react";
import { AbsoluteFill, Series } from "remotion";
import {
  FPS,
  Music,
  Sfx,
  TikTokGuide,
  Voice,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import durations from "./durations.json";
import script from "./script.json";
import { LENS, S1, S2, S3 } from "./shots-a";
import { LENS_B, S4, S5, S6 } from "./shots-b";
import { LENS_C, S7, S8, S9, TYPE_FRAMES } from "./shots-c";

const SLUG = script.slug;

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

// Every scene keeps timeline.json's exact length, built from shots of ≤1.5 s.
const LEN = {
  s1: sum(LENS.s1),
  s2: sum(LENS.s2),
  s3: sum(LENS.s3),
  s4: sum(LENS_B.s4),
  s5: sum(LENS_B.s5),
  s6: sum(LENS_B.s6),
  s7: sum(LENS_C.s7),
  s8: sum(LENS_C.s8),
  s9: sum(LENS_C.s9),
};

const ORDER = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"] as const;
const START: Record<string, number> = {};
let at = 0;
for (const id of ORDER) {
  START[id] = at;
  at += LEN[id];
}
const TOTAL = at;

const VOICE_RANGES: [number, number][] = ORDER.map((id) => [
  START[id],
  START[id] + Math.round(durations[id as keyof typeof durations] * FPS),
]);

const SCENE = {
  s1: S1,
  s2: S2,
  s3: S3,
  s4: S4,
  s5: S5,
  s6: S6,
  s7: S7,
  s8: S8,
  s9: S9,
};

const Comp: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: "#050B16" }}>
    <Series>
      {ORDER.map((id) => {
        const Shot = SCENE[id];
        return (
          <Series.Sequence key={id} name={id} durationInFrames={LEN[id]}>
            <Shot len={LEN[id]} />
            <Voice slug={SLUG} id={id} />
            <Sfx id="whoosh" at={0} volume={0.28} frames={26} />
            {id === "s3" && <Sfx id="thud" at={0} volume={0.4} frames={40} />}
            {id === "s6" && <Sfx id="thud" at={5} volume={0.55} frames={50} />}
            {id === "s8" && (
              <Sfx
                id="typing"
                at={LENS_C.typeStart}
                volume={0.22}
                frames={TYPE_FRAMES}
              />
            )}
            {id === "s9" && <Sfx id="ding" at={0} volume={0.3} frames={30} />}
            {id === "s7" && <Sfx id="pop" at={180} volume={0.22} frames={20} />}
            {id === "s3" && (
              <>
                <Sfx id="pop" at={170} volume={0.2} frames={20} />
                <Sfx id="pop" at={370} volume={0.2} frames={20} />
              </>
            )}
            {id === "s4" && <Sfx id="pop" at={164} volume={0.18} frames={20} />}
            {id === "s5" && <Sfx id="pop" at={175} volume={0.18} frames={20} />}
            {id === "s1" && <Sfx id="pixel" at={16} volume={0.18} frames={30} />}
          </Series.Sequence>
        );
      })}
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Comp,
  durationInFrames: TOTAL,
};
