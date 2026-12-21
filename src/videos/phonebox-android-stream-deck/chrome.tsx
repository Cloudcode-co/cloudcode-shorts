import React from "react";
import { Img, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, display, sans, useIn } from "../../kit";
import { C, asset } from "./palette";

// The persistent news-desk chrome: a slim BREAKING-news bar under the safe top
// and a scrolling ticker pinned to the bottom. Both are rendered once as an
// overlay over the whole video (global frame), so they never cut; shots draw
// their own headline below the bar.

export const BAR_HEIGHT = 84;
export const BAR_TOP = 310; // below the opening Brand lockup (250–298)
export const HEAD_TOP = BAR_TOP + BAR_HEIGHT + 40; // first headline baseline, 434
export const TICKER_TOP = 1280;
export const TICKER_HEIGHT = 92;

const Tick: React.FC<{ idx: number }> = ({ idx }) => (
  <>
    <span style={{ color: C.red, fontWeight: 800 }}>{idx}.</span>
    &nbsp;
  </>
);

// A slow, continuous leftward drift. Four identical copies sit side by side so
// there is always text in view for the whole 124s video — no wrap, no seam.
const runTicker = (f: number) => `translateX(${-f * 1.2}px)`;

export const BreakingBar: React.FC<{ showLabel?: boolean }> = ({ showLabel = true }) => {
  const p = useIn(0, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: BAR_TOP,
        height: BAR_HEIGHT,
        background: C.deep,
        borderTop: `5px solid ${C.red}`,
        borderBottom: `2px solid rgba(255,255,255,0.12)`,
        display: "flex",
        alignItems: "center",
        opacity: p,
        transform: `translateY(${(1 - p) * -60}px)`,
        zIndex: 4,
      }}
    >
      {showLabel && (
        <div
          style={{
            marginLeft: SAFE.left,
            background: C.red,
            color: "#fff",
            fontFamily: display,
            fontWeight: 800,
            fontSize: 40,
            lineHeight: 1,
            padding: "14px 22px",
            letterSpacing: 1,
            whiteSpace: "nowrap",
          }}
        >
          BREAKING
        </div>
      )}
      <div
        style={{
          marginLeft: 28,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 40,
          color: "#fff",
          lineHeight: 1.05,
          whiteSpace: "nowrap",
        }}
      >
        PHONEBOX · BIẾN PHONE CŨ THÀNH BẢNG ĐIỀU KHIỂN LINUX
      </div>
    </div>
  );
};

export const Ticker: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: TICKER_TOP,
        height: TICKER_HEIGHT,
        background: C.deep,
        borderTop: `5px solid ${C.red}`,
        overflow: "hidden",
        zIndex: 5,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: SAFE.left + 40,
          background: C.red,
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: display,
          fontWeight: 800,
          fontSize: 42,
          color: "#fff",
          letterSpacing: 1,
          whiteSpace: "nowrap",
        }}
      >
        TIN
      </div>
      <div
        style={{
          position: "absolute",
          left: SAFE.left + 40,
          top: 0,
          lineHeight: `${TICKER_HEIGHT}px`,
          whiteSpace: "nowrap",
          color: "#fff",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 40,
          transform: runTicker(f),
        }}
      >
        <TickerText />
        <TickerText />
        <TickerText />
        <TickerText />
      </div>
    </div>
  );
};

const TickerText: React.FC = () => (
  <span style={{ paddingRight: 0 }}>
    <Tick idx={1} />
    STREAM DECK NEO ≈ 99,99 USD — KHÔNG CÓ LINUX
    <span style={{ color: C.mist, padding: "0 40px" }}>|</span>
    <Tick idx={2} />
    PHONEBOX 18.697 SAO GITHUB
    <span style={{ color: C.mist, padding: "0 40px" }}>|</span>
    <Tick idx={3} />
    167 WIDGET · 36 TEMPLATE · LƯỚI 12 × 6
    <span style={{ color: C.mist, padding: "0 40px" }}>|</span>
    <Tick idx={4} />
    CHỈ TẢI TỪ GITHUB RELEASES
    <span style={{ color: C.mist, padding: "0 40px" }}>|</span>
  </span>
);

// Big 1/3, 2/3, 3/3 story counter that slams in.
export const Counter: React.FC<{ n: number; size?: number; delay?: number; top?: number }> = ({
  n,
  size = 250,
  delay = 0,
  top = 434,
}) => {
  const p = useIn(delay, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top,
        fontFamily: display,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 0.9,
        color: "#fff",
        letterSpacing: -8,
        whiteSpace: "nowrap",
        opacity: p,
        transform: `translateX(${(1 - p) * -150}px)`,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {n}
      <span style={{ color: C.red }}>/</span>3
    </div>
  );
};

export const Star: React.FC<{ size?: number }> = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path
      d="M12 1.9l3 6.8 7.4.7-5.6 5 1.7 7.3L12 17.5 5.5 21.7l1.7-7.3-5.6-5 7.4-.7z"
      fill={C.red}
    />
  </svg>
);

// A real GitHub avatar in a white card, the project's own artwork.
export const Logo: React.FC<{ src: string; size: number; bg?: string; pad?: number }> = ({
  src,
  size,
  bg = "#fff",
  pad = 0,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.2,
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      flexShrink: 0,
      border: "3px solid rgba(255,255,255,0.55)",
      boxSizing: "border-box",
    }}
  >
    <Img
      src={asset(src)}
      style={{
        width: size - pad * 2,
        height: size - pad * 2,
        objectFit: "cover",
        borderRadius: size * 0.16,
      }}
    />
  </div>
);

// The project's intro card: logo, name, real star count from facts.json.
export const ProjectCard: React.FC<{
  src: string;
  name: string;
  stars: number;
  note?: string;
  at: number;
}> = ({ src, name, stars, note, at }) => {
  const p = useIn(at, 16);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 26,
        background: C.panel,
        borderLeft: `12px solid ${C.red}`,
        borderRadius: 18,
        padding: "22px 30px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        opacity: p,
        transform: `translateX(${(1 - p) * 120}px)`,
      }}
    >
      <Logo src={src} size={128} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 64, color: "#fff", lineHeight: 1 }}>
          {name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
          <Star size={36} />
          <span
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 42,
              color: "#fff",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {stars.toLocaleString("en-US")} sao GitHub
          </span>
        </div>
      </div>
      {note && (
        <div
          style={{
            marginLeft: "auto",
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 30,
            color: C.mist,
            whiteSpace: "nowrap",
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
};

// Lower-third fact bar that swaps in place: shows the latest item past its `at`.
export const LowerThird: React.FC<{ items: { text: string; at: number }[]; top: number }> = ({
  items,
  top,
}) => {
  const f = useCurrentFrame();
  const idx = items.reduce((acc, it, i) => (f >= it.at ? i : acc), -1);
  if (idx === -1) return null;
  const it = items[idx];
  const p = useIn(it.at, 14);
  return (
    <div
      key={idx}
      style={{
        position: "absolute",
        left: SAFE.left,
        width: CONTENT_W,
        top,
        minHeight: 116,
        display: "flex",
        alignItems: "center",
        background: "#fff",
        borderLeft: `14px solid ${C.red}`,
        padding: "20px 28px",
        boxSizing: "border-box",
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 44,
        lineHeight: 1.14,
        color: C.navy,
        textWrap: "balance",
        opacity: p,
        transform: `translateX(${(1 - p) * -80}px)`,
      }}
    >
      {it.text}
    </div>
  );
};

// A 12 × 6 grid of widget cells for the layout beats (s3, s4). Filled cells
// are a bright tile; a block of them reads as a dashboard grid.
export const Grid: React.FC<{
  cols: number;
  rows: number;
  filled: number;
  accentCells?: number[];
  top: number;
  left: number;
  cell: number;
  gap: number;
  at?: number;
}> = ({ cols, rows, filled, accentCells = [], top, left, cell, gap, at = 0 }) => {
  const p = useIn(at, 18);
  const cells = cols * rows;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: cols * cell + (cols - 1) * gap,
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
        gap,
        opacity: p,
        transform: `scale(${0.9 + p * 0.1})`,
        transformOrigin: "left top",
      }}
    >
      {Array.from({ length: cells }, (_, i) => {
        const on = i < filled;
        const accent = accentCells.includes(i);
        return (
          <div
            key={i}
            style={{
              height: cell,
              borderRadius: 10,
              background: on ? (accent ? C.red : "#ffffff") : "rgba(255,255,255,0.12)",
              border: on ? "none" : "1px solid rgba(255,255,255,0.18)",
              boxSizing: "border-box",
            }}
          />
        );
      })}
    </div>
  );
};
