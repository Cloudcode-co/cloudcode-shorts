import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { Meme, easeOut, mono, sans } from "../../kit";
import facts from "./facts.json";
import script from "./script.json";
import { C, ICON_GOOGLE, ICON_VAULTWARDEN } from "./palette";
import {
  Bubble,
  Glyph,
  PhoneFrame,
  Row,
  Thread,
  TimeChip,
  TypingDots,
} from "./phone";

const FPS = 60;

// The verbatim captions from script.json — the whole line, word for word.
const HEADLINES = Object.fromEntries(script.scenes.map((s) => [s.id, s.headline]));

const byScene = (id: string) => facts.memes.find((x) => x.scene === id)!;

// Entrance progress with a strong ease-out, delayed.
const useIn = (delay: number, dur = 14) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
};

const enter = (p: number, dy = 26): CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

// A physical pop-slam with overshoot, for the big reveals.
const slam = (frame: number, at: number) => {
  const s = spring({
    frame: frame - at,
    fps: FPS,
    config: { damping: 11, stiffness: 210, mass: 0.75 },
  });
  return { opacity: s, transform: `scale(${0.86 + 0.14 * s})` };
};

// One-off flash that starts at frame `at`, decaying to nothing.
const flash = (frame: number, at: number, color: string, peak = 0.4) => {
  const p = frame - at;
  if (p < 0 || p > 14) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity: peak * (1 - p / 14),
        pointerEvents: "none",
      }}
    />
  );
};

// A head-and-shoulders silhouette for the dev (no real face).
const PersonGlyph: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.6 0-10.8 1.8-10.8 5.4v1.8h21.6v-1.8c0-3.6-7.2-5.4-10.8-5.4z"
      fill="#fff"
    />
  </svg>
);

// A left message from Vaultwarden or Google, with their logo as the avatar.
const ThemRow: React.FC<{
  name: string;
  tint: string;
  glyph: ReactNode;
  style?: CSSProperties;
  children: ReactNode;
}> = ({ name, tint, glyph, style, children }) => (
  <Row mine={false} tint={tint} fg="#FFFFFF" glyph={glyph} name={name} style={style}>
    {children}
  </Row>
);

// A right message from the dev.
const MeRow: React.FC<{ style?: CSSProperties; children: ReactNode }> = ({ style, children }) => (
  <Row mine tint={C.blue} fg="#FFFFFF" glyph={<PersonGlyph />} name="Dev" style={style}>
    {children}
  </Row>
);

const VB: React.FC = () => <Glyph icon={ICON_VAULTWARDEN} size={40} color="#fff" />;

// A "code block someone pasted": dark, monospace, ASCII so JetBrains Mono
// renders it without needing Vietnamese diacritics.
const CodeBlock: React.FC<{ lines: string[]; style?: CSSProperties }> = ({ lines, style }) => (
  <div
    style={{
      alignSelf: "flex-start",
      background: "#0C1220",
      border: "2px solid #2C3750",
      borderRadius: 20,
      padding: "22px 28px",
      fontFamily: mono,
      fontWeight: 500,
      fontSize: 40,
      lineHeight: 1.5,
      color: "#CDE0FF",
      whiteSpace: "pre",
      ...style,
    }}
  >
    {lines.map((l, i) => (
      <div key={i}>{l}</div>
    ))}
  </div>
);

// ============================================================ SCENE 1 — Hook

export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const m = byScene("s1");
  const at = 84; // first downbeat of the scene (frame 43) + a beat of typing
  const s = slam(frame, at);
  const catIn = useIn(150);
  return (
    <PhoneFrame placeholder="Nhắn tin">
      <Thread>
        <TimeChip style={enter(useIn(8))}>Đêm qua</TimeChip>
        {frame < at && <TypingDots frame={frame} start={14} />}
        {frame >= at && (
          <ThemRow
            name="Vaultwarden"
            tint={C.blue}
            glyph={<VB />}
            style={{ ...s, transformOrigin: "bottom left" }}
          >
            <Bubble big>{HEADLINES.s1}</Bubble>
          </ThemRow>
        )}
        {frame >= 150 && (
          <Meme
            slug="tu-host-vaultwarden-quen-backup"
            file={m.file}
            width={m.width}
            height={m.height}
            style={{ position: "absolute", right: 24, bottom: 40, width: 220, ...enter(catIn, 0) }}
          />
        )}
      </Thread>
    </PhoneFrame>
  );
};

// ============================================================ SCENE 2 — Build

export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const m = byScene("s2");
  const at = 124; // downbeat of the scene
  const s = slam(frame, at);
  const codeIn = useIn(200);
  const catIn = useIn(230);
  return (
    <PhoneFrame placeholder="Nhắn tin">
      <Thread>
        <TimeChip style={enter(useIn(8))}>Ba tháng sau</TimeChip>
        {frame < at && <TypingDots frame={frame} start={14} />}
        {frame >= at && (
          <ThemRow name="Vaultwarden" tint={C.blue} glyph={<VB />} style={s}>
            <Bubble big>{HEADLINES.s2}</Bubble>
          </ThemRow>
        )}
        {frame >= 200 && (
          <ThemRow name="Vaultwarden" tint={C.blue} glyph={<VB />} style={enter(codeIn)}>
            <CodeBlock lines={["backup   : 0", "snapshot : 0", "admin    : ???"]} />
          </ThemRow>
        )}
        {frame >= 230 && (
          <Meme
            slug="tu-host-vaultwarden-quen-backup"
            file={m.file}
            width={m.width}
            height={m.height}
            style={{ position: "absolute", right: 24, bottom: 30, width: 180, ...enter(catIn, 0) }}
          />
        )}
      </Thread>
    </PhoneFrame>
  );
};

// ============================================================ SCENE 3 — Reveal

export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const m = byScene("s3");
  const at = 125; // frame 683 = the energy section jump
  const s = slam(frame, at);
  const catIn = useIn(at + 4);
  return (
    <PhoneFrame placeholder="Nhắn tin">
      <Thread>
        <TimeChip style={enter(useIn(8))}>Tối đó</TimeChip>
        {frame < at && <TypingDots frame={frame} start={14} />}
        {frame >= at && (
          <ThemRow name="Vaultwarden" tint={C.blue} glyph={<VB />} style={s}>
            <Bubble big danger>
              {HEADLINES.s3}
            </Bubble>
          </ThemRow>
        )}
        {frame >= at + 4 && (
          <Meme
            slug="tu-host-vaultwarden-quen-backup"
            file={m.file}
            width={m.width}
            height={m.height}
            style={{ position: "absolute", right: 20, top: 430, width: 240, ...enter(catIn, 0) }}
          />
        )}
      </Thread>
      {flash(frame, at, "#FF5A5F", 0.3)}
    </PhoneFrame>
  );
};

// ============================================================ SCENE 4 — Reveal

export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const m = byScene("s4");
  const at = 157; // frame 1003 = downbeat
  const s = slam(frame, at);
  const cardIn = useIn(at + 2);
  const catIn = useIn(at + 8);
  return (
    <PhoneFrame placeholder="Nhắn tin">
      <Thread>
        <TimeChip style={enter(useIn(8))}>Sáng hôm sau</TimeChip>
        {frame < at && <TypingDots frame={frame} start={14} />}
        {frame >= at && (
          <MeRow style={s}>
            <Bubble big mine>
              {HEADLINES.s4}
            </Bubble>
          </MeRow>
        )}
        {frame >= at + 2 && (
          <div style={{ ...enter(cardIn, 0), alignSelf: "stretch", marginTop: 6 }}>
            <EmptyVault />
          </div>
        )}
        {frame >= at + 8 && (
          <Meme
            slug="tu-host-vaultwarden-quen-backup"
            file={m.file}
            width={m.width}
            height={m.height}
            style={{ position: "absolute", right: 20, top: 380, width: 220, ...enter(catIn, 0) }}
          />
        )}
      </Thread>
      {flash(frame, at, "#FFFFFF", 0.28)}
    </PhoneFrame>
  );
};

// ============================================================ SCENE 5 — Punchline

export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const m = byScene("s5");
  const at = 192; // frame 1326 = the outro section
  const s = slam(frame, at);
  const catIn = useIn(300);
  return (
    <PhoneFrame placeholder="Nhắn tin">
      <Thread>
        <TimeChip style={enter(useIn(8))}>Sáng nay</TimeChip>
        {frame < at && <TypingDots frame={frame} start={14} />}
        {frame >= at && (
          <ThemRow
            name="Google"
            tint="#FFFFFF"
            glyph={<Glyph icon={ICON_GOOGLE} size={42} />}
            style={s}
          >
            <Bubble big google>
              {HEADLINES.s5}
            </Bubble>
          </ThemRow>
        )}
        {frame >= 300 && (
          <Meme
            slug="tu-host-vaultwarden-quen-backup"
            file={m.file}
            width={m.width}
            height={m.height}
            style={{ position: "absolute", right: 20, bottom: 24, width: 220, ...enter(catIn, 0) }}
          />
        )}
      </Thread>
      {flash(frame, at, "#FFFFFF", 0.22)}
    </PhoneFrame>
  );
};

// ============================================================ small pieces

const EmptyVault: React.FC = () => (
  <div
    style={{
      width: "100%",
      background: "linear-gradient(180deg, #1D2436 0%, #161B29 100%)",
      border: "3px solid #39445F",
      borderRadius: 26,
      padding: "26px 26px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 2,
      boxSizing: "border-box",
    }}
  >
    <div
      style={{
        fontFamily: sans,
        fontWeight: 800,
        fontSize: 200,
        lineHeight: 0.9,
        color: C.text,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      0
    </div>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: C.sub }}>mục</div>
  </div>
);
