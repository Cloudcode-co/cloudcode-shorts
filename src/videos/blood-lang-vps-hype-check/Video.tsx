import {
  linearTiming,
  TransitionSeries,
  type TransitionPresentation,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Fragment, type ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import {
  CONTENT_W,
  flash,
  Music,
  SAFE,
  Sfx,
  Terminal,
  typingFrames,
  Voice,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { MediaLayer, SimStage } from "./SimStage";
import {
  DROP_0_2,
  DROP_CRYPTO,
  S9_AWSLC_START,
  SCENE_IDS,
  SCENE_LEN,
  SCENE_START,
  SHOT,
  SHOTS,
  SLUG,
  TOTAL_FRAMES,
  VOICE_RANGES,
} from "./theme";

const commands7 = [
  "curl -fsSL https://blood-lang.org/install.sh | sh",
  'export PATH="$HOME/.blood/bin:$PATH"',
  "blood new hello && cd hello",
  "blood test",
  "blood run",
];
const commands8 = ["blood update"];

// Terminal panel fading in and out inside its own Sequence (local frames).
const PanelFade: React.FC<{
  len: number;
  left: number;
  top: number;
  width: number;
  children: ReactNode;
}> = ({ len, left, top, width, children }) => {
  const f = useCurrentFrame();
  const fin = interpolate(f, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fout = interpolate(f, [len - 12, len], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        opacity: Math.min(fin, fout),
        transform: `translateY(${((1 - fin) * 16).toFixed(2)}px)`,
      }}
    >
      {children}
    </div>
  );
};

const layer = (l: MediaLayer) => l;

// Shot 2 — Build: code at night, then down to the server room as the spec lands.
const shot2Layers: MediaLayer[] = [
  layer({
    file: "footage/hacker-code-screen-terminal-pixabay-37106.mp4",
    from: SHOT.shot2.start,
    to: SCENE_START.s6 + 44,
    playbackRate: 1.05,
    panX: [0, 55],
    brightness: 1.4,
    credit: "Pixabay · AaronJOlson",
  }),
  layer({
    file: "footage/server-room-racks-blinking-lights-pixabay-377880.mp4",
    from: SCENE_START.s6,
    to: SHOT.shot2.end + 26,
    fade: 28,
    playbackRate: 0.75,
    brightness: 1.2,
    objectPosition: "50% 50%",
    credit: "Pixabay · mignic",
  }),
];

// Shot 3 — Install: hands on the keyboard, then the installer/crypto code.
const shot3Layers: MediaLayer[] = [
  layer({
    file: "footage/hands-typing-terminal-keyboard-pixabay-232538.mp4",
    from: SHOT.shot3.start,
    to: SCENE_START.s8 + 46,
    playbackRate: 0.6,
    objectPosition: "50% 50%",
    credit: "Pixabay · Darioguzben",
  }),
  layer({
    file: "footage/code-on-computer-screen-close-up-pixabay-847.mp4",
    from: SCENE_START.s8,
    to: SHOT.shot3.end + 26,
    fade: 28,
    playbackRate: 0.58,
    brightness: 0.9,
    objectPosition: "50% 50%",
    credit: "Pixabay · geralt",
  }),
];

const SimVideo: React.FC<VideoProps> = () => {
  const renderShot = (i: number) => {
    const shot = SHOTS[i];
    const transFrames = [10, 10, 10, 12][i] ?? 0;
    const dur = shot.len + (i < SHOTS.length - 1 ? transFrames : 0);

    let content: ReactNode;
    if (shot.id === "shot1") {
      content = (
        <SimStage
          start={shot.start}
          end={shot.end}
          showBrand
          layers={[
            layer({
              file: "footage/code-on-computer-screen-close-up-pixabay-847.mp4",
              from: shot.start,
              to: shot.end + 24,
              playbackRate: 1.15,
              brightness: 0.9,
              objectPosition: "50% 50%",
              credit: "Pixabay · geralt",
            }),
          ]}
        />
      );
    } else if (shot.id === "shot2") {
      content = <SimStage start={shot.start} end={shot.end} layers={shot2Layers} />;
    } else if (shot.id === "shot3") {
      content = (
        <SimStage start={shot.start} end={shot.end} layers={shot3Layers}>
          {/* s7 — the five install commands, typed exactly */}
          <Sequence
            from={SCENE_START.s7 - shot.start}
            durationInFrames={SCENE_LEN.s7}
            name="terminal s7"
          >
            <PanelFade len={SCENE_LEN.s7} left={SAFE.left} top={770} width={CONTENT_W}>
              <Terminal
                cmds={commands7}
                width={CONTENT_W}
                fontSize={38}
                minHeight={438}
                bg="rgba(8, 10, 14, 0.84)"
                fg="#F6F8FA"
                accent="#FFC07A"
              />
            </PanelFade>
          </Sequence>
          {/* s8 — blood update near the cache line */}
          <Sequence
            from={SCENE_START.s8 - shot.start + 860}
            durationInFrames={230}
            name="terminal s8"
          >
            <PanelFade len={230} left={SAFE.left + 88} top={990} width={600}>
              <Terminal
                cmds={commands8}
                width={600}
                fontSize={40}
                minHeight={132}
                bg="rgba(8, 10, 14, 0.84)"
                fg="#F6F8FA"
                accent="#FFC07A"
              />
            </PanelFade>
          </Sequence>
        </SimStage>
      );
    } else if (shot.id === "shot4") {
      content = (
        <SimStage
          start={shot.start}
          end={shot.end}
          layers={[
            layer({
              file: "footage/server-room-racks-blinking-lights-pixabay-377880.mp4",
              from: shot.start,
              to: shot.end + 26,
              playbackRate: 0.8,
              brightness: 1.25,
              objectPosition: "50% 50%",
              credit: "Pixabay · mignic",
            }),
          ]}
        />
      );
    } else {
      content = (
        <SimStage
          start={shot.start}
          end={shot.end}
          layers={[
            layer({
              file: "footage/laptop-desk-morning-sunlight-pixabay-1028.mp4",
              from: shot.start,
              to: TOTAL_FRAMES + 20,
              playbackRate: 0.8,
              objectPosition: "72% 50%",
              credit: "Pixabay · Coverr-Free-Footage",
            }),
          ]}
        />
      );
    }

    const trans =
      i === 0
        ? whip(1)
        : i === 1
          ? zoomPunch()
          : i === 2
            ? flash("#FF5A4E")
            : fade();

    return (
      <Fragment key={shot.id}>
        <TransitionSeries.Sequence name={shot.id} durationInFrames={dur}>
          {content}
        </TransitionSeries.Sequence>
        {i < SHOTS.length - 1 && (
          <TransitionSeries.Transition
            presentation={trans as TransitionPresentation<Record<string, never>>}
            timing={linearTiming({ durationInFrames: transFrames })}
          />
        )}
      </Fragment>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B" }}>
      <TransitionSeries>{SHOTS.map((_, i) => renderShot(i))}</TransitionSeries>

      {/* Voice clips at exact timeline positions */}
      {SCENE_IDS.map((id) => (
        <Sequence
          key={`vo-${id}`}
          from={SCENE_START[id]}
          durationInFrames={SCENE_LEN[id]}
          layout="none"
          name={`voice ${id}`}
        >
          <Voice slug={SLUG} id={id} />
        </Sequence>
      ))}

      {/* Quiet punctuation on cuts, reveals and drops */}
      <Sfx id="whoosh" at={0} volume={0.26} />
      <Sfx id="thud" at={0} volume={0.3} />
      <Sfx id="whoosh" at={SCENE_START.s2} volume={0.22} />
      <Sfx id="whoosh" at={SCENE_START.s3} volume={0.2} />
      <Sfx id="thud" at={DROP_0_2} volume={0.42} />
      <Sfx id="pop" at={DROP_0_2 + 4} volume={0.24} />
      <Sfx id="whoosh" at={SCENE_START.s4} volume={0.2} />
      <Sfx id="whoosh" at={SCENE_START.s5} volume={0.2} />
      <Sfx id="pop" at={SCENE_START.s5 + 48} volume={0.2} />
      <Sfx id="whoosh" at={SCENE_START.s6} volume={0.24} />
      <Sfx id="thud" at={SCENE_START.s6} volume={0.3} />
      <Sfx id="whoosh" at={SHOT.shot3.start} volume={0.24} />
      <Sfx id="typing" at={SCENE_START.s7} volume={0.2} frames={typingFrames(commands7)} />
      <Sfx id="whoosh" at={SCENE_START.s8} volume={0.2} />
      <Sfx id="typing" at={SCENE_START.s8 + 860} volume={0.2} frames={typingFrames(commands8)} />
      <Sfx id="ding" at={SCENE_START.s8 + 905} volume={0.2} />
      <Sfx id="whoosh" at={SCENE_START.s9} volume={0.2} />
      <Sfx id="thud" at={DROP_CRYPTO} volume={0.4} />
      <Sfx id="ding" at={S9_AWSLC_START} volume={0.24} />
      <Sfx id="pop" at={S9_AWSLC_START + 4} volume={0.22} />
      <Sfx id="whoosh" at={SHOT.shot4.start} volume={0.26} />
      <Sfx id="thud" at={SHOT.shot4.start} volume={0.38} />
      <Sfx id="pop" at={SCENE_START.s10 + 40} volume={0.22} />
      <Sfx id="whoosh" at={SCENE_START.s11} volume={0.2} />
      <Sfx id="whoosh" at={SCENE_START.s12} volume={0.2} />
      <Sfx id="thud" at={SCENE_START.s12} volume={0.3} />
      <Sfx id="whoosh" at={SHOT.shot5.start} volume={0.24} />
      <Sfx id="thud" at={SHOT.shot5.start} volume={0.28} />
      <Sfx id="ding" at={SHOT.shot5.start + 170} volume={0.2} />

      <Music slug={SLUG} total={TOTAL_FRAMES} voiceRanges={VOICE_RANGES} />
    </AbsoluteFill>
  );
};

export const video: VideoDef = {
  id: SLUG,
  component: SimVideo,
  durationInFrames: TOTAL_FRAMES,
};
