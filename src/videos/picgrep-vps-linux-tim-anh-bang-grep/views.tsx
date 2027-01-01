import type { CSSProperties } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfx, Terminal, TYPE_DELAY, mono, typingFrames } from "../../kit";
import { GOLD, INK, MUTED, PANEL, PANEL_LINE, PAPER, RED, clamp, easeOut, oswald, prog, slam } from "./theme";

export type Tok = [string, "ink" | "accent" | "red" | "dim" | "gold"];

export type ViewSpec =
  | { k: "slam"; lines: Tok[][]; sub?: string }
  | { k: "bigword"; word: string; sub?: string }
  | { k: "stat"; value: string; label?: string; sub?: string }
  | { k: "stats"; items: { v: string; l: string }[] }
  | {
      k: "compare";
      title?: string;
      rows: {
        label?: string;
        a: { name: string; value: string; frac: number };
        b: { name: string; value: string; frac: number };
      }[];
    }
  | { k: "terminal"; cmds: string[]; caption?: string }
  | { k: "query"; tokens: (string | Tok)[]; caption?: string; sub?: string }
  | { k: "checks"; title?: string; items: { t: string; d?: string; state?: "yes" | "cross" }[] }
  | { k: "grid"; title?: string; items: { t: string; d?: string }[] }
  | { k: "rows"; title?: string; rows: [string, string][] }
  | { k: "pipeline"; steps: { t: string; d?: string }[] };

export type Look = { accent: string; soft: string; gold?: boolean };

const fit = (text: string, maxW: number, ratio: number, max: number, min: number) =>
  Math.max(min, Math.min(max, Math.floor(maxW / (Math.max(1, text.length) * ratio))));

const tokColor = (c: Tok[1], look: Look) =>
  c === "accent" ? look.accent : c === "red" ? RED : c === "dim" ? MUTED : c === "gold" ? GOLD : PAPER;

const Check: React.FC<{ on: boolean; color: string }> = ({ on, color }) => (
  <svg width={54} height={54} viewBox="0 0 54 54" style={{ flexShrink: 0 }}>
    <circle cx={27} cy={27} r={23} fill="none" stroke={color} strokeWidth={5} />
    {on ? (
      <path d="M15 28 L24 37 L40 18" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M17 17 L37 37 M37 17 L17 37" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
    )}
  </svg>
);

const SlamView: React.FC<{ v: Extract<ViewSpec, { k: "slam" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const longest = Math.max(...v.lines.map((l) => l.reduce((n, [t]) => n + t.length, 0)));
  const size = fit("x".repeat(longest), 680, 0.49, 150, 58);
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 6 }}>
      {v.lines.map((line, i) => {
        const s = slam(f, i * 4, 10);
        const hasAccent = line.some(([, c]) => c === "accent" || c === "gold");
        return (
          <div
            key={i}
            style={{
              fontFamily: "'Anton','Oswald',sans-serif",
              fontSize: size,
              lineHeight: 1.16,
              color: PAPER,
              opacity: s.opacity,
              scale: s.scale,
              translate: `0px ${s.y}px`,
              transformOrigin: "left center",
              textWrap: "balance",
            }}
          >
            {line.map(([t, c], j) => (
              <span
                key={j}
                style={{
                  color: tokColor(c, look),
                  borderBottom: hasAccent && (c === "accent" || c === "gold") ? `8px solid ${tokColor(c, look)}` : undefined,
                  paddingBottom: 2,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        );
      })}
      {v.sub ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 600,
            fontSize: 48,
            lineHeight: 1.3,
            color: MUTED,
            marginTop: 26,
            textWrap: "balance",
            opacity: prog(f, 7, 8),
            translate: `0px ${(1 - prog(f, 7, 8)) * 20}px`,
          }}
        >
          {v.sub}
        </div>
      ) : null}
    </div>
  );
};

const BigWordView: React.FC<{ v: Extract<ViewSpec, { k: "bigword" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const size = fit(v.word, 670, 0.5, 200, 60);
  const s = slam(f, 0, 10);
  const u = prog(f, 4, 10);
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", height: "100%" }}>
      <div
        style={{
          fontFamily: "'Anton','Oswald',sans-serif",
          fontSize: size,
          lineHeight: 1.14,
          color: look.accent,
          opacity: s.opacity,
          scale: s.scale,
          translate: `0px ${s.y}px`,
          transformOrigin: "left center",
          textWrap: "balance",
          maxWidth: 700,
        }}
      >
        {v.word}
      </div>
      <div style={{ height: 10, width: 520 * u, background: look.accent, marginTop: 18, borderRadius: 5 }} />
      {v.sub ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 600,
            fontSize: 48,
            lineHeight: 1.32,
            color: PAPER,
            marginTop: 34,
            maxWidth: 690,
            textWrap: "balance",
            opacity: prog(f, 5, 8),
            translate: `0px ${(1 - prog(f, 5, 8)) * 18}px`,
          }}
        >
          {v.sub}
        </div>
      ) : null}
    </div>
  );
};

const StatView: React.FC<{ v: Extract<ViewSpec, { k: "stat" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const size = fit(v.value, 670, 0.5, 210, 66);
  const s = slam(f, 0, 10);
  const p = prog(f, 5, 10);
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      <div
        style={{
          fontFamily: "'Anton','Oswald',sans-serif",
          fontSize: size,
          lineHeight: 1.08,
          color: look.accent,
          opacity: s.opacity,
          scale: s.scale,
          translate: `0px ${s.y}px`,
          transformOrigin: "left center",
          fontVariantNumeric: "tabular-nums",
          maxWidth: 700,
        }}
      >
        {v.value}
      </div>
      <div style={{ height: 10, width: 420 * p, background: look.accent, margin: "14px 0 26px", borderRadius: 5 }} />
      {v.label ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 700,
            fontSize: 58,
            lineHeight: 1.2,
            color: PAPER,
            opacity: prog(f, 4, 7),
            textWrap: "balance",
            maxWidth: 700,
          }}
        >
          {v.label}
        </div>
      ) : null}
      {v.sub ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 500,
            fontSize: 42,
            lineHeight: 1.3,
            color: MUTED,
            marginTop: 16,
            opacity: prog(f, 7, 7),
            textWrap: "balance",
            maxWidth: 700,
          }}
        >
          {v.sub}
        </div>
      ) : null}
    </div>
  );
};

const StatsView: React.FC<{ v: Extract<ViewSpec, { k: "stats" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 26 }}>
      {v.items.map((it, i) => {
        const s = slam(f, i * 4, 10);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "22px 0 22px 24px",
              borderLeft: `10px solid ${look.accent}`,
              borderBottom: `2px solid ${PANEL_LINE}`,
              opacity: s.opacity,
              translate: `${(1 - s.opacity) * 30}px 0px`,
            }}
          >
            <div
              style={{
                fontFamily: "'Anton','Oswald',sans-serif",
                fontSize: fit(it.v, 390, 0.5, 104, 56),
                lineHeight: 1.05,
                color: look.accent,
                fontVariantNumeric: "tabular-nums",
                width: 400,
                flexShrink: 0,
              }}
            >
              {it.v}
            </div>
            <div style={{ fontFamily: oswald, fontWeight: 600, fontSize: 44, lineHeight: 1.2, color: PAPER, textWrap: "balance" }}>
              {it.l}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const CompareView: React.FC<{ v: Extract<ViewSpec, { k: "compare" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const multi = v.rows.length > 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: multi ? 34 : 26 }}>
      {v.title ? (
        <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: 48, color: look.accent, lineHeight: 1.15, opacity: prog(f, 0, 5) }}>
          {v.title}
        </div>
      ) : null}
      {v.rows.map((r, ri) => (
        <div key={ri} style={{ display: "flex", flexDirection: "column", gap: 14, opacity: prog(f, ri * 4, 5) }}>
          {r.label ? (
            <div style={{ fontFamily: oswald, fontWeight: 600, fontSize: 40, color: MUTED, lineHeight: 1.2 }}>{r.label}</div>
          ) : null}
          {([r.a, r.b] as const).map((side, si) => {
            const isA = si === 0;
            const p = prog(f, 2 + ri * 4 + si * 3, 12);
            const w = Math.max(0.04, side.frac) * p * 100;
            const st: CSSProperties = {
              display: "flex",
              flexDirection: "column",
              gap: 6,
            };
            return (
              <div key={si} style={st}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: oswald, fontWeight: 600, fontSize: 40, color: isA ? PAPER : MUTED }}>{side.name}</span>
                  <span
                    style={{
                      fontFamily: "'Anton','Oswald',sans-serif",
                      fontSize: 46,
                      color: isA ? look.accent : MUTED,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {side.value}
                  </span>
                </div>
                <div style={{ height: 34, background: "rgba(245,245,242,0.09)", borderRadius: 8, overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${w}%`,
                      background: isA ? look.accent : "#70707A",
                      borderRadius: 8,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const TerminalView: React.FC<{ v: Extract<ViewSpec, { k: "terminal" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const rows = typingFrames(v.cmds);
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 28 }}>
      {v.caption ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 700,
            fontSize: 48,
            lineHeight: 1.2,
            color: look.accent,
            opacity: prog(f, 0, 5),
            textWrap: "balance",
          }}
        >
          {v.caption}
        </div>
      ) : null}
      <div
        style={{
          borderTop: `8px solid ${look.accent}`,
          borderRadius: 12,
          overflow: "hidden",
          opacity: prog(f, 0, 4),
          scale: interpolate(f, [0, 7], [1.04, 1], { ...clamp, easing: easeOut }),
          transformOrigin: "center center",
        }}
      >
        <Terminal cmds={v.cmds} width={700} fontSize={38} minHeight={0} bg="#121216" fg={PAPER} accent={look.accent} />
      </div>
      <Sfx id="typing" at={TYPE_DELAY} frames={rows + 12} volume={0.2} />
    </div>
  );
};

const QueryView: React.FC<{ v: Extract<ViewSpec, { k: "query" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const toks: Tok[] = v.tokens.map((p) => (typeof p === "string" ? [p, "ink"] : p));
  const total = toks.reduce((n, [t]) => n + t.length, 0);
  const size = fit("x".repeat(Math.min(total, 34)), 600, 0.6, 46, 36);
  const pin = prog(f, 0, 6);
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 30 }}>
      <div
        style={{
          background: PANEL,
          border: `2px solid ${PANEL_LINE}`,
          borderLeft: `12px solid ${look.accent}`,
          borderRadius: 18,
          padding: "36px 28px",
          fontFamily: mono,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.5,
          display: "flex",
          flexWrap: "wrap",
          opacity: pin,
          translate: `${(1 - pin) * 34}px 0px`,
        }}
      >
        {toks.map(([t, c], i) => {
          const p = prog(f, 2 + i * 2, 6);
          return (
            <span key={i} style={{ whiteSpace: "pre", color: tokColor(c, look), opacity: p }}>
              {t}
            </span>
          );
        })}
      </div>
      {v.caption ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 700,
            fontSize: 48,
            lineHeight: 1.24,
            color: PAPER,
            textWrap: "balance",
            opacity: prog(f, 5, 7),
          }}
        >
          {v.caption}
        </div>
      ) : null}
      {v.sub ? (
        <div
          style={{
            fontFamily: oswald,
            fontWeight: 500,
            fontSize: 40,
            lineHeight: 1.3,
            color: MUTED,
            textWrap: "balance",
            opacity: prog(f, 8, 7),
          }}
        >
          {v.sub}
        </div>
      ) : null}
    </div>
  );
};

const ChecksView: React.FC<{ v: Extract<ViewSpec, { k: "checks" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 26 }}>
      {v.title ? (
        <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: 50, color: look.accent, lineHeight: 1.15, opacity: prog(f, 0, 5) }}>
          {v.title}
        </div>
      ) : null}
      {v.items.map((it, i) => {
        const on = it.state !== "cross";
        const s = slam(f, 2 + i * 4, 8);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              background: PANEL,
              border: `2px solid ${PANEL_LINE}`,
              borderRadius: 16,
              padding: "20px 22px",
              opacity: s.opacity,
              scale: 0.94 + 0.06 * s.opacity,
            }}
          >
            <Check on={on} color={on ? look.accent : RED} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
              <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: 46, lineHeight: 1.18, color: on ? PAPER : RED }}>{it.t}</div>
              {it.d ? <div style={{ fontFamily: oswald, fontWeight: 500, fontSize: 36, lineHeight: 1.22, color: MUTED }}>{it.d}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const GridView: React.FC<{ v: Extract<ViewSpec, { k: "grid" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  const twoCol = v.items.length === 2 || v.items.length === 4;
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 28 }}>
      {v.title ? (
        <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: 50, color: look.accent, lineHeight: 1.15, opacity: prog(f, 0, 5) }}>
          {v.title}
        </div>
      ) : null}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
        {v.items.map((it, i) => {
          const p = prog(f, 2 + i * 4, 8);
          const w = twoCol ? 341 : 700;
          const inner = w - 52;
          const size = fit(it.t, inner, 0.57, 52, 36);
          return (
            <div
              key={i}
              style={{
                width: w,
                boxSizing: "border-box",
                background: PANEL,
                border: `2px solid ${PANEL_LINE}`,
                borderTop: `6px solid ${look.accent}`,
                borderRadius: 16,
                padding: "30px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                opacity: p,
                scale: 1.08 - 0.08 * p,
              }}
            >
              <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: size, lineHeight: 1.14, color: PAPER, textWrap: "balance" }}>{it.t}</div>
              {it.d ? <div style={{ fontFamily: oswald, fontWeight: 500, fontSize: 36, lineHeight: 1.24, color: MUTED }}>{it.d}</div> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const RowsView: React.FC<{ v: Extract<ViewSpec, { k: "rows" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 26 }}>
      {v.title ? (
        <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: 50, color: look.accent, lineHeight: 1.15, opacity: prog(f, 0, 5) }}>
          {v.title}
        </div>
      ) : null}
      {v.rows.map(([a, b], i) => {
        const p = prog(f, 2 + i * 5, 8);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              padding: "26px 0 26px 24px",
              borderLeft: `10px solid ${look.accent}`,
              borderBottom: `2px solid ${PANEL_LINE}`,
              opacity: p,
              translate: `${(1 - p) * 30}px 0px`,
            }}
          >
            <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: fit(a, 640, 0.55, 58, 36), lineHeight: 1.14, color: PAPER, textWrap: "balance" }}>{a}</div>
            <div style={{ fontFamily: oswald, fontWeight: 600, fontSize: 44, lineHeight: 1.22, color: look.accent, textWrap: "balance" }}>{b}</div>
          </div>
        );
      })}
    </div>
  );
};

const PipelineView: React.FC<{ v: Extract<ViewSpec, { k: "pipeline" }>; look: Look }> = ({ v, look }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 0 }}>
      {v.steps.map((st, i) => {
        const p = prog(f, i * 5, 8);
        return (
          <div key={i} style={{ display: "flex", gap: 22, opacity: p, translate: `${(1 - p) * 30}px 0px` }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 96, flexShrink: 0 }}>
              <div
                style={{
                  fontFamily: "'Anton','Oswald',sans-serif",
                  fontSize: 78,
                  lineHeight: 1,
                  color: look.accent,
                }}
              >
                {i + 1}
              </div>
              {i < v.steps.length - 1 ? (
                <div style={{ width: 8, flex: 1, minHeight: 54, background: look.accent, opacity: 0.55, borderRadius: 4, margin: "10px 0" }} />
              ) : null}
            </div>
            <div style={{ paddingBottom: i < v.steps.length - 1 ? 38 : 0, paddingTop: 6 }}>
              <div style={{ fontFamily: oswald, fontWeight: 700, fontSize: fit(st.t, 570, 0.55, 54, 38), lineHeight: 1.16, color: PAPER, textWrap: "balance" }}>{st.t}</div>
              {st.d ? <div style={{ fontFamily: oswald, fontWeight: 500, fontSize: 38, lineHeight: 1.26, color: MUTED, marginTop: 8, textWrap: "balance" }}>{st.d}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const View: React.FC<{ spec: ViewSpec; look: Look }> = ({ spec, look }) => {
  const f = useCurrentFrame();
  let inner: React.ReactNode = null;
  switch (spec.k) {
    case "slam":
      inner = <SlamView v={spec} look={look} />;
      break;
    case "bigword":
      inner = <BigWordView v={spec} look={look} />;
      break;
    case "stat":
      inner = <StatView v={spec} look={look} />;
      break;
    case "stats":
      inner = <StatsView v={spec} look={look} />;
      break;
    case "compare":
      inner = <CompareView v={spec} look={look} />;
      break;
    case "terminal":
      inner = <TerminalView v={spec} look={look} />;
      break;
    case "query":
      inner = <QueryView v={spec} look={look} />;
      break;
    case "checks":
      inner = <ChecksView v={spec} look={look} />;
      break;
    case "grid":
      inner = <GridView v={spec} look={look} />;
      break;
    case "rows":
      inner = <RowsView v={spec} look={look} />;
      break;
    case "pipeline":
      inner = <PipelineView v={spec} look={look} />;
      break;
  }
  // Each sub-shot cuts in with a tiny punch so hard cuts read as new shots.
  const cut = interpolate(f, [0, 3], [0, 1], clamp);
  return (
    <div style={{ width: "100%", height: "100%", opacity: cut, scale: 1.03 - 0.03 * cut, transformOrigin: "center center" }}>
      {inner}
    </div>
  );
};

export { INK };
