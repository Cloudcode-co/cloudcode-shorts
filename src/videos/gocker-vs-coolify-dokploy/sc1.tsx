import { Series, useCurrentFrame } from "remotion";
import {
  BRAND_SPACE,
  Brand,
  Sfx,
  TYPE_DELAY,
  typingFrames,
} from "../../kit";
import { C, mono } from "./palette";
import { TermWrap } from "./TermWrap";
import {
  Avatar,
  CONTENT_W,
  Console,
  Chip,
  Footage,
  Headline,
  Meter,
  Mono,
  Panel,
  ScrollLog,
  Shell,
  Spark,
  StatusLight,
  count,
  inAt,
  rise,
} from "./ui";

const INSTALL_GOCKER =
  "curl -fsSL https://github.com/boracomet/gocker/releases/latest/download/install.sh | sudo sh";

// ── s1 · Hook: 45 MB vs 649 MB, 0 vs 6 containers ──────────────────────────
// Timeline: 0–479 frames. Voice: 45 MB (0) · 0 container (74) · 649 MB (197) ·
// 6 container (320).
const G = 45;
const K = 649;

const S1A1: React.FC = () => {
  const f = useCurrentFrame();
  const v = count(f, 2, 46, G);
  const zero = inAt(f, 74, 10);
  return (
    <div
      style={{
        width: "100%",
        paddingTop: BRAND_SPACE,
        display: "flex",
        flexDirection: "column",
        gap: 26,
        height: "100%",
      }}
    >
      <Headline size={64} style={rise(f, 0, 12)}>
        {"45 MB,\nkhông container nào"}
      </Headline>
      <Panel
        title="gocker.service"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.ok}>ok</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar who="gocker" size={76} />
          <Mono size={36} color={C.dim}>
            Gocker · một binary Go
          </Mono>
        </div>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 190,
            lineHeight: 0.95,
            color: C.gocker,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -6,
          }}
        >
          {v}
          <span style={{ fontSize: 84, letterSpacing: -2 }}> MB</span>
        </div>
        <div
          style={{
            opacity: zero,
            transform: `translateY(${(1 - zero) * 18}px)`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <StatusLight color={C.ok} size={26} seed={2} />
          <Mono size={54}>0 container</Mono>
        </div>
        <Spark seed={2} color={C.gocker} width={CONTENT_W - 48} height={96} amp={0.26} />
      </Panel>
    </div>
  );
};

const S1A2: React.FC = () => {
  const f = useCurrentFrame();
  const coolAt = 49;
  const sixAt = 172;
  const cv = count(f, coolAt, 40, K);
  const cool = inAt(f, coolAt, 12);
  const six = inAt(f, sixAt, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={48}>{`45 MB, không container nào`}</Headline>
      <Panel
        title="gocker.service"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.ok}>ok</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <Mono size={128} color={C.gocker} weight={800} style={{ letterSpacing: -4 }}>
            45
          </Mono>
          <Mono size={60} color={C.gocker} weight={700}>
            MB
          </Mono>
          <div style={{ flex: 1 }} />
          <Mono size={44} color={C.text}>
            0 container
          </Mono>
        </div>
        <Meter frac={G / K} color={C.gocker} height={26} />
      </Panel>
      <div
        style={{
          flex: 1,
          display: "flex",
          opacity: cool,
          transform: `translateY(${(1 - cool) * 44}px)`,
        }}
      >
        <Panel
          title="coolify"
          accent={C.coolify}
          light={C.coolify}
          right={<Chip color={C.coolify}>đang chạy</Chip>}
          style={{ flex: 1, display: "flex", flexDirection: "column", width: "100%" }}
          bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <Mono size={128} color={C.coolify} weight={800} style={{ letterSpacing: -4 }}>
              {cv}
            </Mono>
            <Mono size={60} color={C.coolify} weight={700}>
              MB
            </Mono>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {Array.from({ length: 6 }).map((_, i) => {
              const on = inAt(f, sixAt + i * 4, 8);
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 54,
                    borderRadius: 10,
                    border: `2px solid ${C.coolify}`,
                    background: C.coolify,
                    opacity: 0.12 + on * 0.88,
                    transform: `scaleY(${0.8 + on * 0.2})`,
                  }}
                />
              );
            })}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: six }}>
            <StatusLight color={C.coolify} size={22} seed={5} />
            <Mono size={40} color={C.text}>
              6 container
            </Mono>
          </div>
          <Meter frac={(cv / K) * 1} color={C.coolify} height={26} />
        </Panel>
      </div>
    </div>
  );
};

const S1A3A: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Avatar who="coolify" size={72} />
        <Mono size={44} color={C.coolify} style={{ flex: 1 }}>
          coolify
        </Mono>
        <StatusLight color={C.coolify} size={26} seed={1} />
      </div>
      <div
        style={{
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 236,
          lineHeight: 0.92,
          color: C.coolify,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: -10,
        }}
      >
        649
        <span style={{ fontSize: 88, letterSpacing: -2 }}> MB</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {Array.from({ length: 6 }).map((_, i) => {
          const on = inAt(f, 10 + i * 5, 8);
          return (
            <div
              key={i}
              style={{
                height: 86,
                borderRadius: 14,
                border: `2px solid ${C.coolify}`,
                background: C.coolify,
                opacity: 0.1 + on * 0.9,
              }}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(f, 34, 10) }}>
        <Mono size={56} weight={700}>
          6 container
        </Mono>
        <div style={{ flex: 1 }} />
        <Spark seed={7} color={C.coolify} width={260} height={80} amp={0.34} />
      </div>
      <Panel title="so với Gocker" accent={C.gocker} style={{ marginTop: "auto" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <Mono size={68} color={C.gocker} weight={800}>
            45 MB
          </Mono>
          <Mono size={40} color={C.dim}>
            · 0 container
          </Mono>
        </div>
      </Panel>
    </div>
  );
};

const S1A3B: React.FC = () => {
  const f = useCurrentFrame();
  const p1 = inAt(f, 0, 16);
  const p2 = inAt(f, 10, 18);
  const rows = [
    { who: "gocker" as const, name: "Gocker", mb: 45, frac: G / K, color: C.gocker, n: "0 container" },
    { who: "coolify" as const, name: "Coolify", mb: 649, frac: 1, color: C.coolify, n: "6 container" },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={48}>{`45 MB, không container nào`}</Headline>
      {rows.map((r, i) => {
        const p = i === 0 ? p1 : p2;
        return (
          <Panel
            key={r.name}
            accent={r.color}
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
            bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Avatar who={r.who} size={64} />
              <Mono size={44}>{r.name}</Mono>
              <div style={{ flex: 1 }} />
              <StatusLight color={r.color} size={24} seed={i + 2} />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <Mono size={132} color={r.color} weight={800} style={{ letterSpacing: -5 }}>
                {r.mb}
              </Mono>
              <Mono size={60} color={r.color}>
                MB
              </Mono>
            </div>
            <Meter frac={r.frac * p} color={r.color} height={40} />
            <Mono size={44} style={rise(f, (i === 0 ? 0 : 10) + 6, 10)}>
              {r.n}
            </Mono>
          </Panel>
        );
      })}
    </div>
  );
};

export const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <>
    <Shell
      at={0}
      bleed={<Footage file="footage/server-room-rack-blinking-lights-pixabay-377880.mp4" position="50% 50%" zoom={1.05} />}
      scrim={0.72}
    >
      <Series>
        <Series.Sequence durationInFrames={148}>
          <S1A1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={145}>
          <S1A2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={95}>
          <S1A3A />
        </Series.Sequence>
        <Series.Sequence durationInFrames={91}>
          <S1A3B />
        </Series.Sequence>
      </Series>
    </Shell>
    {f < 148 && <Brand />}
    <Sfx id="thud" at={0} volume={0.45} />
    <Sfx id="pop" at={74} volume={0.28} />
    <Sfx id="whoosh" at={148} volume={0.32} />
    <Sfx id="pop" at={197} volume={0.28} />
    <Sfx id="thud" at={293} volume={0.3} />
    <Sfx id="pop" at={320} volume={0.25} />
    <Sfx id="whoosh" at={388} volume={0.26} />
    <Sfx id="ding" at={400} volume={0.26} />
  </>
  );
};

// ── s2 · One Go binary, no Dockerfile, detects the stack ───────────────────
// Timeline: 479–1169 (690f). Local voice markers: Go binary 0 · Linux 123 ·
// macOS 179 · Windows 211 · FreeBSD 251 · no Dockerfile 293 · Node 400 ·
// Python 482 · PHP 518 · Go 539 · Rust 554.
const OS_LIST = ["Linux", "macOS", "Windows", "FreeBSD"] as const;
const OS_AT = [123, 179, 211, 251];

const OsGrid: React.FC<{ f: number; offsetAt: number; cols?: number }> = ({ f, offsetAt, cols = 2 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 14 }}>
    {OS_LIST.map((os, i) => {
      const on = inAt(f, OS_AT[i] - offsetAt, 9);
      return (
        <div
          key={os}
          style={{
            height: 138,
            borderRadius: 16,
            border: `2px solid ${on > 0.5 ? C.gocker : C.line}`,
            background: on > 0.5 ? C.panel2 : C.panel,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "0 18px",
            opacity: 0.35 + 0.65 * on,
            boxSizing: "border-box",
          }}
        >
          <StatusLight color={on > 0.5 ? C.gocker : C.faint} size={20} seed={i} steady={on > 0.5} />
          <Mono size={38} color={on > 0.5 ? C.text : C.dim}>
            {os}
          </Mono>
        </div>
      );
    })}
  </div>
);

const S2B1: React.FC = () => {
  const f = useCurrentFrame();
  const osPanel = inAt(f, 100, 12);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24, height: "100%" }}>
      <Headline size={64}>Một binary Go</Headline>
      <Panel
        title="gocker"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.gocker}>Go</Chip>}
        style={{ flex: 1 }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Avatar who="gocker" size={88} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Mono size={40} weight={800}>
              một binary
            </Mono>
            <Mono size={34} color={C.dim}>
              không cần Dockerfile
            </Mono>
          </div>
        </div>
        <Mono size={112} weight={800} color={C.gocker} style={{ letterSpacing: -4, lineHeight: 1 }}>
          1 binary
        </Mono>
        <Spark seed={3} color={C.gocker} width={CONTENT_W - 48} height={120} amp={0.26} />
        <Meter
          label={
            <Mono size={34} color={C.dim}>
              1 tiến trình · 1 file chạy
            </Mono>
          }
          frac={0.08}
          color={C.gocker}
          height={24}
        />
      </Panel>
      <div
        style={{
          opacity: osPanel,
          transform: `translateY(${(1 - osPanel) * 40}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <Mono size={36} color={C.dim}>
          Hệ điều hành
        </Mono>
        <OsGrid f={f} offsetAt={0} />
      </div>
    </div>
  );
};

const S2B2: React.FC = () => {
  const f = useCurrentFrame();
  const noDocker = inAt(f, 48, 12);
  const strike = inAt(f, 54, 14);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24, height: "100%" }}>
      <Headline size={56}>Chạy trên bốn hệ điều hành</Headline>
      <OsGrid f={f} offsetAt={245} />
      <div style={{ flex: 1, display: "flex", marginBottom: 28 }}>
        <Panel
          title="Dockerfile"
          accent={strike > 0.5 ? C.bad : C.line}
          light={strike > 0.5 ? C.bad : C.warn}
          right={<Chip color={C.ok}>không cần</Chip>}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            opacity: 0.85 + 0.15 * noDocker,
            transform: `translateY(${(1 - noDocker) * 18}px)`,
          }}
          bodyStyle={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <Mono
            size={72}
            weight={800}
            color={strike > 0.5 ? C.dim : C.text}
            style={{
              textDecoration: strike > 0.5 ? "line-through" : "none",
              textDecorationColor: C.bad,
              textDecorationThickness: 6,
            }}
          >
            Dockerfile
          </Mono>
          <Mono size={38} color={C.text}>
            Gocker đọc code, tự biết cần gì
          </Mono>
          <Mono size={34} color={C.dim} style={{ whiteSpace: "nowrap" }}>
            Dockerfile của bạn vẫn dùng được
          </Mono>
        </Panel>
      </div>
    </div>
  );
};

const STACKS = [
  { name: "Node", at: 400 },
  { name: "Python", at: 482 },
  { name: "PHP", at: 518 },
  { name: "Go", at: 539 },
  { name: "Rust", at: 554 },
];

const S2B3: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    { name: "Node", at: 11 },
    { name: "Python", at: 93 },
    { name: "PHP", at: 129 },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24, height: "100%" }}>
      <Headline size={56}>Tự nhận ra stack</Headline>
      <Mono size={36} color={C.dim}>
        đọc code, không hỏi Dockerfile
      </Mono>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
        {rows.map((r, i) => {
          const on = inAt(f, r.at, 10);
          const live = f >= r.at;
          return (
            <Panel
              key={r.name}
              title="stack.detect"
              light={live ? C.gocker : C.faint}
              right={<Mono size={34} color={live ? C.gocker : C.faint}>{live ? "nhận ra" : "…"}</Mono>}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                opacity: live ? 1 : 0.32,
                background: live ? C.panel2 : C.panel,
                transform: `translateX(${(1 - on) * 40}px)`,
              }}
              bodyStyle={{ flex: 1, display: "flex", alignItems: "center", gap: 18 }}
            >
              <Mono size={64} weight={800} color={live ? C.text : C.dim}>
                {r.name}
              </Mono>
              <Meter frac={0.55 + i * 0.15} color={C.gocker} height={22} style={{ flex: 1 }} />
              <Spark seed={i + 4} color={C.gocker} width={150} height={56} amp={0.3} />
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S2B4: React.FC = () => {
  const f = useCurrentFrame();
  const done = inAt(f, 92, 12);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
      <Headline size={56}>Một binary, tự nhận ra stack</Headline>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr 1fr", gap: 16, flex: 1, minHeight: 0 }}>
        {STACKS.map((s, i) => {
          const at = s.at - 532;
          const live = f >= at;
          const on = inAt(f, at, 9);
          return (
            <div
              key={s.name}
              style={{
                borderRadius: 18,
                border: `2px solid ${live ? C.gocker : C.line}`,
                background: live ? C.panel2 : C.panel,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "0 20px",
                opacity: 0.3 + 0.7 * (live ? 1 : on),
                transform: `translateY(${(1 - on) * 20}px)`,
                boxSizing: "border-box",
              }}
            >
              <StatusLight color={live ? C.gocker : C.faint} size={22} seed={i} steady={live} />
              <Mono size={46} weight={800} color={live ? C.text : C.dim}>
                {s.name}
              </Mono>
            </div>
          );
        })}
        <div
          style={{
            borderRadius: 18,
            border: `2px dashed ${C.line2}`,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            opacity: 0.35 + 0.65 * done,
            transform: `translateY(${(1 - done) * 20}px)`,
            boxSizing: "border-box",
          }}
        >
          <Mono size={36} color={C.dim}>
            + Dockerfile riêng nếu có
          </Mono>
        </div>
      </div>
      <Panel
        title="gocker.service"
        accent={C.gocker}
        light={C.ok}
        style={{ flexShrink: 0, opacity: 0.35 + 0.65 * done, transform: `translateY(${(1 - done) * 26}px)` }}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 16 }}
      >
        <Mono size={34} style={{ flex: 1 }}>
          Linux · macOS · Windows · FreeBSD
        </Mono>
        <StatusLight color={C.ok} size={22} seed={5} steady />
      </Panel>
    </div>
  );
};

export const S2: React.FC = () => (
  <>
    <Shell at={479}>
      <Series>
        <Series.Sequence durationInFrames={245}>
          <S2B1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S2B2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={143}>
          <S2B3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={158}>
          <S2B4 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="pop" at={479 - 479} volume={0.22} />
    <Sfx id="pop" at={123} volume={0.24} />
    <Sfx id="whoosh" at={245} volume={0.28} />
    <Sfx id="pop" at={245 + 6} volume={0.22} />
    <Sfx id="whoosh" at={389} volume={0.26} />
    <Sfx id="pop" at={400} volume={0.22} />
    <Sfx id="pop" at={482} volume={0.22} />
    <Sfx id="whoosh" at={532} volume={0.26} />
    <Sfx id="pop" at={554} volume={0.24} />
    <Sfx id="ding" at={532 + 92} volume={0.24} />
  </>
);

// ── s3 · One-line install, one-time code, Docker button ────────────────────
// Timeline: 1169–1662 (493f). Voice: install 0–46 · output 46–229 ·
// Docker button 229–357 · "không tự cài trước" 357–425.
const S3C1: React.FC = () => {
  const f = useCurrentFrame();
  const ran = inAt(f, 92, 10);
  const printed = inAt(f, 140, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24, height: "100%" }}>
      <Headline size={62}>Cài bằng một dòng</Headline>
      <Console title="vps · gocker install" light={C.gocker}>
        <TermWrap
          cmds={[INSTALL_GOCKER]}
          width={CONTENT_W - 4}
          fontSize={34}
          minHeight={0}
          bg="transparent"
          fg={C.text}
          accent={C.gocker}
        />
      </Console>
      <Panel
        title="system service"
        accent={C.gocker}
        light={ran > 0.5 ? C.ok : C.warn}
        right={<Mono size={34} color={ran > 0.5 ? C.ok : C.warn}>{ran > 0.5 ? "running" : "…"}</Mono>}
        style={{ opacity: 0.25 + 0.75 * ran, transform: `translateY(${(1 - ran) * 24}px)` }}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <Mono size={36} color={C.text}>
          Chạy dưới dạng system service
        </Mono>
        <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: printed }}>
          <StatusLight color={C.gocker} size={20} seed={2} />
          <Mono size={34} color={C.dim}>
            In địa chỉ kèm mã một lần
          </Mono>
        </div>
      </Panel>
      <Panel
        title="output"
        accent={C.line2}
        light={printed > 0.5 ? C.gocker : C.faint}
        style={{ flex: 1, opacity: 0.35 + 0.65 * printed }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <ScrollLog
          lines={[
            "system service: running",
            "mở địa chỉ panel in ra",
            "nhập mã một lần",
            "tạo tài khoản đầu tiên",
          ]}
          height={230}
          color={C.text}
          dim={C.dim}
          speed={1.2}
          fontSize={34}
        />
        <Spark seed={4} color={C.gocker} width={CONTENT_W - 48} height={80} amp={0.26} />
      </Panel>
    </div>
  );
};

const S3C2: React.FC = () => {
  const f = useCurrentFrame();
  const codeOn = inAt(f, 8, 10);
  const account = inAt(f, 46, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24, height: "100%" }}>
      <Headline size={54}>{"Địa chỉ kèm mã\nmột lần"}</Headline>
      <Panel
        title="gocker · first run"
        accent={C.gocker}
        light={C.ok}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 20 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(f, 0, 10) }}>
          <StatusLight color={C.ok} size={24} seed={1} />
          <Mono size={40} color={C.text} style={{ flex: 1 }}>
            Địa chỉ panel
          </Mono>
          <Mono size={34} color={C.dim}>
            in ra terminal
          </Mono>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 18px",
            borderRadius: 14,
            border: `2px solid ${C.line2}`,
            background: C.bg2,
            opacity: 0.3 + 0.7 * codeOn,
          }}
        >
          <Mono size={40} color={C.gocker} style={{ flex: 1, letterSpacing: 6 }}>
            {"••••••"}
          </Mono>
          <Chip color={C.gocker}>mã một lần</Chip>
        </div>
      </Panel>
      <Panel
        title="tạo tài khoản"
        accent={account > 0.5 ? C.ok : C.line}
        light={account > 0.5 ? C.ok : C.faint}
        style={{
          flex: 1,
          display: "flex",
          opacity: 0.3 + 0.7 * account,
          transform: `translateY(${(1 - account) * 26}px)`,
        }}
        bodyStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={52} weight={800} color={account > 0.5 ? C.text : C.dim}>
          {account > 0.5 ? "Tài khoản đã tạo" : "Mở địa chỉ, nhập mã"}
        </Mono>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Spark seed={9} color={C.gocker} width={CONTENT_W - 48} height={100} amp={0.3} />
        </div>
      </Panel>
    </div>
  );
};

const S3C3: React.FC = () => {
  const f = useCurrentFrame();
  const hover = inAt(f, 10, 12);
  const warn = inAt(f, 68, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24, height: "100%" }}>
      <Headline size={58}>Thiếu Docker</Headline>
      <Panel
        title="Docker / Podman"
        accent={C.warn}
        light={C.warn}
        right={<Chip color={C.warn}>chưa có</Chip>}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 16 }}
      >
        <Mono size={36} color={C.dim}>
          App container cần Docker hoặc Podman
        </Mono>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Mono size={40} color={C.warn}>
            chưa cài gì
          </Mono>
        </div>
      </Panel>
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 22,
          border: `2px solid ${C.line}`,
          background: C.panel,
        }}
      >
        <div
          style={{
            padding: "26px 54px",
            borderRadius: 18,
            border: `3px solid ${C.gocker}`,
            background: warn > 0.5 ? C.panel2 : C.panel2,
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 60,
            color: C.gocker,
            transform: `scale(${0.96 + 0.04 * hover})`,
            boxShadow: warn > 0.5 ? `0 0 0 6px rgba(36,214,242,${0.18 * (1 - warn) + 0.1})` : "none",
          }}
        >
          Cài Docker
        </div>
        <div
          style={{
            position: "absolute",
            right: 150 + (1 - hover) * 60,
            bottom: 110,
            width: 54,
            height: 54,
            borderRadius: 27,
            border: `4px solid ${C.text}`,
            opacity: hover,
          }}
        />
      </div>
      <Panel
        title="không tự cài trước"
        accent={C.warn}
        light={warn > 0.5 ? C.warn : C.faint}
        style={{ opacity: 0.35 + 0.65 * warn, transform: `translateY(${(1 - warn) * 22}px)` }}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 14 }}
      >
        <Mono size={38} color={C.text}>
          Panel chỉ hiện nút bấm
        </Mono>
        <div style={{ flex: 1 }} />
        <Spark seed={11} color={C.warn} width={170} height={60} amp={0.26} />
      </Panel>
    </div>
  );
};

export const S3: React.FC = () => (
  <>
    <Shell
      at={1169}
      bleed={
        <Footage
          file="footage/developer-desk-at-night-coding-pixabay-136268.mp4"
          loopSeconds={5}
          position="55% 50%"
          zoom={1.06}
        />
      }
      scrim={0.8}
    >
      <Series>
        <Series.Sequence durationInFrames={229}>
          <S3C1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={128}>
          <S3C2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={136}>
          <S3C3 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames([INSTALL_GOCKER])} volume={0.3} />
    <Sfx id="ding" at={1169 - 1169 + 110} volume={0.26} />
    <Sfx id="whoosh" at={229} volume={0.28} />
    <Sfx id="pop" at={229 + 46} volume={0.24} />
    <Sfx id="whoosh" at={357} volume={0.26} />
    <Sfx id="pop" at={357 + 68} volume={0.24} />
  </>
);
