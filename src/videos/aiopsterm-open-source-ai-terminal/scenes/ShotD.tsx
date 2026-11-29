import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import {
  siClaudecode,
  siKimi,
  siKubernetes,
  siMysql,
  siPostgresql,
  siSqlite,
} from "simple-icons";
import { C, a, quiz } from "../palette";
import { Confetti, Flash, Glyph, Panel, Set } from "../parts";

// s6–s9: the capability round on the same stage screen.
// s6 = 532, s7 = 560, s8 = 637, s9 = 570 → 2299 frames.

const S7 = 532;
const S8 = 1092;
const S9 = 1729;

const ease = Easing.bezier(0.23, 1, 0.32, 1);
const p = (t: number, at: number, dur = 14) =>
  interpolate(t, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

const Board: React.FC<{
  t: number;
  title: string;
  tint: string;
  children: React.ReactNode;
  line1: string;
  at1: number;
  line2: string;
  at2: number;
}> = ({ t, title, tint, children, line1, at1, line2, at2 }) => {
  const head = p(t, 0, 10);
  const screen = p(t, 4, 16);
  const b1 = p(t, at1, 14);
  const b2 = p(t, at2, 14);
  return (
    <>
      <Panel
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 126,
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: head,
          transform: `translateY(${(1 - head) * -22}px)`,
        }}
        glow={0.4}
      >
        <div style={{ width: 12, height: 76, borderRadius: 6, background: tint, flexShrink: 0 }} />
        <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.06, color: C.cream, textWrap: "balance" }}>
          {title}
        </div>
      </Panel>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 146,
          height: 820,
          borderRadius: 34,
          border: `4px solid ${C.gold}`,
          background: "linear-gradient(180deg, rgba(38,23,94,0.97), rgba(16,9,44,0.97))",
          padding: 22,
          boxSizing: "border-box",
          opacity: screen,
          transform: `translateY(${(1 - screen) * 30}px) scale(${0.97 + screen * 0.03})`,
          boxShadow: "inset 0 2px 0 rgba(255,231,155,0.2)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {children}
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 990 }}>
        <Line text={line1} p={b1} />
        <Line text={line2} p={b2} style={{ marginTop: 16 }} />
      </div>
    </>
  );
};

const Line: React.FC<{ text: string; p: number; style?: React.CSSProperties }> = ({
  text,
  p: v,
  style,
}) => (
  <div
    style={{
      height: 90,
      borderRadius: 22,
      borderLeft: `8px solid ${C.gold}`,
      background: "rgba(29,17,74,0.9)",
      display: "flex",
      alignItems: "center",
      padding: "0 22px",
      fontSize: 38,
      fontWeight: 700,
      color: C.cream,
      lineHeight: 1.1,
      boxSizing: "border-box",
      opacity: v,
      transform: `translateX(${(1 - v) * -28}px)`,
      ...style,
    }}
  >
    {text}
  </div>
);

// ── s6: JumpServer ───────────────────────────────────────────────────────────
const ASSETS = ["SSH", "RDP", "Kubernetes", "Database", "Website"];

const JumpServer: React.FC<{ t: number }> = ({ t }) => {
  const connected = t > 392;
  return (
    <Board
      t={t}
      title="Đồng bộ trực tiếp JumpServer"
      tint={C.teal}
      line1="Tích hợp tài sản JumpServer"
      at1={60}
      line2="Nhấp đúp chuột để kết nối"
      at2={250}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "4px 8px 16px" }}>
        <Img src={a("repos/jumpserver.png")} style={{ width: 78, height: 78, borderRadius: 18 }} />
        <div>
          <div style={{ fontSize: 46, fontWeight: 800, color: C.cream, lineHeight: 1 }}>JumpServer</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.teal }}>Tài sản đã đồng bộ</div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            fontSize: 34,
            fontWeight: 700,
            color: C.teal,
            border: `2px solid ${C.teal}`,
            borderRadius: 18,
            padding: "6px 14px",
          }}
        >
          {connected ? "Đã kết nối" : "Đang đồng bộ"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {ASSETS.map((name, i) => {
          const ap = p(t, 4 + i * 4, 12);
          const isSsh = i === 0;
          return (
            <div
              key={name}
              style={{
                height: 104,
                borderRadius: 20,
                border: `2px solid ${isSsh && connected ? C.green : "rgba(43,192,175,0.4)"}`,
                background:
                  isSsh && connected
                    ? "linear-gradient(90deg, rgba(50,110,40,0.65), rgba(25,50,26,0.6))"
                    : "rgba(20,13,52,0.72)",
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "0 20px",
                boxSizing: "border-box",
                opacity: ap,
                transform: `translateX(${(1 - ap) * -60}px)`,
                position: "relative",
                boxShadow: isSsh && connected ? `0 0 26px rgba(95,201,75,0.35)` : undefined,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  background: "rgba(43,192,175,0.16)",
                  border: `2px solid ${C.teal}`,
                  color: C.teal,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 34,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {name[0]}
              </div>
              <div style={{ fontSize: 42, fontWeight: 800, color: C.cream }}>{name}</div>
              {isSsh && connected && (
                <div style={{ marginLeft: "auto", fontSize: 34, fontWeight: 800, color: C.greenHot }}>
                  ✓ Đã kết nối
                </div>
              )}
              {isSsh && !connected && (
                <div
                  style={{
                    marginLeft: "auto",
                    fontSize: 34,
                    fontWeight: 700,
                    color: C.mute,
                    opacity: t > 250 ? 1 : 0,
                  }}
                >
                  nhấp đúp
                </div>
              )}
              {isSsh && t > 262 && t < 392 && (
                <ClickPointer t={t - 262} />
              )}
            </div>
          );
        })}
      </div>
    </Board>
  );
};

const ClickPointer: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.floor(t / 22);
  const local = t % 22;
  const ring = local < 12 ? local / 12 : 0;
  const move = interpolate(t, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <div
      style={{
        position: "absolute",
        right: 40,
        top: 52 - move * 8,
        width: 44,
        height: 44,
      }}
    >
      {n < 2 && (
        <div
          style={{
            position: "absolute",
            left: -14 - ring * 26,
            top: -14 - ring * 26,
            width: 72 + ring * 52,
            height: 72 + ring * 52,
            borderRadius: "50%",
            border: `4px solid ${C.goldHot}`,
            opacity: 1 - ring,
          }}
        />
      )}
      <svg width="44" height="50" viewBox="0 0 22 26">
        <path
          d="M3 2 19 13l-7.4 1.4L15 23l-3.6 1.4-3.2-8.6L3 20V2Z"
          fill={C.cream}
          stroke={C.ink}
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
};

// ── s7: Kubernetes ───────────────────────────────────────────────────────────
const KINDS = ["Pod", "Deployment", "Service", "Node", "ConfigMap", "Namespace"];

const Kubernetes: React.FC<{ t: number }> = ({ t }) => {
  const kube = p(t, 20, 18);
  const grid = p(t, 60, 16);
  const tabs = ["Logs", "Describe", "kubectl riêng"];
  return (
    <Board
      t={t}
      title="Quản trị cụm Kubernetes"
      tint={C.blue}
      line1="Nhập kubeconfig nhanh chóng"
      at1={50}
      line2="Xem logs, describe và kubectl riêng"
      at2={260}
    >
      <div
        style={{
          height: 150,
          borderRadius: 24,
          border: `3px dashed ${C.blue}`,
          background: "rgba(28,36,86,0.6)",
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "0 22px",
          boxSizing: "border-box",
          opacity: kube,
          transform: `translateY(${(1 - kube) * -26}px)`,
        }}
      >
        <div
          style={{
            width: 86,
            height: 86,
            borderRadius: 22,
            background: "rgba(10,5,28,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Glyph icon={siKubernetes} size={54} color={C.blue} />
        </div>
        <div>
          <div style={{ fontSize: 42, fontWeight: 800, color: C.cream }}>kubeconfig</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.blue }}>đã nạp vào cụm</div>
        </div>
      </div>

      <div
        style={{
          marginTop: 22,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 14,
          opacity: grid,
          transform: `translateY(${(1 - grid) * 24}px)`,
        }}
      >
        {KINDS.map((k, i) => {
          const gp = p(t, 60 + i * 8, 12);
          return (
            <div
              key={k}
              style={{
                height: 185,
                borderRadius: 20,
                border: "2px solid rgba(91,140,255,0.45)",
                background: "rgba(20,13,52,0.8)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                opacity: gp,
                transform: `scale(${0.94 + gp * 0.06})`,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  background: C.green,
                  boxShadow: `0 0 14px ${C.green}`,
                }}
              />
              <div style={{ fontSize: 34, fontWeight: 800, color: C.cream }}>{k}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 22,
          display: "flex",
          gap: 12,
          opacity: p(t, 100, 14),
          transform: `translateY(${(1 - p(t, 100, 14)) * 18}px)`,
        }}
      >
        {tabs.map((tab, i) => {
          const on = t > 140 + i * 30;
          return (
            <div
              key={tab}
              style={{
                flex: 1,
                height: 92,
                borderRadius: 18,
                border: `3px solid ${on ? C.gold : "rgba(255,197,61,0.35)"}`,
                background: on ? "rgba(255,197,61,0.16)" : "rgba(20,13,52,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
                fontWeight: 800,
                color: on ? C.goldHot : C.mute,
              }}
            >
              {tab}
            </div>
          );
        })}
      </div>
    </Board>
  );
};

// ── s8: DB AI + MCP ──────────────────────────────────────────────────────────
const DBS = [
  { name: "MySQL", icon: siMysql, tint: "#7FC4E8" },
  { name: "PostgreSQL", icon: siPostgresql, tint: "#9AB8FF" },
  { name: "SQLite", icon: siSqlite, tint: "#A6DCEA" },
];

const TwoWay: React.FC<{ color: string }> = ({ color }) => (
  <svg width="100%" height="46" viewBox="0 0 200 46" preserveAspectRatio="none">
    <path d="M8 16h184" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <path d="m184 8 8 8-8 8" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M192 32H8" stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.65" />
    <path d="m16 24-8 8 8 8" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
  </svg>
);

const Database: React.FC<{ t: number }> = ({ t }) => {
  const ai = p(t, 110, 18);
  const mcp = p(t, 170, 18);
  return (
    <Board
      t={t}
      title="DB AI và kết nối MCP hai chiều"
      tint={C.teal}
      line1="Hỗ trợ MySQL, PostgreSQL, SQLite"
      at1={50}
      line2="Dịch câu hỏi tự nhiên ra SQL"
      at2={260}
    >
      <div style={{ display: "flex", gap: 12 }}>
        {DBS.map((db, i) => {
          const dp = p(t, 15 + i * 22, 14);
          return (
            <div
              key={db.name}
              style={{
                flex: 1,
                height: 112,
                borderRadius: 20,
                border: `2px solid ${db.tint}88`,
                background: "rgba(20,13,52,0.8)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                opacity: dp,
                transform: `translateY(${(1 - dp) * 20}px)`,
              }}
            >
              <Glyph icon={db.icon} size={50} color={db.tint} />
              <div style={{ fontSize: 34, fontWeight: 800, color: C.cream }}>{db.name}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 24,
          borderRadius: 26,
          border: `3px solid ${C.teal}`,
          background: "rgba(18,36,62,0.6)",
          padding: "18px 20px",
          opacity: ai,
          transform: `translateY(${(1 - ai) * 24}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: C.teal }}>DB AI</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.mute }}>dịch câu hỏi thành truy vấn</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}>
          <div
            style={{
              flex: 1,
              height: 136,
              borderRadius: 18,
              background: "rgba(10,5,28,0.62)",
              border: "2px solid rgba(255,246,230,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 800,
              color: C.cream,
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            Câu hỏi
            <br />
            tự nhiên
          </div>
          <div style={{ width: 96, flexShrink: 0 }}>
            <TwoWay color={C.teal} />
          </div>
          <div
            style={{
              flex: 1,
              height: 136,
              borderRadius: 18,
              background: "rgba(10,5,28,0.62)",
              border: `2px solid ${C.teal}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 46,
              fontWeight: 800,
              color: C.teal,
              letterSpacing: 1,
            }}
          >
            SQL
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 12,
            opacity: p(t, 140, 14),
            transform: `translateY(${(1 - p(t, 140, 14)) * 14}px)`,
          }}
        >
          {["Giải thích", "Tối ưu", "Chẩn đoán"].map((cap) => {
            const cp = 1;
            return (
              <div
                key={cap}
                style={{
                  flex: 1,
                  height: 56,
                  borderRadius: 14,
                  border: "2px solid rgba(43,192,175,0.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.teal,
                  opacity: cp,
                }}
              >
                {cap}
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          marginTop: 20,
          borderRadius: 24,
          border: "2px solid rgba(255,197,61,0.45)",
          background: "rgba(20,13,52,0.8)",
          padding: "16px 20px",
          opacity: mcp,
          transform: `translateY(${(1 - mcp) * 24}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 38, fontWeight: 800, color: C.cream }}>aiopsterm</div>
          <div style={{ fontSize: 34, fontWeight: 800, color: C.gold, letterSpacing: 1 }}>MCP</div>
          <div style={{ fontSize: 38, fontWeight: 800, color: C.cream }}>Agent ngoài</div>
        </div>
        <div style={{ margin: "6px -4px -6px" }}>
          <TwoWay color={C.gold} />
        </div>
      </div>
    </Board>
  );
};

// ── s9: sessions + privacy ───────────────────────────────────────────────────
const SESSIONS = [
  { name: "Codex", icon: null, tint: C.cream },
  { name: "Claude Code", icon: siClaudecode, tint: "#E58C6B" },
  { name: "Kimi Code", icon: siKimi, tint: "#C9B6FF" },
];

const Sessions: React.FC<{ t: number }> = ({ t }) => {
  const inbox = p(t, 110, 18);
  const privacy = p(t, 150, 18);
  const off = t > 360;
  return (
    <Board
      t={t}
      title="Hộp thư phiên AI và quyền riêng tư"
      tint={C.green}
      line1="Gom Codex, Claude Code, Kimi Code"
      at1={30}
      line2="Tắt đo kiểm nặc danh trong cài đặt"
      at2={260}
    >
      <div style={{ display: "flex", gap: 14 }}>
        {SESSIONS.map((s, i) => {
          const sp = p(t, 15 + i * 30, 14);
          return (
            <div
              key={s.name}
              style={{
                flex: 1,
                height: 210,
                borderRadius: 22,
                border: "2px solid rgba(255,197,61,0.4)",
                background: "rgba(20,13,52,0.85)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                opacity: sp,
                transform: `translateY(${(1 - sp) * -30}px)`,
              }}
            >
              {s.icon ? (
                <Glyph icon={s.icon} size={46} color={s.tint} />
              ) : (
                <div style={{ fontFamily: "monospace", fontSize: 40, fontWeight: 700, color: s.tint }}>
                  &gt;_
                </div>
              )}
              <div style={{ fontSize: 34, fontWeight: 800, color: C.cream, textAlign: "center" }}>
                {s.name}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 20,
          height: 160,
          borderRadius: 24,
          border: `3px solid ${C.gold}`,
          background: "rgba(40,25,96,0.7)",
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "0 22px",
          boxSizing: "border-box",
          opacity: inbox,
          transform: `translateY(${(1 - inbox) * 20}px)`,
        }}
      >
        <svg width="54" height="54" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
          <path d="M3 5h18v14H3z" fill="none" stroke={C.gold} strokeWidth="2" />
          <path d="m3 6 9 7 9-7" fill="none" stroke={C.gold} strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <div>
          <div style={{ fontSize: 42, fontWeight: 800, color: C.cream, lineHeight: 1 }}>Hộp thư phiên AI</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.mute }}>
            một hộp thư chung
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 20,
          borderRadius: 24,
          border: `3px solid ${off ? C.green : "rgba(255,197,61,0.5)"}`,
          background: "rgba(18,32,52,0.72)",
          padding: "18px 20px",
          boxSizing: "border-box",
          opacity: privacy,
          transform: `translateY(${(1 - privacy) * 22}px)`,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <svg width="46" height="52" viewBox="0 0 24 28" style={{ flexShrink: 0 }}>
          <path
            d="M12 1.5 22 6v8c0 6.6-4.4 11-10 12.5C6.4 25 2 20.6 2 14V6L12 1.5Z"
            fill="none"
            stroke={off ? C.green : C.gold}
            strokeWidth="2.2"
          />
          <path
            d="m7.5 13.6 3 3 6-6.2"
            fill="none"
            stroke={off ? C.green : C.gold}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div>
          <div style={{ fontSize: 38, fontWeight: 800, color: C.cream, lineHeight: 1.05 }}>
            Đo kiểm nặc danh
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.mute, lineHeight: 1.15 }}>
            Không thu thập nội dung terminal hay SSH
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            width: 128,
            height: 68,
            borderRadius: 34,
            background: off ? C.green : "rgba(10,5,28,0.8)",
            border: `3px solid ${off ? C.greenDeep : "rgba(255,246,230,0.4)"}`,
            position: "relative",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 7,
              left: off ? 64 : 8,
              width: 48,
              height: 48,
              borderRadius: 24,
              background: off ? C.cream : C.mute,
              boxShadow: "0 2px 0 rgba(0,0,0,0.25)",
            }}
          />
        </div>
      </div>
    </Board>
  );
};

export const ShotD: React.FC = () => {
  const f = useCurrentFrame();
  const t = f;
  const slam = interpolate(f, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <Set>
      <AbsoluteFill style={{ fontFamily: quiz, transform: `scale(${1.045 - slam * 0.045})` }}>
        {t < S7 && <JumpServer t={t} />}
        {t >= S7 && t < S8 && <Kubernetes t={t - S7} />}
        {t >= S8 && t < S9 && <Database t={t - S8} />}
        {t >= S9 && <Sessions t={t - S9} />}
      </AbsoluteFill>
      <Flash at={0} len={10} />
      <Flash at={S7} len={8} />
      <Flash at={S8} len={8} />
      <Flash at={S9} len={8} />
      <Confetti start={4} cy={38} count={46} power={1.15} />
    </Set>
  );
};
