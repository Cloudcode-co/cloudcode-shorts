import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img } from "remotion";
import { C, ICON_VAULTWARDEN as ICON_VB, a } from "./palette";
import { sans } from "../../kit";

// The phone geometry, centred on 1080×1920 and kept inside TikTok's safe
// area (top 250, bottom 1440). Content flows inside the 18px bezel.
export const PHONE = {
  w: 640,
  bezel: 18,
  topY: 250,
  bottomY: 1440,
};

export const screen = (x: number) => ({
  left: (1080 - PHONE.w) / 2 + x,
  top: PHONE.topY,
  width: PHONE.w - PHONE.bezel * 2,
  height: PHONE.bottomY - PHONE.topY,
});

// A silhouette avatar disc (no real faces). `tint` fills it, `glyph` is the
// monogram/brand mark inside.
export const Avatar: React.FC<{
  tint: string;
  fg: string;
  size?: number;
  children?: ReactNode;
  style?: CSSProperties;
}> = ({ tint, fg, size = 62, children, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: tint,
      color: fg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: sans,
      fontWeight: 700,
      fontSize: size * 0.42,
      flexShrink: 0,
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

// A simple-icons brand glyph, tinted.
export const Glyph: React.FC<{
  icon: { path: string; hex: string; title: string };
  size?: number;
  color?: string;
}> = ({ icon, size = 34, color }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-label={icon.title}>
    <path d={icon.path} fill={color ?? `#${icon.hex}`} />
  </svg>
);

// A text bubble. `mine` flips it to the right in the thread's blue.
// `danger` is the red alert, `google` the white Google bubble.
export const Bubble: React.FC<{
  mine?: boolean;
  big?: boolean;
  danger?: boolean;
  google?: boolean;
  style?: CSSProperties;
  children: ReactNode;
}> = ({ mine, big, danger, google, style, children }) => (
  <div
    style={{
      alignSelf: mine ? "flex-end" : "flex-start",
      maxWidth: 372,
      background: danger ? "#3A1418" : google ? "#FFFFFF" : mine ? C.blue : C.bubble,
      color: danger ? "#FFB4B7" : google ? "#1F1F1F" : C.text,
      fontFamily: sans,
      fontWeight: 700,
      fontSize: big ? 48 : 46,
      lineHeight: 1.24,
      padding: "22px 28px",
      borderRadius: 30,
      borderBottomLeftRadius: mine ? 30 : 8,
      borderBottomRightRadius: mine ? 8 : 30,
      boxSizing: "border-box",
      textWrap: "balance",
      ...style,
    }}
  >
    {children}
  </div>
);

// Three bouncing dots, the classic "typing" indicator.
export const TypingDots: React.FC<{
  frame: number;
  start: number;
  color?: string;
  size?: number;
}> = ({ frame, start, color = C.sub, size = 13 }) => {
  const dots = [0, 1, 2].map((i) => {
    const t = frame - start - i * 5;
    const y = t < 0 ? 0 : Math.max(0, Math.sin((t / 9) * Math.PI)) * -8;
    return { y, o: t < 0 ? 0.35 : 1 };
  });
  return (
    <div
      style={{
        alignSelf: "flex-start",
        background: C.bubble,
        borderRadius: 30,
        padding: "20px 28px",
        display: "flex",
        gap: 9,
        alignItems: "center",
        height: 26,
        boxSizing: "content-box",
      }}
    >
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            background: color,
            opacity: d.o,
            transform: `translateY(${d.y}px)`,
          }}
        />
      ))}
    </div>
  );
};

// A timestamp chip centred above a group of messages.
export const TimeChip: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      alignSelf: "center",
      fontFamily: sans,
      fontSize: 34,
      fontWeight: 700,
      color: C.sub,
      margin: "4px 0",
      ...style,
    }}
  >
    {children}
  </div>
);

// The header bar: group avatar, name, and presence line.
export const Header: React.FC<{ tint: string }> = ({ tint }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 128,
      background: C.header,
      borderBottom: "2px solid rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      padding: "0 26px",
      gap: 18,
    }}
  >
    <Avatar tint={tint} fg={C.white} size={78}>
      <Glyph icon={ICON_VB} size={44} color="#fff" />
    </Avatar>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
      <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: C.text }}>
        Homelab 2026
      </span>
      <span style={{ fontFamily: sans, fontWeight: 600, fontSize: 34, color: "#5AD38B", marginTop: 6 }}>
        đang trực tuyến
      </span>
    </div>
  </div>
);

// The input bar pinned to the bottom of the thread.
export const InputBar: React.FC<{ placeholder: string }> = ({ placeholder }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 104,
      background: C.header,
      borderTop: "2px solid rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "0 22px",
    }}
  >
    <div
      style={{
        flex: 1,
        height: 66,
        background: C.field,
        borderRadius: 33,
        display: "flex",
        alignItems: "center",
        paddingLeft: 26,
        fontFamily: sans,
        fontWeight: 600,
        fontSize: 34,
        color: C.sub,
      }}
    >
      {placeholder}
    </div>
    <div
      style={{
        width: 66,
        height: 66,
        borderRadius: 33,
        background: C.blue,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: C.white,
      }}
    >
      <svg viewBox="0 0 24 24" width={34} height={34}>
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="#fff" />
      </svg>
    </div>
  </div>
);

// A themed message content area, absolutely positioned, no scrolling: scenes
// lay bubbles out by hand so each lands with its own timing.
export const Thread: React.FC<{ children: ReactNode; style?: CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      top: 128,
      left: 0,
      right: 0,
      bottom: 104,
      display: "flex",
      flexDirection: "column",
      gap: 20,
      padding: "24px 24px 26px",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

// A chat row: avatar on one side, the sender's name and message(s) beside it.
// `mine` flips the avatar to the right.
export const Row: React.FC<{
  mine?: boolean;
  tint: string;
  fg: string;
  glyph: ReactNode;
  name: string;
  style?: CSSProperties;
  children: ReactNode;
}> = ({ mine, tint, fg, glyph, name, style, children }) => (
  <div
    style={{
      display: "flex",
      gap: 14,
      alignItems: "flex-start",
      flexDirection: mine ? "row-reverse" : "row",
      ...style,
    }}
  >
    <Avatar tint={tint} fg={fg} size={62}>
      {glyph}
    </Avatar>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: mine ? "flex-end" : "flex-start",
        flex: 1,
        minWidth: 0,
      }}
    >
      <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.sub, lineHeight: 1 }}>
        {name}
      </span>
      {children}
    </div>
  </div>
);

// The phone itself: bezel, screen, header, ambient backdrop and input bar.
// `spineX` slides the whole phone a little to vary where it sits between
// scenes; `bgImage` swaps the dim photo behind it to match the scene.
export const PhoneFrame: React.FC<{
  spineX?: number;
  bg?: string;
  bgImage?: string;
  topY?: number;
  height?: number;
  children: ReactNode;
  headerTint?: string;
  placeholder?: string;
}> = ({
  spineX = 0,
  bg = C.night,
  bgImage = "images/bedroom-at-night-computer-pixabay-5884606.jpg",
  topY = PHONE.topY,
  height,
  children,
  headerTint = C.blue,
  placeholder = "Nhắn tin",
}) => {
  const s = { ...screen(spineX), top: topY };
  const h = height ?? s.height;
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <Img
        src={a(bgImage)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 40%",
          opacity: 0.3,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: "rgba(4,6,13,0.74)" }} />
      <div
        style={{
          position: "absolute",
          left: s.left,
          top: s.top,
          width: s.width,
          height: h,
          borderRadius: 40,
          background: C.bezel,
          boxShadow: "0 0 0 10px #000",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: PHONE.bezel,
            borderRadius: 26,
            background: C.screen,
            overflow: "hidden",
          }}
        >
          <Header tint={headerTint} />
          {children}
          <InputBar placeholder={placeholder} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
