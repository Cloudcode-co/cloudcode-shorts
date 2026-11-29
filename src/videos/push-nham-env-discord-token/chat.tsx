// The whole video is one Discord group chat: "server anh em" narrates the
// accidental .env push in bubbles, the cat reactions answer as sticker
// messages, the commands arrive as pasted code blocks, and the bot takes over
// the thread at the music's drop.
import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
} from "remotion";
import { siDiscord, siGit, siGithub } from "simple-icons";
import {
  BRAND_SPACE,
  CONTENT_W,
  FPS,
  Meme,
  SAFE,
  display,
  mono,
  sans,
  type BrandIcon,
} from "../../kit";
import facts from "./facts.json";
import timeline from "./timeline.json";

export const SLUG = "push-nham-env-discord-token";
export const TOTAL = Math.round(timeline.total * FPS);

// Whichever scene the beat falls in, in global frames.
export const S1 = 0;
export const S2 = 270;
export const S3 = 510;
export const S4 = 780;
export const S5 = 1068;
export const DROP = 783;
export const MORNING = S5;
export const OFFLINE = 1294;

export const C = {
  bg: "#0B0C10",
  header: "#14151A",
  composer: "#17181D",
  raised: "#1E1F24",
  line: "#2A2C33",
  text: "#F2F3F5",
  dim: "#9AA0AA",
  faint: "#6B717C",
  me: "#5865F2",
  meText: "#FFFFFF",
  them: "#23252B",
  themText: "#ECEDEF",
  danger: "#DA373C",
  dangerBubble: "#3A1D20",
  dangerText: "#FFDCDD",
  dangerLine: "#803036",
  green: "#23A55A",
  amber: "#F0B232",
  gold: "#FEE75C",
  offline: "#80848E",
  discord: "#5865F2",
};

type MemeFact = { scene: string; file: string; width: number; height: number };
const memeOf = (scene: string) =>
  (facts.memes as MemeFact[]).find((m) => m.scene === scene) as MemeFact;

// ---------------------------------------------------------------- messages

export type Av = "git" | "github" | "cat" | "discord" | "bot";

export type Msg = {
  id: string;
  at: number;
  from: "me" | "them";
  av: Av;
  kind: "text" | "code" | "sticker";
  text?: string;
  code?: string;
  meme?: MemeFact;
  name?: string;
  tone?: "normal" | "danger" | "system";
  w?: number;
  typingFrom?: number;
  slam?: boolean;
  big?: boolean;
};

// Every headline is split word for word across the bubbles of its scene.
// s1: Thanh niên cày bot Discord custom / cho server anh em, test trên VPS mượt đét
// s2: Tiện tay gõ / [git add .] / rồi push thẳng repo lên GitHub public cho gọn / [git push]
// s3: Quên béng chưa thêm file / .env vào .gitignore, / token bot phơi giữa thanh thiên bạch nhật
// s4: 3 phút sau bot tự đổi tên thành Free Nitro / rồi spam link bẩn / tag everyone / khắp server
// s5: Sáng ra thấy server ban sạch bot, còn Discord / trảm luôn acc chính 5 năm tuổi
export const MESSAGES: Msg[] = [
  { id: "s1a", at: S1 + 36, from: "me", av: "git", kind: "text", text: "Thanh niên cày bot Discord custom" },
  { id: "s1b", at: S1 + 68, from: "me", av: "git", kind: "text", text: "cho server anh em, test trên VPS mượt đét" },
  {
    id: "s1cat",
    at: S1 + 180,
    from: "them",
    av: "cat",
    kind: "sticker",
    meme: memeOf("s1"),
    w: 440,
    typingFrom: S1 + 140,
  },

  { id: "s2a", at: S2 + 35, from: "me", av: "git", kind: "text", text: "Tiện tay gõ" },
  { id: "s2b", at: S2 + 69, from: "me", av: "git", kind: "code", code: "git add ." },
  {
    id: "s2c",
    at: S2 + 101,
    from: "me",
    av: "git",
    kind: "text",
    text: "rồi push thẳng repo lên GitHub public cho gọn",
  },
  { id: "s2d", at: S2 + 133, from: "me", av: "git", kind: "code", code: "git push" },
  {
    id: "s2cat",
    at: S2 + 198,
    from: "them",
    av: "github",
    kind: "sticker",
    meme: memeOf("s2"),
    w: 340,
    typingFrom: S2 + 166,
  },

  { id: "s3a", at: S3 + 21, from: "me", av: "git", kind: "text", text: "Quên béng chưa thêm file" },
  { id: "s3b", at: S3 + 51, from: "me", av: "git", kind: "text", text: ".env vào .gitignore," },
  {
    id: "s3c",
    at: S3 + 83,
    from: "me",
    av: "git",
    kind: "text",
    text: "token bot phơi giữa thanh thiên bạch nhật",
  },
  {
    id: "s3cat",
    at: S3 + 150,
    from: "them",
    av: "cat",
    kind: "sticker",
    meme: memeOf("s3"),
    w: 440,
    typingFrom: S3 + 117,
  },

  {
    id: "s4a",
    at: S4 + 3,
    from: "me",
    av: "git",
    kind: "text",
    text: "3 phút sau bot tự đổi tên thành Free Nitro",
    slam: true,
  },
  {
    id: "s4b",
    at: S4 + 67,
    from: "them",
    av: "bot",
    kind: "text",
    text: "rồi spam link bẩn",
    name: "Free Nitro",
    tone: "danger",
    typingFrom: S4 + 34,
  },
  { id: "s4c", at: S4 + 83, from: "them", av: "bot", kind: "text", text: "tag everyone", tone: "danger" },
  { id: "s4d", at: S4 + 99, from: "them", av: "bot", kind: "text", text: "khắp server", tone: "danger" },
  {
    id: "s4cat",
    at: S4 + 166,
    from: "them",
    av: "cat",
    kind: "sticker",
    meme: memeOf("s4"),
    w: 360,
    typingFrom: S4 + 133,
  },
  {
    id: "s4cat2",
    at: S4 + 230,
    from: "them",
    av: "cat",
    kind: "sticker",
    meme: memeOf("s3"),
    w: 300,
    typingFrom: S4 + 198,
  },

  {
    id: "s5a",
    at: S5 + 32,
    from: "me",
    av: "git",
    kind: "text",
    text: "Sáng ra thấy server ban sạch bot, còn Discord",
  },
  {
    id: "s5b",
    at: S5 + 72,
    from: "them",
    av: "discord",
    kind: "text",
    text: "trảm luôn acc chính 5 năm tuổi",
    name: "Discord",
    tone: "system",
    typingFrom: S5 + 40,
    big: true,
  },
  {
    id: "s5cat",
    at: S5 + 163,
    from: "them",
    av: "cat",
    kind: "sticker",
    meme: memeOf("s5"),
    w: 380,
    typingFrom: S5 + 133,
  },
];

export const REACTIONS = [
  { after: "s3c", at: S3 + 190, meme: memeOf("s4"), w: 104 },
  { after: "s5b", at: S5 + 102, meme: memeOf("s4"), w: 116 },
];

export const TYPING = MESSAGES.filter((m) => m.typingFrom !== undefined).map((m) => ({
  from: m.typingFrom as number,
  to: m.at,
  av: m.av,
}));

export const typingAt = (f: number) => TYPING.find((t) => f >= t.from && f < t.to);

// ---------------------------------------------------------------- look

const EASE = Easing.bezier(0.23, 1, 0.32, 1);
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const inOut = (f: number, from: number, to: number) =>
  interpolate(f, [from, to], [0, 1], { ...CLAMP, easing: EASE });

const AvatarBase: React.FC<{ size: number; bg: string; children: ReactNode; ring?: string }> = ({
  size,
  bg,
  children,
  ring,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: bg,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      boxShadow: `inset 0 0 0 2px ${ring ?? "rgba(255,255,255,0.10)"}`,
    }}
  >
    {children}
  </div>
);

const LogoMark: React.FC<{ icon: BrandIcon; color: string; size: number }> = ({
  icon,
  color,
  size,
}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
    <path d={icon.path} fill={color} />
  </svg>
);

export const AvatarImage: React.FC<{ kind: Av; size: number }> = ({ kind, size }) => {
  if (kind === "git") {
    return (
      <AvatarBase size={size} bg="#2A1E1A">
        <LogoMark icon={siGit} color="#F05032" size={size * 0.6} />
      </AvatarBase>
    );
  }
  if (kind === "github") {
    return (
      <AvatarBase size={size} bg="#F0F3F6" ring="rgba(255,255,255,0.25)">
        <LogoMark icon={siGithub} color="#181717" size={size * 0.62} />
      </AvatarBase>
    );
  }
  if (kind === "discord") {
    return (
      <AvatarBase size={size} bg="#5865F2">
        <LogoMark icon={siDiscord} color="#FFFFFF" size={size * 0.58} />
      </AvatarBase>
    );
  }
  if (kind === "bot") {
    return (
      <AvatarBase size={size} bg="#DA373C" ring="rgba(255,180,182,0.34)">
        <LogoMark icon={siDiscord} color="#FFFFFF" size={size * 0.58} />
      </AvatarBase>
    );
  }
  return (
    <AvatarBase size={size} bg="#F2B45C">
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
        <g fill="#2A2119">
          <ellipse cx="32" cy="41" rx="12" ry="9.5" />
          <circle cx="17" cy="30" r="4.8" />
          <circle cx="25.5" cy="22" r="5" />
          <circle cx="38.5" cy="22" r="5" />
          <circle cx="47" cy="30" r="4.8" />
        </g>
      </svg>
    </AvatarBase>
  );
};

const GroupAvatar: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      background: "#5865F2",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.14)",
    }}
  >
    <LogoMark icon={siDiscord} color="#FFFFFF" size={size * 0.56} />
  </div>
);

// ---------------------------------------------------------------- text

const TOKENS = /(\.gitignore|\.env|Free Nitro|GitHub|Discord|VPS)/g;

const tokenStyle = (part: string): CSSProperties => {
  if (part === ".env") return { fontFamily: mono, fontSize: "0.92em", color: "#FFB3B3" };
  if (part === ".gitignore") return { fontFamily: mono, fontSize: "0.92em", color: "#F7CE7E" };
  if (part === "VPS") return { fontFamily: mono, fontSize: "0.92em", color: "#8FE3AE" };
  if (part === "Free Nitro") return { fontWeight: 700, color: "#FFD48A" };
  if (part === "GitHub") return { fontWeight: 700, color: "#FFFFFF" };
  if (part === "Discord") return { fontWeight: 700, color: "#C7CEFF" };
  return {};
};

const RichText: React.FC<{ text: string; big?: boolean }> = ({ text, big }) => {
  if (big) {
    const at = text.indexOf("5");
    if (at >= 0) {
      return (
        <>
          {text.slice(0, at)}
          <span
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: "1.75em",
              lineHeight: 0.9,
              color: C.gold,
              margin: "0 2px",
            }}
          >
            5
          </span>
          {text.slice(at + 1)}
        </>
      );
    }
  }
  return (
    <>
      {text.split(TOKENS).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} style={tokenStyle(part)}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};

const Bubble: React.FC<{
  m: Msg;
  f: number;
  bubbleP: number;
  children: ReactNode;
  reaction?: (typeof REACTIONS)[number];
}> = ({ m, f, bubbleP, children, reaction }) => {
  const me = m.from === "me";
  const danger = m.tone === "danger";
  const system = m.tone === "system";
  const rp = reaction
    ? spring({
        frame: Math.max(0, f - reaction.at),
        fps: 60,
        config: { damping: 13, stiffness: 210, mass: 0.9 },
        durationInFrames: 18,
      })
    : 0;
  const showReaction = reaction && f >= reaction.at;
  const scale = m.slam
    ? 1 + 0.14 * (1 - spring({ frame: Math.max(0, f - m.at), fps: 60, config: { damping: 13, stiffness: 220 }, durationInFrames: 18 }))
    : 0.955 + 0.045 * bubbleP;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        maxWidth: me ? 610 : 620,
        scale,
        transformOrigin: me ? "100% 100%" : "0% 100%",
      }}
    >
      <div
        style={{
          background: me ? (m.slam ? C.danger : C.me) : danger ? C.dangerBubble : system ? "#2B2D34" : C.them,
          color: me ? C.meText : danger ? C.dangerText : C.themText,
          border: danger
            ? `2px solid ${C.dangerLine}`
            : system
              ? `2px solid rgba(88,101,242,0.38)`
              : "2px solid transparent",
          borderRadius: 26,
          borderBottomRightRadius: me ? 7 : 26,
          borderBottomLeftRadius: me ? 26 : 7,
          padding: m.big ? "20px 30px" : "16px 26px",
          boxSizing: "border-box",
          fontFamily: sans,
          fontWeight: 500,
          fontSize: m.big ? 54 : 44,
          lineHeight: 1.32,
          textWrap: "pretty",
          overflowWrap: "break-word",
        }}
      >
        {children}
      </div>
      {showReaction && reaction && (
        <div
          style={{
            position: "absolute",
            right: -22,
            bottom: -34,
            width: reaction.w,
            scale: 0.78 + 0.22 * rp,
            transformOrigin: "20% 20%",
          }}
        >
          <MemeSticker meme={reaction.meme} width={reaction.w} />
        </div>
      )}
    </div>
  );
};

// The kit Meme keeps the GIF's own aspect ratio (`aspectRatio` box + `fit="contain"`).
// `flexShrink: 0` stops any flex parent from narrowing the sticker and warping it.
const MemeSticker: React.FC<{ meme: MemeFact; width: number }> = ({ meme, width }) => (
  <Meme
    slug={SLUG}
    file={meme.file}
    width={meme.width}
    height={meme.height}
    style={{ position: "relative", width, flexShrink: 0 }}
  />
);

const CodeCard: React.FC<{ code: string; p: number }> = ({ code, p }) => (
  <div
    style={{
      position: "relative",
      width: 480,
      background: "#131418",
      border: "2px solid #2C2E35",
      borderRadius: 20,
      padding: "18px 24px 20px",
      boxSizing: "border-box",
      scale: 0.97 + 0.03 * p,
      transformOrigin: "100% 100%",
    }}
  >
    <div style={{ position: "absolute", top: 16, right: 18, opacity: 0.5 }}>
      <svg width={30} height={30} viewBox="0 0 24 24" aria-hidden>
        <rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="#B8BDC7" strokeWidth="2" />
        <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" fill="none" stroke="#B8BDC7" strokeWidth="2" />
      </svg>
    </div>
    <div
      style={{
        fontFamily: mono,
        fontWeight: 500,
        fontSize: 38,
        lineHeight: 1.25,
        color: "#ECEFF3",
        whiteSpace: "pre",
      }}
    >
      <span style={{ color: "#5FE08A" }}>git</span>
      {code.slice(3)}
    </div>
  </div>
);

const Dots: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ display: "flex", gap: 11, padding: "22px 26px" }}>
    {[0, 1, 2].map((i) => {
      const s = Math.max(0, Math.sin((f - i * 4.5) / 3.6));
      return (
        <div
          key={i}
          style={{
            width: 16,
            height: 16,
            borderRadius: 8,
            background: "#B8BDC7",
            opacity: 0.3 + 0.7 * s,
            translate: `0 ${-5 * s}px`,
          }}
        />
      );
    })}
  </div>
);

// ---------------------------------------------------------------- rows

const GROW = 10;

const Row: React.FC<{ m: Msg; f: number; grouped: boolean; reaction?: (typeof REACTIONS)[number] }> = ({
  m,
  f,
  grouped,
  reaction,
}) => {
  const me = m.from === "me";
  const p = interpolate(f, [m.at, m.at + GROW], [0, 1], { ...CLAMP, easing: EASE });
  if (f < m.at) return null;

  const showAvatar = !grouped || m.kind === "sticker";
  const avatarSize = 62;
  const gap = 14;
  const showName = !me && m.name && showAvatar;
  const reactionPad = reaction && f >= reaction.at ? 42 : 0;
  const stickerP = spring({
    frame: Math.max(0, f - m.at),
    fps: 60,
    config: { damping: 12, stiffness: 190, mass: 0.9 },
    durationInFrames: 22,
  });

  const body =
    m.kind === "sticker" && m.meme ? (
      <div
        style={{
          paddingBottom: 14,
          flexShrink: 0,
          scale: 0.86 + 0.14 * stickerP,
          transformOrigin: "0% 100%",
        }}
      >
        <MemeSticker meme={m.meme} width={m.w ?? 340} />
      </div>
    ) : m.kind === "code" ? (
      <div style={{ paddingBottom: 14 }}>
        <CodeCard code={m.code ?? ""} p={p} />
      </div>
    ) : (
      <div style={{ paddingBottom: 14 + reactionPad }}>
        <Bubble m={m} f={f} bubbleP={p} reaction={reaction}>
          <RichText text={m.text ?? ""} big={m.big} />
        </Bubble>
      </div>
    );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: me ? "flex-end" : "flex-start",
        alignItems: "flex-start",
        gap,
        flexShrink: 0,
        translate: `0 ${(1 - p) * 12}px`,
      }}
    >
      {!me &&
        (showAvatar ? <AvatarImage kind={m.av} size={avatarSize} /> : <div style={{ width: avatarSize, flexShrink: 0 }} />)}
      <div
        style={{
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: me ? "flex-end" : "flex-start",
        }}
      >
        {showName && (
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.1,
              marginBottom: 6,
              marginLeft: 4,
              color: m.tone === "danger" ? "#FF9EA1" : "#C7CEFF",
            }}
          >
            {m.name}
          </div>
        )}
        {body}
      </div>
      {me &&
        (showAvatar ? <AvatarImage kind={m.av} size={avatarSize} /> : <div style={{ width: avatarSize, flexShrink: 0 }} />)}
    </div>
  );
};

const TypingRow: React.FC<{ f: number; av: Av }> = ({ f, av }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      gap: 14,
      paddingBottom: 14,
      flexShrink: 0,
    }}
  >
    <AvatarImage kind={av} size={62} />
    <div
      style={{
        background: C.them,
        borderRadius: 26,
        borderBottomLeftRadius: 7,
        border: "2px solid transparent",
      }}
    >
      <Dots f={f} />
    </div>
  </div>
);

// ---------------------------------------------------------------- header

const statusFor = (f: number) => {
  const typing = typingAt(f);
  if (f >= OFFLINE) return { text: "ngoại tuyến", color: C.offline };
  if (typing) return { text: "có người đang gõ…", color: C.amber };
  if (f >= DROP && f < MORNING) return { text: "hỗn loạn", color: C.danger };
  if (f >= MORNING) return { text: "đang hoạt động", color: C.dim };
  return { text: "đang hoạt động", color: C.green };
};

const Header: React.FC<{ f: number; top: number }> = ({ f, top }) => {
  const status = statusFor(f);
  const open = 0.85 + 0.15 * inOut(f, 0, 12);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top,
          height: 128,
          background: C.header,
          borderBottom: `2px solid ${C.line}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: SAFE.right,
          top,
          height: 128,
          display: "flex",
          alignItems: "center",
          gap: 16,
          opacity: open,
        }}
      >
        <svg width={36} height={36} viewBox="0 0 24 24" aria-hidden style={{ flexShrink: 0 }}>
          <path d="M15 4 7 12l8 8" fill="none" stroke="#B8BDC7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <GroupAvatar size={78} />
          <div
            style={{
              position: "absolute",
              right: -3,
              bottom: -3,
              width: 24,
              height: 24,
              borderRadius: 12,
              background: status.color,
              border: `4px solid ${C.header}`,
              boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 44,
              lineHeight: 1.06,
              color: C.text,
              whiteSpace: "nowrap",
            }}
          >
            server anh em
          </div>
          <div
            style={{
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 34,
              lineHeight: 1.15,
              marginTop: 6,
              color: status.color,
              whiteSpace: "nowrap",
            }}
          >
            {status.text}
          </div>
        </div>
        <svg width={38} height={38} viewBox="0 0 24 24" aria-hidden style={{ flexShrink: 0 }}>
          <circle cx="5" cy="12" r="2.1" fill="#B8BDC7" />
          <circle cx="12" cy="12" r="2.1" fill="#B8BDC7" />
          <circle cx="19" cy="12" r="2.1" fill="#B8BDC7" />
        </svg>
      </div>
    </>
  );
};

// The start-of-thread screen fills the top of the empty chat for the first
// scene, then clears when the push lands.
const StartCard: React.FC<{ f: number; top: number }> = ({ f, top }) => {
  const p = 1 - inOut(f, S2 - 24, S2 - 2);
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        right: SAFE.right,
        top,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: p,
        translate: `0 ${(1 - p) * -10}px`,
      }}
    >
      <GroupAvatar size={88} />
      <div
        style={{
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 46,
          lineHeight: 1.1,
          color: C.text,
          marginTop: 16,
        }}
      >
        server anh em
      </div>
      <div
        style={{
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 34,
          color: C.faint,
          marginTop: 4,
        }}
      >
        Hôm nay
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- composer

const Composer: React.FC<{ f: number }> = ({ f }) => {
  const quiet = f >= OFFLINE;
  const send = quiet ? C.line : C.me;
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: CONTENT_W,
        bottom: SAFE.bottom,
        height: 96,
        borderRadius: 30,
        background: C.composer,
        border: `2px solid ${C.line}`,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "0 12px 0 14px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          background: C.raised,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width={30} height={30} viewBox="0 0 24 24" aria-hidden>
          <path d="M12 5v14M5 12h14" fill="none" stroke="#B8BDC7" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
      <div
        style={{
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 38,
          color: C.faint,
          flex: 1,
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        Nhắn server anh em
      </div>
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 34,
          background: send,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width={34} height={34} viewBox="0 0 24 24" aria-hidden>
          <path d="M4 11.6 20.5 4l-6.3 16-3.1-6.6L4 11.6Z" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the stage

// Stickers are tall, animate in place, and must never be seen cut in half.
// As the thread scrolls them up, a partially clipped sticker would show up as
// a severed slice floating under the header. Measure each sticker row on every
// frame and fade the whole row out before its bottom reaches the header band.
const STICKER_FADE_OUT = 205;
const STICKER_FADE_IN = 300;

export const ChatStage: React.FC = () => {
  const f = useCurrentFrame();
  const threadRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headerTop = SAFE.top + interpolate(f, [S2, S2 + 14], [BRAND_SPACE, 0], CLAMP);
  const headerBottom = headerTop + 128;
  const threadTop = headerBottom;
  const threadBottom = 1920 - SAFE.bottom - 118;

  useLayoutEffect(() => {
    const viewport = threadRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;
    // Measure from the thread's bottom edge, not its top: the content is
    // anchored to that edge, so the numbers stay correct even while Remotion
    // mounts the composition in a zero-height container (the viewport's top
    // rect is not reliable at that point).
    const contentBottom = content.getBoundingClientRect().bottom;
    const threadHeight = threadBottom - threadTop;
    viewport.querySelectorAll<HTMLElement>("[data-sticker-row]").forEach((row) => {
      const aboveBottom = contentBottom - row.getBoundingClientRect().bottom;
      const bottom = threadHeight - aboveBottom;
      const opacity = Math.max(
        0,
        Math.min(1, (bottom - STICKER_FADE_OUT) / (STICKER_FADE_IN - STICKER_FADE_OUT)),
      );
      row.style.opacity = String(opacity);
    });
  });

  // Scene change flashes, the power-down before the drop, the drop itself.
  const flash =
    (f >= S2 && f < S2 + 8 ? 0.2 * (1 - (f - S2) / 8) : 0) +
    (f >= S3 && f < S3 + 7 ? 0.24 * (1 - (f - S3) / 7) : 0) +
    (f >= MORNING && f < MORNING + 16 ? 0.2 * (1 - (f - MORNING) / 16) : 0);
  const predrop = f >= 752 && f < DROP ? interpolate(f, [752, 762, 774, DROP], [0, 0.18, 0.62, 0.94], CLAMP) : 0;
  const dropFlash = f >= DROP && f < DROP + 10 ? 0.5 * (1 - (f - DROP) / 10) : 0;
  const shakeAmp = f >= DROP && f < DROP + 26 ? 9 * (1 - (f - DROP) / 26) : 0;
  const glitchAmp = f >= 978 && f < 992 ? 5 * (1 - (f - 978) / 14) : 0;
  const shake = Math.sin((f - DROP) * 1.9) * shakeAmp + Math.sin((f - 978) * 2.4) * glitchAmp;
  const punch = f >= DROP && f < DROP + 14 ? 1 + 0.03 * (1 - (f - DROP) / 14) : 1;
  const morningPush = f >= S5 + 163 ? 1 + 0.014 * Math.min(1, (f - (S5 + 163)) / 180) : 1;
  const dimEnd = f >= 1366 ? interpolate(f, [1366, 1414], [0, 0.14], CLAMP) : 0;

  const bg = interpolateColors(
    f,
    [S2, S2 + 10, S3, S3 + 10, DROP, DROP + 8, MORNING, MORNING + 18],
    ["#0B0C12", "#0C0C10", "#0C0C10", "#100B0E", "#100B0E", "#140A0C", "#140A0C", "#0A0E13"],
  );

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>

      <AbsoluteFill
        style={{
          translate: `${shake}px 0`,
          scale: punch * morningPush,
          transformOrigin: "50% 60%",
        }}
      >
        {/* thread */}
        <div
          ref={threadRef}
          style={{
            position: "absolute",
            left: SAFE.left,
            top: threadTop,
            // Explicit size (instead of left/right/top/bottom) so the rows
            // wrap identically even while Remotion mounts the composition in
            // a zero-size container and measures the stickers.
            width: CONTENT_W,
            height: threadBottom - threadTop,
            overflow: "hidden",
          }}
        >
          <div ref={contentRef} style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
            {MESSAGES.map((m, i) => {
              let prev: Msg | undefined;
              for (let j = i - 1; j >= 0; j--) {
                if (f >= MESSAGES[j].at) {
                  prev = MESSAGES[j];
                  break;
                }
              }
              const grouped =
                !!prev &&
                prev.from === m.from &&
                prev.av === m.av &&
                m.kind !== "sticker" &&
                prev.kind !== "sticker";
              const reaction = REACTIONS.find((r) => r.after === m.id);
              const showTyping =
                m.typingFrom !== undefined && f >= m.typingFrom && f < m.at;

              return (
                <div key={m.id} data-sticker-row={m.kind === "sticker" ? "" : undefined}>
                  {showTyping && <TypingRow f={f} av={m.av} />}
                  {f >= m.at && <Row m={m} f={f} grouped={grouped} reaction={reaction} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* messages fade as they slide under the header */}
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            right: SAFE.right,
            top: threadTop,
            height: 132,
            background: `linear-gradient(to bottom, ${bg} 0%, ${bg} 46%, rgba(0,0,0,0) 100%)`,
            pointerEvents: "none",
          }}
        />

        <StartCard f={f} top={threadTop + 26} />

        <Header f={f} top={headerTop} />
        <Composer f={f} />
      </AbsoluteFill>

      {/* colour flashes and the blackout just before the drop */}
      <AbsoluteFill style={{ backgroundColor: "#F4F6FF", opacity: flash, pointerEvents: "none" }} />
      <AbsoluteFill style={{ backgroundColor: "#DA373C", opacity: dropFlash, pointerEvents: "none" }} />
      <AbsoluteFill style={{ backgroundColor: "#000000", opacity: predrop + dimEnd, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
