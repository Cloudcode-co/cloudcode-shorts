import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { siGithub, siHomeassistant } from "simple-icons";
import {
  Brand,
  CONTENT_W,
  FPS,
  Music,
  SAFE,
  Sfx,
  TikTokGuide,
  Voice,
  display,
  mono,
  sans,
  useIn,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import { Terminal, TYPE_DELAY, typingFrames } from "../../kit";
import durations from "./durations.json";
import facts from "./facts.json";
import script from "./script.json";
import timeline from "./timeline.json";
import { Backdrop } from "./Backdrop";
import { BreakingBar, Counter, Grid, LowerThird, ProjectCard, Ticker } from "./chrome";
import { C, SLUG } from "./palette";

/* ---------- timing ---------- */

const T = 10; // wipe frames between scenes
const ids = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s13", "s14"] as const;
const base = ids.map((id) => Math.round(timeline.scenes[id as keyof typeof timeline.scenes].length * FPS));
const lens = base.map((n, i) => (i < base.length - 1 ? n + T : n));
const total = base.reduce((a, b) => a + b, 0);
const starts = base.map((_, i) => base.slice(0, i).reduce((a, b) => a + b, 0));
const voiceRanges = ids.map((id, i): [number, number] => [
  starts[i],
  starts[i] + Math.round(durations[id as keyof typeof durations] * FPS),
]);

/* ---------- facts ---------- */

const phonebox = facts.repos.find((r) => r.repo === "ersinkoc/phonebox")!;
const dashhub = facts.repos.find((r) => r.repo === "alexistb2904/DashHub")!;
const homedroid = facts.repos.find((r) => r.repo === "sudiptacmd/homedroid")!;

/* ---------- shared bits ---------- */

const Abs: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties; width?: number; left?: number }> = ({
  top,
  children,
  style,
  width = CONTENT_W,
  left = SAFE.left,
}) => (
  <div style={{ position: "absolute", left, width, top, ...style }}>{children}</div>
);

const Head: React.FC<{ children: React.ReactNode; top?: number; size?: number; at?: number }> = ({
  children,
  top = 640,
  size = 84,
  at = 6,
}) => {
  const p = useIn(at, 14);
  return (
    <Abs
      top={top}
      style={{
        fontFamily: display,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.02,
        color: "#fff",
        textWrap: "balance",
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px)`,
      }}
    >
      {children}
    </Abs>
  );
};

// Small "n/3" story tag for scenes continuing a story.
const MiniCounter: React.FC<{ n: number; at?: number }> = ({ n, at = 2 }) => {
  const p = useIn(at, 12);
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 434,
        background: C.deep,
        borderLeft: `6px solid ${C.red}`,
        padding: "10px 20px",
        fontFamily: display,
        fontWeight: 800,
        fontSize: 52,
        lineHeight: 1,
        color: "#fff",
        letterSpacing: -2,
        opacity: p,
        transform: `translateX(${(1 - p) * -60}px)`,
      }}
    >
      {n}
      <span style={{ color: C.red }}>/</span>3
    </div>
  );
};

const Row: React.FC<{ text: React.ReactNode; at: number; size?: number }> = ({ text, at, size = 40 }) => {
  const p = useIn(at, 14);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 18,
        opacity: p,
        transform: `translateX(${(1 - p) * 60}px)`,
      }}
    >
      <div style={{ width: 8, height: size, background: C.red, flexShrink: 0, marginTop: 6, borderRadius: 2 }} />
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: size, lineHeight: 1.25, color: "#fff", textWrap: "balance" }}>
        {text}
      </div>
    </div>
  );
};

const red = (s: string) => <span style={{ color: C.red }}>{s}</span>;
const white = (s: string) => <span style={{ color: "#fff" }}>{s}</span>;

/* ---------- scene 1: the hook ---------- */

const S1: React.FC = () => {
  const head = useIn(2, 16);
  const price = useIn(18, 16);
  return (
    <AbsoluteFill>
      <Backdrop src="images/smartphone-hand-dark-pixabay-6772110.jpg" len={lens[0]} zoom={0.06} pos="50% 62%" />
      <Brand />
      <Abs
        top={430}
        style={{
          fontFamily: display,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1,
          color: "#fff",
          letterSpacing: -3,
          opacity: head,
          transform: `translateY(${(1 - head) * 50}px)`,
        }}
      >
        Stream Deck {red("100 đô")},
        <br />
        không có Linux.
      </Abs>
      <Abs top={670} style={{ display: "flex", alignItems: "flex-end", gap: 24, opacity: price, transform: `translateY(${(1 - price) * 40}px)` }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 160, lineHeight: 0.9, color: C.red, letterSpacing: -6 }}>$99,99</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#fff", lineHeight: 1.2, paddingBottom: 8 }}>
          Stream Deck Neo
          <br />
          <span style={{ color: C.mist }}>12/2026</span>
        </div>
      </Abs>
      <Abs top={920} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Row at={30} text={<>Elgato chỉ liệt kê Windows và macOS</>} size={38} />
        <Row at={50} text={<>Linux: {red("không có")} trong trang Stream Deck</>} size={38} />
        <Row at={70} text={<span style={{ color: "#fff", fontWeight: 800 }}>Cái phone cũ thì có.</span>} size={44} />
      </Abs>
      <Sfx id="thud" volume={0.5} />
      <Sfx id="whoosh" at={30} volume={0.25} />
    </AbsoluteFill>
  );
};

/* ---------- scene 2: PhoneBox introduced (story 1/3) ---------- */

const S2: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/programmer-desk-code-monitor-pixabay-1568556.jpg" len={lens[1]} zoom={0.07} pos="50% 45%" />
    <Counter n={1} size={190} delay={0} />
    <Head top={640} size={84} at={10}>
      Agent đọc chính
      <br />
      máy nó chạy
    </Head>
    <Abs top={880}>
      <ProjectCard src={phonebox.avatar} name="PhoneBox" stars={phonebox.stars} note="MIT" at={20} />
    </Abs>
    <LowerThird
      top={1160}
      items={[
        { text: "App Android full-screen + agent desktop", at: 40 },
        { text: "Windows · Linux · macOS", at: 220 },
        { text: "Không root, không tài khoản", at: 400 },
      ]}
    />
    <Sfx id="thud" volume={0.5} />
    <Sfx id="pop" at={20} volume={0.3} />
  </AbsoluteFill>
);

/* ---------- scene 3: 167 widgets, 36 templates ---------- */

const S3: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/button-panel-buttons-pixabay-2652780.jpg" len={lens[2]} zoom={0.07} pos="50% 40%" />
    <MiniCounter n={1} />
    <Head top={640} size={88} at={8}>
      {red("167")} widget, {red("36")} template
    </Head>
    <Grid
      cols={12}
      rows={6}
      filled={60}
      accentCells={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]}
      top={820}
      left={SAFE.left}
      cell={46}
      gap={5}
      at={16}
    />
    <LowerThird
      top={1160}
      items={[
        { text: "README: 167 widget / 36 template", at: 40 },
        { text: "Mô tả repo: 160+ / 35", at: 340 },
        { text: "Lưới 12 × 6, dọc và ngang", at: 560 },
      ]}
    />
    <Sfx id="whoosh" volume={0.3} />
    <Sfx id="pop" at={40} volume={0.25} />
  </AbsoluteFill>
);

/* ---------- scene 4: Smart Stack, templates ---------- */

const S4: React.FC = () => {
  const panel = useIn(12, 18);
  const note = useIn(26, 16);
  return (
    <AbsoluteFill>
      <Backdrop src="images/music-mixing-console-buttons-pixabay-4698894.jpg" len={lens[3]} zoom={0.07} pos="50% 40%" />
      <MiniCounter n={1} />
      <Head top={640} size={84} at={8}>
        {red("12")} widget trong một ô
      </Head>
      <Abs
        top={810}
        left={364}
        width={352}
        style={{
          height: 260,
          background: C.panel,
          border: "4px solid rgba(255,255,255,0.5)",
          borderRadius: 24,
          padding: 24,
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "repeat(4, 68px)",
          gridTemplateRows: "repeat(3, 68px)",
          gap: 14,
          justifyContent: "center",
          alignContent: "center",
          opacity: panel,
          transform: `scale(${0.9 + panel * 0.1})`,
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ width: 68, height: 68, borderRadius: 12, background: "#fff" }} />
        ))}
      </Abs>
      <Abs
        top={1090}
        style={{
          display: "flex",
          justifyContent: "center",
          opacity: note,
          transform: `translateY(${(1 - note) * 30}px)`,
        }}
      >
        <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#fff" }}>
          {white("Smart Stack")} <span style={{ color: C.mist }}>· tới 12 widget một ô</span>
        </span>
      </Abs>
      <LowerThird
        top={1140}
        items={[
          { text: "Template: Home · System · AI quotas", at: 40 },
          { text: "Music · Planner · Automation · Control Deck", at: 300 },
        ]}
      />
      <Sfx id="whoosh" volume={0.3} />
      <Sfx id="pop" at={12} volume={0.3} />
    </AbsoluteFill>
  );
};

/* ---------- scene 5: one-line Linux install ---------- */

const S5: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/circuit-board-dark-pixabay-564811.jpg" len={lens[4]} zoom={0.07} pos="50% 45%" />
    <MiniCounter n={1} />
    <Head top={520} size={80} at={4}>
      Một dòng cho Linux
    </Head>
    <Abs top={700}>
      <Terminal cmds={script.scenes[4].commands} width={CONTENT_W} fontSize={32} minHeight={0} accent={C.red} bg="#071a35" />
    </Abs>
    <LowerThird
      top={1120}
      items={[
        { text: "Chạy bằng user thường, không sudo", at: 60 },
        { text: "Script chỉ xin sudo khi cài package", at: 280 },
      ]}
    />
    <Sfx id="whoosh" volume={0.3} />
    <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(script.scenes[4].commands)} volume={0.22} />
  </AbsoluteFill>
);

/* ---------- scene 6: --no-phone, SHA-256 ---------- */

const S6: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/old-smartphone-pixabay-1052020.jpg" len={lens[5]} zoom={0.07} pos="50% 45%" />
    <MiniCounter n={1} />
    <Head top={520} size={80} at={4}>
      Cờ <span style={{ color: C.red, fontFamily: mono }}>--no-phone</span>
    </Head>
    <Abs top={700}>
      <Terminal cmds={script.scenes[5].commands} width={CONTENT_W} fontSize={30} minHeight={0} accent={C.red} bg="#071a35" />
    </Abs>
    <LowerThird
      top={1120}
      items={[
        { text: "Tải bản mới nhất + kiểm SHA-256", at: 60 },
        { text: "Hỏi dependency, start-at-login", at: 300 },
        { text: "Chạy lại = update/repair, giữ cài đặt", at: 480 },
      ]}
    />
    <Sfx id="whoosh" volume={0.3} />
    <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(script.scenes[5].commands)} volume={0.22} />
  </AbsoluteFill>
);

/* ---------- scene 7: Wi-Fi off by default ---------- */

const Step: React.FC<{ n: number; text: React.ReactNode; at: number }> = ({ n, text, at }) => {
  const p = useIn(at, 14);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: p, transform: `translateX(${(1 - p) * 60}px)` }}>
      <div
        style={{
          width: 66,
          height: 66,
          borderRadius: 16,
          background: C.red,
          color: "#fff",
          fontFamily: display,
          fontWeight: 800,
          fontSize: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {n}
      </div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: "#fff", textWrap: "balance" }}>{text}</div>
    </div>
  );
};

const S7: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/wifi-wireless-signal-pixabay-1241970.jpg" len={lens[6]} zoom={0.07} pos="50% 45%" />
    <MiniCounter n={1} />
    <Head top={520} size={84} at={4}>
      Wi-Fi mặc định {red("tắt")}
    </Head>
    <Abs top={700} style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      <Step n={1} at={20} text={<span>Settings page: <span style={{ fontFamily: mono, color: C.red }}>127.0.0.1:8765</span></span>} />
      <Step n={2} at={90} text={<>General › Wi-Fi &amp; Tailscale › bật</>} />
      <Step n={3} at={170} text={<>Save › Restart › quét QR</>} />
      <Step n={4} at={260} text={<>Không cần adb, developer options</>} />
    </Abs>
    <Sfx id="whoosh" volume={0.3} />
    {[20, 90, 170, 260].map((f) => (
      <Sfx key={f} id="pop" at={f} volume={0.22} />
    ))}
  </AbsoluteFill>
);

/* ---------- scene 8: agent, not a server ---------- */

const S8: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="footage/server-room-blinking-lights-pixabay-377880.mp4" len={lens[7]} kind="video" zoom={0.05} pos="50% 50%" loopSeconds={8} />
    <MiniCounter n={1} />
    <Head top={520} size={80} at={4}>
      Agent, {red("không phải")} server
    </Head>
    <Abs top={690} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Row at={20} text={<>Không có mode server, Docker hay headless</>} size={36} />
      <Row at={110} text={<>127.0.0.1:8765 › cần SSH tunnel</>} size={36} />
      <Row at={210} text={<>Musl Linux (Alpine): không có build</>} size={36} />
      <Row at={320} text={<>Control Deck audio/display: chỉ Windows</>} size={36} />
    </Abs>
    <LowerThird top={1140} items={[{ text: "Trên VPS, panel hiện chính con VPS đó", at: 420 }]} />
    <Sfx id="whoosh" volume={0.3} />
    <Sfx id="thud" at={420} volume={0.4} />
  </AbsoluteFill>
);

/* ---------- scene 9: AI quotas + Allow/Deny (drop) ---------- */

const QuotaBar: React.FC<{ name: string; frac: number; accent?: boolean; at: number }> = ({ name, frac, accent, at }) => {
  const p = useIn(at, 14);
  const f = useCurrentFrame();
  const w = interpolate(f, [at, at + 30], [0, frac], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: p }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#fff", width: 210, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ flex: 1, height: 30, background: "rgba(255,255,255,0.16)", borderRadius: 6, overflow: "hidden" }}>
        <div style={{ width: `${w * 100}%`, height: "100%", background: accent ? C.red : "#fff" }} />
      </div>
    </div>
  );
};

const S9: React.FC = () => {
  const buttons = useIn(90, 16);
  return (
    <AbsoluteFill>
      <Backdrop src="footage/developer-coding-at-desk-night-pixabay-136268.mp4" len={lens[8]} kind="video" zoom={0.05} pos="50% 50%" loopSeconds={5} />
      <MiniCounter n={1} />
      <Head top={520} size={80} at={4}>
        {red("Allow/Deny")} từ điện thoại
      </Head>
      <Abs
        top={690}
        style={{
          background: C.panel,
          border: "3px solid rgba(255,255,255,0.4)",
          borderRadius: 24,
          padding: "26px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 44, color: "#fff" }}>Quota AI</div>
        <QuotaBar name="Claude" frac={0.82} at={20} />
        <QuotaBar name="Codex" frac={0.55} at={40} />
        <QuotaBar name="Antigravity" frac={0.3} at={60} />
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.mist }}>Burn-rate forecast</div>
        <div style={{ display: "flex", gap: 16, opacity: buttons, transform: `translateY(${(1 - buttons) * 20}px)` }}>
          <div style={{ flex: 1, background: C.red, color: "#fff", fontFamily: display, fontWeight: 800, fontSize: 42, textAlign: "center", padding: "14px 0", borderRadius: 14 }}>
            Allow
          </div>
          <div style={{ flex: 1, background: "transparent", color: "#fff", border: "4px solid rgba(255,255,255,0.7)", fontFamily: display, fontWeight: 800, fontSize: 42, textAlign: "center", padding: "10px 0", borderRadius: 14 }}>
            Deny
          </div>
        </div>
      </Abs>
      <LowerThird top={1140} items={[{ text: "Session Claude Code · Codex · OpenCode", at: 160 }]} />
      <Sfx id="whoosh" volume={0.3} />
      <Sfx id="ding" at={20} volume={0.3} />
    </AbsoluteFill>
  );
};

/* ---------- scene 10: Home Assistant client ---------- */

const S10: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/smart-home-control-dashboard-pixabay-4498792.jpg" len={lens[9]} zoom={0.07} pos="50% 45%" />
    <MiniCounter n={1} />
    <Head top={520} size={80} at={4}>
      {red("Client")} của Home Assistant
    </Head>
    <Abs top={700} style={{ display: "flex", alignItems: "center", gap: 26 }}>
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: 34,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg viewBox="0 0 24 24" width={96} height={96}>
          <path d={siHomeassistant.path} fill="#18BCF2" />
        </svg>
      </div>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 60, color: "#fff", lineHeight: 1.05 }}>Home Assistant</div>
    </Abs>
    <Abs top={940} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Row at={30} text={<>Hiện và điều khiển dashboard HA</>} size={44} />
      <Row at={120} text={<span>Không thay thế hub — chỉ là {red("client")}</span>} size={44} />
    </Abs>
    <Sfx id="whoosh" volume={0.3} />
    <Sfx id="pop" at={30} volume={0.25} />
  </AbsoluteFill>
);

/* ---------- scene 11: DashHub, self-host 24/7 (story 2/3) ---------- */

const S11: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="footage/homelab-server-rack-pixabay-14900.mp4" len={lens[10]} kind="video" zoom={0.05} pos="50% 50%" loopSeconds={8} />
    <Counter n={2} size={170} delay={0} />
    <Head top={620} size={74} at={8}>
      DashHub: tự host {red("24/7")}
    </Head>
    <Abs top={780}>
      <ProjectCard src={dashhub.avatar} name="DashHub" stars={dashhub.stars} note="MIT" at={18} />
    </Abs>
    <Abs top={960} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Row at={30} text={<>Server trên Linux box hoặc Docker</>} size={38} />
      <Row at={50} text={<>PC nối vào, lái Stream Deck thật qua USB</>} size={38} />
    </Abs>
    <Abs top={1110}>
      <Terminal cmds={script.scenes[10].commands} width={CONTENT_W} fontSize={24} minHeight={0} accent={C.red} bg="#071a35" />
    </Abs>
    <Sfx id="thud" volume={0.5} />
    <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(script.scenes[10].commands)} volume={0.18} />
  </AbsoluteFill>
);

/* ---------- scene 12: Homedroid, phone as server (story 3/3) ---------- */

const S12: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="images/old-smartphone-pixabay-1052020.jpg" len={lens[11]} zoom={0.07} pos="50% 40%" />
    <Counter n={3} size={170} delay={0} />
    <Head top={620} size={74} at={8}>
      Homedroid: phone làm {red("server")}
    </Head>
    <Abs top={780}>
      <ProjectCard src={homedroid.avatar} name="Homedroid" stars={homedroid.stars} note="GPL-3.0" at={18} />
    </Abs>
    <Abs top={970} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Row at={30} text={<>Jellyfin, NAS, Immich trên phone</>} size={42} />
      <Row at={50} text={<>Một APK, không root, không Termux</>} size={42} />
    </Abs>
    <Sfx id="thud" volume={0.5} />
    <Sfx id="pop" at={18} volume={0.3} />
  </AbsoluteFill>
);

/* ---------- scene 13: only GitHub releases ---------- */

const S13: React.FC = () => {
  const warn = useIn(60, 16);
  return (
    <AbsoluteFill>
      <Backdrop src="images/padlock-security-dark-pixabay-268151.jpg" len={lens[12]} zoom={0.07} pos="50% 45%" />
      <Head top={470} size={84} at={4}>
        Chỉ tải từ {red("GitHub releases")}
      </Head>
      <Abs top={660} style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ width: 130, height: 130, borderRadius: 30, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg viewBox="0 0 24 24" width={86} height={86}>
            <path d={siGithub.path} fill="#181717" />
          </svg>
        </div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: "#fff", lineHeight: 1.15 }}>github.com/ersinkoc/phonebox</div>
      </Abs>
      <Abs top={880} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <Row at={30} text={<>v0.11.8: update cả agent lẫn app</>} />
        <div style={{ opacity: warn, transform: `translateX(${(1 - warn) * 60}px)` }}>
          <Row at={0} text={<span style={{ color: C.red }}>Site nhái đã phát tán bản cài crypto miner</span>} />
        </div>
        <Row at={120} text={<>MIT, miễn phí</>} />
      </Abs>
      <Sfx id="whoosh" volume={0.3} />
      <Sfx id="thud" at={60} volume={0.45} />
    </AbsoluteFill>
  );
};

/* ---------- scene 14: save + follow ---------- */

const S14: React.FC = () => {
  const head = useIn(2, 16);
  const sub = useIn(18, 16);
  const cta = useIn(40, 16);
  return (
    <AbsoluteFill>
      <Backdrop src="images/mobile-phone-screen-dark-pixabay-7832257.jpg" len={lens[13]} zoom={0.06} pos="50% 55%" />
      <Abs
        top={700}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 26,
          width: CONTENT_W,
        }}
      >
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 108, lineHeight: 1, color: "#fff", opacity: head, transform: `translateY(${(1 - head) * 50}px)` }}>
          Lưu lại, thử sau
        </div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 48, color: "#fff", opacity: sub, transform: `translateY(${(1 - sub) * 40}px)`, lineHeight: 1.3 }}>
          Stream Deck 100 đô, không có Linux.
          <br />
          Cái phone cũ thì có.
        </div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 62, color: C.red, opacity: cta, transform: `translateY(${(1 - cta) * 30}px)` }}>
          Follow để xem tiếp
        </div>
      </Abs>
      <Sfx id="whoosh" volume={0.3} />
      <Sfx id="ding" at={40} volume={0.3} />
    </AbsoluteFill>
  );
};

/* ---------- assembly ---------- */

const scenes: { id: string; C: React.FC }[] = [
  { id: "s1", C: S1 },
  { id: "s2", C: S2 },
  { id: "s3", C: S3 },
  { id: "s4", C: S4 },
  { id: "s5", C: S5 },
  { id: "s6", C: S6 },
  { id: "s7", C: S7 },
  { id: "s8", C: S8 },
  { id: "s9", C: S9 },
  { id: "s10", C: S10 },
  { id: "s11", C: S11 },
  { id: "s12", C: S12 },
  { id: "s13", C: S13 },
  { id: "s14", C: S14 },
];

const Comp: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill style={{ background: "#050d1d" }}>
    <TransitionSeries>
      {scenes.flatMap((s, i) => {
        const parts = [
          <TransitionSeries.Sequence key={s.id} durationInFrames={lens[i]} name={s.id}>
            <s.C />
            <Voice slug={SLUG} id={s.id} />
          </TransitionSeries.Sequence>,
        ];
        if (i < scenes.length - 1) {
          parts.push(
            <TransitionSeries.Transition
              key={`t${i}`}
              presentation={wipe({ direction: i % 2 === 0 ? "from-left" : "from-right" })}
              timing={linearTiming({ durationInFrames: T })}
            />,
          );
        }
        return parts;
      })}
    </TransitionSeries>
    <BreakingBar />
    <Ticker />
    <Music slug={SLUG} total={total} voiceRanges={voiceRanges} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: Comp,
  durationInFrames: total,
};
