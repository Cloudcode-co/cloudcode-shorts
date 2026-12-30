import { AbsoluteFill } from "remotion";
import type { TransitionPresentation } from "@remotion/transitions";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  FPS,
  Music,
  TikTokGuide,
  Voice,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { SLUG } from "./palette";
import VO from "./durations.json";
import { S1, S2, S3 } from "./sc1";
import { S4, S5, S6 } from "./sc2";
import { S7, S8, S9 } from "./sc3";
import { S10, S11, S12 } from "./sc4";

// Scene lengths from timeline.json, in frames at 60 fps.
const LEN = [479, 690, 493, 493, 465, 632, 935, 642, 728, 609, 863, 957];

// Outgoing overlap per cut; added to the outgoing scene so every scene still
// opens on its timeline.json start frame.
const CUT = [10, 8, 10, 10, 8, 12, 10, 10, 8, 10, 10];

const IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12"] as const;

const START = LEN.map((_, i) => LEN.slice(0, i).reduce((sum, n) => sum + n, 0));
const TOTAL = LEN.reduce((sum, n) => sum + n, 0);

const VOICE_RANGES: [number, number][] = IDS.map((id, i) => [
  START[i],
  START[i] + Math.round(VO[id as keyof typeof VO] * FPS),
]);

const SCENES = [
  { id: "s1", name: "Hook", C: S1 },
  { id: "s2", name: "One Go binary", C: S2 },
  { id: "s3", name: "One-line install", C: S3 },
  { id: "s4", name: "Private panel", C: S4 },
  { id: "s5", name: "Coolify requirements", C: S5 },
  { id: "s6", name: "Admin window", C: S6 },
  { id: "s7", name: "Reveal benchmark", C: S7 },
  { id: "s8", name: "Caveats", C: S8 },
  { id: "s9", name: "Migrate", C: S9 },
  { id: "s10", name: "Ports", C: S10 },
  { id: "s11", name: "Eight days old", C: S11 },
  { id: "s12", name: "Outro", C: S12 },
] as const;

const PRESENTATION = (i: number): TransitionPresentation<Record<string, unknown>> =>
  (i === 0
    ? fade()
    : i === 1
      ? whip(1)
      : i === 2
        ? fade()
        : i === 3
          ? slide({ direction: "from-right" })
          : i === 4
            ? whip(-1)
            : i === 5
              ? zoomPunch()
              : i === 6
                ? fade()
                : i === 7
                  ? slide({ direction: "from-right" })
                  : i === 8
                    ? whip(1)
                    : i === 9
                      ? zoomPunch()
                      : fade()) as TransitionPresentation<Record<string, unknown>>;

const GockerVsCoolifyDokploy: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <TransitionSeries>
      {SCENES.flatMap((scene, i) => {
        const Scene = scene.C;
        const nodes = [
          <TransitionSeries.Sequence
            key={scene.id}
            name={scene.name}
            durationInFrames={LEN[i] + (i < CUT.length ? CUT[i] : 0)}
          >
            <Scene />
            <Voice slug={SLUG} id={scene.id} />
          </TransitionSeries.Sequence>,
        ];
        if (i < CUT.length) {
          nodes.push(
            <TransitionSeries.Transition
              key={`${scene.id}-cut`}
              presentation={PRESENTATION(i)}
              timing={linearTiming({ durationInFrames: CUT[i] })}
            />,
          );
        }
        return nodes;
      })}
    </TransitionSeries>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: GockerVsCoolifyDokploy,
  durationInFrames: TOTAL,
};
