import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Series, interpolate, useCurrentFrame } from "remotion";
import {
  BRAND_SPACE,
  Brand,
  CONTENT_W,
  Music,
  SAFE,
  Sfx,
  Terminal,
  TYPE_DELAY,
  TikTokGuide,
  Voice,
  buildUp,
  beatmap,
  enter,
  easeOut,
  hit,
  sectionAt,
  snap,
  typingFrames,
  useIn,
  type VideoDef,
  type VideoProps,
} from "../../kit";
import beats from "./beatmap.json";
import VO from "./durations.json";
import { C, a, display, mono, SLUG } from "./palette";

const MAP = beatmap(beats);

// Scene lengths come from timeline.json (authoritative when present), in order.
const LENS = [4.374, 8.214, 12.211, 11.166, 9.494, 7.248, 9.181, 9.416, 10, 8.371, 8.591].map(
  (s) => Math.round(s * 60),
);
const STARTS = LENS.map((_, i) => LENS.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = LENS.reduce((a, b) => a + b, 0);

const VOICE_RANGES: [number, number][] = (() => {
  const ids = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11"] as const;
  return ids.map((id, i) => [STARTS[i], STARTS[i] + Math.round((VO[id] ?? 3) * 60)] as [number, number]);
})();

// ---- shared ops-console building blocks ---------------------------------

const Bg: React.FC<{ g: number; children?: ReactNode }> = ({ g, children }) => {
  const e = sectionAt(MAP, g).energy;
  const pump =
    e > 0.65
      ? 0.03 * hit(MAP.beats, g, 10) + 0.03 * hit(MAP.downbeats, g, 10)
      : 0.008 * hit(MAP.downbeats, g, 12);
  const rise = buildUp(MAP, g, 8);
  const size = 132;
  const offset = (g * 0.4) % size;
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <AbsoluteFill
        style={{
          transform: `scale(${1 + pump + rise * 0.05})`,
          opacity: 0.5,
          filter: `brightness(${1 + rise * 0.25})`,
        }}
      >
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width={size} height={size} patternUnits="userSpaceOnUse" x={-offset} y={-offset}>
              <path d={`M ${size} 0 L 0 0 0 ${size}`} fill="none" stroke={C.line} strokeWidth={1.5} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{ background: `radial-gradient(120% 60% at 50% -10%, ${C.blue}26 0%, transparent 60%)` }}
      />
      <AbsoluteFill
        style={{ background: `radial-gradient(140% 70% at 50% 115%, ${C.cyan}14 0%, transparent 55%)` }}
      />
      {children}
    </AbsoluteFill>
  );
};

const Panel: React.FC<{
  p: number;
  title?: string;
  right?: string;
  accent?: string;
  style?: CSSProperties;
  children: ReactNode;
}> = ({ p, title, right, accent = C.blue, style, children }) => (
  <div
    style={{
      ...enter(p, 20),
      background: `linear-gradient(180deg, ${C.panel} 0%, ${C.panel2} 100%)`,
      border: `1.5px solid ${C.line2}`,
      borderRadius: 24,
      padding: "26px 28px",
      position: "relative",
      overflow: "hidden",
      ...style,
    }}
  >
    {(title || right) && (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
        }}
      >
        {title && (
          <div style={{ fontFamily: mono, fontSize: 34, color: C.steel, letterSpacing: "0.04em" }}>
            {title}
          </div>
        )}
        {right && <div style={{ fontFamily: mono, fontSize: 34, color: accent }}>{right}</div>}
      </div>
    )}
    {children}
  </div>
);

const StatusDot: React.FC<{ color: string }> = ({ color }) => (
  <span
    style={{
      width: 18,
      height: 18,
      borderRadius: 9,
      background: color,
      display: "inline-block",
      boxShadow: `0 0 14px ${color}`,
      flexShrink: 0,
    }}
  />
);

const pad = (extra = 0): CSSProperties => ({
  padding: `${SAFE.top + extra}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
});

// ---- scenes -------------------------------------------------------------

const Hook: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 16);
  const spec = useIn(12, 16);
  const foot = useIn(28, 14);
  return (
    <Bg g={g}>
      <div style={{ ...pad(BRAND_SPACE), display: "flex", flexDirection: "column", gap: 30 }}>
        <div
          style={{
            ...enter(head, 24),
            fontFamily: display,
            fontWeight: 700,
            fontSize: 84,
            lineHeight: 1.03,
            color: C.txt,
            textWrap: "balance",
          }}
        >
          Panel <span style={{ color: C.red }}>không mở</span> cổng public
        </div>
        <Panel
          p={spec}
          title="SIGN-UP"
          right="KHÔNG CÓ"
          accent={C.red}
          style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <StatusDot color={C.red} />
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 56, color: C.txt }}>
              Không có trang đăng ký
            </div>
          </div>
        </Panel>
        <Panel
          p={spec}
          title="TRUY CẬP"
          right="SSH TUNNEL"
          accent={C.green}
          style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <StatusDot color={C.green} />
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 56, color: C.txt }}>
              Chỉ vào qua SSH tunnel
            </div>
          </div>
        </Panel>
        <div style={{ ...enter(foot, 20) }}>
          <div style={{ fontFamily: mono, fontSize: 36, color: C.dim }}>
            self-host · một binary Go · AGPL-3.0
          </div>
        </div>
      </div>
    </Bg>
  );
};

const Reveal: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const F = useCurrentFrame();
  const g = F + start;
  const slam = snap(MAP.downbeats, start + 200) - start;
  const logoIn = useIn(6, 16);
  const punch = interpolate(F, [slam, slam + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const head = useIn(0, 12);
  const tag = useIn(10, 12);
  const line = useIn(20, 14);
  const facts = useIn(slam + 6, 14);
  const flash = F >= slam && F < slam + 3 ? 1 : 0;
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <div
          style={{
            ...enter(head, 20),
            fontFamily: display,
            fontWeight: 700,
            fontSize: 88,
            lineHeight: 1.04,
            color: C.txt,
            textAlign: "center",
            textWrap: "balance",
          }}
        >
          josjis: một binary Go
        </div>
        <div style={{ ...enter(tag, 16), display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 34, color: C.steel }}>mroyyan/josjis</span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 34,
              color: C.green,
              border: `2px solid ${C.green}`,
              borderRadius: 12,
              padding: "4px 14px",
            }}
          >
            AGPL-3.0
          </span>
        </div>
        <div
          style={{
            opacity: logoIn,
            transform: `translateY(${(1 - logoIn) * 50}px) scale(${1 + punch * 0.06})`,
            width: 300,
            height: 300,
            borderRadius: 48,
            overflow: "hidden",
            border: `3px solid ${C.line2}`,
            background: C.panel2,
            boxShadow: logoIn > 0 ? `0 0 60px ${C.blue}55` : "none",
          }}
        >
          <Img src={a("repos/mroyyan.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ opacity: line, fontFamily: display, fontWeight: 600, fontSize: 48, color: C.cyan, textAlign: "center", lineHeight: 1.3 }}>
          Cài xong để trống
        </div>
        <div style={{ opacity: facts, fontFamily: mono, fontSize: 36, color: C.amber }}>
          ★ 88 <span style={{ color: C.dim, fontSize: 34 }}>sao GitHub</span>
        </div>
      </div>
      {flash > 0 && <AbsoluteFill style={{ background: C.blue, opacity: 0.5 * flash }} />}
    </Bg>
  );
};

const CATS = [
  {
    label: "WEB SERVER",
    items: [
      { n: "Caddy", c: "#1F88C0" },
      { n: "Nginx", c: "#009639" },
      { n: "Apache", c: "#D22128" },
    ],
  },
  {
    label: "RUNTIME",
    items: [
      { n: "PHP", c: "#777BB4" },
      { n: "Go", c: "#00ADD8" },
      { n: "Node.js", c: "#5FA04E" },
      { n: "Python", c: "#3776AB" },
    ],
  },
  {
    label: "DATA",
    items: [
      { n: "MariaDB", c: "#7CC7E8" },
      { n: "PostgreSQL", c: "#7B9CFF" },
      { n: "Redis", c: "#FF6B5E" },
    ],
  },
];

const Services: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const F = useCurrentFrame();
  const g = F + start;
  const head = useIn(0, 14);
  const p0 = useIn(14, 12);
  const p1 = useIn(24, 12);
  const drop = snap(MAP.drops, 0);
  const dropLocal = drop - start;
  const p2 = interpolate(F, [Math.max(0, dropLocal - 2), dropLocal + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const flash = dropLocal > 0 && F >= dropLocal && F < dropLocal + 3 ? 1 : 0;
  const ps = [p0, p1, p2];
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ ...enter(head, 22), fontFamily: display, fontWeight: 700, fontSize: 84, lineHeight: 1.04, color: C.txt, textWrap: "balance" }}>
          Web, WordPress, database, Docker
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {CATS.map((cat, i) => (
            <Panel key={cat.label} p={ps[i]} title={cat.label}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                {cat.items.map((it) => (
                  <span
                    key={it.n}
                    style={{
                      fontFamily: mono,
                      fontSize: 34,
                      color: it.c,
                      border: `2px solid ${it.c}`,
                      borderRadius: 14,
                      padding: "7px 16px",
                    }}
                  >
                    {it.n}
                  </span>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </div>
      {flash > 0 && <AbsoluteFill style={{ background: C.blue, opacity: 0.4 * flash }} />}
    </Bg>
  );
};

const Ram: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 14);
  const mem = useIn(16, 16);
  const t1 = useIn(30, 12);
  const t2 = useIn(44, 12);
  return (
    <Bg g={g}>
      <AbsoluteFill style={{ opacity: 0.4 }}>
        <OffthreadVideo
          muted
          src={a("footage/server-room-blinking-lights-pixabay-14900.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,11,18,0.5) 0%, rgba(7,11,18,0.9) 100%)" }} />
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ ...enter(head, 22), fontFamily: display, fontWeight: 700, fontSize: 84, lineHeight: 1.04, color: C.txt, textWrap: "balance" }}>
          Vài chục MB lúc rảnh
        </div>
        <Panel p={mem} title="MEMORY" right="IDLE" accent={C.green}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <StatusDot color={C.green} />
            <div style={{ fontFamily: display, fontWeight: 700, fontSize: 72, color: C.green }}>
              vài chục MB
            </div>
          </div>
        </Panel>
        <Panel p={t1} title="256 MB" right="ĐỦ" accent={C.blue}>
          <div style={{ fontFamily: display, fontWeight: 600, fontSize: 44, color: C.txt }}>
            panel + một site nhỏ
          </div>
        </Panel>
        <Panel p={t2} title="512 MB" right="WORDPRESS" accent={C.cyan}>
          <div style={{ fontFamily: display, fontWeight: 600, fontSize: 44, color: C.txt }}>
            WordPress từ 512 MB
          </div>
        </Panel>
      </div>
    </Bg>
  );
};

const Auth: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 14);
  const p1 = useIn(14, 16);
  const p2 = useIn(28, 16);
  const p3 = useIn(42, 16);
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ ...enter(head, 22), fontFamily: display, fontWeight: 700, fontSize: 84, lineHeight: 1.04, color: C.txt, textWrap: "balance" }}>
          Không nghe trên IP public
        </div>
        <Panel p={p1} title="ĐĂNG NHẬP" right="2FA" accent={C.green}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.txt }}>
              mật khẩu + mã authenticator
            </div>
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.cyan }}>
              hoặc passkey
            </div>
          </div>
        </Panel>
        <Panel p={p2} title="BIND" right="REFUSE" accent={C.red}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <StatusDot color={C.red} />
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.red }}>
              từ chối nghe trên địa chỉ public
            </div>
          </div>
        </Panel>
        <Panel p={p3} title="TRUY CẬP" right="SSH / LAN" accent={C.blue}>
          <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.txt }}>
            SSH tunnel · mạng riêng
          </div>
        </Panel>
      </div>
    </Bg>
  );
};

const Audit: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 14);
  const root = useIn(12, 16);
  const audit = useIn(30, 16);
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ ...enter(head, 22), fontFamily: display, fontWeight: 700, fontSize: 80, lineHeight: 1.04, color: C.txt, textWrap: "balance" }}>
          Root chỉ làm việc trong danh sách
        </div>
        <Panel p={root} title="ROOT AGENT" right="WHITELIST" accent={C.green}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: mono, fontSize: 36, color: C.green }}>✓ danh sách việc đã kiểm tra</div>
            <div style={{ fontFamily: mono, fontSize: 36, color: C.red }}>✕ không chạy lệnh tùy ý</div>
          </div>
        </Panel>
        <Panel p={audit} title="AUDIT LOG" right="CHỐNG SỬA LÉN" accent={C.amber}>
          <div style={{ fontFamily: mono, fontSize: 36, color: C.amber }}>
            ▪ audit log chống sửa lén
          </div>
        </Panel>
      </div>
    </Bg>
  );
};

const Firewall: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 14);
  const p1 = useIn(14, 16);
  const p2 = useIn(40, 16);
  const phase = (g - start) % 120;
  const revert = phase > 90;
  const barW = Math.min(1, phase / 90);
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ ...enter(head, 22), fontFamily: display, fontWeight: 700, fontSize: 80, lineHeight: 1.04, color: C.txt, textWrap: "balance" }}>
          Firewall sai thì tự quay lại
        </div>
        <Panel p={p1} title="FIREWALL" right="REVERT" accent={C.amber}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 42, color: C.txt }}>
              Không xác nhận thì tự hoàn tác
            </div>
            <StatusDot color={revert ? C.amber : C.green} />
          </div>
          <div style={{ marginTop: 16, height: 14, borderRadius: 7, background: C.panel2, overflow: "hidden", border: `1px solid ${C.line2}` }}>
            <div
              style={{
                height: "100%",
                width: "100%",
                background: revert ? C.green : C.amber,
                transform: `scaleX(${barW})`,
                transformOrigin: "left",
              }}
            />
          </div>
        </Panel>
        <Panel p={p2} title="BACKUP" right="S3" accent={C.blue}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.txt }}>
              mã hóa ngay trên máy
            </div>
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.cyan }}>
              đẩy S3 được
            </div>
          </div>
        </Panel>
      </div>
    </Bg>
  );
};

const CMDS_S8 = [
  "curl -fsSLO https://github.com/mroyyan/josjis/releases/latest/download/install.sh",
  "less install.sh",
  "sudo sh install.sh",
];

const Install: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 12);
  const os = useIn(14, 12);
  const term = useIn(26, 14);
  return (
    <Bg g={g}>
      <AbsoluteFill style={{ opacity: 0.28 }}>
        <OffthreadVideo
          muted
          src={a("footage/developer-typing-in-terminal-pixabay-4733.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,11,18,0.84) 0%, rgba(7,11,18,0.94) 100%)" }} />
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ ...enter(head, 20), fontFamily: display, fontWeight: 700, fontSize: 80, color: C.txt, textWrap: "balance" }}>
          Tải, đọc, rồi chạy
        </div>
        <div style={{ ...enter(os, 16), display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["Debian 12/13", "Ubuntu 24.04", "amd64 · arm64"].map((t) => (
            <span
              key={t}
              style={{ fontFamily: mono, fontSize: 34, color: C.steel, border: `2px solid ${C.line2}`, borderRadius: 14, padding: "6px 16px" }}
            >
              {t}
            </span>
          ))}
        </div>
        <div style={{ ...enter(term, 22) }}>
          <Terminal cmds={CMDS_S8} width={CONTENT_W} fontSize={34} minHeight={0} bg={C.panel} fg={C.txt} accent={C.cyan} />
        </div>
      </div>
    </Bg>
  );
};

const CMDS_S9 = [
  "sudo -u josjis josjis init-admin --data /var/lib/josjis",
  "sudo systemctl enable --now josjis-agent josjis-panel",
  "ssh -L 8888:127.0.0.1:8888 you@your-server",
];

const Tunnel: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 12);
  const term = useIn(12, 14);
  const url = useIn(34, 16);
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ ...enter(head, 20), fontFamily: display, fontWeight: 700, fontSize: 80, color: C.txt, textWrap: "balance" }}>
          Vào qua cổng 8888
        </div>
        <div style={{ ...enter(term, 20) }}>
          <Terminal cmds={CMDS_S9} width={CONTENT_W} fontSize={34} minHeight={0} bg={C.panel} fg={C.txt} accent={C.cyan} />
        </div>
        <Panel p={url} title="PANEL UP" right="LOCAL" accent={C.green}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <StatusDot color={C.green} />
            <div style={{ fontFamily: mono, fontSize: 38, color: C.green }}>http://127.0.0.1:8888</div>
          </div>
        </Panel>
      </div>
    </Bg>
  );
};

const Beta: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 14);
  const p1 = useIn(14, 16);
  const p2 = useIn(30, 16);
  return (
    <Bg g={g}>
      <div style={{ ...pad(50), display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ ...enter(head, 22), fontFamily: display, fontWeight: 700, fontSize: 80, lineHeight: 1.04, color: C.txt, textWrap: "balance" }}>
          Beta, chưa audit bên ngoài
        </div>
        <Panel p={p1} title="STATUS" right="BETA" accent={C.amber}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <StatusDot color={C.amber} />
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.amber }}>
              chưa có security review ngoài
            </div>
          </div>
        </Panel>
        <Panel p={p2} title="KHUYẾN NGHỊ" right="TEST" accent={C.red}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <StatusDot color={C.red} />
            <div style={{ fontFamily: display, fontWeight: 600, fontSize: 40, color: C.txt }}>
              thử trên VPS phụ trước
            </div>
          </div>
        </Panel>
      </div>
    </Bg>
  );
};

const EndCard: React.FC<{ start: number; len: number }> = ({ start, len }) => {
  const g = start + useCurrentFrame();
  const head = useIn(0, 16);
  const chip = useIn(14, 14);
  const cta = useIn(30, 14);
  return (
    <Bg g={g}>
      <div style={{ ...pad(60), display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
        <div
          style={{
            ...enter(head, 24),
            fontFamily: display,
            fontWeight: 700,
            fontSize: 88,
            lineHeight: 1.04,
            color: C.txt,
            textAlign: "center",
            textWrap: "balance",
          }}
        >
          Lưu lại để thử
        </div>
        <div style={{ ...enter(chip, 18), display: "flex", alignItems: "center", gap: 16 }}>
          <Img src={a("repos/mroyyan.png")} style={{ width: 92, height: 92, borderRadius: 22, border: `2px solid ${C.line2}` }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: display, fontWeight: 700, fontSize: 52, color: C.txt }}>josjis</div>
            <div style={{ fontFamily: mono, fontSize: 34, color: C.steel }}>panel nhẹ · kín cho VPS</div>
          </div>
        </div>
        <div style={{ ...enter(cta, 16), fontFamily: mono, fontSize: 40, color: C.cyan }}>theo dõi kênh nhé</div>
      </div>
    </Bg>
  );
};

const JosjisPanel: React.FC<VideoProps> = ({ guide }) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence name="Hook" durationInFrames={LENS[0]}>
        <Hook start={STARTS[0]} len={LENS[0]} />
        <Voice slug={SLUG} id="s1" />
        <Sfx id="thud" volume={0.5} />
        <Brand />
      </Series.Sequence>
      <Series.Sequence name="Reveal" durationInFrames={LENS[1]}>
        <Reveal start={STARTS[1]} len={LENS[1]} />
        <Voice slug={SLUG} id="s2" />
        <Sfx id="whoosh" />
        <Sfx id="pop" at={snap(MAP.downbeats, STARTS[1] + 200) - STARTS[1]} volume={0.3} />
      </Series.Sequence>
      <Series.Sequence name="Services" durationInFrames={LENS[2]}>
        <Services start={STARTS[2]} len={LENS[2]} />
        <Voice slug={SLUG} id="s3" />
        <Sfx id="whoosh" />
        <Sfx id="thud" at={snap(MAP.drops, 0) - STARTS[2]} volume={0.4} />
      </Series.Sequence>
      <Series.Sequence name="Ram" durationInFrames={LENS[3]}>
        <Ram start={STARTS[3]} len={LENS[3]} />
        <Voice slug={SLUG} id="s4" />
        <Sfx id="whoosh" />
      </Series.Sequence>
      <Series.Sequence name="Auth" durationInFrames={LENS[4]}>
        <Auth start={STARTS[4]} len={LENS[4]} />
        <Voice slug={SLUG} id="s5" />
        <Sfx id="whoosh" />
        <Sfx id="ding" at={12} volume={0.3} />
      </Series.Sequence>
      <Series.Sequence name="Audit" durationInFrames={LENS[5]}>
        <Audit start={STARTS[5]} len={LENS[5]} />
        <Voice slug={SLUG} id="s6" />
        <Sfx id="whoosh" />
        <Sfx id="pop" at={12} volume={0.25} />
      </Series.Sequence>
      <Series.Sequence name="Firewall" durationInFrames={LENS[6]}>
        <Firewall start={STARTS[6]} len={LENS[6]} />
        <Voice slug={SLUG} id="s7" />
        <Sfx id="whoosh" />
      </Series.Sequence>
      <Series.Sequence name="Install" durationInFrames={LENS[7]}>
        <Install start={STARTS[7]} len={LENS[7]} />
        <Voice slug={SLUG} id="s8" />
        <Sfx id="whoosh" />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(CMDS_S8)} volume={0.25} />
      </Series.Sequence>
      <Series.Sequence name="Tunnel" durationInFrames={LENS[8]}>
        <Tunnel start={STARTS[8]} len={LENS[8]} />
        <Voice slug={SLUG} id="s9" />
        <Sfx id="whoosh" />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(CMDS_S9)} volume={0.25} />
      </Series.Sequence>
      <Series.Sequence name="Beta" durationInFrames={LENS[9]}>
        <Beta start={STARTS[9]} len={LENS[9]} />
        <Voice slug={SLUG} id="s10" />
        <Sfx id="whoosh" />
      </Series.Sequence>
      <Series.Sequence name="End card" durationInFrames={LENS[10]}>
        <EndCard start={STARTS[10]} len={LENS[10]} />
        <Voice slug={SLUG} id="s11" />
        <Sfx id="whoosh" />
        <Sfx id="ding" at={28} volume={0.3} />
      </Series.Sequence>
    </Series>
    <Music slug={SLUG} total={TOTAL} voiceRanges={VOICE_RANGES} />
    {guide && <TikTokGuide />}
  </AbsoluteFill>
);

export const video: VideoDef = {
  id: SLUG,
  component: JosjisPanel,
  durationInFrames: TOTAL,
};
