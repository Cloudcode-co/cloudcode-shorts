import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  useCurrentFrame,
} from "remotion";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { CONTENT_W, SAFE, display, easeOut, sans } from "../../kit";
import { C, a, fmt } from "./theme";
import { SC, storyAt } from "./timing";

export const TICKER_BAR = 76;
export const LOWER_BOTTOM = 572;

// ---------------------------------------------------------------------------
// Motion: short, strong ease-out, never from scale(0).
// ---------------------------------------------------------------------------

export const useAt = (at = 0, dur = 12) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
};

export const rise = (p: number, dy = 24): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

export const slideIn = (p: number, dx = -36): CSSProperties => ({
  opacity: p,
  transform: `translateX(${(1 - p) * dx}px)`,
});

// ---------------------------------------------------------------------------
// The story picture: full frame, covered, darkened and slowly drifting in.
// ---------------------------------------------------------------------------

export const Backdrop: React.FC<{
  src: string;
  open: number;
  len: number;
  dim?: number;
  pos?: string;
  trimBefore?: number;
  trimAfter?: number;
  loopFrames?: number;
  pump?: number;
  image?: boolean;
  children?: ReactNode;
}> = ({
  src,
  open,
  len,
  dim = 0.56,
  pos = "50% 50%",
  trimBefore,
  trimAfter,
  loopFrames,
  pump = 0,
  image,
  children,
}) => {
  const f = useCurrentFrame();
  const g = open + f;
  const p = Math.min(1, Math.max(0, (g - open) / Math.max(1, len)));
  const scale = 1.05 + p * 0.09 + pump;
  const cover: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: pos,
    filter: "brightness(1.12) saturate(0.62)",
  };

  const media = image ? (
    <Img src={a(src)} style={cover} />
  ) : (
    <OffthreadVideo src={a(src)} muted trimBefore={trimBefore} trimAfter={trimAfter} style={cover} />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: C.deep, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 50%" }}>
        {loopFrames ? <Loop durationInFrames={loopFrames}>{media}</Loop> : media}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: `rgba(3, 10, 21, ${dim})` }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,9,20,0.62) 0%, rgba(3,9,20,0.02) 30%, rgba(3,9,20,0) 55%, rgba(3,9,20,0.5) 80%, rgba(3,9,20,0.9) 100%)",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Story counter "1/3" with a three-stage rail.
// ---------------------------------------------------------------------------

const Counter: React.FC<{ g: number }> = ({ g }) => {
  const story = storyAt(g);
  if (story === 3) return null;

  const open = story === 0 ? SC.s2 : story === 1 ? SC.s7 : SC.s8;
  const p = interpolate(g, [open, open + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slam = interpolate(g, [open, open + 10], [1.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top + 16,
        right: SAFE.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        opacity: p,
        transform: `translateY(${(1 - p) * -26}px) scale(${slam})`,
        transformOrigin: "100% 0%",
        fontFamily: display,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", lineHeight: 0.8, gap: 4 }}>
        <span
          style={{
            fontSize: 144,
            fontWeight: 800,
            color: C.white,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "-0.04em",
          }}
        >
          {story + 1}
        </span>
        <span style={{ fontSize: 56, fontWeight: 700, color: C.steel }}>/3</span>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 54,
              height: 7,
              backgroundColor: i <= story ? C.red : "rgba(245,248,253,0.24)",
            }}
          />
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Breaking-news bar with a ticker.
// ---------------------------------------------------------------------------

const TICKER = [
  "GPUI 2.718 sao  •  Lai Immediate và Retained  •  Tăng tốc bằng GPU  •  Rust stable  •  macOS và Linux",
  "SLINT 24.770 sao  •  API 1.x ổn định  •  File .slint  •  STM32, ESP32, RP2040  •  Từ nhúng tới desktop",
  "ICED 32.166 sao  •  Kiến trúc Elm  •  wgpu và Vulkan  •  COSMIC của Pop!_OS  •  Rust trên Linux",
  "RUST GUI TRÊN LINUX  •  GPUI  •  SLINT  •  ICED  •  Lưu lại để thử",
];

const Ticker: React.FC<{ g: number }> = ({ g }) => {
  const story = storyAt(g);
  const text = TICKER[story];
  const period = 900;
  const shift = -((g % period) / period) * (100 / 3);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: SAFE.bottom,
        height: TICKER_BAR,
        backgroundColor: "rgba(3, 10, 21, 0.94)",
        borderTop: `2px solid ${C.red}`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 0,
          bottom: 0,
          width: 224,
          backgroundColor: C.red,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: display,
          fontWeight: 800,
          fontSize: 35,
          color: C.white,
        }}
      >
        TIN NÓNG
      </div>
      <div
        style={{
          position: "absolute",
          left: SAFE.left + 248,
          right: SAFE.right,
          top: 0,
          bottom: 0,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            whiteSpace: "nowrap",
            transform: `translateX(${shift}%)`,
            fontFamily: sans,
            fontSize: 35,
            fontWeight: 700,
            color: "#DCE7F7",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span key={i}>
              {text}
              <span style={{ color: C.red, padding: "0 22px" }}>•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// The desk furniture stays above the story wipes, like a real bulletin.
export const Desk: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Counter g={g} />
      <Ticker g={g} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Story card with logo, name and the real star count.
// ---------------------------------------------------------------------------

export const StarIcon: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = C.red }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path
      d="M12 2.6l2.7 5.85 6.4.72-4.75 4.4 1.28 6.33L12 16.8l-5.63 3.1 1.28-6.33L2.9 9.17l6.4-.72z"
      fill={color}
    />
  </svg>
);

export const StoryCard: React.FC<{
  at: number;
  avatar: string;
  name: string;
  meta: string;
  stars: number;
  style?: CSSProperties;
}> = ({ at, avatar, name, meta, stars, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const count = interpolate(f, [at + 6, at + 34], [0, stars], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 356,
        width: 570,
        backgroundColor: C.white,
        borderLeft: `9px solid ${C.red}`,
        boxShadow: "18px 18px 0 rgba(0,0,0,0.28)",
        padding: "22px 26px 20px",
        boxSizing: "border-box",
        opacity: p,
        transform: `translateX(${(1 - p) * -52}px) scale(${0.962 + p * 0.038})`,
        transformOrigin: "0% 50%",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Img
          src={a(avatar)}
          style={{
            width: 100,
            height: 100,
            objectFit: "cover",
            display: "block",
            border: `2px solid ${C.navy}`,
          }}
        />
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: 74,
              lineHeight: 0.88,
              color: C.navy,
              letterSpacing: "-0.02em",
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.15,
              color: C.dim,
              marginTop: 8,
            }}
          >
            {meta}
          </div>
        </div>
      </div>
      <div style={{ height: 2, background: C.navy, opacity: 0.14, margin: "18px 0 14px" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <StarIcon size={32} />
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: 58,
            lineHeight: 1,
            color: C.red,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {fmt(count)}
        </div>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            color: C.navy,
            opacity: 0.72,
            marginTop: 6,
          }}
        >
          sao GitHub
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Lower third: project kicker, headline, then facts as the voice reaches them.
// ---------------------------------------------------------------------------

export const LowerThird: React.FC<{
  kicker: string;
  headline: string;
  lines: { text: string; at: number }[];
  len: number;
  at?: number;
}> = ({ kicker, headline, lines, len, at = 2 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const out = interpolate(f, [len - 7, len - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        bottom: LOWER_BOTTOM,
        width: CONTENT_W,
        boxSizing: "border-box",
        backgroundColor: "rgba(4, 15, 30, 0.93)",
        borderTop: `7px solid ${C.red}`,
        padding: "18px 24px 20px",
        opacity: p * (1 - out),
        transform: `translateX(${(1 - p) * -40 - out * 26}px)`,
        fontFamily: sans,
      }}
    >
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: 34,
          lineHeight: 1.1,
          color: C.red,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: 42,
          lineHeight: 1.12,
          color: C.white,
          marginTop: 4,
          textWrap: "balance",
        }}
      >
        {headline}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 12 }}>
        {lines
          .filter((line) => f >= line.at - 1)
          .map((line) => {
          const q = interpolate(f, [line.at, line.at + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOut,
          });
          return (
            <div
              key={line.text}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                opacity: q,
                transform: `translateY(${(1 - q) * 12}px)`,
              }}
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  marginTop: 12,
                  backgroundColor: C.red,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 35,
                  fontWeight: 700,
                  lineHeight: 1.28,
                  color: "#E4ECF8",
                  textWrap: "balance",
                }}
              >
                {line.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Broadcast wipe: the new story is revealed by a hard clip with a red keyline.
// ---------------------------------------------------------------------------

const Wipe: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const t = interpolate(presentationProgress, [0, 1], [0, 1], {
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  if (presentationDirection === "entering") {
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - t) * 100}% 0 0)` }}>{children}</AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: `calc(${t * 100}% - 8px)`,
            top: 0,
            bottom: 0,
            width: 16,
            backgroundColor: C.red,
            opacity: t > 0.02 && t < 0.99 ? 1 : 0,
          }}
        />
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill>{children}</AbsoluteFill>;
};

export const broadcastWipe = (): TransitionPresentation<Record<string, never>> => ({
  component: Wipe,
  props: {},
});
