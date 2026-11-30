import React from "react";
import { Sequence, interpolate, useCurrentFrame } from "remotion";
import {
  CONTENT_W,
  SAFE,
  Terminal,
  display,
  easeOut,
  mono,
  sans,
  typingFrames,
  useIn,
} from "../../kit";
import {
  BeatScene,
  C,
  Frame,
  Headline,
  Label,
  NumberRow,
  Picture,
  ProjectCard,
  Rule,
  StarIcon,
  Strap,
  Ticker,
  Underline,
  WipeIn,
} from "./parts";

const SERVER = "footage/server-room-datacenter-pixabay-171185.mp4";
const TYPE = "footage/person-typing-on-laptop-pixabay-10822.mp4";
const RACK = "footage/server-rack-network-cables-pixabay-14900.mp4";
const CLOSE = "footage/closing-laptop-pixabay-368623.mp4";
const SWITCH = "footage/network-switch-ethernet-ports-pixabay-378976.mp4";

/* ================= scene 7: data stays local ================= */

const LockMark: React.FC<{ size?: number; color?: string }> = ({ size = 64, color = C.red }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path
      d="M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v8A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10H7zm2 0h6V7a3 3 0 0 0-6 0v3z"
      fill={color}
    />
  </svg>
);

const S7A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SERVER} dur={dur} from={0.5} pos="50% 35%" dim={0.54} />
    <div style={{ position: "absolute", left: SAFE.left, top: 380, display: "flex", alignItems: "center", gap: 22 }}>
      <LockMark size={80} />
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.red }}>dữ liệu của bạn</div>
    </div>
    <Headline top={520} size={100} at={8} lineHeight={1.02}>
      Bảo mật
      <br />
      thông tin nội bộ
    </Headline>
    <Underline top={790} width={320} at={24} />
    <Label top={860} size={44} color={C.white} width={690}>
      Toàn bộ dữ liệu nằm trên máy, không đẩy lên server nào.
    </Label>
  </Frame>
);

const LocalPanel: React.FC = () => {
  const f = useCurrentFrame();
  const p = useIn(10, 18);
  const scan = interpolate(f, [26, 80], [0, 1], { extrapolateRight: "clamp", easing: (t) => t });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 560,
        width: CONTENT_W,
        background: "rgba(6,17,32,0.94)",
        borderTop: `3px solid ${C.line}`,
        opacity: p,
        transform: `translateY(${(1 - p) * 50}px)`,
      }}
    >
      <div style={{ height: 78, display: "flex", alignItems: "center", gap: 16, padding: "0 26px", borderBottom: `2px solid ${C.line}` }}>
        <LockMark size={40} />
        <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.muted }}>chạy local</span>
      </div>
      <div style={{ padding: "40px 26px 44px" }}>
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 52, color: C.white, whiteSpace: "nowrap" }}>
          127.0.0.1:4780
        </div>
        <div style={{ height: 3, background: C.line, marginTop: 30, position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, height: 3, width: `${scan * 100}%`, background: C.red }} />
        </div>
        <div style={{ marginTop: 26, fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.white }}>
          Chỉ lắng nghe trên máy của bạn.
        </div>
      </div>
    </div>
  );
};

const S7B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SERVER} dur={dur} from={3.2} pos="50% 45%" dim={0.64} />
    <Headline top={330} size={66} at={4}>
      Chạy nội bộ trong trình duyệt
    </Headline>
    <LocalPanel />
  </Frame>
);

const RedactedRow: React.FC<{ label: string; at: number; icon: React.ReactNode }> = ({ label, at, icon }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "24px 0",
        borderBottom: `2px solid ${C.line}`,
        opacity: p,
        transform: `translateX(${(1 - p) * 50}px)`,
      }}
    >
      <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div style={{ width: 210, fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.white }}>{label}</div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1, height: 34, background: "#0A1930", border: `2px solid rgba(244,248,253,0.18)`, display: "flex", alignItems: "center", padding: "0 12px", fontFamily: mono, fontSize: 34, color: "rgba(244,248,253,0.35)", letterSpacing: 6 }}>
          ••••••
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 5, height: 34, background: C.red }} />
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.red, whiteSpace: "nowrap" }}>đã ẩn</span>
        </div>
      </div>
    </div>
  );
};

const ExportPanel: React.FC = () => {
  const f = useCurrentFrame();
  const p = useIn(2, 12);
  const on = interpolate(f, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 540,
        width: CONTENT_W,
        background: "rgba(6,17,32,0.94)",
        borderTop: `3px solid ${C.line}`,
        padding: "24px 26px 28px",
        boxSizing: "border-box",
        opacity: p,
        transform: `translateY(${(1 - p) * 50}px)`,
      }}
    >
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 46, color: C.white, paddingBottom: 18, borderBottom: `2px solid ${C.line}` }}>
        Xuất sơ đồ
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "20px 0", borderBottom: `2px solid ${C.line}` }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.white }}>Ẩn tên miền &amp; Wi-Fi</div>
        <div style={{ width: 82, height: 42, background: on > 0.5 ? C.red : "#24405F", position: "relative", flexShrink: 0 }}>
          <div style={{ position: "absolute", top: 5, left: 5 + on * 38, width: 32, height: 32, background: "#fff" }} />
        </div>
      </div>
      <RedactedRow label="Tên miền" at={2} icon={<div style={{ width: 34, height: 34, border: `4px solid ${C.red}`, borderRadius: 17 }} />} />
      <RedactedRow label="SSID Wi-Fi" at={6} icon={<div style={{ width: 40, height: 28, border: `4px solid ${C.red}`, borderTop: "none" }} />} />
      <div style={{ marginTop: 24, fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.muted }}>
        Mặc định bật khi xuất file.
      </div>
    </div>
  );
};

const S7C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SERVER} dur={dur} from={6} pos="55% 50%" dim={0.66} />
    <Headline top={330} size={66} at={4}>
      Tự động ẩn domain thật và SSID
    </Headline>
    <ExportPanel />
  </Frame>
);

const FileTile: React.FC<{ label: string; at: number; tall?: boolean }> = ({ label, at, tall = false }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div
      style={{
        flex: 1,
        background: "rgba(6,17,32,0.94)",
        borderTop: `10px solid ${C.red}`,
        padding: 28,
        boxSizing: "border-box",
        opacity: p,
        transform: `translateY(${(1 - p) * 60}px)`,
      }}
    >
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 72, color: C.white, fontVariantNumeric: "tabular-nums" }}>{label}</div>
      <div style={{ marginTop: 18, height: tall ? 130 : 80, background: "#0C2340", border: `2px solid rgba(244,248,253,0.25)` }} />
      <div style={{ marginTop: 18, fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.muted, lineHeight: 1.2 }}>
        Ẩn sẵn tên miền &amp; SSID
      </div>
    </div>
  );
};

const S7D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={10} pos="50% 50%" dim={0.68} />
    <Headline top={330} size={66} at={4}>
      Xuất file PNG hoặc SVG
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 620, width: CONTENT_W, display: "flex", gap: 20 }}>
      <FileTile label="PNG" at={16} tall />
      <FileTile label="SVG" at={30} tall />
    </div>
    <Label top={1040} size={38} color={C.white} width={700}>
      Chia sẻ lên Reddit, wiki hay tài liệu nội bộ.
    </Label>
  </Frame>
);

const S7E: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SERVER} dur={dur} from={9.6} pos="50% 40%" dim={0.64} />
    <Headline top={330} size={76} at={4}>
      An toàn để chia sẻ
    </Headline>
    <Rule top={500} width={CONTENT_W} />
    <NumberRow n="01" text="Chạy nội bộ trong trình duyệt" top={600} at={14} size={52} />
    <NumberRow n="02" text="Tự động ẩn domain và SSID" top={810} at={38} size={52} />
    <NumberRow n="03" text="Xuất PNG hoặc SVG" top={1020} at={62} size={52} />
  </Frame>
);

const S7F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={SERVER} dur={dur} from={13} pos="50% 50%" dim={0.72} zoom={[1.1, 1.16]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 520, width: CONTENT_W, opacity: p }}>
        <LockMark size={90} />
        <div style={{ marginTop: 26, fontFamily: display, fontWeight: 800, fontSize: 92, lineHeight: 1.02, color: C.white }}>
          Dữ liệu
          <br />
          ở lại máy bạn
        </div>
        <div style={{ marginTop: 34, fontFamily: sans, fontWeight: 700, fontSize: 42, color: C.white }}>
          Xuất ảnh sạch tên miền và Wi-Fi.
        </div>
      </div>
    </Frame>
  );
};

const S7G: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={SERVER} dur={dur} from={15.5} pos="50% 40%" dim={0.76} zoom={[1.12, 1.16]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 560, width: CONTENT_W, opacity: p }}>
        <svg width={112} height={112} viewBox="0 0 100 100">
          <path d="M14 54 L40 80 L88 20" fill="none" stroke={C.red} strokeWidth="12" />
        </svg>
        <div style={{ marginTop: 24, fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1.02, color: C.white }}>
          Sẵn sàng
          <br />
          chia sẻ
        </div>
        <div style={{ marginTop: 30, fontFamily: mono, fontWeight: 700, fontSize: 50, color: C.white }}>PNG / SVG</div>
      </div>
    </Frame>
  );
};

const S7_LENS = [79, 90, 90, 90, 90, 53, 54];

export const S7: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S7A, S7B, S7C, S7D, S7E, S7F, S7G]}
    lens={S7_LENS}
    story={3}
    items={[
      { text: "Chạy nội bộ trong trình duyệt", at: 4 },
      { text: "Tự động ẩn domain thật và SSID", at: 180 },
      { text: "File xuất đã ẩn tên miền & SSID", at: 282 },
    ]}
  />
);

/* ================= scene 8: running from source ================= */

const CMDS = [
  "git clone https://github.com/Goblinmine/homelab-diagram.git",
  "cd homelab-diagram",
  "dotnet run --project src/HomelabDiagram.Server",
];

// The Terminal is mounted once so its typing never restarts across cuts.
const TERM_FROM = 89;
const TERM_LEN = 360;
const TYPE_START = TERM_FROM + 16;
export const TYPE_FRAMES = typingFrames(CMDS);

const S8A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={TYPE} dur={dur} from={0.5} pos="55% 45%" dim={0.58} />
    <Headline top={400} size={96} at={6} lineHeight={1.02}>
      Khởi chạy
      <br />
      từ mã nguồn
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 740, width: CONTENT_W, background: C.red, padding: "20px 24px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 42, color: "#fff" }}>Chưa có file zip đóng gói</div>
    </div>
    <Label top={860} size={40} color={C.white} width={700}>
      Yêu cầu .NET 11 SDK, chạy trực tiếp từ source.
    </Label>
  </Frame>
);

const S8B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={1.6} pos="50% 50%" dim={0.68} />
    <Headline top={330} size={62} at={2}>
      Khởi chạy từ mã nguồn
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 950, width: CONTENT_W, borderTop: `3px solid ${C.line}`, paddingTop: 22, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.white }}>
      Ba lệnh, chạy từ source.
    </div>
  </Frame>
);

const S8C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={4} pos="40% 50%" dim={0.7} />
    <Headline top={330} size={62} at={2}>
      Editor mở trong trình duyệt
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 950, width: CONTENT_W, borderTop: `3px solid ${C.line}`, paddingTop: 22, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.white }}>
      Yêu cầu .NET 11 SDK
    </div>
  </Frame>
);

const S8D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={TYPE} dur={dur} from={4.2} pos="62% 45%" dim={0.7} />
    <div style={{ position: "absolute", left: SAFE.left, top: 330, width: CONTENT_W, fontFamily: mono, fontWeight: 700, fontSize: 46, color: C.white, whiteSpace: "nowrap" }}>
      127.0.0.1:4780
    </div>
    <Rule top={398} width={CONTENT_W} color={C.red} h={6} />
    <div style={{ position: "absolute", left: SAFE.left, top: 950, width: CONTENT_W, borderTop: `3px solid ${C.line}`, paddingTop: 22, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.white }}>
      Lắng nghe cổng local
    </div>
  </Frame>
);

const S8E: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={6} pos="50% 50%" dim={0.7} />
    <Headline top={330} size={62} at={2}>
      Editor mở tại cổng local
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 950, width: CONTENT_W, borderTop: `3px solid ${C.line}`, paddingTop: 22, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.white }}>
      Đóng tab, server tự tắt sau khoảng 10 giây.
    </div>
  </Frame>
);

const S8F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={RACK} dur={dur} from={9} pos="50% 45%" dim={0.72} zoom={[1.1, 1.16]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 500, width: CONTENT_W, opacity: p }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 90, lineHeight: 1.02, color: C.white }}>
          Chạy trực tiếp
          <br />
          từ mã nguồn
        </div>
        <div style={{ marginTop: 34, height: 8, width: 280, background: C.red }} />
        <div style={{ marginTop: 40, fontFamily: mono, fontWeight: 700, fontSize: 50, color: C.white }}>.NET 11 SDK</div>
        <div style={{ marginTop: 16, fontFamily: mono, fontWeight: 700, fontSize: 50, color: C.muted }}>127.0.0.1:4780</div>
        <div style={{ marginTop: 44, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.white, lineHeight: 1.2 }}>
          Chưa có file zip đóng gói.
        </div>
      </div>
    </Frame>
  );
};

const S8_LENS = [89, 90, 90, 90, 90, 70];

export const S8: React.FC<{ len: number }> = () => (
  <Frame>
    <Sequence durationInFrames={S8_LENS[0]}>
      <S8A dur={S8_LENS[0]} />
    </Sequence>
    <Sequence from={S8_LENS[0]} durationInFrames={S8_LENS[1]}>
      <S8B dur={S8_LENS[1]} />
    </Sequence>
    <Sequence from={S8_LENS[0] + S8_LENS[1]} durationInFrames={S8_LENS[2]}>
      <S8C dur={S8_LENS[2]} />
    </Sequence>
    <Sequence from={S8_LENS[0] + S8_LENS[1] + S8_LENS[2]} durationInFrames={S8_LENS[3]}>
      <S8D dur={S8_LENS[3]} />
    </Sequence>
    <Sequence from={S8_LENS[0] + S8_LENS[1] + S8_LENS[2] + S8_LENS[3]} durationInFrames={S8_LENS[4]}>
      <S8E dur={S8_LENS[4]} />
    </Sequence>
    <Sequence from={S8_LENS[0] + S8_LENS[1] + S8_LENS[2] + S8_LENS[3] + S8_LENS[4]} durationInFrames={S8_LENS[5]}>
      <S8F dur={S8_LENS[5]} />
    </Sequence>
    <Sequence from={TERM_FROM} durationInFrames={TERM_LEN} layout="none">
      <div style={{ position: "absolute", left: SAFE.left, top: 440, width: CONTENT_W }}>
        <Terminal
          cmds={CMDS}
          width={CONTENT_W}
          fontSize={40}
          minHeight={470}
          bg="rgba(4,10,20,0.94)"
          fg="#F4F8FD"
          accent={C.red}
        />
      </div>
    </Sequence>
    <Ticker block={3} />
    <Strap
      story={3}
      items={[
        { text: "Yêu cầu .NET 11 SDK", at: 4 },
        { text: "Lắng nghe cổng local", at: 270 },
      ]}
    />
    <WipeIn />
  </Frame>
);

/* ================= scene 9: it stops when you close the tab ================= */

const S9A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={CLOSE} dur={dur} from={0} pos="50% 45%" dim={0.55} />
    <Headline top={360} size={92} at={6} lineHeight={1.02}>
      Tự tắt khi đóng trình duyệt
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 720, display: "flex", alignItems: "baseline", gap: 22 }}>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 300, lineHeight: 0.8, color: C.red, fontVariantNumeric: "tabular-nums" }}>10</div>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 88, color: C.white }}>giây</div>
    </div>
    <Label top={1040} size={42} color={C.white} width={680}>
      Server local tự dừng sau khoảng 10 giây.
    </Label>
  </Frame>
);

const CountRing: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 92], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => t });
  const r = 150;
  const circ = 2 * Math.PI * r;
  const left = Math.max(0, Math.ceil(10 * (1 - p)));
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ position: "relative", width: 360, height: 360 }}>
        <svg width="360" height="360" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="180" cy="180" r={r} fill="none" stroke="rgba(244,248,253,0.18)" strokeWidth="16" />
          <circle
            cx="180"
            cy="180"
            r={r}
            fill="none"
            stroke={C.red}
            strokeWidth="16"
            strokeDasharray={`${circ}`}
            strokeDashoffset={circ * p}
            strokeLinecap="butt"
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 800, fontSize: 130, color: C.white, fontVariantNumeric: "tabular-nums" }}>
          {left}
        </div>
      </div>
      <div style={{ marginTop: 10, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.muted }}>giây còn lại</div>
    </div>
  );
};

const S9B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={CLOSE} dur={dur} from={2} pos="50% 55%" dim={0.66} />
    <Headline top={330} size={70} at={2}>
      Server tắt sau 10s đóng tab
    </Headline>
    <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", justifyContent: "center" }}>
      <CountRing />
    </div>
    <Label top={1080} size={40} color={C.white} width={700}>
      Server dừng hẳn khi tab đóng.
    </Label>
  </Frame>
);

const TabClose: React.FC = () => {
  const f = useCurrentFrame();
  const squeeze = interpolate(f, [40, 86], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  const off = interpolate(f, [50, 92], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ position: "absolute", left: SAFE.left, top: 620, width: CONTENT_W }}>
      <div
        style={{
          height: 110,
          border: `4px solid ${C.white}`,
          background: "rgba(6,17,32,0.9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 26px",
          boxSizing: "border-box",
          width: `${100 * (0.4 + 0.6 * squeeze)}%`,
          opacity: 0.4 + 0.6 * squeeze,
          overflow: "hidden",
        }}
      >
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 38, color: C.white }}>127.0.0.1:4780</div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 54, color: C.red }}>×</div>
      </div>
      <div style={{ marginTop: 44, display: "flex", alignItems: "center", gap: 20, opacity: 1 - off }}>
        <div style={{ width: 72, height: 72, background: C.red }} />
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 56, color: C.white }}>server tắt</div>
      </div>
    </div>
  );
};

const S9C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={CLOSE} dur={dur} from={3.4} pos="42% 50%" dim={0.72} />
    <Headline top={330} size={70} at={2}>
      Đóng tab là dừng
    </Headline>
    <TabClose />
    <Label top={980} size={38} color={C.muted} width={700}>
      Chỉ chạy trên 127.0.0.1, không mở ra ngoài.
    </Label>
  </Frame>
);

const S9D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={12} pos="50% 50%" dim={0.7} />
    <Headline top={330} size={66} at={4}>
      Lưu video để dựng thử
    </Headline>
    <ProjectCard top={560} at={12} compact />
    <Label top={930} size={38} color={C.white} width={700}>
      Mã nguồn mở, chạy bằng .NET 11 SDK.
    </Label>
  </Frame>
);

const S9E: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={SWITCH} dur={dur} from={14} pos="50% 45%" dim={0.74} zoom={[1.08, 1.14]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 520, width: CONTENT_W, transform: `scale(${1.05 - 0.05 * p})`, transformOrigin: "left center" }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: C.red }}>Lưu video</div>
        <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 124, lineHeight: 1, color: C.white }}>
          để dựng thử
        </div>
        <div style={{ marginTop: 40, height: 10, width: 460, background: C.red }} />
      </div>
    </Frame>
  );
};

const S9F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={RACK} dur={dur} from={16} pos="50% 50%" dim={0.74} zoom={[1.08, 1.14]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 500, width: CONTENT_W, transform: `scale(${1.05 - 0.05 * p})`, transformOrigin: "left center" }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: C.red }}>Theo dõi</div>
        <div style={{ marginTop: 10, fontFamily: display, fontWeight: 800, fontSize: 132, lineHeight: 0.98, color: C.white }}>
          thôi kéo
          <br />
          từng pixel
        </div>
        <div style={{ marginTop: 40, height: 10, width: 460, background: C.red }} />
      </div>
    </Frame>
  );
};

const S9G: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={CLOSE} dur={dur} from={4.6} pos="50% 50%" dim={0.78} zoom={[1.1, 1.14]} />
    <div style={{ position: "absolute", left: SAFE.left, top: 480, width: CONTENT_W }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 42, color: C.red }}>homelab-diagram</div>
        <div style={{ marginTop: 18, fontFamily: display, fontWeight: 800, fontSize: 88, lineHeight: 1.02, color: C.white }}>
          Tự tắt khi đóng trình duyệt
        </div>
        <div style={{ marginTop: 36, height: 8, width: 300, background: C.red }} />
        <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 14, fontFamily: display, fontWeight: 800, fontSize: 58, color: C.white }}>
          <StarIcon size={44} />
          <span style={{ fontVariantNumeric: "tabular-nums" }}>2.121</span>
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.muted }}>sao</span>
        </div>
        <div style={{ marginTop: 22, fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.muted }}>
          MIT · C# · Blazor
        </div>
      </div>
  </Frame>
);

const S9_LENS = [82, 90, 90, 90, 90, 90, 90];

export const S9: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S9A, S9B, S9C, S9D, S9E, S9F, S9G]}
    lens={S9_LENS}
    story={3}
    items={[
      { text: "Chạy local trên 127.0.0.1", at: 4 },
      { text: "Lưu video và theo dõi ngay", at: 352 },
    ]}
  />
);

export const LENS_C = {
  s7: S7_LENS,
  s8: S8_LENS,
  s9: S9_LENS,
  typeStart: TYPE_START,
  typeFrames: TYPE_FRAMES,
};
