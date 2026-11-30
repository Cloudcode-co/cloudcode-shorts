import React, { type CSSProperties, type ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Series,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  CONTENT_W,
  SAFE,
  display,
  easeOut,
  mono,
  sans,
  videoAsset,
} from "../../kit";

export const SLUG = "homelab-diagram-ve-mang-ai-thay-drawio";

// News-desk palette: deep navy, paper white, one broadcast red.
// The mint green only ever appears inside the project's real avatar.
export const C = {
  deep: "#050B16",
  navy: "#091A30",
  panel: "#0C2340",
  white: "#F4F8FD",
  red: "#E12634",
  redDark: "#A8121D",
  muted: "#93A9C4",
  line: "rgba(244,248,253,0.20)",
  green: "#4CC79A",
};

export const asset = (p: string) => videoAsset(SLUG, p);

export const Frame: React.FC<{ children: ReactNode; bg?: string }> = ({
  children,
  bg = C.deep,
}) => (
  <AbsoluteFill
    style={{ backgroundColor: bg, fontFamily: sans, overflow: "hidden" }}
  >
    {children}
  </AbsoluteFill>
);

// One scene = a run of ≤1.5 s shots cut together, with the ticker, the
// lower-third and the wipe sitting over the whole run so they never restart.
export const BeatScene: React.FC<{
  shots: React.FC<{ dur: number }>[];
  lens: number[];
  story: 1 | 2 | 3;
  items: { text: string; at: number }[];
  wipe?: number;
}> = ({ shots, lens, story, items, wipe = 14 }) => (
  <Frame>
    <Series>
      {shots.map((Shot, i) => (
        <Series.Sequence key={i} durationInFrames={lens[i]}>
          <Shot dur={lens[i]} />
        </Series.Sequence>
      ))}
    </Series>
    <Ticker block={story} />
    <Strap story={story} items={items} />
    <WipeIn dur={wipe} />
  </Frame>
);

// Full-frame photo/footage, covered, darkened ~60%, slowly pushing in.
export const Picture: React.FC<{
  file: string;
  dur: number;
  from?: number;
  pos?: string;
  rate?: number;
  dim?: number;
  zoom?: [number, number];
}> = ({ file, dur, from = 0, pos = "50% 50%", rate = 0.9, dim = 0.42, zoom = [1.03, 1.12] }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, Math.max(1, dur)], zoom, {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: C.deep, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        <OffthreadVideo
          src={asset(file)}
          muted
          trimBefore={Math.round(from * 60)}
          playbackRate={rate}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.deep, opacity: dim }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,11,22,0.82) 0%, rgba(5,11,22,0.18) 34%, rgba(5,11,22,0.42) 66%, rgba(5,11,22,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------------- broadcast furniture ---------------- */

const BLOCK_TEXT: Record<number, string> = {
  1:
    "draw.io: xếp từng cổng switch bằng tay     |     homelab-diagram: sơ đồ mạng biết switch port, VLAN, Proxmox     |     Mã nguồn mở MIT, viết bằng C#     |     ",
  2:
    "Goblinmine/homelab-diagram · 2.121 sao · MIT     |     Cáp tự route, VM tự chia cột     |     Xuất PNG hoặc SVG, ẩn domain và SSID     |     ",
  3:
    "Chạy bằng .NET 11 SDK     |     Editor local tại 127.0.0.1:4780     |     Server tự tắt sau khoảng 10 giây đóng tab     |     ",
};

export const Ticker: React.FC<{ block: 1 | 2 | 3 }> = ({ block }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const text = BLOCK_TEXT[block];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: SAFE.right,
        top: 1348,
        height: 88,
        background: "#030811",
        borderTop: `5px solid ${C.red}`,
        overflow: "hidden",
        display: "flex",
        alignItems: "stretch",
        transform: `translateY(${(1 - p) * 120}px)`,
      }}
    >
      <div
        style={{
          marginLeft: SAFE.left,
          background: C.red,
          color: "#fff",
          fontFamily: display,
          fontWeight: 800,
          fontSize: 38,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        TIN MỚI
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            display: "flex",
            alignItems: "center",
            whiteSpace: "nowrap",
            transform: `translateX(${-f * 2.4}px)`,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 38,
            color: "#fff",
            paddingLeft: 26,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ marginRight: 90 }}>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// White lower-third slab with red story tab; the fact swaps in place.
export const Strap: React.FC<{
  story: 1 | 2 | 3;
  items: { text: string; at: number }[];
  top?: number;
}> = ({ story, items, top = 1196 }) => {
  const f = useCurrentFrame();
  const idx = items.reduce((acc, it, i) => (f >= it.at ? i : acc), 0);
  const it = items[idx];
  const p = interpolate(f, [it.at, it.at + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const enterP = interpolate(f, [2, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: CONTENT_W,
        top,
        display: "flex",
        alignItems: "stretch",
        transform: `translateX(${(1 - enterP) * -140}px)`,
        opacity: enterP,
      }}
    >
      <div
        style={{
          width: 136,
          background: C.red,
          color: "#fff",
          fontFamily: display,
          fontWeight: 800,
          fontSize: 40,
          fontVariantNumeric: "tabular-nums",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {`0${story}/03`}
      </div>
      <div
        style={{
          flex: 1,
          background: C.white,
          color: C.navy,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 40,
          lineHeight: 1.18,
          padding: "18px 24px",
          boxSizing: "border-box",
          minHeight: 88,
          display: "flex",
          alignItems: "center",
          textWrap: "balance",
          overflow: "hidden",
        }}
      >
        <div
          key={idx}
          style={{
            opacity: p,
            transform: `translateX(${(1 - p) * 36}px)`,
          }}
        >
          {it.text}
        </div>
      </div>
    </div>
  );
};

// The big bulletin story number.
export const BigNo: React.FC<{
  n: 1 | 2 | 3;
  size?: number;
  at?: number;
  light?: boolean;
  top?: number;
  left?: number;
}> = ({ n, size = 170, at = 4, light = false, top, left }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: top !== undefined ? "absolute" : undefined,
        top,
        left,
        fontFamily: display,
        fontWeight: 800,
        fontVariantNumeric: "tabular-nums",
        fontSize: size,
        lineHeight: 0.86,
        letterSpacing: -Math.round(size * 0.04),
        color: light ? C.navy : C.white,
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "baseline",
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
      }}
    >
      <span>{"0" + n}</span>
      <span style={{ fontSize: size * 0.52, color: C.red, letterSpacing: -2 }}>
        /03
      </span>
    </div>
  );
};

export const Headline: React.FC<{
  children: ReactNode;
  top: number;
  size: number;
  at?: number;
  width?: number;
  color?: string;
  lineHeight?: number;
  style?: CSSProperties;
}> = ({ children, top, size, at = 8, width = CONTENT_W, color = C.white, lineHeight = 1.0, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top,
        width,
        fontFamily: display,
        fontWeight: 800,
        fontSize: size,
        lineHeight,
        letterSpacing: -Math.round(size * 0.025),
        color,
        textWrap: "balance",
        opacity: p,
        transform: `translateY(${(1 - p) * 46}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// A short red underline below the baseline, drawn left to right.
export const Underline: React.FC<{ at?: number; width?: number; top: number; left?: number; height?: number }> = ({
  at = 20,
  width = 300,
  top,
  left = SAFE.left,
  height = 10,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: width * p,
        height,
        background: C.red,
      }}
    />
  );
};

// Quick broadcast wipe: a navy panel with a red leading edge slides off to
// the right, revealing the new shot from the left.
export const WipeIn: React.FC<{ dur?: number; band?: number }> = ({ dur = 14, band = 150 }) => {
  const f = useCurrentFrame();
  if (f >= dur) return null;
  const p = interpolate(f, [0, dur], [0, 1], { easing: (t) => t });
  const x = p * 1080;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: 1080,
          background: C.deep,
          transform: `translateX(${x}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: band,
          background: `linear-gradient(90deg, ${C.redDark}, ${C.red})`,
          transform: `translateX(${x - band}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: 8,
          background: C.white,
          transform: `translateX(${x - band - 8}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

// Flat navy plate with a hairline top and optional red rail.
export const Plate: React.FC<{
  children: ReactNode;
  top: number;
  height?: number;
  left?: number;
  width?: number;
  rail?: boolean;
  style?: CSSProperties;
}> = ({ children, top, height, left = SAFE.left, width = CONTENT_W, rail = true, style }) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width,
      height,
      background: "rgba(6,17,32,0.88)",
      borderTop: `3px solid rgba(244,248,253,0.30)`,
      borderLeft: rail ? `10px solid ${C.red}` : undefined,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------------- project card ---------------- */

export const Avatar: React.FC<{ size: number; at?: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      background: "#EDF2F7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      position: "relative",
      overflow: "hidden",
    }}
  >
    <Img
      src={asset("repos/Goblinmine.png")}
      style={{ width: size, height: size, objectFit: "cover" }}
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: size,
        height: 10,
        background: C.red,
      }}
    />
  </div>
);

export const StarIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 38,
  color = C.red,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path
      d="M12 1.6l3.1 6.9 7.5.8-5.6 5.1 1.6 7.4L12 18l-6.6 3.8 1.6-7.4L1.4 9.3l7.5-.8z"
      fill={color}
    />
  </svg>
);

export const ProjectCard: React.FC<{
  top: number;
  at?: number;
  compact?: boolean;
}> = ({ top, at = 10, compact = false }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const logo = compact ? 132 : 196;
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top,
        width: CONTENT_W,
        background: "rgba(6,17,32,0.92)",
        borderTop: `8px solid ${C.red}`,
        padding: compact ? 24 : 32,
        boxSizing: "border-box",
        opacity: p,
        transform: `translateY(${(1 - p) * 64}px)`,
      }}
    >
      <div style={{ display: "flex", gap: compact ? 24 : 30, alignItems: "flex-start" }}>
        <Avatar size={logo} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: compact ? 56 : 62,
              lineHeight: 0.98,
              letterSpacing: -2,
              color: C.white,
              textWrap: "balance",
            }}
          >
            homelab-diagram
          </div>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: compact ? 34 : 36,
              color: C.muted,
              marginTop: 10,
              wordBreak: "break-word",
            }}
          >
            Goblinmine/homelab-diagram
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginTop: compact ? 14 : 18,
              fontFamily: display,
              fontWeight: 800,
              fontSize: compact ? 44 : 52,
              color: C.white,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <StarIcon size={compact ? 36 : 42} />
            <span>2.121</span>
            <span style={{ fontFamily: sans, fontWeight: 700, fontSize: compact ? 32 : 36, color: C.muted }}>
              sao
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginTop: compact ? 12 : 16,
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 34,
              color: C.white,
            }}
          >
            <span>MIT</span>
            <span style={{ width: 3, height: 30, background: C.line }} />
            <span>C#</span>
            <span style={{ width: 3, height: 30, background: C.line }} />
            <span>Blazor</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- small typographic bits ---------------- */

export const Label: React.FC<{
  children: ReactNode;
  top: number;
  left?: number;
  color?: string;
  size?: number;
  mono?: boolean;
  width?: number;
}> = ({ children, top, left = SAFE.left, color = C.white, size = 38, mono: isMono = false, width }) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width,
      fontFamily: isMono ? mono : sans,
      fontWeight: 700,
      fontSize: size,
      color,
      lineHeight: 1.2,
    }}
  >
    {children}
  </div>
);

export const Rule: React.FC<{ top: number; left?: number; width?: number; color?: string; h?: number; at?: number }> = ({
  top,
  left = SAFE.left,
  width = CONTENT_W,
  color = C.line,
  h = 2,
  at = 0,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div style={{ position: "absolute", left, top, width: width * p, height: h, background: color }} />
  );
};

export const NumberRow: React.FC<{
  n: string;
  text: string;
  top: number;
  at: number;
  size?: number;
  color?: string;
}> = ({ n, text, top, at, size = 52, color = C.white }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top,
        width: CONTENT_W,
        display: "flex",
        alignItems: "flex-start",
        gap: 24,
        opacity: p,
        transform: `translateX(${(1 - p) * 50}px)`,
      }}
    >
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: size * 0.72,
          lineHeight: 1,
          color: C.red,
          fontVariantNumeric: "tabular-nums",
          width: 62,
          flexShrink: 0,
          borderTop: `5px solid ${C.red}`,
          paddingTop: 8,
        }}
      >
        {n}
      </div>
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.06,
          color,
          textWrap: "balance",
          flex: 1,
        }}
      >
        {text}
      </div>
    </div>
  );
};
