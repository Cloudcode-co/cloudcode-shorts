import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { CONTENT_W, SAFE, videoAsset } from "../../kit";
import { C, clamp, pushIn, rise, serif, ease } from "./theme";
import { mono } from "../../kit/theme";

export const SLUG = "open-seo-mcp-skills-vps-ahrefs";
export const a = (path: string) => videoAsset(SLUG, path);

// ── the grade ───────────────────────────────────────────────────────────────
// Slightly desaturated stock, a soft vignette, a warm dust in the blacks and a
// lower scrim so the serif caption holds. Scrims sit on the frame, never
// behind a word.

export const Grade: React.FC<{ scrim?: boolean }> = ({ scrim = true }) => (
  <>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 78% 60% at 50% 42%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.62) 100%)",
      }}
    />
    {scrim && (
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.02) 22%, rgba(0,0,0,0) 46%, rgba(0,0,0,0.82) 100%)",
        }}
      />
    )}
    <AbsoluteFill
      style={{
        background: "rgba(240,78,16,0.055)",
        mixBlendMode: "soft-light",
      }}
    />
  </>
);

// One documentary shot of real footage: full frame, graded, slowly pushing in.
export const Film: React.FC<{
  file: string;
  len: number;
  trim?: number;
  rate?: number;
  pos?: string;
  bright?: number;
  sat?: number;
  contrast?: number;
  from?: number;
  to?: number;
  origin?: string;
  children?: ReactNode;
}> = ({
  file,
  len,
  trim = 0,
  rate = 1,
  pos = "50% 50%",
  bright = 0.68,
  sat = 0.52,
  contrast = 1.1,
  from = 1.035,
  to = 1.09,
  origin = "50% 50%",
  children,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.black, overflow: "hidden" }}>
      <OffthreadVideo
        muted
        src={a(file)}
        trimBefore={trim}
        playbackRate={rate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: pos,
          transform: `scale(${pushIn(f, len, from, to)})`,
          transformOrigin: origin,
          filter: `saturate(${sat}) contrast(${contrast}) brightness(${bright})`,
        }}
      />
      <Grade />
      {children}
    </AbsoluteFill>
  );
};

// ── safe-area layers ────────────────────────────────────────────────────────

export const Safe: React.FC<{
  children?: ReactNode;
  style?: CSSProperties;
  bg?: string;
}> = ({ children, style, bg = C.black }) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <AbsoluteFill
      style={{
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        fontFamily: serif,
        color: C.bone,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

const STAMP_W = CONTENT_W;

// Small source/date stamp at the top of the safe area, on footage only.
export const Stamp: React.FC<{ text: string; at?: number }> = ({ text, at = 8 }) => {
  const f = useCurrentFrame();
  const p = rise(f, at, 12);
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top + 6,
        left: SAFE.left,
        width: STAMP_W,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity: p,
        fontFamily: mono,
        fontSize: 34,
        letterSpacing: "0.04em",
        color: C.bone,
      }}
    >
      <span style={{ width: 34, height: 3, background: C.signal, flexShrink: 0 }} />
      <span style={{ opacity: 0.82 }}>{text}</span>
    </div>
  );
};

// Lower-third narration caption: a hairline, the scene's headline in serif and
// one short line under it. It holds across the footage cuts underneath.
export const Caption: React.FC<{
  headline: string;
  sub?: string;
  at?: number;
  size?: number;
  style?: CSSProperties;
}> = ({ headline, sub, at = 8, size = 60, style }) => {
  const f = useCurrentFrame();
  const p = rise(f, at, 16);
  const q = rise(f, at + 6, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: CONTENT_W,
        bottom: SAFE.bottom + 36,
        ...style,
      }}
    >
      <div
        style={{
          width: 120,
          height: 3,
          background: C.signal,
          transform: `scaleX(${p})`,
          transformOrigin: "left center",
          marginBottom: 20,
        }}
      />
      <div
        style={{
          fontFamily: serif,
          fontWeight: 600,
          fontSize: size,
          lineHeight: 1.08,
          letterSpacing: "-0.012em",
          color: C.bone,
          textWrap: "balance",
          opacity: p,
          transform: `translateY(${(1 - p) * 18}px)`,
          textShadow: "0 2px 24px rgba(0,0,0,0.55)",
        }}
      >
        {headline}
      </div>
      {sub && (
        <div
          style={{
            marginTop: 12,
            fontFamily: serif,
            fontWeight: 400,
            fontSize: 36,
            lineHeight: 1.3,
            color: C.dim,
            opacity: q,
            transform: `translateY(${(1 - q) * 12}px)`,
            textShadow: "0 2px 18px rgba(0,0,0,0.5)",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

// ── black cards between shots ───────────────────────────────────────────────

export const Kicker: React.FC<{ children: ReactNode; at?: number; color?: string }> = ({
  children,
  at = 4,
  color = C.signal,
}) => {
  const f = useCurrentFrame();
  const p = rise(f, at, 12);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        fontFamily: mono,
        fontSize: 34,
        letterSpacing: "0.05em",
        color,
        opacity: p,
      }}
    >
      <span style={{ width: 10, height: 10, background: color, flexShrink: 0 }} />
      <span>{children}</span>
    </div>
  );
};

// A key number, set huge on black. The figure lands on the cut; the rule and
// label arrive a beat later.
export const BigNumber: React.FC<{
  value: string;
  size?: number;
  kicker?: string;
  label?: string;
  sub?: string;
  align?: "left" | "center";
  at?: number;
}> = ({ value, size = 300, kicker, label, sub, align = "left", at = 2 }) => {
  const f = useCurrentFrame();
  const q = rise(f, at + 8, 16);
  const r = rise(f, at + 14, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 64,
      }}
    >
      <div>{kicker && <Kicker at={at}>{kicker}</Kicker>}</div>
      <div style={{ textAlign: align }}>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 900,
            fontSize: size,
            lineHeight: 0.9,
            letterSpacing: "-0.035em",
            color: C.bone,
            fontVariantNumeric: "tabular-nums lining-nums",
          }}
        >
          {value}
        </div>
      </div>
      <div style={{ textAlign: align }}>
        <div
          style={{
            width: 220,
            height: 3,
            background: C.signal,
            margin: align === "center" ? "0 auto 26px" : "0 0 26px",
            transform: `scaleX(${q})`,
            transformOrigin: align === "center" ? "center" : "left center",
          }}
        />
        {label && (
          <div
            style={{
              fontFamily: serif,
              fontWeight: 400,
              fontSize: 52,
              lineHeight: 1.2,
              color: C.bone,
              opacity: q,
              transform: `translateY(${(1 - q) * 10}px)`,
            }}
          >
            {label}
          </div>
        )}
        {sub && (
          <div
            style={{
              marginTop: 10,
              fontFamily: mono,
              fontSize: 34,
              lineHeight: 1.4,
              color: C.ash,
              opacity: r,
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </Safe>
  );
};

// A statement on black, in the serif. Different alignment per scene keeps the
// cards from reading as one template.
export const Statement: React.FC<{
  kicker?: string;
  text: string;
  sub?: string;
  size?: number;
  align?: "left" | "center";
  justify?: "flex-end" | "center";
  at?: number;
  accent?: string;
}> = ({
  kicker,
  text,
  sub,
  size = 96,
  align = "left",
  justify = "flex-end",
  at = 2,
  accent = C.signal,
}) => {
  const f = useCurrentFrame();
  const p = size >= 150 ? 1 : rise(f, at, 14);
  const q = rise(f, at + 8, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: justify === "center" ? "center" : "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 72,
      }}
    >
      <div>{kicker && <Kicker at={at} color={accent}>{kicker}</Kicker>}</div>
      <div
        style={{
          alignSelf: align === "center" ? "center" : "flex-start",
          textAlign: align,
          maxWidth: CONTENT_W,
        }}
      >
        <div
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: size,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            color: C.bone,
            textWrap: "balance",
            opacity: p,
            transform: `translateY(${(1 - p) * 20}px)`,
          }}
        >
          {text}
        </div>
        {sub && (
          <div
            style={{
              marginTop: 26,
              fontFamily: serif,
              fontWeight: 400,
              fontSize: 40,
              lineHeight: 1.35,
              color: C.dim,
              opacity: q,
              transform: `translateY(${(1 - q) * 14}px)`,
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </Safe>
  );
};

// A big word (MCP, a skill name) treated like a title card.
export const BigWord: React.FC<{
  word: string;
  size?: number;
  kicker?: string;
  label?: string;
  sub?: string;
}> = ({ word, size = 250, kicker, label, sub }) => {
  const f = useCurrentFrame();
  const q = rise(f, 12, 16);
  const r = rise(f, 20, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 64,
      }}
    >
      <div>{kicker && <Kicker>{kicker}</Kicker>}</div>
      <div
        style={{
          fontFamily: serif,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 0.96,
          letterSpacing: "-0.04em",
          color: C.bone,
        }}
      >
        {word}
      </div>
      <div>
        <div
          style={{
            width: 220,
            height: 3,
            background: C.signal,
            marginBottom: 22,
            transform: `scaleX(${q})`,
            transformOrigin: "left center",
          }}
        />
        {label && (
          <div style={{ fontFamily: mono, fontSize: 38, color: C.dim, opacity: q }}>{label}</div>
        )}
        {sub && (
          <div
            style={{
              marginTop: 14,
              fontFamily: serif,
              fontSize: 40,
              lineHeight: 1.35,
              color: C.dim,
              opacity: r,
              maxWidth: CONTENT_W,
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </Safe>
  );
};

// A terminal on black. Commands come from the kit Terminal, character for
// character; the stage only adds the documentary frame around it.
export const TerminalStage: React.FC<{
  cmds: string[];
  len: number;
  kicker: string;
  note?: ReactNode;
  noteAt?: number;
  fontSize?: number;
  minHeight?: number;
}> = ({ cmds, len, kicker, note, noteAt = 60, fontSize = 38, minHeight = 340 }) => {
  const f = useCurrentFrame();
  const head = rise(f, 0, 12);
  const n = rise(f, noteAt, 14);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 40,
        paddingBottom: SAFE.bottom + 56,
      }}
      bg={C.black}
    >
      <div style={{ opacity: head }}>
        <Kicker at={0}>{kicker}</Kicker>
      </div>
      <TerminalBlock cmds={cmds} fontSize={fontSize} minHeight={minHeight} />
      {note && (
        <div
          style={{
            fontFamily: mono,
            fontSize: 34,
            lineHeight: 1.5,
            color: C.dim,
            opacity: n,
            transform: `translateY(${(1 - n) * 10}px)`,
          }}
        >
          {note}
        </div>
      )}
    </Safe>
  );
};

// Local copy of the terminal styling so the panel is flat and quiet against
// the black card instead of a bright rounded widget.
const TerminalBlock: React.FC<{ cmds: string[]; fontSize: number; minHeight: number }> = ({
  cmds,
  fontSize,
  minHeight,
}) => {
  const f = useCurrentFrame();
  const TYPE_DELAY = 14;
  const CPF = 1.5;
  const LINE_PAUSE = 12;
  const PAD = 30;
  const width = CONTENT_W;
  const cols = Math.floor((width - 2 * PAD) / (fontSize * 0.6));
  const lineHeight = Math.round(fontSize * 1.42);
  let budget = Math.max(0, f - TYPE_DELAY) * CPF;
  const typed = cmds.map((c) => {
    const n = Math.max(0, Math.min(c.length, Math.floor(budget)));
    budget -= n + LINE_PAUSE;
    return c.slice(0, n);
  });
  const active = typed.findIndex((t, i) => t.length < cmds[i].length);
  const cursorLine = active === -1 ? cmds.length - 1 : active;
  const cursorOn = Math.floor(f / 16) % 2 === 0;

  const rows: { prompt: boolean; text: string; cursor: boolean }[] = [];
  const wrapWidth = Math.max(8, cols - 2);
  // Wrap at spaces, and at "/" or "-" inside a long path, so a command never
  // breaks in the middle of a word it does not have to.
  const wrap = (text: string): string[] => {
    const out: string[] = [];
    let line = "";
    for (let word of text.split(" ")) {
      while (word.length > wrapWidth) {
        let cut = Math.max(
          word.lastIndexOf("/", wrapWidth),
          word.lastIndexOf("-", wrapWidth),
          word.lastIndexOf(".", wrapWidth),
        );
        cut = cut >= Math.floor(wrapWidth * 0.55) ? cut + 1 : wrapWidth;
        if (line) {
          out.push(line);
          line = "";
        }
        out.push(word.slice(0, cut));
        word = word.slice(cut);
      }
      if (!line) line = word;
      else if (line.length + 1 + word.length <= wrapWidth) line += ` ${word}`;
      else {
        out.push(line);
        line = word;
      }
    }
    if (line || out.length === 0) out.push(line);
    return out;
  };
  typed.forEach((t, i) => {
    if (i > cursorLine) return;
    const lines = wrap(t);
    lines.forEach((text, j) =>
      rows.push({ prompt: j === 0, text, cursor: i === cursorLine && j === lines.length - 1 }),
    );
  });

  return (
    <div
      style={{
        width,
        fontFamily: mono,
        fontSize,
        lineHeight: `${lineHeight}px`,
        background: "#111214",
        minHeight,
        border: `1px solid ${C.slate}`,
        padding: `26px ${PAD}px`,
        boxSizing: "border-box",
        boxShadow: "inset 0 1px 0 rgba(237,229,216,0.06)",
      }}
    >
      {rows.map((row, k) => (
        <div key={k} style={{ height: lineHeight, whiteSpace: "pre", color: C.bone }}>
          <span style={{ color: C.signal }}>{row.prompt ? "$ " : "  "}</span>
          {row.text}
          {row.cursor && (
            <span
              style={{
                display: "inline-block",
                width: "0.55em",
                height: "1em",
                marginLeft: 4,
                verticalAlign: "-0.15em",
                background: cursorOn ? C.signal : "transparent",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

// Motion helper for cards: a 3px white flash on one frame, used on the drop.
export const Flash: React.FC<{ at: number; color?: string }> = ({ at, color = C.white }) => {
  const f = useCurrentFrame();
  const o = f < at ? 0 : interpolate(f - at, [0, 2, 5], [0.85, 0.5, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: color, opacity: o, pointerEvents: "none" }} />
  );
};

// Tiny camera settle on a card: 1.02 → 1 over 20 frames, never from zero.
export const settle = (f: number, at = 0) =>
  interpolate(f, [at, at + 20], [1.018, 1], { ...clamp, easing: ease });

export const ShotFrame: React.FC<{ children: ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.black }}>{children}</AbsoluteFill>
);

// Real GitHub avatar used as a small proof mark (never a watermark: it only
// appears on the card that talks about the repo).
export const Avatar: React.FC<{ file: string; size?: number; at?: number }> = ({
  file,
  size = 96,
  at = 20,
}) => {
  const f = useCurrentFrame();
  const p = rise(f, at, 14);
  return (
    <Img
      src={a(file)}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        border: "1px solid rgba(237,229,216,0.22)",
      }}
    />
  );
};
