import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, mono, sans } from "../../kit/theme";
import { C } from "./palette";

export const easeOut = Easing.bezier(0.23, 1, 0.32, 1);

// 0 → 1 from `at`, strong ease-out.
export const appear = (f: number, at: number, dur = 12) =>
  interpolate(f, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

export const rise = (p: number, dy = 14): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

export const blinkOn = (f: number) => Math.floor(f / 16) % 2 === 0;

// Full-frame scene surface with the headline the voice is on, inside SAFE.
export const Shot: React.FC<{
  headline: string[];
  size?: number;
  kicker?: ReactNode;
  children: ReactNode;
  bg?: string;
  style?: CSSProperties;
}> = ({ headline, size = 66, kicker, children, bg = C.bg, style }) => {
  const f = useCurrentFrame();
  const p = appear(f, 0, 12);
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          fontFamily: sans,
          color: C.text,
          paddingTop: SAFE.top,
          paddingBottom: SAFE.bottom,
          paddingLeft: SAFE.left,
          paddingRight: SAFE.right,
          display: "flex",
          flexDirection: "column",
          ...style,
        }}
      >
        <div
          style={{
            ...rise(p, 18),
            fontSize: size,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: -1.4,
            color: C.white,
            textWrap: "balance" as never,
            flexShrink: 0,
          }}
        >
          {headline.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        {kicker && (
          <div style={{ marginTop: 22, flexShrink: 0, display: "flex", alignItems: "center" }}>
            {kicker}
          </div>
        )}
        <div style={{ flex: 1, minHeight: 0, marginTop: 24, display: "flex", flexDirection: "column" }}>
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Step counter with three segments; the filled share is the step reached.
export const Steps: React.FC<{ n: number; total?: number; label: string }> = ({
  n,
  total = 3,
  label,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, width: "100%" }}>
    <div style={{ fontSize: 36, fontWeight: 700, color: C.accent, whiteSpace: "nowrap" }}>
      Bước {n}/{total}
    </div>
    <div style={{ fontSize: 34, color: C.muted, flex: 1, minWidth: 0 }}>{label}</div>
    <div style={{ display: "flex", gap: 7 }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          style={{
            width: 34,
            height: 7,
            borderRadius: 4,
            background: i < n ? C.accent : C.line,
          }}
        />
      ))}
    </div>
  </div>
);

// Plain label above the terminal when the shot is not one of the three steps.
export const Label: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 12, height: 12, borderRadius: 6, background: C.accent }} />
    <div style={{ fontSize: 34, fontWeight: 700, color: C.muted }}>{children}</div>
  </div>
);

// The terminal window: one flat panel with an accent rail, sized by its parent.
export const Term: React.FC<{
  children: ReactNode;
  style?: CSSProperties;
  rail?: string;
}> = ({ children, style, rail = C.accent }) => (
  <div
    style={{
      position: "relative",
      flex: 1,
      minHeight: 0,
      display: "flex",
      flexDirection: "column",
      background: C.term,
      border: `1px solid ${C.line}`,
      borderRadius: 26,
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: 6,
        background: rail,
        opacity: 0.85,
      }}
    />
    {children}
  </div>
);

// Lower split of a terminal window: a TUI pane that fills the space under the
// typed command, so the window never reads as an empty box.
export const Panel: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      flex: 1,
      minHeight: 0,
      margin: "0 22px 22px",
      background: C.termUp,
      border: `1px solid ${C.lineSoft}`,
      borderRadius: 20,
      padding: "26px 26px",
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    {children}
  </div>
);

// A prompt line that is already on screen (not typed by the kit Terminal).
export const Prompt: React.FC<{
  text?: string;
  f?: number;
  cursor?: boolean;
  size?: number;
  children?: ReactNode;
}> = ({ text, f = 0, cursor = false, size = 40, children }) => (
  <div
    style={{
      display: "flex",
      alignItems: "baseline",
      fontFamily: mono,
      fontSize: size,
      lineHeight: 1.35,
      whiteSpace: "pre-wrap",
    }}
  >
    <span style={{ color: C.accent, marginRight: 12 }}>$</span>
    {text && <span style={{ color: C.text }}>{text}</span>}
    {children}
    {cursor && (
      <span
        style={{
          display: "inline-block",
          width: "0.55em",
          height: "1em",
          marginLeft: 6,
          verticalAlign: "-0.14em",
          background: blinkOn(f) ? C.accent : "transparent",
        }}
      />
    )}
  </div>
);

// Success check, drawn so it stays crisp at every size.
export const Check: React.FC<{ size?: number; color?: string }> = ({
  size = 34,
  color = C.green,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth="1.6" opacity="0.45" />
    <path
      d="M7.5 12.3l3 3 6-6.6"
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// A terminal result line: check + Vietnamese sentence from the research.
export const Out: React.FC<{
  f: number;
  at: number;
  children: ReactNode;
  tone?: "green" | "accent" | "muted";
  size?: number;
  dot?: boolean;
  style?: CSSProperties;
}> = ({ f, at, children, tone = "green", size = 38, dot = false, style }) => {
  const p = appear(f, at, 10);
  const color = tone === "green" ? C.text : tone === "accent" ? C.accent : C.muted;
  return (
    <div
      style={{
        ...rise(p, 10),
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
        fontSize: size,
        fontWeight: 600,
        lineHeight: 1.35,
        color,
        ...style,
      }}
    >
      {dot ? (
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            marginTop: size * 0.42,
            background: tone === "accent" ? C.accent : tone === "muted" ? C.dim : C.green,
            flexShrink: 0,
          }}
        />
      ) : (
        <div style={{ marginTop: size * 0.06 }}>
          <Check size={size * 0.86} color={tone === "muted" ? C.dim : C.green} />
        </div>
      )}
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
};

// Darkened real footage behind a safe-area overlay.
export const Footage: React.FC<{ src: string; dim?: number; children?: ReactNode }> = ({
  src,
  dim = 0.62,
  children,
}) => (
  <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
    <OffthreadVideo
      src={src}
      muted
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }}
    />
    <AbsoluteFill style={{ background: `rgba(4,6,10,${dim})` }} />
    {children}
  </AbsoluteFill>
);

export const Mono: React.FC<{ children: ReactNode; color?: string; size?: number }> = ({
  children,
  color = C.accent,
  size = 40,
}) => (
  <span style={{ fontFamily: mono, fontSize: size, color, whiteSpace: "nowrap" }}>{children}</span>
);

export { CONTENT_W };
