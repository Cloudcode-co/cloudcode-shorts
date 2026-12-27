import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { siGnubash, siLinux, siUbuntu } from "simple-icons";
import { easeOut, hit, sans, sectionAt } from "../../kit";
import { BG_PHOTO, MAP, PALETTE, SLUG } from "./data";

export type BackdropMood = "calm" | "build" | "freeze" | "panic" | "sad";

const MOOD_OVERLAY: Record<BackdropMood, string> = {
  calm: "linear-gradient(180deg, rgba(6,13,14,0.82) 0%, rgba(7,17,19,0.74) 50%, rgba(5,10,12,0.92) 100%)",
  build: "linear-gradient(180deg, rgba(5,15,15,0.80) 0%, rgba(9,24,22,0.72) 50%, rgba(5,11,13,0.92) 100%)",
  freeze: "linear-gradient(180deg, rgba(9,13,20,0.84) 0%, rgba(12,18,28,0.78) 50%, rgba(6,9,14,0.94) 100%)",
  panic: "linear-gradient(180deg, rgba(28,7,11,0.82) 0%, rgba(36,10,15,0.72) 50%, rgba(16,5,8,0.94) 100%)",
  sad: "linear-gradient(180deg, rgba(9,14,22,0.86) 0%, rgba(13,20,30,0.82) 50%, rgba(7,11,17,0.95) 100%)",
};

// Full-bleed dark 1 AM laptop backdrop. Beat pump stays strictly on this layer,
// never on readable text, and stops completely during low-energy sections.
export const Backdrop: React.FC<{
  sceneStart: number;
  mood: BackdropMood;
  extraZoom?: number;
}> = ({ sceneStart, mood, extraZoom = 0 }) => {
  const local = useCurrentFrame();
  const global = local + sceneStart;
  const sec = sectionAt(MAP, global);
  const beatPump =
    sec.energy > 0.65
      ? 0.022 * hit(MAP.beats, global, 10) + 0.024 * hit(MAP.downbeats, global, 12)
      : sec.energy > 0.35
        ? 0.018 * hit(MAP.downbeats, global, 12)
        : 0;
  const drift = interpolate(local, [0, 360], [1.04, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = drift + beatPump + extraZoom;
  const photoFilter =
    mood === "panic"
      ? "hue-rotate(-95deg) saturate(1.45) brightness(0.75)"
      : mood === "sad"
        ? "saturate(0.28) brightness(0.68)"
        : mood === "freeze"
          ? "hue-rotate(35deg) saturate(0.6) brightness(0.72)"
          : "brightness(0.8)";

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: "hidden" }}>
      <Img
        src={staticFile(`videos/${SLUG}/${BG_PHOTO}`)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          transform: `scale(${scale})`,
          filter: photoFilter,
        }}
      />
      <AbsoluteFill style={{ background: MOOD_OVERLAY[mood] }} />
    </AbsoluteFill>
  );
};

// Simple-icons brand avatar for the group chat participants.
export const BrandAvatar: React.FC<{
  kind: "linux" | "ubuntu" | "bash";
  size?: number;
  ring?: string;
}> = ({ kind, size = 64, ring = "rgba(255,255,255,0.16)" }) => {
  const icon = kind === "ubuntu" ? siUbuntu : kind === "bash" ? siGnubash : siLinux;
  const bg = kind === "ubuntu" ? PALETTE.ubuntu : kind === "bash" ? "#1E2D36" : "#182825";
  const fg = kind === "ubuntu" ? "#FFFFFF" : kind === "bash" ? PALETTE.emerald : "#F4C430";
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        border: `2px solid ${ring}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
      }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.56} height={size * 0.56}>
        <path d={icon.path} fill={fg} />
      </svg>
    </div>
  );
};

// Messaging bubble with smooth easeOut entrance (never scale(0)).
export const ChatBubble: React.FC<{
  from: "me" | "them";
  delay: number;
  avatar?: "linux" | "ubuntu" | "bash";
  tone?: "default" | "alert" | "sad";
  time?: string;
  check?: "double" | "single" | "none";
  fullWidth?: boolean;
  children: ReactNode;
  style?: CSSProperties;
}> = ({
  from,
  delay,
  avatar,
  tone = "default",
  time,
  check = "none",
  fullWidth = false,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  if (frame < delay) return null;

  const isMe = from === "me";
  const bg =
    tone === "alert"
      ? PALETTE.bubbleAlert
      : tone === "sad"
        ? PALETTE.bubbleSad
        : isMe
          ? PALETTE.bubbleMe
          : PALETTE.bubbleThem;
  const border =
    tone === "alert"
      ? PALETTE.bubbleAlertBorder
      : tone === "sad"
        ? PALETTE.bubbleSadBorder
        : isMe
          ? PALETTE.bubbleMeBorder
          : PALETTE.bubbleThemBorder;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMe ? "row-reverse" : "row",
        alignItems: "flex-end",
        gap: 14,
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px) scale(${0.96 + p * 0.04})`,
        transformOrigin: isMe ? "right bottom" : "left bottom",
        ...style,
      }}
    >
      {avatar && <BrandAvatar kind={avatar} size={58} />}
      <div
        style={{
          backgroundColor: bg,
          border: `1.5px solid ${border}`,
          borderRadius: isMe ? "26px 26px 8px 26px" : "26px 26px 26px 8px",
          padding: "20px 26px",
          flex: fullWidth ? 1 : undefined,
          maxWidth: avatar ? "86%" : "100%",
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.36)",
          fontFamily: sans,
          color: PALETTE.text,
        }}
      >
        {children}
        {(time || check !== "none") && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 10,
              marginTop: 8,
              fontSize: 34,
              lineHeight: 1.1,
              color: PALETTE.textMuted,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {time && <span>{time}</span>}
            {check === "double" && <DoubleCheckIcon color={PALETTE.emerald} />}
            {check === "single" && <SingleCheckIcon color={PALETTE.textMuted} />}
          </div>
        )}
      </div>
    </div>
  );
};

// Pure visual 3-dot typing indicator between chat beats (no tiny text).
export const TypingBubble: React.FC<{
  from?: "me" | "them";
  avatar?: "linux" | "ubuntu" | "bash";
  start: number;
  end?: number;
  dotColor?: string;
  speed?: number;
}> = ({
  from = "them",
  avatar = "ubuntu",
  start,
  end = Infinity,
  dotColor = PALETTE.emerald,
  speed = 0.22,
}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame >= end) return null;

  const enterP = interpolate(frame, [start, start + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const isMe = from === "me";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMe ? "row-reverse" : "row",
        alignItems: "center",
        gap: 14,
        opacity: enterP,
        transform: `translateY(${(1 - enterP) * 12}px) scale(${0.95 + enterP * 0.05})`,
      }}
    >
      <BrandAvatar kind={avatar} size={56} />
      <div
        style={{
          backgroundColor: isMe ? PALETTE.bubbleMe : PALETTE.bubbleThem,
          border: `1.5px solid ${PALETTE.borderLight}`,
          borderRadius: isMe ? "24px 24px 8px 24px" : "24px 24px 24px 8px",
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        {[0, 1, 2].map((idx) => {
          const wave = Math.sin(frame * speed - idx * 1.05);
          const dy = Math.min(0, wave * -8);
          const op = 0.4 + 0.6 * ((wave + 1) / 2);
          return (
            <div
              key={idx}
              style={{
                width: 15,
                height: 15,
                borderRadius: 99,
                backgroundColor: dotColor,
                opacity: op,
                transform: `translateY(${dy}px)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

// Crisp 2px-stroke icons matching text weight.
export const DoubleCheckIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={32} height={24} viewBox="0 0 28 20" fill="none">
    <path
      d="M2 10.5L7.5 16L17.5 4"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 10.5L15 16L25.5 4"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SingleCheckIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width={26} height={24} viewBox="0 0 22 20" fill="none">
    <path
      d="M3 10.5L8.5 16L19 4"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LockIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="11" width="16" height="10" rx="3" stroke={color} strokeWidth={2.2} />
    <path d="M8 11V7a4 4 0 1 1 8 0v4" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    <circle cx="12" cy="16" r="1.5" fill={color} />
  </svg>
);

export const ShieldIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L4 6.5V12c0 4.6 3.4 8.5 8 9.5 4.6-1 8-4.9 8-9.5V6.5L12 3z"
      stroke={color}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <path d="M9 12.2l2 2 4.2-4.4" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RefreshIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 42 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5"
      stroke={color}
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 3.5v5h-5"
      stroke={color}
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SendIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 12L20 4L14 20L11 13L4 12Z"
      stroke={color}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
  </svg>
);
