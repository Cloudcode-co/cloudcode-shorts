import { Series, useCurrentFrame } from "remotion";
import { SAFE, Sfx } from "../../kit";
import { C, mono } from "./palette";
import {
  Avatar,
  CONTENT_W,
  Chip,
  Headline,
  Meter,
  Mono,
  Panel,
  Shell,
  Spark,
  StatusLight,
  inAt,
  rise,
  slam,
} from "./ui";

// ── s10 · One domain / paths + dedicated TCP/UDP ports for game servers ────
// Timeline: 5557–6166 (609f). Music drop at 96.038s = local 205 → lands in
// J2 at local 18. Voice: paths 0–187 · game server / database port 187–457 ·
// "ai host game để ý" 457–545.
const S10J1: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = inAt(f, 58, 10);
  const a2 = inAt(f, 112, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Headline size={50}>{"Một tên miền\nchia nhiều app"}</Headline>
      <div
        style={{
          padding: "20px 18px",
          borderRadius: 16,
          border: `2px solid ${C.gocker}`,
          background: C.panel2,
          textAlign: "center",
        }}
      >
        <Mono size={42} weight={800} color={C.gocker}>
          shop.example.com
        </Mono>
      </div>
      <svg width={CONTENT_W} height={150} viewBox="0 0 777 150">
        <path
          d="M 388 0 C 388 70, 190 60, 190 140"
          fill="none"
          stroke={C.gocker}
          strokeWidth={5}
          strokeDasharray="12 10"
          strokeDashoffset={-f * 1.4}
        />
        <path
          d="M 388 0 C 388 70, 587 60, 587 140"
          fill="none"
          stroke={C.coolify}
          strokeWidth={5}
          strokeDasharray="12 10"
          strokeDashoffset={-f * 1.4}
        />
      </svg>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
        <Panel
          title="/"
          accent={C.gocker}
          light={f >= 58 ? C.ok : C.faint}
          style={{
            display: "flex",
            opacity: 0.35 + 0.65 * a1,
            transform: `translateY(${(1 - a1) * 26}px)`,
          }}
          bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}
        >
          <Mono size={46} weight={800}>
            app 1
          </Mono>
          <Mono size={34} color={C.dim}>
            đường gốc
          </Mono>
          <Spark seed={2} color={C.gocker} width={280} height={80} amp={0.28} />
        </Panel>
        <Panel
          title="/api"
          accent={C.coolify}
          light={f >= 112 ? C.ok : C.faint}
          style={{
            display: "flex",
            opacity: 0.35 + 0.65 * a2,
            transform: `translateY(${(1 - a2) * 26}px)`,
          }}
          bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}
        >
          <Mono size={46} weight={800}>
            app 2
          </Mono>
          <Mono size={34} color={C.dim}>
            theo path
          </Mono>
          <Spark seed={5} color={C.coolify} width={280} height={80} amp={0.28} />
        </Panel>
      </div>
    </div>
  );
};

const S10J2: React.FC = () => {
  const f = useCurrentFrame();
  const DROP = 18;
  const hit = inAt(f, DROP, 10);
  const lower = inAt(f, 72, 10);
  const tiles = [
    { k: "TCP", color: C.gocker, seed: 2 },
    { k: "UDP", color: C.coolify, seed: 7 },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={52} style={{ opacity: f < DROP ? 0.35 : 1 }}>
        {"Port TCP/UDP riêng"}
      </Headline>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {tiles.map((t, i) => (
          <Panel
            key={t.k}
            title={t.k.toLowerCase()}
            accent={t.color}
            light={f >= DROP ? C.ok : C.faint}
            style={{
              opacity: f < DROP ? 0 : 1,
              transform: f < DROP ? "scale(1.14)" : `scale(${1.14 - 0.14 * hit})`,
            }}
            bodyStyle={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}
          >
            <Mono size={98} weight={800} color={t.color} style={{ letterSpacing: -3, lineHeight: 1 }}>
              {t.k}
            </Mono>
            <Spark seed={t.seed} color={t.color} width={280} height={80} amp={0.36} />
            <Chip color={C.ok}>port riêng</Chip>
          </Panel>
        ))}
      </div>
      <Panel
        title="cổng riêng cho"
        accent={C.warn}
        light={lower > 0.5 ? C.ok : C.faint}
        style={{
          flex: 1,
          display: "flex",
          opacity: 0.3 + 0.7 * lower,
          transform: `translateY(${(1 - lower) * 26}px)`,
        }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-around", gap: 14 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <StatusLight color={C.ok} size={24} seed={1} />
          <Mono size={48} weight={800} style={{ flex: 1 }}>
            game server
          </Mono>
          <Mono size={36} color={C.dim}>
            TCP · UDP
          </Mono>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <StatusLight color={C.ok} size={24} seed={2} />
          <Mono size={48} weight={800} style={{ flex: 1 }}>
            database
          </Mono>
          <Mono size={36} color={C.dim}>
            port riêng
          </Mono>
        </div>
      </Panel>
      {f >= DROP && f < DROP + 10 && (
        <div
          style={{
            position: "absolute",
            left: -SAFE.left,
            right: -SAFE.right,
            top: -SAFE.top,
            bottom: -SAFE.bottom,
            background: C.gocker,
            opacity: 0.42 * (1 - (f - DROP) / 10),
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

const S10J3: React.FC = () => {
  const f = useCurrentFrame();
  const db = inAt(f, 40, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Headline size={48}>{"Game server có\nport riêng"}</Headline>
      <Panel
        title="game server"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.ok}>mở</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}
      >
        {[
          { k: "TCP", color: C.gocker },
          { k: "UDP", color: C.coolify },
        ].map((s, i) => (
          <div
            key={s.k}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 16px",
              borderRadius: 14,
              border: `2px solid ${C.line2}`,
              background: C.bg2,
            }}
          >
            <StatusLight color={C.ok} size={22} seed={i + 1} />
            <Mono size={44} weight={800} color={s.color} style={{ width: 120 }}>
              {s.k}
            </Mono>
            <Mono size={34} color={C.dim} style={{ flex: 1 }}>
              port riêng
            </Mono>
            <Spark seed={i + 6} color={s.color} width={160} height={54} amp={0.34} />
          </div>
        ))}
      </Panel>
      <Panel
        title="database"
        accent={C.dokploy}
        light={db > 0.5 ? C.ok : C.faint}
        right={<Chip color={db > 0.5 ? C.ok : C.faint}>{db > 0.5 ? "mở" : "…"}</Chip>}
        style={{
          flex: 1,
          display: "flex",
          opacity: 0.35 + 0.65 * db,
          transform: `translateY(${(1 - db) * 24}px)`,
        }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={50} weight={800} color={C.text}>
          port TCP hoặc UDP riêng
        </Mono>
        <Meter frac={0.72} color={C.dokploy} height={24} />
      </Panel>
    </div>
  );
};

const S10J4: React.FC = () => {
  const f = useCurrentFrame();
  const on = inAt(f, 4, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={56}>Ai host game để ý</Headline>
      <Panel
        title="lưu ý"
        accent={C.warn}
        light={on > 0.5 ? C.warn : C.faint}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-around", gap: 16 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <StatusLight color={C.warn} size={34} seed={1} steady />
          <Mono size={54} weight={800} color={C.warn}>
            port TCP / UDP
          </Mono>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              padding: "16px 18px",
              borderRadius: 14,
              border: `2px solid ${C.line2}`,
              background: C.bg2,
            }}
          >
            <Mono size={40} weight={700}>
              Game server: port riêng
            </Mono>
          </div>
          <div
            style={{
              padding: "16px 18px",
              borderRadius: 14,
              border: `2px solid ${C.line2}`,
              background: C.bg2,
            }}
          >
            <Mono size={40} weight={700}>
              Database: port riêng
            </Mono>
          </div>
        </div>
        <Mono size={34} color={C.dim}>
          cùng một panel, một tên miền
        </Mono>
      </Panel>
    </div>
  );
};

export const S10: React.FC = () => (
  <>
    <Shell at={5557}>
      <Series>
        <Series.Sequence durationInFrames={187}>
          <S10J1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={163}>
          <S10J2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S10J3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={115}>
          <S10J4 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={58} volume={0.24} />
    <Sfx id="pop" at={112} volume={0.24} />
    <Sfx id="whoosh" at={187} volume={0.26} />
    <Sfx id="thud" at={187 + 18} volume={0.5} />
    <Sfx id="ding" at={187 + 24} volume={0.3} />
    <Sfx id="pop" at={187 + 72} volume={0.24} />
    <Sfx id="whoosh" at={350} volume={0.26} />
    <Sfx id="pop" at={350 + 40} volume={0.24} />
    <Sfx id="whoosh" at={494} volume={0.26} />
  </>
);

// ── s11 · Eight days old, add a server, one SQLite file ────────────────────
// Timeline: 6166–7029 (863f). Voice: repo 22/12 0–142 · 0.7.10 on 30/12
// 142–256 · eight days old 256–336 · add server 336–569 · SQLite 569–780.
const S11K1: React.FC = () => {
  const f = useCurrentFrame();
  const facts = inAt(f, 80, 10);
  const tiles = ["350 sao", "24 fork", "Apache-2.0"];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10, height: "100%" }}>
      <Headline size={52}>Repo mới tạo 22/12</Headline>
      <Panel
        title="repo · ngày tạo"
        accent={C.gocker}
        light={C.ok}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar who="gocker" size={76} />
          <Mono size={38} color={C.dim}>
            boracomet/gocker
          </Mono>
        </div>
        <Mono size={88} weight={800} color={C.gocker} style={{ letterSpacing: -4, lineHeight: 1 }}>
          22/12/2026
        </Mono>
        <Mono size={36} color={C.dim}>
          ngày repo được tạo
        </Mono>
      </Panel>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, flexShrink: 0, marginBottom: 32, opacity: 0.3 + 0.7 * facts }}>
        {tiles.map((t, i) => (
          <Panel
            key={t}
            accent={C.line2}
            style={{
              padding: "6px 18px",
              transform: `translateY(${(1 - inAt(f, 80 + i * 8, 9)) * 16}px)`,
            }}
            bodyStyle={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <StatusLight color={C.gocker} size={20} seed={i} />
            <Mono size={38} weight={700}>
              {t}
            </Mono>
          </Panel>
        ))}
      </div>
    </div>
  );
};

const S11K2: React.FC = () => {
  const f = useCurrentFrame();
  const span = inAt(f, 4, 56);
  const eight = inAt(f, 83, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Headline size={52}>0.7.10 ra 30/12</Headline>
      <div style={{ flex: 1, display: "flex" }}>
        <svg width={CONTENT_W} height={720} viewBox="0 0 777 720">
          <line x1={90} y1={70} x2={90} y2={650} stroke={C.line2} strokeWidth={6} strokeLinecap="round" />
          <line
            x1={90}
            y1={70}
            x2={90}
            y2={70 + 580 * span}
            stroke={C.gocker}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <circle cx={90} cy={70} r={20} fill={C.bg} stroke={C.gocker} strokeWidth={7} />
          <circle cx={90} cy={650} r={20} fill={C.bg} stroke={C.gocker} strokeWidth={7} />
          <text x={140} y={60} fontFamily={mono} fontSize={38} fontWeight={700} fill={C.dim}>
            ngày tạo
          </text>
          <text x={140} y={112} fontFamily={mono} fontSize={52} fontWeight={800} fill={C.text}>
            22/12
          </text>
          <text x={140} y={510} fontFamily={mono} fontSize={38} fontWeight={700} fill={C.dim}>
            bản 0.7.10
          </text>
          <text x={140} y={570} fontFamily={mono} fontSize={60} fontWeight={800} fill={C.gocker}>
            30/12
          </text>
          <g opacity={eight}>
            <rect x={430} y={310} width={300} height={110} rx={18} fill={C.panel2} stroke={C.warn} strokeWidth={3} />
            <text x={580} y={385} fontFamily={mono} fontSize={58} fontWeight={800} fill={C.warn} textAnchor="middle">
              8 ngày
            </text>
          </g>
        </svg>
      </div>
      <Panel title="bản phát hành" accent={C.gocker} light={C.ok} bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Mono size={44} weight={800} style={{ flex: 1 }}>
          v0.7.10
        </Mono>
        <Chip color={C.gocker}>30/12/2026</Chip>
      </Panel>
    </div>
  );
};

const S11K3: React.FC = () => {
  const f = useCurrentFrame();
  const later = inAt(f, 70, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Headline size={54}>Tám ngày tuổi</Headline>
      <Panel
        title="tuổi repo"
        accent={C.warn}
        light={C.warn}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...slam(f, 0, 12, 1.1) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <Mono size={310} weight={800} color={C.warn} style={{ lineHeight: 0.88, letterSpacing: -10 }}>
            8
          </Mono>
          <Mono size={82} weight={800} color={C.warn}>
            ngày
          </Mono>
        </div>
        <Mono size={40} color={C.text}>
          từ 22/12 đến 30/12
        </Mono>
        <div style={{ opacity: 0.3 + 0.7 * later, display: "flex", gap: 12 }}>
          <Chip color={C.gocker}>350 sao</Chip>
          <Chip color={C.dim}>24 fork</Chip>
        </div>
        <Spark seed={9} color={C.warn} width={CONTENT_W - 48} height={110} amp={0.24} />
      </Panel>
    </div>
  );
};

const S11K4: React.FC = () => {
  const f = useCurrentFrame();
  const addr = inAt(f, 20, 9);
  const pass = inAt(f, 60, 9);
  const ssh = inAt(f, 96, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={56}>{"Thêm server\nđịa chỉ + mật khẩu"}</Headline>
      <Panel
        title="thêm server"
        accent={C.gocker}
        light={C.ok}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Mono size={36} color={C.dim} style={{ width: 185 }}>
            Địa chỉ
          </Mono>
          <div
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 12,
              border: `2px solid ${addr > 0.5 ? C.gocker : C.line}`,
              background: C.bg2,
            }}
          >
            <Mono size={36} color={addr > 0.5 ? C.gocker : C.faint}>
              {addr > 0.5 ? "địa chỉ máy mới" : "…"}
            </Mono>
          </div>
          <StatusLight color={addr > 0.5 ? C.ok : C.faint} size={22} seed={1} steady={addr > 0.5} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Mono size={36} color={C.dim} style={{ width: 185 }}>
            Mật khẩu
          </Mono>
          <div
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 12,
              border: `2px solid ${pass > 0.5 ? C.gocker : C.line}`,
              background: C.bg2,
            }}
          >
            <Mono size={36} color={pass > 0.5 ? C.gocker : C.faint} style={{ letterSpacing: 5 }}>
              {pass > 0.5 ? "••••••••" : "…"}
            </Mono>
          </div>
          <StatusLight color={pass > 0.5 ? C.ok : C.faint} size={22} seed={2} steady={pass > 0.5} />
        </div>
      </Panel>
      <Panel
        title="máy mới cần"
        accent={C.ok}
        light={ssh > 0.5 ? C.ok : C.faint}
        style={{ flex: 1, display: "flex", opacity: 0.35 + 0.65 * ssh, transform: `translateY(${(1 - ssh) * 22}px)` }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={54} weight={800} color={ssh > 0.5 ? C.text : C.dim}>
          chỉ cần SSH + Docker
        </Mono>
        <div style={{ display: "flex", gap: 12 }}>
          <Chip color={C.gocker}>SSH</Chip>
          <Chip color={C.gocker}>Docker</Chip>
        </div>
      </Panel>
    </div>
  );
};

const STATE_ROWS = ["App", "Database", "Server", "Cấu hình"];

const S11K5: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <Headline size={54}>Một file SQLite</Headline>
      {STATE_ROWS.map((r, i) => {
        const on = inAt(f, i * 9, 9);
        return (
          <Panel
            key={r}
            accent={C.gocker}
            light={C.gocker}
            style={{
              opacity: 0.3 + 0.7 * on,
              transform: `translateX(${(1 - on) * 30}px)`,
            }}
            bodyStyle={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <Mono size={42} weight={700} style={{ flex: 1 }}>
              {r}
            </Mono>
            <Mono size={34} color={C.dim}>
              trạng thái
            </Mono>
          </Panel>
        );
      })}
      <Panel
        title="sqlite"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.gocker}>1 file</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...slam(f, 34, 12, 1.08) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={110} weight={800} color={C.gocker} style={{ letterSpacing: -4, lineHeight: 1 }}>
          SQLite
        </Mono>
        <Mono size={40} color={C.text}>
          toàn bộ trạng thái trong một file
        </Mono>
        <Spark seed={11} color={C.gocker} width={CONTENT_W - 48} height={86} amp={0.26} />
      </Panel>
    </div>
  );
};

const S11K6: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [
    { k: "phiên bản", v: "0.7.10", c: C.gocker },
    { k: "ngày", v: "30/12", c: C.gocker },
    { k: "tuổi", v: "8 ngày", c: C.warn },
    { k: "sao", v: "350", c: C.gocker },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Headline size={58}>Tám ngày tuổi</Headline>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
        {tiles.map((t, i) => {
          const on = inAt(f, i * 10, 10);
          return (
            <Panel
              key={t.k}
              title={t.k}
              accent={t.c}
              light={t.c}
              style={{
                display: "flex",
                flexDirection: "column",
                opacity: 0.3 + 0.7 * on,
                transform: `translateY(${(1 - on) * 24}px)`,
              }}
              bodyStyle={{ flex: 1, display: "flex", alignItems: "center" }}
            >
              <Mono size={62} weight={800} color={t.c}>
                {t.v}
              </Mono>
            </Panel>
          );
        })}
        <Panel
          title="trạng thái"
          accent={C.gocker}
          light={C.ok}
          style={{
            gridColumn: "1 / span 2",
            display: "flex",
            opacity: 0.3 + 0.7 * inAt(f, 44, 10),
          }}
          bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}
        >
          <Mono size={46} weight={800} style={{ flex: 1 }}>
            1 file SQLite
          </Mono>
          <Spark seed={13} color={C.gocker} width={170} height={60} amp={0.28} />
        </Panel>
      </div>
    </div>
  );
};

export const S11: React.FC = () => (
  <>
    <Shell at={6166}>
      <Series>
        <Series.Sequence durationInFrames={173}>
          <S11K1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S11K2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S11K3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S11K4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={143}>
          <S11K5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={115}>
          <S11K6 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={80} volume={0.22} />
    <Sfx id="whoosh" at={173} volume={0.26} />
    <Sfx id="pop" at={173 + 83} volume={0.24} />
    <Sfx id="whoosh" at={317} volume={0.28} />
    <Sfx id="thud" at={317} volume={0.34} />
    <Sfx id="whoosh" at={461} volume={0.26} />
    <Sfx id="pop" at={461 + 20} volume={0.22} />
    <Sfx id="whoosh" at={605} volume={0.26} />
    <Sfx id="pop" at={605 + 34} volume={0.24} />
    <Sfx id="whoosh" at={748} volume={0.26} />
  </>
);

// ── s12 · Outro: 1–2 GB VPS, save, follow, 45 MB ───────────────────────────
// Timeline: 7029–7986 (957f). Voice: VPS 1–2 GB RAM 0–228 · save 228–385 ·
// follow 385–612 · 45 MB 612–683 · no containers 683–792.
const S12L1: React.FC = () => {
  const f = useCurrentFrame();
  const free = inAt(f, 110, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={52}>{"VPS chỉ 1–2 GB RAM"}</Headline>
      <Panel
        title="vps · bộ nhớ"
        accent={C.gocker}
        light={C.ok}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <Mono size={140} weight={800} color={C.text} style={{ letterSpacing: -5 }}>
            1–2
          </Mono>
          <Mono size={62} weight={800} color={C.dim}>
            GB
          </Mono>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Mono size={36} color={C.dim}>
            Gocker chiếm:
          </Mono>
          <div
            style={{
              height: 64,
              borderRadius: 16,
              background: C.panel2,
              border: `2px solid ${C.line2}`,
              padding: 6,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.max(4, (45 / 2048) * 100)}%`,
                borderRadius: 10,
                background: C.gocker,
              }}
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Mono size={44} weight={800} color={C.gocker}>
              45 MB
            </Mono>
            <Mono size={36} color={C.dim}>
              trên 2 GB
            </Mono>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.35 + 0.65 * free }}>
          <StatusLight color={C.ok} size={24} seed={2} />
          <Mono size={40} weight={700}>
            còn chỗ cho app
          </Mono>
        </div>
        <Spark seed={4} color={C.gocker} width={CONTENT_W - 48} height={96} amp={0.24} />
      </Panel>
    </div>
  );
};

const S12L2: React.FC = () => {
  const f = useCurrentFrame();
  const saved = inAt(f, 70, 10);
  const live = f >= 70;
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={54}>{"Lưu lại\nđể thử sau"}</Headline>
      <Panel
        title="video này"
        accent={live ? C.ok : C.gocker}
        light={live ? C.ok : C.faint}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around" }}
      >
        <svg width={150} height={190} viewBox="0 0 150 190">
          <path
            d="M 25 15 H 125 V 175 L 75 138 L 25 175 Z"
            fill={live ? C.ok : C.panel2}
            stroke={live ? C.ok : C.dim}
            strokeWidth={8}
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            padding: "20px 52px",
            borderRadius: 18,
            border: `3px solid ${live ? C.ok : C.gocker}`,
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 60,
            color: live ? C.ok : C.gocker,
            transform: `scale(${0.97 + 0.03 * (live ? saved : 0)})`,
          }}
        >
          {live ? "Đã lưu" : "Lưu lại"}
        </div>
        <Mono size={38} color={C.dim}>
          thử sau, khi rảnh
        </Mono>
      </Panel>
    </div>
  );
};

const TAGS = ["#selfhosted", "#docker", "#vpslinux", "#congnghe", "#laptrinh"];

const S12L3: React.FC = () => {
  const f = useCurrentFrame();
  const got = inAt(f, 20, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={50}>{"Theo dõi thêm\ntool kiểu này"}</Headline>
      <Panel
        title="kênh"
        accent={C.gocker}
        light={got > 0.5 ? C.ok : C.faint}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <StatusLight color={got > 0.5 ? C.ok : C.faint} size={26} seed={2} steady={got > 0.5} />
        <Mono size={56} weight={800} color={got > 0.5 ? C.text : C.dim}>
          + Theo dõi
        </Mono>
      </Panel>
      <Panel
        title="chủ đề"
        accent={C.line2}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{
          flex: 1,
          display: "flex",
          flexWrap: "wrap",
          alignContent: "center",
          gap: 14,
        }}
      >
        {TAGS.map((t, i) => {
          const on = inAt(f, 36 + i * 10, 9);
          return (
            <Chip
              key={t}
              color={i % 2 === 0 ? C.gocker : C.coolify}
              size={38}
              style={{
                opacity: 0.25 + 0.75 * on,
                transform: `translateY(${(1 - on) * 18}px)`,
              }}
            >
              {t}
            </Chip>
          );
        })}
        <div style={{ width: "100%", marginTop: 10 }}>
          <Spark seed={6} color={C.gocker} width={CONTENT_W - 48} height={110} amp={0.28} />
        </div>
      </Panel>
    </div>
  );
};

const S12L4: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [
    { v: "1 binary Go", c: C.gocker },
    { v: "0 container", c: C.ok },
    { v: "45 MB", c: C.gocker },
    { v: "tự nhận stack", c: C.coolify },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Headline size={54}>Mấy tool kiểu này</Headline>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
        {tiles.map((t, i) => {
          const on = inAt(f, 6 + i * 14, 9);
          return (
            <Panel
              key={t.v}
              accent={t.c}
              light={t.c}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0.25 + 0.75 * on,
                transform: `translateY(${(1 - on) * 24}px)`,
              }}
              bodyStyle={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <Mono size={42} weight={800} color={t.c} style={{ textAlign: "center" }}>
                {t.v}
              </Mono>
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S12L5: React.FC = () => {
  const f = useCurrentFrame();
  const zero = inAt(f, 100, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
      <Mono size={42} color={C.dim}>
        và nhớ:
      </Mono>
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 226,
            lineHeight: 0.9,
            color: C.gocker,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -10,
            ...slam(f, 0, 12, 1.15),
          }}
        >
          45
          <span style={{ fontSize: 96, letterSpacing: -4 }}> MB</span>
        </div>
      </div>
      <Panel
        title="gocker"
        accent={C.ok}
        light={C.ok}
        style={{
          display: "flex",
          marginBottom: 28,
          opacity: 0.3 + 0.7 * zero,
          transform: `translateY(${(1 - zero) * 26}px)`,
        }}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <StatusLight color={C.ok} size={26} seed={3} steady />
        <Mono size={64} weight={800}>
          0 container
        </Mono>
      </Panel>
    </div>
  );
};

const S12L6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={54} style={rise(f, 0, 10)}>
        {"45 MB,\nkhông container nào"}
      </Headline>
      <Panel
        title="gocker.service"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.ok}>ok</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...slam(f, 0, 12, 1.06) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar who="gocker" size={84} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <Mono size={40} weight={800}>
              Gocker
            </Mono>
            <Mono size={34} color={C.dim}>
              1 binary Go
            </Mono>
          </div>
          <div style={{ flex: 1 }} />
          <Spark seed={2} color={C.gocker} width={190} height={76} amp={0.3} />
        </div>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 196,
            lineHeight: 0.92,
            color: C.gocker,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -8,
          }}
        >
          45
          <span style={{ fontSize: 86, letterSpacing: -2 }}> MB</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <StatusLight color={C.ok} size={28} seed={4} steady />
          <Mono size={58} weight={800}>
            0 container
          </Mono>
        </div>
        <Meter frac={45 / 649} color={C.gocker} height={30} />
        <Mono size={36} color={C.dim}>
          Linux · macOS · Windows · FreeBSD
        </Mono>
      </Panel>
    </div>
  );
};

export const S12: React.FC = () => (
  <>
    <Shell at={7029}>
      <Series>
        <Series.Sequence durationInFrames={228}>
          <S12L1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={157}>
          <S12L2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={160}>
          <S12L3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={115}>
          <S12L4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={126}>
          <S12L5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={171}>
          <S12L6 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={110} volume={0.22} />
    <Sfx id="whoosh" at={228} volume={0.26} />
    <Sfx id="ding" at={228 + 70} volume={0.28} />
    <Sfx id="whoosh" at={385} volume={0.26} />
    <Sfx id="pop" at={385 + 20} volume={0.24} />
    <Sfx id="whoosh" at={545} volume={0.26} />
    <Sfx id="whoosh" at={660} volume={0.3} />
    <Sfx id="thud" at={660} volume={0.42} />
    <Sfx id="ding" at={660 + 100} volume={0.28} />
    <Sfx id="whoosh" at={786} volume={0.26} />
  </>
);
