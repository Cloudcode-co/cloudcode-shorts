import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  Brand,
  CONTENT_W,
  FPS,
  Music,
  SAFE,
  Sfx,
  Terminal,
  TikTokGuide,
  TYPE_DELAY,
  Voice,
  buildUp,
  easeOut,
  flash,
  mono,
  sans,
  typingFrames,
  whip,
  zoomPunch,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import {
  CMD,
  IDS,
  MAP,
  SCENE_DUR,
  SCENE_TONE,
  SHOTS,
  START,
  SUBS,
  TELE,
  TOTAL,
  type Id,
  type ShotSpec,
} from "./data";
import durations from "./durations.json";
import script from "./script.json";
import { INK, TONE, WHITE, serif, type Tone } from "./palette";
import { Credit, FootageLayer, ShotCamera, Vignette, cameraStyle } from "./parts";
import { World } from "./worlds";

const SLUG = script.slug;
const TONE_C = TONE;

// ------------------------------------------------------------------ shots

const ShotView: React.FC<{ shot: ShotSpec }> = ({ shot }) => {
  const t = useCurrentFrame();
  const world =
    shot.kind === "footage" && shot.clip ? (
      <FootageLayer clip={shot.clip} trim={shot.trim ?? 0} tone={shot.tone} pos={shot.pos} />
    ) : (
      <World
        kind={shot.kind}
        props={{
          t,
          len: shot.len,
          tone: shot.tone,
          variant: shot.variant,
          drive: shot.drive,
          seed: shot.seed,
          words: shot.words,
        }}
      />
    );
  return (
    <>
      {shot.kind === "cta" ? world : (
        <ShotCamera shot={shot} t={t}>
          {world}
        </ShotCamera>
      )}
      <Credit text={shot.credit} />
    </>
  );
};

// ------------------------------------------------------------------ terminal

const TerminalLayer: React.FC<{ id: Id; tone: Tone }> = ({ id, tone }) => {
  const cue = CMD[id];
  const f = useCurrentFrame();
  if (!cue) return null;
  const accent = TONE[tone].accent;
  const fadeIn = interpolate(f, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 624,
          width: CONTENT_W,
          opacity: fadeIn,
          transform: `translateY(${(1 - fadeIn) * 14}px)`,
          boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
          borderRadius: 26,
        }}
      >
        <Terminal
          cmds={cue.cmds}
          width={CONTENT_W}
          fontSize={40}
          minHeight={200}
          bg="rgba(5,10,19,0.88)"
          fg="#EEF4FF"
          accent={accent}
        />
      </div>
      <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(cue.cmds)} volume={0.22} />
    </>
  );
};

// ------------------------------------------------------------------ scene

const Scene: React.FC<{ id: Id }> = ({ id }) => {
  const dur = SCENE_DUR(id);
  const shots = SHOTS[id];
  const tone = SCENE_TONE[id];
  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      {shots.map((s) => (
        <Sequence key={`${id}-${s.at}`} from={s.at} durationInFrames={s.len} layout="none">
          <ShotView shot={s} />
        </Sequence>
      ))}
      {CMD[id] && (
        <Sequence from={CMD[id]!.at} durationInFrames={dur - CMD[id]!.at} layout="none">
          <TerminalLayer id={id} tone={tone} />
        </Sequence>
      )}
      <Voice slug={SLUG} id={id} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ sound

const SceneSfx: React.FC<{ id: Id }> = ({ id }) => {
  switch (id) {
    case "s1":
      return <Sfx id="thud" volume={0.36} />;
    case "s2":
      return <Sfx id="whoosh" volume={0.22} />;
    case "s3":
      return <Sfx id="whoosh" volume={0.2} />;
    case "s4":
      return <Sfx id="thud" volume={0.3} />;
    case "s5":
      return <Sfx id="whoosh" volume={0.2} />;
    case "s6":
      return <Sfx id="pixel" volume={0.24} />;
    case "s7":
      return <Sfx id="whoosh" volume={0.2} />;
    case "s8":
      return <Sfx id="pixel" volume={0.22} />;
    case "s9":
      return (
        <>
          <Sfx id="pixel" volume={0.2} />
          <Sfx id="thud" at={106} volume={0.55} />
          <Sfx id="pixel" at={106} volume={0.26} />
        </>
      );
    case "s10":
      return (
        <>
          <Sfx id="whoosh" volume={0.22} />
          <Sfx id="ding" at={10} volume={0.28} />
        </>
      );
    case "s11":
      return <Sfx id="pop" volume={0.2} />;
    case "s12":
      return <Sfx id="whoosh" volume={0.2} />;
    case "s13":
      return <Sfx id="whoosh" volume={0.18} />;
    default:
      return <Sfx id="ding" at={8} volume={0.24} />;
  }
};

// ------------------------------------------------------------------ hud

const fmtValue = (v: number, dec: number, group: boolean) => {
  const fixed = v.toFixed(dec);
  const [int, frac] = fixed.split(".");
  const grouped = group ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : int;
  return frac ? `${grouped}.${frac}` : grouped;
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  let id: Id = "s1";
  for (const k of IDS) if (f >= START[k]) id = k;
  const local = f - START[id];
  const cfg = TELE[id];
  const tone = TONE_C[SCENE_TONE[id]];
  const inP = interpolate(local, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  let value: string;
  if (typeof cfg.value === "string") {
    value = cfg.value;
  } else {
    const startAt = cfg.countStart ?? 0;
    const p = interpolate(local, [startAt, startAt + cfg.countDur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: (x) => 1 - Math.pow(1 - x, 2.4),
    });
    const v = cfg.from + (cfg.value - cfg.from) * p;
    value = fmtValue(v, cfg.dec ?? 0, cfg.group !== false);
  }
  const size = value.length <= 4 ? 166 : value.length === 5 ? 134 : value.length === 6 ? 108 : 92;
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 20,
        left: SAFE.left,
        top: SAFE.top + 84,
        opacity: inP,
        transform: `translateY(${(1 - inP) * 8}px)`,
        textShadow: "0 3px 30px rgba(0,0,0,0.92)",
      }}
    >
      <div
        style={{
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 34,
          lineHeight: 1.1,
          letterSpacing: 8,
          color: tone.accent,
          textShadow: "0 2px 18px rgba(0,0,0,0.9)",
          whiteSpace: "nowrap",
        }}
      >
        {cfg.label}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", marginTop: 6 }}>
        <span
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: size,
            lineHeight: 0.92,
            letterSpacing: -3,
            color: WHITE,
            fontVariantNumeric: "tabular-nums",
            whiteSpace: "nowrap",
            textShadow: "0 4px 34px rgba(0,0,0,0.9)",
          }}
        >
          {value}
        </span>
        <span
          style={{
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 38,
            letterSpacing: 1.5,
            color: tone.accent,
            opacity: 0.9,
            marginLeft: 18,
            marginBottom: 16,
            whiteSpace: "nowrap",
            textShadow: "0 2px 18px rgba(0,0,0,0.9)",
          }}
        >
          {cfg.unit}
        </span>
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.2,
          letterSpacing: 1.5,
          color: tone.accent2,
          opacity: 0.78,
          whiteSpace: "nowrap",
          textShadow: "0 2px 18px rgba(0,0,0,0.9)",
        }}
      >
        {cfg.secondary}
      </div>
    </div>
  );
};

const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  let idx = 0;
  for (let i = 0; i < SUBS.length; i++) if (f >= SUBS[i].at) idx = i;
  const cur = SUBS[idx];
  const next = SUBS[idx + 1];
  const end = next ? next.at : TOTAL;
  const p = interpolate(f, [cur.at, cur.at + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const out = interpolate(f, [end - 5, end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      key={idx}
      style={{
        position: "absolute",
        zIndex: 20,
        left: SAFE.left,
        width: CONTENT_W,
        bottom: SAFE.bottom + 34,
        textAlign: "center",
        fontFamily: serif,
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: 50,
        lineHeight: 1.16,
        letterSpacing: 0.2,
        color: "#F4F9FF",
        opacity: p * out,
        transform: `translateY(${(1 - p) * 10}px)`,
        textWrap: "balance",
        textShadow: "0 3px 28px rgba(0,0,0,0.95), 0 1px 6px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.8)",
      }}
    >
      {cur.text}
    </div>
  );
};

// ------------------------------------------------------------------ camera

const BASE_SHAKE: Record<Id, number> = {
  s1: 0.34,
  s2: 0.28,
  s3: 0.32,
  s4: 0.5,
  s5: 0.4,
  s6: 0.44,
  s7: 0.58,
  s8: 0.5,
  s9: 0.66,
  s10: 0.42,
  s11: 0.36,
  s12: 0.4,
  s13: 0.3,
  s14: 0.24,
};

const sceneAt = (f: number): Id => {
  let id: Id = "s1";
  for (const k of IDS) if (f >= START[k]) id = k;
  return id;
};

const DROP_AT = START.s9 + 106;

const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const d = f - DROP_AT;
  const dropHit = d >= 0 && d < 30 ? Math.pow(1 - d / 30, 2) : 0;
  const rise = buildUp(MAP, f, 8);
  const acc = BASE_SHAKE[sceneAt(f)] + dropHit * 2.2 + rise * 0.45;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: INK }}>
      <AbsoluteFill style={cameraStyle(acc, f, 3)}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ video

const VOICE_RANGES: [number, number][] = IDS.map((id): [number, number] => [
  START[id],
  START[id] + Math.round((durations as Record<string, number>)[id] * FPS),
]).filter(([a, b]) => b > a);

const Video: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ backgroundColor: INK }}>
    <Camera>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={SCENE_DUR("s1")}>
          <Scene id="s1" />
          <Brand />
          <SceneSfx id="s1" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flash("#9CB4FF")} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="CRAQ" durationInFrames={SCENE_DUR("s2")}>
          <Scene id="s2" />
          <SceneSfx id="s2" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Interfaces" durationInFrames={SCENE_DUR("s3")}>
          <Scene id="s3" />
          <SceneSfx id="s3" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whip(1)} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="Throughput" durationInFrames={SCENE_DUR("s4")}>
          <Scene id="s4" />
          <SceneSfx id="s4" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="KVCache" durationInFrames={SCENE_DUR("s5")}>
          <Scene id="s5" />
          <SceneSfx id="s5" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flash("#FFB05C")} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="VPS build" durationInFrames={SCENE_DUR("s6")}>
          <Scene id="s6" />
          <SceneSfx id="s6" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Docker env" durationInFrames={SCENE_DUR("s7")}>
          <Scene id="s7" />
          <SceneSfx id="s7" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Daemons" durationInFrames={SCENE_DUR("s8")}>
          <Scene id="s8" />
          <SceneSfx id="s8" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomPunch()} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence name="g++ trap" durationInFrames={SCENE_DUR("s9")}>
          <Scene id="s9" />
          <SceneSfx id="s9" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flash("#B6FFD9")} timing={linearTiming({ durationInFrames: 12 })} />
        <TransitionSeries.Sequence name="JuiceFS" durationInFrames={SCENE_DUR("s10")}>
          <Scene id="s10" />
          <SceneSfx id="s10" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="SQLite caveat" durationInFrames={SCENE_DUR("s11")}>
          <Scene id="s11" />
          <SceneSfx id="s11" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whip(-1)} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="ceph-ansible" durationInFrames={SCENE_DUR("s12")}>
          <Scene id="s12" />
          <SceneSfx id="s12" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 10 })} />
        <TransitionSeries.Sequence name="No VPS number" durationInFrames={SCENE_DUR("s13")}>
          <Scene id="s13" />
          <SceneSfx id="s13" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 14 })} />
        <TransitionSeries.Sequence name="Outro" durationInFrames={SCENE_DUR("s14")}>
          <Scene id="s14" />
          <SceneSfx id="s14" />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </Camera>
    <Vignette />
    {/* Scrim that keeps the counter and credit readable over any world. */}
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(3,6,12,0.66) 0%, rgba(3,6,12,0.48) 19%, rgba(3,6,12,0.16) 32%, rgba(3,6,12,0) 42%)",
      }}
    />
    <Counter />
    <Subtitles />
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Video,
  durationInFrames: TOTAL,
};
