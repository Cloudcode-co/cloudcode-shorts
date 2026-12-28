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
import { Brand, CONTENT_W, SAFE, easeOut, hit, sectionAt } from "../../kit";
import { C, grotesk } from "./theme";
import { MAP, TITLE, TITLE_EXIT, storyAt, storyStart } from "./timing";

export const AREA_TOP = 546;
export const AREA_H = 784;

// Short entrance, strong ease-out, never from scale(0).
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

export const slideX = (p: number, dx = -34): CSSProperties => ({
  opacity: p,
  transform: `translateX(${(1 - p) * dx}px)`,
});

// Zero before frame `s`, then a strong ease-out burst — for one-off slams.
export const slam = (f: number, s: number, dur = 10) =>
  f < s
    ? 0
    : interpolate(f - s, [0, dur], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: easeOut,
      });

// ---------------------------------------------------------------------------
// Full-frame picture: covered, darkened, slowly zooming across the scene and
// pumping gently with the beat in the high-energy sections.
// ---------------------------------------------------------------------------

export const Backdrop: React.FC<{
  src: string;
  kind: "image" | "video";
  globalStart: number;
  sceneLen: number;
  pos?: string;
  dim?: number;
  loopFrames?: number;
  pump?: boolean;
}> = ({ src, kind, globalStart, sceneLen, pos = "50% 50%", dim = 0.55, loopFrames, pump = true }) => {
  const f = useCurrentFrame();
  const g = globalStart + f;
  const progress = Math.min(1, Math.max(0, f / sceneLen));
  const sec = sectionAt(MAP, g);
  const beatHit = pump && sec.energy > 0.6 ? 0.012 * hit(MAP.beats, g, 10) : 0;
  const scale = 1.06 + progress * 0.11 + beatHit;

  const cover: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: pos,
  };

  const media =
    kind === "image" ? (
      <Img src={src} style={cover} />
    ) : (
      <OffthreadVideo muted src={src} style={cover} />
    );

  return (
    <AbsoluteFill style={{ backgroundColor: C.navyDeep, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 50%" }}>
        {loopFrames ? <Loop durationInFrames={loopFrames}>{media}</Loop> : media}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: `rgba(5, 14, 30, ${dim})` }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,12,26,0.78) 0%, rgba(4,12,26,0.12) 36%, rgba(4,12,26,0.26) 66%, rgba(4,12,26,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Section title card: slides off to the left in 8 frames.
// ---------------------------------------------------------------------------

export const TitleCard: React.FC<{
  kicker: string;
  lines: { text: string; red?: boolean }[];
  note?: string;
  size?: number;
  brand?: boolean;
}> = ({ kicker, lines, note, size = 100, brand = false }) => {
  const f = useCurrentFrame();
  if (f >= TITLE + TITLE_EXIT) return null;
  const enter = interpolate(f, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const exit = interpolate(f, [TITLE, TITLE + TITLE_EXIT], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.77, 0, 0.175, 1),
  });
  const top = brand ? 440 : 560;

  return (
    <AbsoluteFill style={{ transform: `translateX(${-exit * 100}%)`, zIndex: 5 }}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, rgba(4,13,28,0.93) 0%, rgba(8,23,46,0.8) 55%, rgba(11,32,62,0.7) 100%)",
        }}
      />
      <AbsoluteFill style={{ right: 0, left: "auto", width: 14, background: C.red }} />
      {brand ? <Brand /> : null}
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top,
          width: CONTENT_W,
          fontFamily: grotesk,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            ...rise(enter, 18),
          }}
        >
          <div style={{ width: 20, height: 20, background: C.red, flexShrink: 0 }} />
          <div style={{ fontSize: 40, fontWeight: 700, color: C.white, lineHeight: 1.1 }}>
            {kicker}
          </div>
        </div>
        <div style={{ marginTop: 26 }}>
          {lines.map((line, i) => (
            <div
              key={line.text}
              style={{
                fontSize: size,
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: -2,
                color: line.red ? C.red : C.white,
                textWrap: "balance",
                ...rise(
                  interpolate(f, [i * 2, i * 2 + 8], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: easeOut,
                  }),
                  26,
                ),
              }}
            >
              {line.text}
            </div>
          ))}
        </div>
        {note ? (
          <div
            style={{
              marginTop: 26,
              fontSize: 42,
              fontWeight: 600,
              color: C.steel,
              lineHeight: 1.25,
              ...rise(
                interpolate(f, [4, 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: easeOut,
                }),
                16,
              ),
            }}
          >
            {note}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Shared layout pieces.
// ---------------------------------------------------------------------------

export const Area: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      left: SAFE.left,
      top: AREA_TOP,
      width: CONTENT_W,
      height: AREA_H,
      fontFamily: grotesk,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Avatar: React.FC<{ src: string; size: number; style?: CSSProperties }> = ({
  src,
  size,
  style,
}) => (
  <Img
    src={src}
    style={{
      width: size,
      height: size,
      objectFit: "cover",
      display: "block",
      borderRadius: Math.round(size * 0.18),
      border: "2px solid rgba(255,255,255,0.24)",
      flexShrink: 0,
      ...style,
    }}
  />
);

export const RedSquare: React.FC<{ size?: number; style?: CSSProperties }> = ({
  size = 16,
  style,
}) => <div style={{ width: size, height: size, background: C.red, flexShrink: 0, ...style }} />;

// Broadcast lower third: red top rule, navy plate, kicker and fact.
export const LowerThird: React.FC<{
  at: number;
  kicker: string;
  text: string;
  style?: CSSProperties;
}> = ({ at, kicker, text, style }) => {
  const p = useAt(at, 12);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(4, 15, 32, 0.92)",
        borderTop: `4px solid ${C.red}`,
        padding: "14px 22px 18px",
        boxSizing: "border-box",
        ...slideX(p, -40),
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <RedSquare size={12} />
        <div style={{ fontSize: 34, fontWeight: 800, color: C.red, lineHeight: 1.1 }}>{kicker}</div>
      </div>
      <div
        style={{
          marginTop: 6,
          fontSize: 44,
          fontWeight: 700,
          color: C.white,
          lineHeight: 1.18,
          textWrap: "balance",
        }}
      >
        {text}
      </div>
    </div>
  );
};

// Growing horizontal bar: scaleX only, left origin.
export const Bar: React.FC<{
  p: number;
  width: number;
  color: string;
  height?: number;
  track?: boolean;
  trackWidth?: number;
}> = ({ p, width, color, height = 36, track = true, trackWidth = CONTENT_W }) => (
  <div style={{ position: "relative", width: trackWidth, height }}>
    {track ? (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(255,255,255,0.12)",
        }}
      />
    ) : null}
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width,
        background: color,
        transformOrigin: "0% 50%",
        transform: `scaleX(${Math.max(0.02, p)})`,
      }}
    />
  </div>
);

// ---------------------------------------------------------------------------
// The desk: breaking-news bar, big story counter, moving ticker. Sits above
// the scene stack so it stays put while stories wipe through.
// ---------------------------------------------------------------------------

const TICKER = [
  "FLAME 878 SAO · BẢN SỬA LAME CỦA FORECAST · OUTPUT LÀ MP3 CBR CHUẨN · NHÌN TRƯỚC 48 FRAME · ƯỚC LƯỢNG BIT RESERVOIR",
  "128K CỦA LAME Ở 96K · TIẾT KIỆM 25% BĂNG THÔNG · ViSQOL 64 KBPS: 4.238 SO VỚI 2.863 · OPUS 64 KBPS: 4.524 · 174,8× SO VỚI 110× TRÊN APPLE M6",
  "VBR VÀ ABR KHÔNG ĐỔI · CHỈ CBR 44.1/48 KHZ · QUANTIZER TỚI 160 KBPS MỖI KÊNH · SCFSI VÀ MIXED BLOCKS TẮT MẶC ĐỊNH · CHƯA CÓ TÍCH HỢP NAVIDROME/JELLYFIN",
  "LƯU VIDEO LẠI ĐỂ THỬ SAU · FLAME: 128K Ở 96K, CHỈ CBR · MARCOARMENT/FLAME · 878 SAO",
];

const ACT_LABEL = ["PHẦN 1", "PHẦN 2", "PHẦN 3", "GHI CHÚ"];

const TopBar: React.FC<{ story: number; since: number }> = ({ story, since }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [since, since + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: SAFE.top,
        width: CONTENT_W,
        height: 62,
        display: "flex",
        fontFamily: grotesk,
        opacity: p,
        transform: `translateY(${(1 - p) * -22}px)`,
        boxShadow: "0 10px 28px rgba(0,0,0,0.28)",
      }}
    >
      <div
        style={{
          width: 186,
          flexShrink: 0,
          background: C.red,
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 34,
          fontWeight: 800,
          whiteSpace: "nowrap",
        }}
      >
        TIN NÓNG
      </div>
      <div
        style={{
          flex: 1,
          minWidth: 0,
          background: C.navyMid,
          color: C.white,
          display: "flex",
          alignItems: "center",
          paddingLeft: 18,
          fontSize: 34,
          fontWeight: 700,
          borderLeft: "2px solid rgba(255,255,255,0.16)",
          whiteSpace: "nowrap",
        }}
      >
        BẢN TIN CÔNG NGHỆ
      </div>
      <div
        style={{
          width: 188,
          flexShrink: 0,
          background: "#071B38",
          color: C.steel,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 34,
          fontWeight: 600,
          whiteSpace: "nowrap",
        }}
      >
        {ACT_LABEL[story - 1]}
      </div>
    </div>
  );
};

const COUNTER_LABEL = ["FLAME LÀ GÌ", "SỐ ĐO", "GIỚI HẠN", "LƯU LẠI"];

const Counter: React.FC<{ story: number; since: number }> = ({ story, since }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [since, since + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const n = Math.min(story, 3);
  return (
    <div
      style={{
        position: "absolute",
        top: 334,
        right: SAFE.right,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        fontFamily: grotesk,
        opacity: p,
        transform: `translateY(${(1 - p) * 28}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <div style={{ width: 10, height: 112, background: C.red, marginBottom: 10 }} />
        <div
          style={{
            fontSize: 168,
            fontWeight: 800,
            lineHeight: 0.78,
            color: C.white,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {n}
        </div>
        <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1, color: C.steel, marginBottom: 2 }}>
          /3
        </div>
      </div>
      <div style={{ fontSize: 34, fontWeight: 700, color: C.steel, marginTop: 10, lineHeight: 1.1 }}>
        {COUNTER_LABEL[story - 1]}
      </div>
    </div>
  );
};

const Ticker: React.FC<{ story: number }> = ({ story }) => {
  const f = useCurrentFrame();
  const text = TICKER[story - 1];
  const copyWidth = text.length * 36 * 0.56 + 76;
  const period = Math.max(600, Math.round(copyWidth / 2.1));
  const x = -((f % period) / period) * 50;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1352,
        height: 88,
        background: "rgba(3, 12, 26, 0.96)",
        borderTop: `3px solid ${C.red}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          width: CONTENT_W,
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
            transform: `translateX(${x}%)`,
            fontFamily: grotesk,
            fontSize: 36,
            fontWeight: 600,
            color: "#DCE7F7",
          }}
        >
          {[0, 1].map((k) => (
            <span key={k} style={{ display: "inline-flex", alignItems: "center" }}>
              <span>{text}</span>
              <span style={{ color: C.red, padding: "0 24px" }}>•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Desk: React.FC = () => {
  const g = useCurrentFrame();
  const story = storyAt(g);
  const since = story === 1 ? 50 : storyStart(story);
  return (
    <>
      {g >= 50 ? <TopBar story={story} since={since} /> : null}
      {g >= 50 ? <Counter story={story} since={since} /> : null}
      <Ticker story={story} />
    </>
  );
};
