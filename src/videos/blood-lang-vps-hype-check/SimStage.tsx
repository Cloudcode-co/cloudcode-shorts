import type { ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  Sequence,
  useCurrentFrame,
} from "remotion";
import {
  Brand,
  easeOut,
  hit,
  SAFE,
  sans,
  display,
  sectionAt,
  videoAsset,
} from "../../kit";
import {
  cameraShake,
  CUES,
  fmtNum,
  isVoiceActive,
  MAP,
  moodAt,
  pulse,
  SCENE_START,
  SEGMENTS,
  S9_AWSLC_START,
  serifItalic,
  SLUG,
  speedAt,
} from "./theme";

export type MediaLayer = {
  file: string;
  /** Global frame this plate starts. */
  from: number;
  /** Global frame it can be unmounted (includes cross-fade tail + transition). */
  to: number;
  /** Cross-fade length in frames at `from`. */
  fade?: number;
  playbackRate?: number;
  objectPosition?: string;
  /** Horizontal objectPosition pan, start% -> end% over the plate's life. */
  panX?: [number, number];
  /** Extra brightness on the raw footage, under the mood grade. */
  brightness?: number;
  credit: string;
};

const SHADOW = "0 4px 26px rgba(0,0,0,0.92), 0 2px 8px rgba(0,0,0,0.9)";
const NUM_SHADOW = "0 8px 44px rgba(0,0,0,0.86), 0 2px 10px rgba(0,0,0,0.9)";

// One full-bleed footage plate, starting from its own frame 0.
const Plate: React.FC<{ layer: MediaLayer; dur: number }> = ({ layer, dur }) => {
  const f = useCurrentFrame();
  const op =
    layer.fade && layer.fade > 0
      ? interpolate(f, [0, layer.fade], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const t = Math.min(1, Math.max(0, f / Math.max(1, dur - 1)));
  const objPos = layer.panX
    ? `${(layer.panX[0] + (layer.panX[1] - layer.panX[0]) * t).toFixed(2)}% 50%`
    : layer.objectPosition ?? "50% 50%";
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <OffthreadVideo
        src={videoAsset(SLUG, layer.file)}
        muted
        playbackRate={layer.playbackRate ?? 1}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: objPos,
          filter: layer.brightness
            ? `brightness(${layer.brightness}) contrast(1.05)`
            : undefined,
        }}
      />
    </AbsoluteFill>
  );
};

// Full-bleed world that never stops moving: drifting footage plates, colour
// grade that shifts with the story, beat pump, speed-driven shake, vignette.
const World: React.FC<{
  g: number;
  start: number;
  end: number;
  layers: MediaLayer[];
}> = ({ g, start, end, layers }) => {
  // `start` is the shot start; layers are positioned relative to it.
  const mood = moodAt(g);
  // s9 crypto plate is busier/brighter than the rest: dim, desaturate and
  // deepen the vignette so the readout keeps contrast over it.
  const s9k = interpolate(g, [SCENE_START.s9, SCENE_START.s9 + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gradeFilter =
    s9k > 0.001
      ? `${mood.filter} brightness(${(1 - 0.24 * s9k).toFixed(3)}) saturate(${(1 - 0.55 * s9k).toFixed(3)})`
      : mood.filter;
  const vignette = Math.min(0.9, mood.vignette + 0.22 * s9k);
  const sec = sectionAt(MAP, g);
  const voice = isVoiceActive(g);
  const pumpScale =
    (sec.energy > 0.6
      ? 0.022 * hit(MAP.beats, g, 10) + 0.026 * hit(MAP.downbeats, g, 12)
      : sec.energy > 0.35
        ? 0.018 * hit(MAP.downbeats, g, 12)
        : 0) * (voice ? 0.5 : 1);
  const beatShake =
    sec.energy > 0.6 ? hit(MAP.downbeats, g, 10) * 2.2 * (voice ? 0.5 : 1) : 0;
  const shake = speedAt(g) + beatShake;
  const { x, y, rot } = cameraShake(g, shake);

  // Continuous push through the whole shot plus a slow sideways drift.
  const progress = Math.min(1, Math.max(0, (g - start) / Math.max(1, end - start)));
  const driftScale = 1.06 + progress * 0.085;
  const driftX = Math.sin(g * 0.0021 + start * 0.01) * 26;
  const driftY = -10 - progress * 22;
  const bgScale = driftScale + pumpScale;

  return (
    <>
      <AbsoluteFill
        style={{
          transform: `translate3d(${(x + driftX).toFixed(2)}px, ${(y + driftY).toFixed(2)}px, 0) scale(${bgScale.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`,
          filter: gradeFilter,
        }}
      >
        {layers.map((l, i) => (
          <Sequence
            key={i}
            from={Math.max(0, l.from - start)}
            durationInFrames={Math.max(1, l.to - Math.max(l.from, start) + 1)}
            name={`plate ${l.file.split("/").pop()}`}
          >
            <Plate layer={l} dur={Math.max(1, l.to - Math.max(l.from, start) + 1)} />
          </Sequence>
        ))}
      </AbsoluteFill>

      {/* Story colour wash */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${mood.washTop} 0%, ${mood.washMid} 44%, ${mood.washBottom} 100%)`,
        }}
      />
      {/* Faint simulator scanlines over the world, under all text */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(180deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 5px)",
          opacity: 0.55,
          mixBlendMode: "overlay",
        }}
      />
      {/* Soft dark scrim under the counter block on the bright s9 plate */}
      {s9k > 0.001 && (
        <>
          <AbsoluteFill
            style={{ backgroundColor: `rgba(3, 7, 12, ${(0.24 * s9k).toFixed(3)})` }}
          />
          <AbsoluteFill
            style={{
              background: `radial-gradient(ellipse 82% 46% at 50% 27%, rgba(0,0,0,${(0.66 * s9k).toFixed(3)}) 0%, rgba(0,0,0,${(0.4 * s9k).toFixed(3)}) 56%, rgba(0,0,0,0) 100%)`,
            }}
          />
        </>
      )}
      {/* Top and bottom scrims keep the readouts legible over busy plates */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.5) 100%)",
        }}
      />
      {/* Deep cinematic vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 86% 72% at 50% 46%, rgba(0,0,0,0) 34%, rgba(0,0,0,${vignette.toFixed(3)}) 100%)`,
        }}
      />
    </>
  );
};

const Flash: React.FC<{ g: number }> = ({ g }) => {
  const d1 = MAP.drops[0] ?? 1050;
  const d2 = MAP.drops[1] ?? 5240;
  const f1 = pulse(g, d1, 18) * 0.34;
  const f2 = pulse(g, d2, 20) * 0.4;
  const f3 = pulse(g, S9_AWSLC_START, 16) * 0.18;
  const f4 = pulse(g, SCENE_START.s13, 20) * 0.2;
  const showRed = d2 <= g && g < d2 + 22;
  const showMint = S9_AWSLC_START <= g && g < S9_AWSLC_START + 18;
  const op = f1 + f2 + f3 + f4;
  if (op <= 0.001) return null;
  const color = showRed ? "#FF6A5E" : showMint ? "#B8FFE8" : "#FFFFFF";
  return (
    <AbsoluteFill
      style={{ backgroundColor: color, opacity: Math.min(0.6, op), pointerEvents: "none" }}
    />
  );
};

const LiveCounter: React.FC<{ g: number; mood: ReturnType<typeof moodAt> }> = ({
  g,
  mood,
}) => {
  let idx = 0;
  for (let i = 0; i < SEGMENTS.length; i++) {
    if (g >= SEGMENTS[i].start) idx = i;
  }
  const seg = SEGMENTS[idx];
  const raw = interpolate(g, [seg.start, seg.start + Math.max(1, seg.roll)], [seg.from, seg.to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const value = fmtNum(raw, seg.decimals) + (seg.suffix ?? "");
  const maxLen =
    Math.max(
      fmtNum(seg.from, seg.decimals).length,
      fmtNum(seg.to, seg.decimals).length,
    ) + (seg.suffix?.length ?? 0);
  const valueSize = maxLen >= 11 ? 92 : maxLen >= 8 ? 108 : maxLen >= 6 ? 132 : 170;
  const p = interpolate(g, [seg.start, seg.start + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const slam = seg.pulseAt ? pulse(g, seg.pulseAt, 18) : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        top: SAFE.top + 178,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 36,
          letterSpacing: "0.18em",
          color: mood.accent,
          textShadow: SHADOW,
          opacity: p,
          transform: `translateY(${((1 - p) * 16).toFixed(2)}px)`,
          whiteSpace: "nowrap",
        }}
      >
        {seg.label}
      </div>
      <div
        style={{
          marginTop: 8,
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          gap: 16,
          whiteSpace: "nowrap",
          transform: `scale(${(1 + slam * 0.055).toFixed(4)})`,
          transformOrigin: "50% 60%",
        }}
      >
        <span
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: valueSize,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            fontVariantNumeric: "tabular-nums",
            color: mood.text,
            textShadow: NUM_SHADOW,
          }}
        >
          {value}
        </span>
        <span
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: "0.02em",
            color: seg.danger ? "#FFD9D2" : mood.muted,
            textShadow: SHADOW,
            opacity: p,
          }}
        >
          {seg.unit}
        </span>
      </div>
      <div
        style={{
          marginTop: 12,
          maxWidth: 760,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.28,
          color: mood.muted,
          textShadow: SHADOW,
          textWrap: "balance",
          opacity: p,
        }}
      >
        {seg.secondary}
      </div>
    </div>
  );
};

const Subtitle: React.FC<{ g: number; mood: ReturnType<typeof moodAt> }> = ({
  g,
  mood,
}) => {
  const cue = CUES.find((c) => g >= c.start && g < c.end);
  if (!cue) return null;
  const fin = interpolate(g, [cue.start, cue.start + 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const fout = interpolate(g, [cue.end - 7, cue.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = Math.min(fin, fout);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        bottom: SAFE.bottom + 8,
        textAlign: "center",
        fontFamily: serifItalic,
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: 40,
        lineHeight: 1.24,
        color: mood.text,
        textShadow: "0 3px 24px rgba(0,0,0,0.96), 0 1px 6px rgba(0,0,0,0.96)",
        textWrap: "balance",
        opacity: op,
        transform: `translateY(${((1 - fin) * 12).toFixed(2)}px)`,
      }}
    >
      {cue.text}
    </div>
  );
};

export const SimStage: React.FC<{
  start: number;
  end: number;
  layers: MediaLayer[];
  showBrand?: boolean;
  children?: ReactNode;
}> = ({ start, end, layers, showBrand, children }) => {
  const local = useCurrentFrame();
  const g = start + local;
  const mood = moodAt(g);

  // Credit the plate that is on top / mostly visible at frame g.
  let creditLayer = layers[0];
  for (const l of layers) {
    if (g >= l.from - (l.fade ?? 0) / 2) creditLayer = l;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070B", overflow: "hidden" }}>
      <World g={g} start={start} end={end} layers={layers} />
      <Flash g={g} />
      {showBrand && <Brand />}
      <LiveCounter g={g} mood={mood} />
      {children}
      <Subtitle g={g} mood={mood} />
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 4,
          right: SAFE.right,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 34,
          letterSpacing: "0.01em",
          color: mood.muted,
          textShadow: SHADOW,
          opacity: 0.9,
          whiteSpace: "nowrap",
        }}
      >
        {creditLayer?.credit}
      </div>
    </AbsoluteFill>
  );
};
