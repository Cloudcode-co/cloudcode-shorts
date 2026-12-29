import type { CSSProperties } from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  BRAND_SPACE,
  Brand,
  CONTENT_W,
  SAFE,
  Sfx,
  easeOut,
  hit,
} from "../../kit";
import { C, MAP, a, mono, sans } from "./theme";
import { Terminal, TYPE_DELAY, typingFrames } from "./Terminal";

const TERM_W = CONTENT_W - 4;
const REVEAL = 10;

export type TLine = {
  text: string;
  at?: number;
  c?: "fg" | "bold" | "accent" | "dim" | "green";
  size?: number;
};

export type OutItem =
  | { at: number; kind: "check"; text: string }
  | { at: number; kind: "text"; text: string; c?: "accent" | "fg" | "dim" }
  | { at: number; kind: "big"; text: string; sub?: string; c?: "accent" | "fg" | "green"; size?: number };

export type FootageSpec = {
  file: string;
  loopFrames: number;
  trimBefore?: number;
  playbackRate?: number;
  objectPosition?: string;
  darken?: number;
};

export type CellsSpec = {
  at: number;
  top: { label: string; n: number };
  bottom: { label: string; n: number };
  note?: string;
  noteAt?: number;
};

export type ShotSpec = {
  dur: number;
  step: 1 | 2 | 3;
  headline: string;
  logo?: string;
  brand?: boolean;
  footage?: FootageSpec;
  cmds?: string[];
  lines?: TLine[];
  cells?: CellsSpec;
  out?: OutItem[];
  midStep?: { at: number; step: 1 | 2 | 3 };
  flash?: boolean;
  punch?: boolean;
  pump?: boolean;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Check: React.FC<{ p: number }> = ({ p }) => (
  <svg width={48} height={48} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10.5" fill="none" stroke={C.green} strokeWidth="2" opacity={0.45 * p} />
    <path
      d="M6.6 12.6l3.7 3.7L17.7 8.1"
      fill="none"
      stroke={C.green}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="24"
      strokeDashoffset={24 * (1 - p)}
    />
  </svg>
);

const FootageBg: React.FC<{
  footage: FootageSpec;
  pump?: boolean;
  offset: number;
}> = ({ footage, pump, offset }) => {
  const f = useCurrentFrame();
  const g = f + offset;
  const beatPump = pump ? 0.026 * hit(MAP.beats, g, 10) + 0.026 * hit(MAP.downbeats, g, 12) : 0;
  const scale = 1.04 + Math.min(0.05, f * 0.00015) + beatPump;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <Loop durationInFrames={footage.loopFrames}>
          <OffthreadVideo
            src={a(footage.file)}
            muted
            trimBefore={footage.trimBefore}
            playbackRate={footage.playbackRate ?? 1}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: footage.objectPosition ?? "50% 50%",
            }}
          />
        </Loop>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: `rgba(7,10,16,${footage.darken ?? 0.86})` }} />
    </AbsoluteFill>
  );
};

const CodeLines: React.FC<{ lines: TLine[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const cursorOn = Math.floor(f / 16) % 2 === 0;
  const ats = lines.map((l, i) => l.at ?? i * 14);
  const active = ats.reduce((acc, at, i) => (f >= at ? i : acc), -1);

  return (
    <div
      style={{
        padding: "26px 32px 6px",
        fontFamily: mono,
        fontSize: 40,
        lineHeight: "56px",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        overflowWrap: "anywhere",
      }}
    >
      {lines.map((line, i) => {
        const at = ats[i];
        const p = interpolate(f, [at, at + REVEAL], [0, 1], { ...clamp, easing: easeOut });
        const tone = {
          fg: { color: C.fg, fontWeight: 500 },
          bold: { color: C.fg, fontWeight: 700 },
          accent: { color: C.accent, fontWeight: 700 },
          dim: { color: C.dim, fontWeight: 500 },
          green: { color: C.green, fontWeight: 700 },
        }[line.c ?? "fg"];
        // Render the leading indentation as padding so wrapped continuation
        // lines stay at the code's indent instead of returning to the border.
        const lead = (line.text.match(/^ */) ?? [""])[0].length;
        const body = line.text.slice(lead);
        return (
          <div
            key={i}
            style={{
              opacity: p,
              transform: `translateY(${(1 - p) * 10}px)`,
              fontSize: line.size ?? 40,
              paddingLeft: `${lead}ch`,
              ...tone,
            }}
          >
            {body || "\u00A0"}
            {i === active && (
              <span
                style={{
                  display: "inline-block",
                  width: "0.55em",
                  height: "1em",
                  marginLeft: 6,
                  verticalAlign: "-0.16em",
                  background: cursorOn ? C.accent : "transparent",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

const BytesCells: React.FC<{ cells: CellsSpec }> = ({ cells }) => {
  const f = useCurrentFrame();
  const fill = (i: number, step: number) =>
    interpolate(f, [cells.at + i * step, cells.at + i * step + 6], [0, 1], clamp);
  const noteP = cells.note
    ? interpolate(f, [cells.noteAt ?? cells.at + 40, (cells.noteAt ?? cells.at + 40) + REVEAL], [0, 1], {
        ...clamp,
        easing: easeOut,
      })
    : 0;
  const cellStyle = (p: number, size: number): CSSProperties => ({
    width: size,
    height: size,
    borderRadius: 6,
    border: `2px solid ${C.cell}`,
    backgroundColor: C.accent,
    opacity: 0.25 + 0.75 * p,
  });
  return (
    <div style={{ padding: "30px 32px 10px", display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 44, color: C.fg }}>{cells.top.label}</div>
      <div style={{ display: "flex", gap: 6 }}>
        {Array.from({ length: cells.top.n }, (_, i) => (
          <div key={i} style={cellStyle(fill(i, 1.1), 34)} />
        ))}
      </div>
      <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 44, color: C.accent, marginTop: 10 }}>
        {cells.bottom.label}
      </div>
      <div style={{ display: "flex", gap: 5 }}>
        {Array.from({ length: cells.bottom.n }, (_, i) => (
          <div key={i} style={cellStyle(fill(i, 0.9), 24)} />
        ))}
      </div>
      {cells.note && (
        <div
          style={{
            opacity: noteP,
            transform: `translateY(${(1 - noteP) * 10}px)`,
            fontFamily: mono,
            fontSize: 40,
            color: C.dim,
            marginTop: 8,
          }}
        >
          {cells.note}
        </div>
      )}
    </div>
  );
};

const OutView: React.FC<{ item: OutItem }> = ({ item }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [item.at, item.at + 12], [0, 1], { ...clamp, easing: easeOut });
  const wrap: CSSProperties = {
    opacity: p,
    transform: `translateY(${(1 - p) * 16}px)`,
  };

  if (item.kind === "check") {
    return (
      <div style={{ ...wrap, display: "flex", alignItems: "center", gap: 16 }}>
        <Check p={p} />
        <div
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.3,
            color: C.fg,
            wordBreak: "break-word",
          }}
        >
          {item.text}
        </div>
      </div>
    );
  }
  if (item.kind === "text") {
    const color = { accent: C.accent, fg: C.fg, dim: C.dim }[item.c ?? "fg"];
    return (
      <div
        style={{
          ...wrap,
          fontFamily: mono,
          fontWeight: 700,
          fontSize: 40,
          lineHeight: 1.3,
          color,
          wordBreak: "break-word",
        }}
      >
        {item.text}
      </div>
    );
  }
  const size = item.size ?? (item.text.length <= 8 ? 104 : item.text.length <= 14 ? 78 : 58);
  const color = { accent: C.accent, fg: C.fg, green: C.green }[item.c ?? "accent"];
  return (
    <div style={wrap}>
      <div
        style={{
          fontFamily: mono,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.02,
          color,
          letterSpacing: "-0.02em",
          wordBreak: "break-word",
        }}
      >
        {item.text}
      </div>
      {item.sub && (
        <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 40, lineHeight: 1.3, color: C.dim, marginTop: 14 }}>
          {item.sub}
        </div>
      )}
    </div>
  );
};

const headlineSize = (text: string) => (text.length > 32 ? 50 : text.length > 24 ? 56 : 64);

export const ShotView: React.FC<{ spec: ShotSpec; offset: number }> = ({ spec, offset }) => {
  const f = useCurrentFrame();
  const step = spec.midStep && f >= spec.midStep.at ? spec.midStep.step : spec.step;
  const flashP = spec.flash ? interpolate(f, [0, 10], [0.88, 0], clamp) : 0;
  const punch = spec.punch
    ? interpolate(f, [0, 14], [1.12, 1], { ...clamp, easing: easeOut })
    : 1;
  const firstOut = spec.out?.[0]?.at;
  const dingAt = spec.out?.find((o) => o.kind === "check")?.at;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden", fontFamily: sans }}>
      {spec.footage && <FootageBg footage={spec.footage} pump={spec.pump} offset={offset} />}
      {spec.brand && <Brand />}
      {flashP > 0 && <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: flashP }} />}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: SAFE.right,
          top: SAFE.top + (spec.brand ? BRAND_SPACE : 0),
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {spec.logo && (
            <Img
              src={a(spec.logo)}
              style={{ width: 66, height: 66, borderRadius: 33, objectFit: "cover", flexShrink: 0 }}
            />
          )}
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: headlineSize(spec.headline),
              lineHeight: 1.08,
              color: C.fg,
              textWrap: "balance",
            }}
          >
            {spec.headline}
          </div>
        </div>

        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 42, color: C.accent }}>
            Bước {step}/3
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                style={{
                  width: n === step ? 46 : 16,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: n === step ? C.accent : C.cell,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: 20,
            flex: 1,
            minHeight: 0,
            border: `2px solid ${C.border}`,
            borderRadius: 26,
            backgroundColor: C.panel,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            transform: `scale(${punch})`,
            transformOrigin: "50% 45%",
          }}
        >
          <div
            style={{
              height: 44,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "0 22px",
              backgroundColor: C.bar,
              borderBottom: `1px solid ${C.border}`,
            }}
          >
            {["#D95757", "#D9A94A", "#5FA86B"].map((col) => (
              <div key={col} style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: col, opacity: 0.75 }} />
            ))}
          </div>

          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", position: "relative" }}>
            {spec.cmds && (
              <Terminal
                cmds={spec.cmds}
                width={TERM_W}
                fontSize={38}
                minHeight={0}
                bg="transparent"
                fg={C.fg}
                accent={C.accent}
              />
            )}
            {spec.lines && <CodeLines lines={spec.lines} />}
            {spec.cells && <BytesCells cells={spec.cells} />}
            {spec.out && spec.out.length > 0 && (
              <div
                style={{
                  flex: 1,
                  minHeight: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 22,
                  padding: "8px 32px 30px",
                }}
              >
                {spec.out.map((item, i) => (
                  <OutView key={i} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {spec.cmds && (
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(spec.cmds)} volume={0.2} />
      )}
      {firstOut !== undefined && <Sfx id="pop" at={firstOut} volume={0.18} />}
      {dingAt !== undefined && <Sfx id="ding" at={dingAt} volume={0.14} />}
    </AbsoluteFill>
  );
};
