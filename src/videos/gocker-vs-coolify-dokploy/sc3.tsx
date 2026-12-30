import { Series, useCurrentFrame } from "remotion";
import { Sfx } from "../../kit";
import { C, mono } from "./palette";
import {
  Avatar,
  CONTENT_W,
  Chip,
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
  slam,
} from "./ui";

// ── s7 · Reveal: the idle benchmark (45 / 354 / 649 MB, 0 / 3 / 6, disk) ──
// Timeline: 3252–4187 (935f). Voice: Gocker 45 0 · Dokploy 354 170 ·
// Coolify 649 262 · containers 351 (không ~461, ba ~536, sáu ~571) ·
// disk 639 (50 MB / 2.1 GB) · conditions ~800.
const DISK = [
  { name: "Gocker", v: "50 MB", frac: 50 / 2100, color: C.gocker },
  { name: "Dokploy", v: "2.1 GB", frac: 1, color: C.dokploy },
  { name: "Coolify", v: "1.8 GB", frac: 1800 / 2100, color: C.coolify },
];

const S7G1: React.FC = () => {
  const f = useCurrentFrame();
  const g = count(f, 2, 38, 45);
  const dv = count(f, 170, 20, 354);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={56} style={rise(f, 0, 10)}>
        Lúc rảnh
      </Headline>
      <Panel
        title="gocker.service"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.ok}>ok</Chip>}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          ...slam(f, 0, 12, 1.08),
        }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar who="gocker" size={80} />
          <Mono size={40} color={C.dim}>
            PSS · idle
          </Mono>
        </div>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 214,
            lineHeight: 0.92,
            color: C.gocker,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -8,
          }}
        >
          {g}
          <span style={{ fontSize: 90, letterSpacing: -2 }}> MB</span>
        </div>
        <Spark seed={2} color={C.gocker} width={CONTENT_W - 48} height={110} amp={0.26} />
        <Meter frac={g / 649} color={C.gocker} height={26} />
      </Panel>
      {f >= 170 && (
        <Panel
          title="dokploy"
          accent={C.dokploy}
          light={C.dokploy}
          style={{ height: 250, display: "flex", ...rise(f, 170, 10) }}
          bodyStyle={{ display: "flex", alignItems: "baseline", gap: 14 }}
        >
          <Mono size={132} weight={800} color={C.dokploy} style={{ letterSpacing: -5 }}>
            {dv}
          </Mono>
          <Mono size={60} color={C.dokploy} weight={700}>
            MB
          </Mono>
        </Panel>
      )}
    </div>
  );
};

const S7G2: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    { name: "Gocker", mb: 45, frac: 45 / 649, color: C.gocker, at: -40, who: "gocker" as const },
    { name: "Dokploy", mb: 354, frac: 354 / 649, color: C.dokploy, at: -20 },
    { name: "Coolify", mb: 649, frac: 1, color: C.coolify, at: 55, who: "coolify" as const },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={50}>{"45 / 354 / 649 MB\nlúc rảnh"}</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        {rows.map((r, i) => {
          const on = inAt(f, r.at, 14);
          const live = f >= r.at;
          return (
            <Panel
              key={r.name}
              accent={r.color}
              light={live ? r.color : C.faint}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                opacity: live ? 1 : 0.2,
                transform: `translateY(${(1 - on) * 30}px)`,
              }}
              bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {r.who ? (
                  <Avatar who={r.who} size={58} />
                ) : (
                  <div style={{ width: 58, height: 58, borderRadius: 14, border: `2px solid ${r.color}` }} />
                )}
                <Mono size={44} weight={800}>
                  {r.name}
                </Mono>
                <div style={{ flex: 1 }} />
                <Mono size={64} weight={800} color={r.color}>
                  {r.mb}
                  <span style={{ fontSize: 38 }}> MB</span>
                </Mono>
              </div>
              <Meter frac={r.frac * on} color={r.color} height={40} />
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S7G3A: React.FC = () => {
  const f = useCurrentFrame();
  const zero = inAt(f, 0, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={52}>Container cho chính nó</Headline>
      <Panel
        title="gocker.service"
        accent={C.gocker}
        light={C.ok}
        right={<Chip color={C.ok}>không</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...slam(f, 0, 12, 1.06) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Avatar who="gocker" size={80} />
          <Mono size={38} color={C.dim}>
            container cho panel
          </Mono>
        </div>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 300,
            lineHeight: 0.9,
            color: C.gocker,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          0
        </div>
        <Mono size={62} weight={800} style={{ opacity: 0.3 + 0.7 * zero }}>
          không container nào
        </Mono>
        <Spark seed={6} color={C.gocker} width={CONTENT_W - 48} height={120} amp={0.28} />
      </Panel>
    </div>
  );
};

const CELL_COUNTS = [
  { name: "Gocker", n: 0, at: -60, color: C.gocker, who: "gocker" as const, label: "không" },
  { name: "Dokploy", n: 3, at: 75, color: C.dokploy, who: null, label: "ba" },
  { name: "Coolify", n: 6, at: 110, color: C.coolify, who: "coolify" as const, label: "sáu" },
];

const S7G3B: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={46}>Container cho chính nó</Headline>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, flex: 1 }}>
        {CELL_COUNTS.map((c, i) => {
          const live = f >= c.at;
          const on = inAt(f, c.at, 10);
          return (
            <Panel
              key={c.name}
              accent={live ? c.color : C.line}
              light={live ? c.color : C.faint}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "16px 12px 16px",
                opacity: live ? 1 : 0.4,
                transform: `translateY(${(1 - on) * 24}px)`,
              }}
              bodyStyle={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <Mono size={36} weight={800} color={live ? C.text : C.dim}>
                {c.name}
              </Mono>
              {c.who ? (
                <Avatar who={c.who} size={56} />
              ) : (
                <div style={{ width: 56, height: 56, borderRadius: 14, border: `2px solid ${live ? c.color : C.line}` }} />
              )}
              <Mono
                size={124}
                weight={800}
                color={live ? c.color : C.faint}
                style={{ lineHeight: 0.95 }}
              >
                {live ? c.n : "–"}
              </Mono>
              {c.n > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
                  {Array.from({ length: c.n }).map((_, k) => {
                    const cell = inAt(f, c.at + k * 4, 7);
                    return (
                      <div
                        key={k}
                        style={{
                          height: 42,
                          borderRadius: 8,
                          background: c.color,
                          opacity: 0.15 + 0.85 * cell,
                          transform: `scaleX(${0.7 + 0.3 * cell})`,
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <Mono size={34} color={live ? C.gocker : C.dim} style={{ textAlign: "center" }}>
                  không
                </Mono>
              )}
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S7G4: React.FC = () => {
  const f = useCurrentFrame();
  const focus = inAt(f, 50, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={52}>Disk sau khi cài</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        {DISK.map((d, i) => {
          const at = i * 22;
          const on = inAt(f, at, 14);
          const hi = i === 0 && focus > 0.5;
          return (
            <Panel
              key={d.name}
              accent={d.color}
              light={d.color}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                opacity: 0.25 + 0.75 * on,
                transform: `translateY(${(1 - on) * 26}px)`,
                borderColor: hi ? C.gocker : C.line,
                background: hi ? C.panel2 : C.panel,
              }}
              bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <Mono size={40} weight={700} style={{ flex: 1 }}>
                  {d.name}
                </Mono>
                <Mono size={68} weight={800} color={d.color}>
                  {d.v}
                </Mono>
              </div>
              <Meter frac={Math.max(0.02, d.frac) * on} color={d.color} height={38} />
            </Panel>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, ...rise(f, 50, 10) }}>
        <Mono size={38} color={C.text}>
          50 MB
        </Mono>
        <Mono size={38} color={C.dim}>
          so với
        </Mono>
        <Mono size={38} color={C.dokploy}>
          2.1 GB
        </Mono>
      </div>
    </div>
  );
};

const CONDITIONS = ["Ubuntu 24.04", "Docker 28", "10 phút nghỉ", "5 phút lấy mẫu", "2 máy / sản phẩm"];

const S7G5: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={56}>Cách đo</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        {CONDITIONS.map((c, i) => {
          const at = i * 9;
          const on = inAt(f, at, 10);
          const wide = i === CONDITIONS.length - 1;
          return (
            <Panel
              key={c}
              accent={i === 2 ? C.warn : C.gocker}
              light={i === 2 ? C.warn : C.ok}
              style={{
                flex: 1,
                display: "flex",
                opacity: 0.25 + 0.75 * on,
                transform: `translateX(${(1 - on) * 34}px)`,
              }}
              bodyStyle={{ display: "flex", alignItems: "center", gap: 14, height: "100%" }}
            >
              <Mono size={wide ? 44 : 48} weight={800} color={i === 2 ? C.warn : C.text}>
                {c}
              </Mono>
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

export const S7: React.FC = () => (
  <>
    <Shell at={3252}>
      <Series>
        <Series.Sequence durationInFrames={207}>
          <S7G1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S7G2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={110}>
          <S7G3A />
        </Series.Sequence>
        <Series.Sequence durationInFrames={178}>
          <S7G3B />
        </Series.Sequence>
        <Series.Sequence durationInFrames={161}>
          <S7G4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135}>
          <S7G5 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="thud" at={0} volume={0.5} />
    <Sfx id="pop" at={170} volume={0.26} />
    <Sfx id="whoosh" at={207} volume={0.3} />
    <Sfx id="pop" at={207 + 55} volume={0.3} />
    <Sfx id="pop" at={351} volume={0.26} />
    <Sfx id="whoosh" at={461} volume={0.28} />
    <Sfx id="pop" at={536} volume={0.26} />
    <Sfx id="pop" at={571} volume={0.26} />
    <Sfx id="whoosh" at={639} volume={0.28} />
    <Sfx id="pop" at={639 + 50} volume={0.24} />
    <Sfx id="whoosh" at={800} volume={0.26} />
  </>
);

// ── s8 · Caveats: idle numbers and version 0.5 vs 0.7.10 ───────────────────
// Timeline: 4187–4829 (642f). Voice: it is rest 0–224 · no visitors 224 ·
// no builds 280 · Gocker 0.5 336 · latest 0.7.10 ~530.
const S8H1: React.FC = () => {
  const f = useCurrentFrame();
  const on = inAt(f, 20, 12);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={58}>README thừa nhận</Headline>
      <Panel
        title="README · ghi chú"
        accent={C.warn}
        light={on > 0.5 ? C.warn : C.faint}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <StatusLight color={C.warn} size={42} seed={2} steady />
          <Mono size={78} weight={800} color={C.warn} style={{ opacity: 0.3 + 0.7 * on }}>
            Số lúc nghỉ
          </Mono>
        </div>
        <div
          style={{
            padding: "18px 20px",
            borderRadius: 14,
            border: `2px solid ${C.line2}`,
            background: C.bg2,
          }}
        >
          <Mono size={40} color={C.text} weight={700}>
            “all of it is rest.”
          </Mono>
        </div>
        <Mono size={36} color={C.dim}>
          What this does not say
        </Mono>
        <Spark seed={4} color={C.warn} width={CONTENT_W - 48} height={110} amp={0.1} />
      </Panel>
    </div>
  );
};

const S8H2: React.FC = () => {
  const f = useCurrentFrame();
  const visitors = inAt(f, 88, 10);
  const builds = inAt(f, 144, 10);
  const tiles = [
    { label: "Khách truy cập", at: 88 },
    { label: "Build", at: 144 },
  ];
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={52}>Không khách, không build</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        {tiles.map((t, i) => {
          const on = i === 0 ? visitors : builds;
          const live = (i === 0 ? f >= 88 : f >= 144);
          return (
            <Panel
              key={t.label}
              title={t.label.toLowerCase()}
              accent={live ? C.warn : C.line}
              light={live ? C.warn : C.faint}
              right={<Chip color={live ? C.warn : C.faint}>{live ? "0" : "…"}</Chip>}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                opacity: 0.35 + 0.65 * on,
                background: live ? C.panel2 : C.panel,
              }}
              bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <Mono size={200} weight={800} color={live ? C.text : C.faint} style={{ lineHeight: 0.9 }}>
                  0
                </Mono>
                <Mono size={40} color={C.dim}>
                  lúc đo
                </Mono>
              </div>
              <Spark seed={10 + i} color={live ? C.warn : C.faint} width={CONTENT_W - 48} height={76} amp={0.05} speed={0.01} />
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S8H3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={52}>Đo trên Gocker 0.5</Headline>
      <Panel
        title="gocker · benchmark"
        accent={C.warn}
        light={C.warn}
        right={<Chip color={C.warn}>0.5</Chip>}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...slam(f, 0, 12, 1.08) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={40} color={C.dim}>
          phiên bản đem đi đo
        </Mono>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 800,
            fontSize: 230,
            lineHeight: 0.95,
            color: C.warn,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: -6,
          }}
        >
          0.5
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <StatusLight color={C.warn} size={24} seed={3} />
          <Mono size={38} color={C.text}>
            đo ngày 26/12
          </Mono>
        </div>
        <Spark seed={14} color={C.warn} width={CONTENT_W - 48} height={100} amp={0.2} />
      </Panel>
    </div>
  );
};

const S8H4: React.FC = () => {
  const f = useCurrentFrame();
  const latest = inAt(f, 60, 12);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={50}>{"Trong khi bản mới nhất\nđã 0.7.10"}</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        <Panel
          title="bản đo"
          accent={C.warn}
          light={C.warn}
          style={{ height: 300, display: "flex", opacity: 0.7 }}
          bodyStyle={{ display: "flex", alignItems: "baseline", gap: 14 }}
        >
          <Mono size={140} weight={800} color={C.warn} style={{ letterSpacing: -5 }}>
            0.5
          </Mono>
          <Mono size={40} color={C.dim}>
            Gocker
          </Mono>
        </Panel>
        <div style={{ flex: 1, display: "flex" }}>
          <Panel
            title="bản mới nhất"
            accent={C.gocker}
            light={latest > 0.5 ? C.ok : C.faint}
            right={<Chip color={C.ok}>30/12</Chip>}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              opacity: 0.25 + 0.75 * latest,
              background: latest > 0.5 ? C.panel2 : C.panel,
              ...slam(f, 60, 12, 1.12),
            }}
            bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Avatar who="gocker" size={72} />
              <Mono size={38} color={C.dim}>
                Gocker
              </Mono>
            </div>
            <Mono
              size={150}
              weight={800}
              color={latest > 0.5 ? C.gocker : C.dim}
              style={{ letterSpacing: -5, lineHeight: 0.95 }}
            >
              0.7.10
            </Mono>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export const S8: React.FC = () => (
  <>
    <Shell at={4187}>
      <Series>
        <Series.Sequence durationInFrames={136}>
          <S8H1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={200}>
          <S8H2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={134}>
          <S8H3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={172}>
          <S8H4 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={20} volume={0.24} />
    <Sfx id="whoosh" at={136} volume={0.26} />
    <Sfx id="pop" at={136 + 88} volume={0.24} />
    <Sfx id="pop" at={136 + 144} volume={0.24} />
    <Sfx id="whoosh" at={336} volume={0.28} />
    <Sfx id="thud" at={336} volume={0.34} />
    <Sfx id="whoosh" at={470} volume={0.26} />
    <Sfx id="thud" at={470 + 60} volume={0.4} />
    <Sfx id="ding" at={470 + 72} volume={0.28} />
  </>
);

// ── s9 · Migrating from Coolify / Dokploy, one-click undo ─────────────────
// Timeline: 4829–5557 (728f). Voice: address + key 0–250 · reads app 250 ·
// database 293 · address 328 · old panel untouched 359–445 · whole server
// 445–578 · one-click undo 578–652.
const S9I1: React.FC = () => {
  const f = useCurrentFrame();
  const addr = inAt(f, 100, 9);
  const key = inAt(f, 150, 9);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={46}>{"Chuyển từ Coolify\nhay Dokploy"}</Headline>
      <div style={{ display: "flex", gap: 12 }}>
        <Chip color={C.coolify} filled size={36}>
          Coolify
        </Chip>
        <Chip color={C.dokploy} size={36}>
          Dokploy
        </Chip>
      </div>
      <Panel
        title="panel cũ"
        accent={C.coolify}
        light={C.warn}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Mono size={36} color={C.dim} style={{ width: 180 }}>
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
              {addr > 0.5 ? "địa chỉ panel cũ" : "…"}
            </Mono>
          </div>
          <StatusLight color={addr > 0.5 ? C.ok : C.faint} size={22} seed={1} steady={addr > 0.5} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Mono size={36} color={C.dim} style={{ width: 180 }}>
            Key
          </Mono>
          <div
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: 12,
              border: `2px solid ${key > 0.5 ? C.gocker : C.line}`,
              background: C.bg2,
            }}
          >
            <Mono size={36} color={key > 0.5 ? C.gocker : C.faint} style={{ letterSpacing: 5 }}>
              {key > 0.5 ? "••••••••" : "…"}
            </Mono>
          </div>
          <StatusLight color={key > 0.5 ? C.ok : C.faint} size={22} seed={2} steady={key > 0.5} />
        </div>
      </Panel>
      <Panel title="gocker · import" accent={C.gocker} light={C.ok} style={{ flex: 1, display: "flex" }} bodyStyle={{ flex: 1 }}>
        <ScrollLog
          lines={[
            "Đưa địa chỉ + key panel cũ",
            "Gocker đọc app, database, địa chỉ",
            "Panel cũ không đổi gì",
            "Cùng máy: chuyển nguyên server",
            "Một click hoàn tác",
          ]}
          height={210}
          color={C.text}
          dim={C.dim}
          speed={1.1}
          fontSize={34}
        />
      </Panel>
    </div>
  );
};

const READ_ROWS = [
  { name: "App", at: 36 },
  { name: "Database", at: 79 },
  { name: "Dữ liệu", at: 96 },
  { name: "Địa chỉ", at: 114 },
  { name: "Chứng chỉ", at: 132 },
];

const S9I2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={48}>{"Đọc app, database,\nđịa chỉ"}</Headline>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, paddingBottom: 36 }}>
        {READ_ROWS.map((r, i) => {
          const on = inAt(f, r.at, 9);
          const live = f >= r.at;
          return (
            <Panel
              key={r.name}
              accent={live ? C.gocker : C.line}
              light={live ? C.ok : C.faint}
              style={{
                flex: 1,
                display: "flex",
                opacity: 0.3 + 0.7 * on,
                background: live ? C.panel2 : C.panel,
                transform: `translateX(${(1 - on) * 36}px)`,
              }}
              bodyStyle={{ display: "flex", alignItems: "center", gap: 14, height: "100%" }}
            >
              <Mono size={48} weight={800} color={live ? C.text : C.dim}>
                {r.name}
              </Mono>
              <div style={{ flex: 1 }} />
              <Mono size={34} color={live ? C.gocker : C.faint}>
                {live ? "đã đọc" : "…"}
              </Mono>
              <Spark seed={i + 3} color={C.gocker} width={120} height={46} amp={0.3} />
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S9I3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={52}>Panel cũ không đổi gì</Headline>
      <Panel
        title="panel cũ · coolify"
        accent={C.coolify}
        light={C.ok}
        right={<Chip color={C.ok}>không đổi</Chip>}
        style={{ display: "flex", flexDirection: "column" }}
        bodyStyle={{ display: "flex", alignItems: "center", gap: 16 }}
      >
        <Avatar who="coolify" size={84} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Mono size={42} weight={800}>
            giữ nguyên
          </Mono>
          <Mono size={36} color={C.dim}>
            không xoá gì · không sửa gì
          </Mono>
        </div>
      </Panel>
      <Panel
        title="README"
        accent={C.gocker}
        light={C.gocker}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...rise(f, 0, 10) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
      >
        <Mono size={44} weight={700} color={C.text}>
          “Nothing changes over there.”
        </Mono>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Mono size={36} color={C.dim}>
            đọc app và database từ xa
          </Mono>
          <Meter frac={0.02} color={C.coolify} height={26} />
          <Mono size={34} color={C.faint}>
            ghi vào panel cũ: 0
          </Mono>
        </div>
        <ScrollLog
          lines={[
            "đọc app · database · địa chỉ",
            "panel cũ không bị đổi gì",
          ]}
          height={120}
          color={C.dim}
          dim={C.faint}
          speed={0.8}
          fontSize={34}
        />
      </Panel>
    </div>
  );
};

const MOVE_ITEMS = ["App", "Database", "Dữ liệu", "Địa chỉ", "Chứng chỉ"];

const S9I4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
      <Headline size={52}>Cùng máy: chuyển nguyên server</Headline>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Panel title="panel cũ" accent={C.coolify} light={C.warn} style={{ flex: 1, padding: "14px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar who="coolify" size={56} />
            <Mono size={38} weight={800}>
              Coolify
            </Mono>
          </div>
        </Panel>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                background: C.gocker,
                opacity: 0.3 + 0.7 * Math.abs(Math.sin((f + i * 6) / 9)),
              }}
            />
          ))}
        </div>
        <Panel title="gocker" accent={C.gocker} light={C.ok} style={{ flex: 1, padding: "14px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar who="gocker" size={56} />
            <Mono size={38} weight={800}>
              Gocker
            </Mono>
          </div>
        </Panel>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, paddingBottom: 36 }}>
        {MOVE_ITEMS.map((m, i) => {
          const at = 12 + i * 18;
          const on = inAt(f, at, 9);
          const live = f >= at;
          return (
            <Panel
              key={m}
              accent={live ? C.gocker : C.line}
              light={live ? C.ok : C.faint}
              style={{
                flex: 1,
                display: "flex",
                opacity: 0.3 + 0.7 * on,
                background: live ? C.panel2 : C.panel,
                transform: `translateX(${(1 - on) * 30}px)`,
              }}
              bodyStyle={{ display: "flex", alignItems: "center", gap: 14, height: "100%" }}
            >
              <Mono size={46} weight={800} color={live ? C.text : C.dim}>
                {m}
              </Mono>
              <div style={{ flex: 1 }} />
              <Mono size={34} color={live ? C.gocker : C.faint}>
                {live ? "đã chuyển" : "…"}
              </Mono>
            </Panel>
          );
        })}
      </div>
    </div>
  );
};

const S9I5: React.FC = () => {
  const f = useCurrentFrame();
  const on = inAt(f, 4, 10);
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, height: "100%" }}>
      <Headline size={54}>Một click hoàn tác</Headline>
      <Panel
        title="convert"
        accent={C.gocker}
        light={C.ok}
        style={{ flex: 1, display: "flex", flexDirection: "column", ...slam(f, 0, 10, 1.06) }}
        bodyStyle={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "26px 40px",
            borderRadius: 20,
            border: `3px solid ${C.gocker}`,
            background: C.panel2,
            opacity: 0.4 + 0.6 * on,
          }}
        >
          <svg width={70} height={70} viewBox="0 0 70 70">
            <path
              d="M 35 14 A 21 21 0 1 0 55 38"
              fill="none"
              stroke={C.gocker}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <polygon points="35,4 35,26 51,15" fill={C.gocker} />
          </svg>
          <Mono size={68} weight={800} color={C.gocker}>
            Hoàn tác
          </Mono>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Chip color={C.gocker} filled size={40}>
            1 click
          </Chip>
          <Mono size={40} color={C.text}>
            trở lại như cũ
          </Mono>
        </div>
        <Mono size={36} color={C.dim}>
          không xoá gì cũ
        </Mono>
      </Panel>
    </div>
  );
};

export const S9: React.FC = () => (
  <>
    <Shell at={4829}>
      <Series>
        <Series.Sequence durationInFrames={214}>
          <S9I1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={145}>
          <S9I2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={144}>
          <S9I3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={143}>
          <S9I4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={82}>
          <S9I5 />
        </Series.Sequence>
      </Series>
    </Shell>
    <Sfx id="whoosh" at={0} volume={0.28} />
    <Sfx id="pop" at={100} volume={0.24} />
    <Sfx id="pop" at={150} volume={0.24} />
    <Sfx id="whoosh" at={214} volume={0.26} />
    <Sfx id="pop" at={214 + 36} volume={0.24} />
    <Sfx id="pop" at={214 + 79} volume={0.24} />
    <Sfx id="pop" at={214 + 114} volume={0.24} />
    <Sfx id="whoosh" at={359} volume={0.26} />
    <Sfx id="whoosh" at={503} volume={0.28} />
    <Sfx id="pop" at={503 + 12} volume={0.22} />
    <Sfx id="whoosh" at={646} volume={0.28} />
    <Sfx id="ding" at={646 + 8} volume={0.26} />
  </>
);
