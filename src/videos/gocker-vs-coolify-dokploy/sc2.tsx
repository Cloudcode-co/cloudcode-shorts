import { Series, useCurrentFrame } from "remotion";
import { Sfx, Terminal, TYPE_DELAY, typingFrames } from "../../kit";
import { C, mono } from "./palette";
import {
  CONTENT_W,
  Chip,
  Console,
  Headline,
  Meter,
  Mono,
  Panel,
  Shell,
  Spark,
  StatusLight,
  inAt,
} from "./ui";

// ── s4 · Private by default, WireGuard split tunnel ─────────────────────────
// Timeline: 1662–2155 (493f). Voice: only on this machine 0–131 · phone 131 ·
// WireGuard tunnel 204 · rest of traffic goes its own way 332–430.
const SvgLabel: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
}> = ({ x, y, children, size = 36, color = C.text, weight = 700, anchor = "start" }) => (
  <text
    x={x}
    y={y}
    fontFamily={mono}
    fontSize={size}
    fontWeight={weight}
    fill={color}
    textAnchor={anchor}
  >
    {children}
  </text>
);

const NodeBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  color: string;
  light?: string;
  dim?: boolean;
  children?: React.ReactNode;
}> = ({ x, y, w, h, label, sub, color, light = C.ok, dim = false, children }) => (
  <g opacity={dim ? 0.5 : 1}>
    <rect x={x} y={y} width={w} height={h} rx={20} fill={C.panel} stroke={color} strokeWidth={3} />
    <circle cx={x + 28} cy={y + 40} r={10} fill={light} />
    <SvgLabel x={x + 52} y={y + 50} size={34} weight={800} color={C.text}>
      {label}
    </SvgLabel>
    {sub && (
      <SvgLabel x={x + 24} y={y + 92} size={34} color={C.dim} weight={500}>
        {sub}
      </SvgLabel>
    )}
    {children}
  </g>
);

const S4D1: React.FC = () => {
  const f = useCurrentFrame();
  const block = inAt(f, 70, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={58}>Panel đóng với internet</Headline>
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <svg width={CONTENT_W} height={820} viewBox="0 0 777 820">
          <NodeBox x={8} y={230} w={240} h={170} label="Internet" color={C.line2} light={C.bad} sub="ngoài máy" dim />
          <NodeBox x={380} y={170} w={389} h={320} label="VPS" color={C.gocker} light={C.ok} sub="localhost">
            <rect x={410} y={300} width={329} height={72} rx={12} fill={C.panel2} stroke={C.gocker} strokeWidth={2} />
            <SvgLabel x={432} y={346} size={34} weight={700} color={C.gocker}>
              gocker panel
            </SvgLabel>
          </NodeBox>
          <line x1={250} y1={315} x2={378} y2={315} stroke={C.line2} strokeWidth={4} strokeDasharray="10 10" />
          <g opacity={block}>
            <line x1={314} y1={266} x2={314} y2={364} stroke={C.bad} strokeWidth={8} strokeLinecap="round" />
            <circle cx={314} cy={315} r={18} fill={C.bg} stroke={C.bad} strokeWidth={6} />
          </g>
          <path
            d="M 500 492 C 500 590, 690 590, 690 492"
            fill="none"
            stroke={C.gocker}
            strokeWidth={5}
            strokeDasharray="12 10"
            strokeDashoffset={-f * 1.6}
          />
          <SvgLabel x={610} y={650} size={34} color={C.gocker} anchor="middle">
            chỉ trên máy này
          </SvgLabel>
          <SvgLabel x={388} y={750} size={38} color={C.text} anchor="middle" weight={700}>
            không mở ra internet
          </SvgLabel>
        </svg>
      </div>
      <Panel
        title="nghe ở đâu"
        accent={C.gocker}
        light={C.ok}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <Mono size={38} style={{ flex: 1 }}>
          Chỉ nghe trên chính máy đó
        </Mono>
        <Chip color={C.bad}>Internet: chặn</Chip>
      </Panel>
    </div>
  );
};

const S4D2: React.FC = () => {
  const f = useCurrentFrame();
  const tunnel = inAt(f, 73, 24);
  const guided = inAt(f, 122, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={56}>Tunnel WireGuard</Headline>
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <svg width={CONTENT_W} height={820} viewBox="0 0 777 820">
          <NodeBox x={4} y={330} w={276} h={180} label="Điện thoại" color={C.ok} light={C.ok} sub="của bạn" />
          <NodeBox x={464} y={300} w={305} h={270} label="VPS" color={C.gocker} light={C.ok} sub="panel">
            <rect x={486} y={400} width={266} height={70} rx={12} fill={C.panel2} stroke={C.gocker} strokeWidth={2} />
            <SvgLabel x={499} y={444} size={34} color={C.gocker}>
              gocker panel
            </SvgLabel>
          </NodeBox>
          <line
            x1={284}
            y1={425}
            x2={284 + 178 * tunnel}
            y2={425}
            stroke={C.gocker}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            x1={284}
            y1={425}
            x2={462}
            y2={425}
            stroke={C.bg}
            strokeWidth={2}
            strokeDasharray="14 16"
            opacity={tunnel > 0.9 ? 0.6 : 0}
          />
          <g opacity={guided}>
            <SvgLabel x={373} y={650} size={36} color={C.gocker} anchor="middle" weight={800}>
              WireGuard
            </SvgLabel>
          </g>
          <SvgLabel x={388} y={730} size={36} color={C.dim} anchor="middle" weight={500}>
            có hướng dẫn từng bước
          </SvgLabel>
        </svg>
      </div>
      <Panel
        title="split tunnel"
        accent={C.gocker}
        light={guided > 0.5 ? C.ok : C.warn}
        right={<Chip color={C.ok}>bật</Chip>}
        style={{ opacity: 0.3 + 0.7 * guided }}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <Mono size={36} style={{ flex: 1 }}>
          Chỉ máy của bạn vào được panel
        </Mono>
        <Spark seed={5} color={C.gocker} width={150} height={56} amp={0.24} />
      </Panel>
    </div>
  );
};

const S4D3: React.FC = () => {
  const f = useCurrentFrame();
  const direct = inAt(f, 6, 18);
  const other = inAt(f, 70, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={50}>Traffic còn lại đi đường riêng</Headline>
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <svg width={CONTENT_W} height={820} viewBox="0 0 777 820">
          <NodeBox x={4} y={70} w={276} h={160} label="Internet" color={C.line2} light={C.dim} sub="còn lại" />
          <NodeBox x={4} y={440} w={276} h={180} label="Điện thoại" color={C.ok} light={C.ok} />
          <NodeBox x={464} y={340} w={305} h={240} label="VPS" color={C.gocker} light={C.ok} sub="panel">
            <rect x={486} y={450} width={266} height={68} rx={12} fill={C.panel2} stroke={C.gocker} strokeWidth={2} />
            <SvgLabel x={499} y={494} size={34} color={C.gocker}>
              gocker panel
            </SvgLabel>
          </NodeBox>
          <path
            d="M 282 530 C 350 530, 390 490, 462 490"
            fill="none"
            stroke={C.gocker}
            strokeWidth={6}
            strokeDasharray="14 12"
            strokeDashoffset={-f * 1.8}
          />
          <line
            x1={142}
            y1={438}
            x2={142}
            y2={438 - 208 * direct}
            stroke={C.ok}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.35 + 0.65 * direct}
          />
          <SvgLabel x={292} y={150} size={34} color={C.ok} weight={700}>
            còn lại: đường riêng
          </SvgLabel>
          <SvgLabel x={292} y={650} size={34} color={C.gocker} weight={700}>
            panel: qua tunnel
          </SvgLabel>
        </svg>
      </div>
      <Panel
        title="đường đi"
        accent={C.gocker}
        light={C.ok}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 12 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <StatusLight color={C.gocker} size={22} seed={1} />
          <Mono size={36} style={{ flex: 1 }}>
            Vào panel: qua WireGuard
          </Mono>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.4 + 0.6 * other }}>
          <StatusLight color={C.ok} size={22} seed={2} />
          <Mono size={36} style={{ flex: 1 }}>
            Traffic khác: đi đường riêng
          </Mono>
        </div>
      </Panel>
    </div>
  );
};

export const S4: React.FC = () => (
  <>
    <Shell at={1662}>
      <Series>
        <Series.Sequence durationInFrames={131}>
          <S4D1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={201}>
          <S4D2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={161}>
          <S4D3 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={70} volume={0.24} />
    <Sfx id="whoosh" at={131} volume={0.26} />
    <Sfx id="pop" at={204} volume={0.24} />
    <Sfx id="ding" at={253} volume={0.24} />
    <Sfx id="whoosh" at={332} volume={0.26} />
    <Sfx id="pop" at={402} volume={0.22} />
  </>
);

// ── s5 · Coolify requirements + sudo -i + install ───────────────────────────
// Timeline: 2155–2620 (465f). Voice: 2 cores 0 · 2 GB RAM 130 · 10 GB disk
// 175 · sudo -i 227–398.
const REQ = [
  { k: "CPU", v: "2 nhân", at: 10, frac: 0.66 },
  { k: "RAM", v: "2 GB", at: 130, frac: 0.5 },
  { k: "Disk", v: "10 GB", at: 175, frac: 0.62 },
];

const S5E1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Headline size={54} style={{ flex: 1 }}>
          Coolify cần gì để chạy
        </Headline>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        {REQ.map((r, i) => {
          const on = inAt(f, r.at, 10);
          const live = f >= r.at;
          return (
            <Panel
              key={r.k}
              accent={live ? C.coolify : C.line}
              light={live ? C.ok : C.faint}
              title={`yêu cầu · ${r.k.toLowerCase()}`}
              right={<Chip color={live ? C.coolify : C.faint}>{live ? "đủ" : "…"}</Chip>}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                opacity: 0.3 + 0.7 * on,
                transform: `translateY(${(1 - on) * 24}px)`,
                background: live ? C.panel2 : C.panel,
              }}
              bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <Mono size={78} weight={800} color={live ? C.text : C.dim}>
                {r.v}
              </Mono>
              <Meter frac={live ? r.frac : 0.04} color={C.coolify} height={30} />
            </Panel>
          );
        })}
      </div>
      <Mono size={34} color={C.dim}>
        Tối thiểu: amd64 hoặc arm64
      </Mono>
    </div>
  );
};

const S5E2: React.FC = () => {
  const f = useCurrentFrame();
  const root = inAt(f, 44, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={58}>Vào bằng user sudo</Headline>
      <Console title="ssh · vps" light={C.coolify}>
        <Terminal
          cmds={["sudo -i"]}
          width={CONTENT_W - 4}
          fontSize={50}
          minHeight={0}
          bg="transparent"
          fg={C.text}
          accent={C.coolify}
        />
      </Console>
      <Panel
        title="shell"
        accent={root > 0.5 ? C.ok : C.line}
        light={root > 0.5 ? C.ok : C.warn}
        style={{ flex: 1, display: "flex", opacity: 0.35 + 0.65 * root, transform: `translateY(${(1 - root) * 24}px)` }}
        bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Mono size={64} weight={800} color={root > 0.5 ? C.ok : C.dim}>
            {root > 0.5 ? "# root" : "$ user"}
          </Mono>
          <div style={{ flex: 1 }} />
          <StatusLight color={root > 0.5 ? C.ok : C.warn} size={28} seed={3} />
        </div>
        <Mono size={36} color={C.dim}>
          chạy bằng quyền root trước khi cài
        </Mono>
      </Panel>
    </div>
  );
};

const INSTALL_COOLIFY = "curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash";

const S5E3: React.FC = () => {
  const f = useCurrentFrame();
  const running = inAt(f, 82, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={58}>Cài Coolify</Headline>
      <Console title="root@vps" light={C.coolify}>
        <Terminal
          cmds={[INSTALL_COOLIFY]}
          width={CONTENT_W - 4}
          fontSize={38}
          minHeight={0}
          bg="transparent"
          fg={C.text}
          accent={C.coolify}
        />
      </Console>
      <Panel
        title="coolify · install"
        accent={C.coolify}
        light={running > 0.5 ? C.coolify : C.faint}
        style={{ flex: 1, display: "flex", opacity: 0.3 + 0.7 * running }}
        bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={44} weight={700}>
          {running > 0.5 ? "đang cài…" : "…"}
        </Mono>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {[0, 1, 2, 3].map((i) => (
            <StatusLight key={i} color={C.coolify} size={26} seed={i} />
          ))}
          <div style={{ flex: 1 }} />
          <Spark seed={8} color={C.coolify} width={200} height={70} amp={0.3} />
        </div>
      </Panel>
    </div>
  );
};

export const S5: React.FC = () => (
  <>
    <Shell at={2155}>
      <Series>
        <Series.Sequence durationInFrames={192}>
          <S5E1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S5E2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={129}>
          <S5E3 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={10} volume={0.24} />
    <Sfx id="pop" at={130} volume={0.24} />
    <Sfx id="pop" at={175} volume={0.24} />
    <Sfx id="whoosh" at={192} volume={0.26} />
    <Sfx id="typing" at={192 + TYPE_DELAY} frames={typingFrames(["sudo -i"])} volume={0.3} />
    <Sfx id="ding" at={192 + 44} volume={0.26} />
    <Sfx id="whoosh" at={336} volume={0.26} />
    <Sfx id="typing" at={336 + TYPE_DELAY} frames={typingFrames([INSTALL_COOLIFY])} volume={0.3} />
  </>
);

// ── s6 · Port 8000, 10-minute admin window, restart, back up .env ───────────
// Timeline: 2620–3252 (632f). Voice: port 8000 0–55 · 10-minute window 55–151 ·
// first to register is admin 151–340 · docker restart 340–455 · back up .env
// 455–570.
const S6F1: React.FC = () => {
  const f = useCurrentFrame();
  const open = inAt(f, 6, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={60}>Mở cổng 8000</Headline>
      <Panel
        title="coolify · firewall"
        accent={C.coolify}
        light={open > 0.5 ? C.ok : C.warn}
        right={<Chip color={C.ok}>mở</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column", opacity: 0.35 + 0.65 * open }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <Mono size={220} color={C.coolify} weight={800} style={{ letterSpacing: -8, lineHeight: 0.95 }}>
            8000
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
          <Mono size={40} color={C.text}>
            {"http://<server-ip>:8000"}
          </Mono>
        </div>
        <Meter frac={open} color={C.coolify} height={26} />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <StatusLight color={C.ok} size={22} seed={3} />
          <Mono size={36} color={C.dim}>
            mở trên firewall của server
          </Mono>
        </div>
      </Panel>
    </div>
  );
};

const S6F2: React.FC = () => {
  const f = useCurrentFrame();
  const left = 600 - Math.floor(f * 0.34);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const p = Math.floor(f * 0.34) / 600;
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={58}>{"Cửa sổ 10 phút\ncho admin đầu tiên"}</Headline>
      <Panel
        title="setup window"
        accent={C.warn}
        light={C.warn}
        right={<Chip color={C.warn}>đang mở</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 210,
            lineHeight: 0.95,
            color: C.warn,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -6,
          }}
        >
          {mm}:{ss}
        </div>
        <Meter frac={1 - p} color={C.warn} height={34} />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <StatusLight color={C.warn} size={24} seed={4} />
          <Mono size={36} color={C.text}>
            Hết giờ: chạy lại restart
          </Mono>
        </div>
      </Panel>
    </div>
  );
};

const S6F3: React.FC = () => {
  const f = useCurrentFrame();
  const first = inAt(f, 71, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={52}>{"Ai vào trang đăng ký\ntrước thành admin"}</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
        <Panel
          title="đăng ký · người đầu tiên"
          accent={first > 0.5 ? C.ok : C.line}
          light={first > 0.5 ? C.ok : C.faint}
          right={<Chip color={first > 0.5 ? C.ok : C.faint}>{first > 0.5 ? "admin" : "…"}</Chip>}
          style={{
            flex: 1,
            display: "flex",
            opacity: 0.4 + 0.6 * first,
            transform: `translateY(${(1 - first) * 20}px)`,
            background: first > 0.5 ? C.panel2 : C.panel,
          }}
          bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <Mono size={46} weight={800}>
            Người đầu tiên
          </Mono>
          <Mono size={36} color={C.dim}>
            vừa mở trang đăng ký
          </Mono>
        </Panel>
        <Panel
          title="đăng ký · người sau"
          accent={C.line}
          light={C.faint}
          right={<Chip color={C.faint}>user</Chip>}
          style={{ flex: 1, display: "flex", opacity: 0.45 }}
          bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <Mono size={46} weight={800} color={C.dim}>
            Người thứ hai
          </Mono>
          <Mono size={36} color={C.dim}>
            chỉ còn quyền user
          </Mono>
        </Panel>
      </div>
    </div>
  );
};

const S6F4: React.FC = () => {
  const f = useCurrentFrame();
  const restarted = inAt(f, 46, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={58}>Kẹt thì restart</Headline>
      <Console title="vps · root" light={C.coolify}>
        <Terminal
          cmds={["docker restart coolify"]}
          width={CONTENT_W - 4}
          fontSize={44}
          minHeight={0}
          bg="transparent"
          fg={C.text}
          accent={C.coolify}
        />
      </Console>
      <Panel
        title="coolify.service"
        accent={restarted > 0.5 ? C.ok : C.warn}
        light={restarted > 0.5 ? C.ok : C.warn}
        right={<Chip color={restarted > 0.5 ? C.ok : C.warn}>{restarted > 0.5 ? "đang chạy" : "cửa sổ đóng"}</Chip>}
        style={{ flex: 1, display: "flex" }}
        bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={48} weight={800} color={restarted > 0.5 ? C.text : C.warn}>
          {restarted > 0.5 ? "Khởi động lại xong" : "Setup window closed"}
        </Mono>
        <Mono size={36} color={C.dim}>
          tải lại trang để tạo admin
        </Mono>
      </Panel>
    </div>
  );
};

const S6F5: React.FC = () => {
  const f = useCurrentFrame();
  const saved = inAt(f, 8, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={58}>Sao lưu file .env</Headline>
      <Panel
        title="coolify · secrets"
        accent={C.coolify}
        light={C.ok}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        <div
          style={{
            padding: "20px 20px",
            borderRadius: 14,
            border: `2px solid ${C.coolify}`,
            background: C.bg2,
          }}
        >
          <Mono size={42} weight={700} color={C.text}>
            /data/coolify/source/.env
          </Mono>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <StatusLight color={C.ok} size={24} seed={2} />
          <Mono size={38} style={{ flex: 1 }}>
            APP_KEY · mã hoá dữ liệu
          </Mono>
        </div>
      </Panel>
      <Panel
        title="sao lưu"
        accent={C.ok}
        light={C.ok}
        style={{ flex: 1, display: "flex", opacity: 0.4 + 0.6 * saved, transform: `translateY(${(1 - saved) * 20}px)` }}
        bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={52} weight={800} color={C.ok}>
          giữ file này cẩn thận
        </Mono>
        <Spark seed={12} color={C.ok} width={CONTENT_W - 48} height={110} amp={0.28} />
      </Panel>
    </div>
  );
};

export const S6: React.FC = () => (
  <>
    <Shell at={2620}>
      <Series>
        <Series.Sequence durationInFrames={119}>
          <S6F1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S6F2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S6F3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S6F4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={81}>
          <S6F5 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={6} volume={0.24} />
    <Sfx id="whoosh" at={119} volume={0.26} />
    <Sfx id="pop" at={263} volume={0.22} />
    <Sfx id="ding" at={263 + 71} volume={0.26} />
    <Sfx id="whoosh" at={407} volume={0.26} />
    <Sfx id="typing" at={407 + TYPE_DELAY} frames={typingFrames(["docker restart coolify"])} volume={0.3} />
    <Sfx id="ding" at={407 + 46} volume={0.24} />
    <Sfx id="whoosh" at={551} volume={0.26} />
    <Sfx id="pop" at={551 + 8} volume={0.22} />
  </>
);
