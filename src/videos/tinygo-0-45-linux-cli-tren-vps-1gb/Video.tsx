// News-desk bulletin for TinyGo 0.45 on a Linux VPS.
// Navy / white / one red accent, Bricolage Grotesque display, quick wipes
// between chapters, a breaking-news ticker at the bottom and a big 1/3
// chapter counter. Every scene sits on its own full-frame picture, darkened
// and slowly zooming.
import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Loop,
  OffthreadVideo,
  Sequence,
  Series,
  useCurrentFrame,
} from "remotion";
import {
  beatmap,
  BRAND_SPACE,
  Brand,
  CONTENT_W,
  display,
  easeOut,
  FPS,
  hit,
  Music,
  SAFE,
  sans,
  Sfx,
  TikTokGuide,
  type VideoDef,
  type VideoProps,
  videoAsset,
  Voice,
} from "../../kit";
import { siDocker } from "simple-icons";
import beats from "./beatmap.json";
import durations from "./durations.json";
import facts from "./facts.json";
import script from "./script.json";
import timeline from "./timeline.json";
import { Terminal, TYPE_DELAY, typingFrames } from "./Terminal";

const SLUG = script.slug;
const NAVY = "#0A1A3C";
const DEEP = "#06112B";
const RED = "#E4262C";
const WHITE = "#FFFFFF";
const PALE = "#D7E1F7";
const MAP = beatmap(beats);

type Repo = { repo: string; name: string; stars: number; avatar: string };
const REPOS = facts.repos as Repo[];
const repoOf = (id: string) => REPOS.find((r) => r.repo === id) as Repo;
const TINYGO = "tinygo-org/tinygo";
const GO = "golang/go";
const WASMTIME = "bytecodealliance/wasmtime";

// Chapters: the counter counts them, 1/3 to 3/3.
const CHAPTERS = [
  "Vì sao không có .deb?",
  "Cài và build trên VPS",
  "Cái giá và kết luận",
];
const CHAPTER_OF = [0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2];

type Media = {
  kind: "img" | "vid";
  file: string;
  pos?: string;
  loopFrames?: number;
};
const MEDIA: Media[] = [
  { kind: "img", file: "images/terminal-command-line-code-screen-pixabay-4259595.jpg" },
  { kind: "img", file: "images/abstract-network-technology-blue-pixabay-2749586.jpg" },
  { kind: "img", file: "images/microprocessor-chip-macro-pixabay-933192.jpg", pos: "50% 45%" },
  { kind: "vid", file: "footage/developer-coding-at-desk-night-pixabay-136268.mp4", loopFrames: 300 },
  { kind: "vid", file: "footage/hands-typing-laptop-keyboard-close-up-pixabay-10822.mp4" },
  { kind: "vid", file: "footage/linux-server-terminal-code-pixabay-171.mp4" },
  { kind: "vid", file: "footage/raspberry-pi-circuit-board-close-up-pixabay-5074.mp4", loopFrames: 480 },
  { kind: "img", file: "images/computer-memory-ram-hardware-pixabay-1839080.jpg" },
  { kind: "vid", file: "footage/person-staring-at-screen-frustrated-pixabay-61706.mp4" },
  { kind: "img", file: "images/abstract-network-technology-blue-pixabay-2749586.jpg", pos: "50% 70%" },
  { kind: "img", file: "images/developer-working-laptop-night-pixabay-2583442.jpg" },
];

const ids = script.scenes.map((s) => s.id);
const starts = ids.map(
  (id) => Math.round((timeline.scenes as Record<string, { start: number }>)[id].start * FPS),
);
const TOTAL = Math.round(timeline.total * FPS);
const lens = starts.map((s, i) => (i + 1 < starts.length ? starts[i + 1] : TOTAL) - s);

const WIPE = 13;
const CARD_LEN = 46; // chapter title card on screen
const CARD_WIPE = 14;
const BAR_H = 88;
const BAR_TOP = 1920 - SAFE.bottom - BAR_H;

const inOut = Easing.bezier(0.76, 0, 0.24, 1);

// Entrance progress 0..1 starting at `delay` frames.
const useP = (delay: number, dur = 16) => {
  const f = useCurrentFrame();
  return interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
};

// A scale kick on a frame: 1 → 1.18 → 1.
const slam = (f: number, at: number, amount = 0.16) => {
  if (f < at) return 1;
  const d = f - at;
  if (d > 14) return 1;
  return 1 + amount * (1 - d / 14);
};

const Rise: React.FC<{ delay: number; children: ReactNode; style?: CSSProperties }> = ({
  delay,
  children,
  style,
}) => {
  const p = useP(delay);
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 26}px)`, ...style }}>{children}</div>
  );
};

const Backdrop: React.FC<{ media: Media; len: number }> = ({ media, len }) => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / Math.max(1, len));
  const scale = 1.05 + t * 0.11;
  const style: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: media.pos ?? "50% 50%",
  };
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        {media.kind === "vid" ? (
          <Loop durationInFrames={media.loopFrames ?? 600}>
            <OffthreadVideo src={videoAsset(SLUG, media.file)} muted style={style} />
          </Loop>
        ) : (
          <Img src={videoAsset(SLUG, media.file)} style={style} />
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "rgba(6, 17, 43, 0.62)" }} />
    </AbsoluteFill>
  );
};

const Star: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 2l3 7 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.8l1.8-7.3L1.5 9.6 9 9z" fill={RED} />
  </svg>
);

// A project on a card: its real logo, its name and its real star count.
const RepoCard: React.FC<{
  id: string;
  delay: number;
  logo?: number;
  nameSize?: number;
  style?: CSSProperties;
}> = ({ id, delay, logo = 120, nameSize = 50, style }) => {
  const r = repoOf(id);
  const p = useP(delay, 18);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        background: WHITE,
        color: NAVY,
        padding: "18px 24px",
        borderLeft: `12px solid ${RED}`,
        boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
        opacity: p,
        transform: `translateX(${(1 - p) * -70}px)`,
        ...style,
      }}
    >
      <Img
        src={videoAsset(SLUG, r.avatar)}
        style={{ width: logo, height: logo, borderRadius: 16, background: WHITE }}
      />
      <div style={{ fontFamily: sans, minWidth: 0 }}>
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: nameSize,
            lineHeight: 1.05,
            color: NAVY,
          }}
        >
          {r.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 6,
            fontSize: 34,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          <Star size={32} />
          <span style={{ fontVariantNumeric: "tabular-nums", color: NAVY }}>
            {r.stars.toLocaleString("en-US")}
          </span>
          <span style={{ fontWeight: 500 }}>sao GitHub</span>
        </div>
      </div>
    </div>
  );
};

// Lower-third bars for the facts the voice is saying.
const Lower: React.FC<{ lines: string[]; delay: number; size?: number }> = ({
  lines,
  delay,
  size = 42,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
    {lines.map((l, k) => (
      <LowerLine key={l} text={l} delay={delay + k * 24} red={k % 2 === 1} size={size} />
    ))}
  </div>
);
const LowerLine: React.FC<{ text: string; delay: number; red: boolean; size: number }> = ({
  text,
  delay,
  red,
  size,
}) => {
  const p = useP(delay, 18);
  return (
    <div
      style={{
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        background: red ? RED : WHITE,
        color: red ? WHITE : NAVY,
        fontFamily: sans,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.18,
        textWrap: "balance",
        padding: "14px 26px",
        maxWidth: CONTENT_W,
        boxSizing: "border-box",
      }}
    >
      {text}
    </div>
  );
};

const Headline: React.FC<{
  text: string;
  size?: number;
  delay?: number;
  color?: string;
  slamAt?: number;
}> = ({ text, size = 92, delay = 8, color = WHITE, slamAt }) => {
  const f = useCurrentFrame();
  const s = slamAt === undefined ? 1 : slam(f, slamAt, 0.14);
  return (
    <Rise delay={delay}>
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.02,
          color,
          textWrap: "balance",
          letterSpacing: -2,
          transform: `scale(${s})`,
          transformOrigin: "0 60%",
        }}
      >
        {text}
      </div>
    </Rise>
  );
};

const Underline: React.FC<{ delay: number; width: number }> = ({ delay, width }) => {
  const p = useP(delay, 20);
  return <div style={{ height: 10, width: width * p, background: RED, marginTop: 14 }} />;
};

// Big chapter counter, 1/3 to 3/3.
const Counter: React.FC<{ ch: number; start: number }> = ({ ch, start }) => {
  const f = useCurrentFrame();
  const pump = 1 + 0.05 * hit(MAP.beats, start + f, 9);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
      <div
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: 132,
          lineHeight: 0.86,
          color: WHITE,
          transform: `scale(${pump})`,
          transformOrigin: "0 100%",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {ch + 1}
        <span style={{ color: RED }}>/</span>
        {CHAPTERS.length}
      </div>
      <div
        style={{
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 36,
          color: WHITE,
          lineHeight: 1.15,
          paddingBottom: 8,
          maxWidth: 380,
          textWrap: "balance",
        }}
      >
        {CHAPTERS[ch]}
      </div>
    </div>
  );
};

// Breaking-news bar with a scrolling ticker, above TikTok's caption zone.
const Bar: React.FC<{ ticker: string; start: number }> = ({ ticker, start }) => {
  const f = useCurrentFrame();
  const p = useP(4, 16);
  const text = Array.from({ length: 6 }, () => ticker).join("      •      ");
  const pulse = hit(MAP.beats, start + f, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: BAR_TOP,
        height: BAR_H,
        background: NAVY,
        borderTop: `6px solid ${RED}`,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 34,
        color: WHITE,
        transform: `translateY(${(1 - p) * 110}px)`,
      }}
    >
      <div
        style={{
          flex: "none",
          padding: `0 22px 0 ${SAFE.left}px`,
          color: RED,
          fontWeight: 800,
          fontFamily: display,
          fontSize: 38,
          zIndex: 2,
          background: NAVY,
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            width: 16,
            height: 16,
            borderRadius: 8,
            background: RED,
            opacity: 0.45 + 0.55 * pulse,
          }}
        />
        TIN NÓNG
      </div>
      <div style={{ whiteSpace: "nowrap", transform: `translateX(${-f * 3.4}px)`, paddingLeft: 24 }}>
        {text}
      </div>
    </div>
  );
};

// A wipe that reveals the shot: a navy panel with a red edge sweeps right.
const WipeIn: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + dur) return null;
  const p = interpolate(f, [at, at + dur], [0, 1], { easing: inOut });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: NAVY, clipPath: `inset(0 0 0 ${p * 100}%)` }} />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${p * 100}%`,
          width: 24,
          background: RED,
          transform: "translateX(-100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Chapter title card: a big chapter number, its name, then it wipes away.
const ChapterCard: React.FC<{ ch: number }> = ({ ch }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [CARD_LEN, CARD_LEN + CARD_WIPE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: inOut,
  });
  if (p >= 1) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: "rgba(10, 26, 60, 0.94)",
          clipPath: `inset(0 0 0 ${p * 100}%)`,
          padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          justifyContent: "center",
        }}
      >
        <Rise delay={2}>
          <div
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: 300,
              lineHeight: 0.9,
              color: WHITE,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {ch + 1}
            <span style={{ color: RED }}>/</span>
            {CHAPTERS.length}
          </div>
        </Rise>
        <Headline text={CHAPTERS[ch]} size={104} delay={8} />
        <Underline delay={16} width={380} />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${p * 100}%`,
          width: 24,
          background: RED,
          transform: "translateX(-100%)",
        }}
      />
    </AbsoluteFill>
  );
};

type Ctx = { sc: (typeof script.scenes)[number]; len: number; dur: number; start: number };

// The frame at which the voice reaches `frac` of its line.
const at = (c: Ctx, frac: number) => Math.round(c.dur * FPS * frac);

const Big: React.FC<{
  value: string;
  size: number;
  delay: number;
  color?: string;
  slamAt?: number;
}> = ({ value, size, delay, color = WHITE, slamAt }) => {
  const f = useCurrentFrame();
  const p = useP(delay, 14);
  const s = slamAt === undefined ? 1 : slam(f, slamAt, 0.22);
  return (
    <div
      style={{
        fontFamily: display,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 0.94,
        color,
        letterSpacing: -3,
        opacity: p,
        transform: `scale(${s}) translateY(${(1 - p) * 34}px)`,
        transformOrigin: "0 60%",
        fontVariantNumeric: "tabular-nums",
        textWrap: "balance",
      }}
    >
      {value}
    </div>
  );
};

const Cap: React.FC<{ text: string; delay: number; size?: number; color?: string }> = ({
  text,
  delay,
  size = 50,
  color = WHITE,
}) => (
  <Rise delay={delay}>
    <div
      style={{
        fontFamily: sans,
        fontWeight: 700,
        fontSize: size,
        color,
        lineHeight: 1.16,
        textWrap: "balance",
      }}
    >
      {text}
    </div>
  </Rise>
);

const Body: React.FC<{ i: number; c: Ctx }> = ({ i, c }) => {
  const { sc } = c;
  const lower = (frac: number, lines?: string[]) => (
    <Lower lines={lines ?? sc.lines} delay={at(c, frac)} />
  );
  switch (i) {
    case 0:
      return (
        <>
          <Headline text={sc.headline} size={96} delay={16} />
          <Underline delay={30} width={300} />
          <div style={{ height: 26 }} />
          <RepoCard id={TINYGO} delay={46} logo={190} nameSize={72} />
          <Cap text="Go compiler cho chỗ nhỏ" delay={78} size={44} color={PALE} />
          <div style={{ height: 20 }} />
          {lower(0.72, [sc.lines[2]])}
        </>
      );
    case 1:
      return (
        <>
          <Headline text={sc.headline} size={94} delay={14} />
          <div style={{ height: 22 }} />
          <div style={{ display: "flex", gap: 18 }}>
            <RepoCard id={TINYGO} delay={24} logo={110} nameSize={44} style={{ flex: 1 }} />
            <RepoCard id={GO} delay={24} logo={110} nameSize={44} style={{ flex: 1 }} />
          </div>
          <div style={{ height: 24 }} />
          <Cap text="Compiler thứ hai, cùng thư viện Go" delay={44} size={48} color={PALE} />
          <div style={{ height: 20 }} />
          {lower(0.7, [sc.lines[1]])}
        </>
      );
    case 2:
      return (
        <>
          <Headline text={sc.headline} size={88} delay={CARD_LEN + CARD_WIPE + 8} />
          <div style={{ height: 26 }} />
          <Rise delay={CARD_LEN + CARD_WIPE + 22}>
            <div
              style={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: 86,
                lineHeight: 1.04,
                color: WHITE,
                textWrap: "balance",
              }}
            >
              Thư viện của Go
            </div>
          </Rise>
          <Rise delay={CARD_LEN + CARD_WIPE + 40}>
            <div
              style={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: 86,
                lineHeight: 1.04,
                color: RED,
                textWrap: "balance",
              }}
            >
              Backend là LLVM
            </div>
          </Rise>
          <div style={{ height: 26 }} />
          {lower(0.62, [sc.lines[2]])}
        </>
      );
    case 3:
      return (
        <>
          <Headline text={sc.headline} size={86} delay={14} />
          <div style={{ height: 24 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Rise delay={30}>
              <div
                style={{
                  background: WHITE,
                  color: NAVY,
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 56,
                  fontWeight: 700,
                  padding: "16px 28px",
                  borderLeft: `12px solid ${RED}`,
                }}
              >
                go build
              </div>
            </Rise>
            <Rise delay={48}>
              <div
                style={{
                  background: RED,
                  color: WHITE,
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 56,
                  fontWeight: 700,
                  padding: "16px 28px",
                }}
              >
                tinygo build
              </div>
            </Rise>
          </div>
          <div style={{ height: 24 }} />
          {lower(0.74, [sc.lines[2]])}
        </>
      );
    case 4:
      return (
        <>
          <Headline text={sc.headline} size={82} delay={14} />
          <div style={{ height: 24 }} />
          <div style={{ display: "flex", gap: 18 }}>
            <Rise delay={30} style={{ flex: 1 }}>
              <div
                style={{
                  background: WHITE,
                  color: NAVY,
                  padding: "24px 22px",
                  borderTop: `10px solid ${RED}`,
                  height: "100%",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    fontFamily: display,
                    fontWeight: 800,
                    fontSize: 46,
                    lineHeight: 1.08,
                    color: NAVY,
                    textWrap: "balance",
                  }}
                >
                  Trang getting-started
                </div>
                <div
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 36,
                    fontWeight: 500,
                    color: RED,
                    marginTop: 14,
                    wordBreak: "break-all",
                  }}
                >
                  tinygo.org/getting-started
                </div>
              </div>
            </Rise>
            <Rise delay={44} style={{ flex: 1 }}>
              <div
                style={{
                  background: WHITE,
                  color: NAVY,
                  padding: "24px 22px",
                  borderTop: `10px solid ${RED}`,
                  height: "100%",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <svg width={64} height={64} viewBox="0 0 24 24">
                    <path d={siDocker.path} fill={`#${siDocker.hex}`} />
                  </svg>
                  <div
                    style={{
                      fontFamily: display,
                      fontWeight: 800,
                      fontSize: 46,
                      lineHeight: 1.08,
                      color: NAVY,
                    }}
                  >
                    Docker
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 36,
                    color: NAVY,
                    marginTop: 14,
                    lineHeight: 1.2,
                  }}
                >
                  Container của họ
                </div>
              </div>
            </Rise>
          </div>
          <div style={{ height: 22 }} />
          {lower(0.78, [sc.lines[1]])}
        </>
      );
    case 5:
      return (
        <>
          <Headline text={sc.headline} size={82} delay={14} />
          <div style={{ height: 22 }} />
          <Sequence from={30} layout="none">
            <Terminal cmds={sc.commands} width={CONTENT_W} fontSize={40} bg={DEEP} accent={RED} minHeight={150} />
          </Sequence>
          <div style={{ height: 24 }} />
          <Big
            value="32 · 64-bit"
            size={104}
            delay={Math.max(40, at(c, 0.45))}
            color={RED}
            slamAt={Math.max(40, at(c, 0.45))}
          />
          <Cap text="Linux trên cả x86 và ARM" delay={Math.max(56, at(c, 0.58))} size={50} />
        </>
      );
    case 6:
      return (
        <>
          <Headline text={sc.headline} size={78} delay={14} />
          <div style={{ height: 20 }} />
          <Sequence from={30} layout="none">
            <Terminal cmds={sc.commands} width={CONTENT_W} fontSize={33} bg={DEEP} accent={RED} minHeight={230} />
          </Sequence>
          <div style={{ height: 22 }} />
          {lower(0.8, [sc.lines[2]])}
        </>
      );
    case 7:
      return (
        <>
          <Headline text={sc.headline} size={80} delay={CARD_LEN + CARD_WIPE + 8} />
          <div style={{ height: 26 }} />
          <Big value="GC" size={230} delay={CARD_LEN + CARD_WIPE + 20} />
          <Underline delay={CARD_LEN + CARD_WIPE + 34} width={300} />
          <Cap text="chạy được, nhưng chậm hơn nhiều" delay={CARD_LEN + CARD_WIPE + 44} size={54} color={RED} />
          <div style={{ height: 22 }} />
          {lower(0.7, [sc.lines[1]])}
        </>
      );
    case 8:
      return (
        <>
          <Headline text={sc.headline} size={80} delay={14} />
          <div style={{ height: 26 }} />
          <Cap text="Reflection chỉ hỗ trợ" delay={30} size={46} color={PALE} />
          <Big value="MỘT PHẦN" size={104} delay={44} color={RED} />
          <div style={{ height: 24 }} />
          {lower(0.76, [sc.lines[1]])}
        </>
      );
    case 9:
      return (
        <>
          <Headline text={sc.headline} size={82} delay={8} slamAt={8} />
          <div style={{ height: 22 }} />
          <Sequence from={24} layout="none">
            <Terminal cmds={sc.commands} width={CONTENT_W} fontSize={31} bg={DEEP} accent={RED} minHeight={250} />
          </Sequence>
          <div style={{ height: 20 }} />
          <RepoCard id={WASMTIME} delay={44} logo={100} nameSize={44} />
          <div style={{ height: 18 }} />
          {lower(0.82, [sc.lines[1]])}
        </>
      );
    default:
      return (
        <>
          <Headline text={sc.headline} size={96} delay={4} slamAt={4} />
          <Underline delay={16} width={360} />
          <div style={{ height: 26 }} />
          <RepoCard id={TINYGO} delay={26} logo={160} nameSize={64} />
          <div style={{ height: 22 }} />
          <Big value="Nhỏ hơn, không nhanh hơn" size={72} delay={at(c, 0.3)} color={RED} />
          <div style={{ height: 20 }} />
          {lower(0.78, [sc.lines[2]])}
        </>
      );
  }
};

const SceneShot: React.FC<{ i: number }> = ({ i }) => {
  const sc = script.scenes[i];
  const ch = CHAPTER_OF[i];
  const first = i === 0;
  const chapterStart = i > 0 && CHAPTER_OF[i - 1] !== ch;
  const c: Ctx = { sc, len: lens[i], dur: (durations as Record<string, number>)[sc.id], start: starts[i] };
  const ticker = [sc.headline, ...sc.lines].join("      •      ");
  const offset = chapterStart ? CARD_LEN + CARD_WIPE : 0;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Backdrop media={MEDIA[i]} len={lens[i]} />
      <AbsoluteFill
        style={{
          padding: `${SAFE.top + (first ? BRAND_SPACE : 0)}px ${SAFE.right}px ${
            1920 - BAR_TOP + 24
          }px ${SAFE.left}px`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <Counter ch={ch} start={c.start} />
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 22,
              paddingTop: 18,
            }}
          >
            <Body i={i} c={c} />
          </div>
        </div>
      </AbsoluteFill>
      <Bar ticker={ticker} start={c.start} />
      {chapterStart ? <ChapterCard ch={ch} /> : null}
      {!chapterStart && !first ? <WipeIn at={0} dur={WIPE} /> : null}
      {first && <Brand />}
      <Voice slug={SLUG} id={sc.id} />
      <Sfx id={chapterStart ? "thud" : "whoosh"} volume={0.32} at={chapterStart ? 0 : 2} />
      {chapterStart && <Sfx id="whoosh" volume={0.3} at={CARD_LEN} />}
      <Sfx id="pop" volume={0.25} at={offset + 24} />
      {sc.commands.length > 0 && (
        <Sfx
          id="typing"
          at={offset + 30 + TYPE_DELAY}
          frames={typingFrames(sc.commands)}
          volume={0.22}
        />
      )}
      {i === 1 && <Sfx id="ding" volume={0.3} at={168} />}
      {i === 5 && <Sfx id="ding" volume={0.3} at={at(c, 0.45)} />}
      {i === 9 && <Sfx id="ding" volume={0.3} at={8} />}
    </AbsoluteFill>
  );
};

const voiceRanges = ids.map(
  (id, i): [number, number] => [
    starts[i],
    starts[i] + Math.round((durations as Record<string, number>)[id] * FPS),
  ],
);

const Component: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ background: DEEP }}>
    <Series>
      {ids.map((id, i) => (
        <Series.Sequence key={id} name={id} durationInFrames={lens[i]}>
          <SceneShot i={i} />
        </Series.Sequence>
      ))}
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={voiceRanges} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = { id: SLUG, component: Component, durationInFrames: TOTAL };
