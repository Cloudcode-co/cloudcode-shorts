import { AbsoluteFill } from "remotion";
import { mono, sans } from "../../kit";
import { CEPH_CORAL, JUICE_MINT, TONE, type Tone } from "./palette";
import { Dust, GlowDot, SimShell, clamp, rand } from "./parts";

export type WorldProps = {
  t: number;
  len: number;
  tone: Tone;
  variant: number;
  drive: number;
  seed: number;
  words?: string[];
};

const ACC = (tone: Tone) => TONE[tone].accent;
const ACC2 = (tone: Tone) => TONE[tone].accent2;

const Label: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  size?: number;
  opacity?: number;
  align?: "left" | "center" | "right";
  spacing?: number;
  rotate?: number;
}> = ({ x, y, children, color = "#E6F0FF", size = 40, opacity = 0.85, align = "center", spacing = 3, rotate = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: align === "center" ? 720 : 420,
      marginLeft: align === "center" ? -360 : align === "right" ? -420 : 0,
      textAlign: align,
      fontFamily: mono,
      fontWeight: 500,
      fontSize: size,
      letterSpacing: spacing,
      color,
      opacity,
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      textShadow: "0 2px 18px rgba(0,0,0,0.9)",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

// ------------------------------------------------------------------ drives

const DRIVE_COLS = 7;
const DRIVE_ROWS = 12;
const CELL_H = 132;
const CELL_W = 232;

export const DrivesWorld: React.FC<WorldProps> = ({ t, tone, variant, drive }) => {
  const accent = variant === 4 ? "#FF6154" : ACC(tone);
  const bad = variant === 4;
  const speed = 0.75 * drive * (variant === 3 ? 1.5 : 1);
  const scroll = (t * speed + variant * 53) % (CELL_H + 14);
  const tilt = variant === 2 ? -16 : 14;
  const litRow = ((t * 0.16 * drive + variant * 4) % DRIVE_ROWS + DRIVE_ROWS) % DRIVE_ROWS;
  return (
    <SimShell tone={tone}>
      <div
        style={{
          position: "absolute",
          left: -360,
          top: 200 - scroll,
          width: DRIVE_COLS * (CELL_W + 14) + 40,
          transform: `perspective(1100px) rotateY(${tilt}deg) rotateX(7deg) translateX(${Math.sin(t * 0.011 + variant) * 26}px)`,
        }}
      >
        {Array.from({ length: DRIVE_ROWS + 3 }, (_, r) => {
          const row = r - 1;
          const lit = Math.abs(row - litRow) < 1.2;
          return (
            <div
              key={row}
              style={{
                display: "flex",
                gap: 14,
                marginBottom: 14,
                height: CELL_H,
                opacity: 0.92,
              }}
            >
              {Array.from({ length: DRIVE_COLS }, (_, c) => {
                const n = row * DRIVE_COLS + c;
                const broken = bad && rand(n * 7.3 + Math.floor(t / 5)) < 0.34;
                const flick = bad
                  ? 0.35 + 0.65 * Math.abs(Math.sin(t * 0.21 + n))
                  : 0.55 + 0.45 * Math.sin(t * 0.09 - c * 0.7 - row * 0.9);
                const led = (Math.sin(t * 0.16 + n * 1.9) + 1) / 2;
                return (
                  <div
                    key={c}
                    style={{
                      width: CELL_W,
                      height: CELL_H,
                      borderRadius: 16,
                      background: `linear-gradient(180deg, #121C2A 0%, #080E18 100%)`,
                      border: `2px solid ${lit && !broken ? accent : "rgba(140,170,220,0.18)"}`,
                      boxShadow: lit && !broken ? `inset 0 0 26px ${accent}44` : undefined,
                      padding: "16px 16px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transform: broken && rand(n + t) > 0.6 ? "translateX(6px) rotate(-0.7deg)" : undefined,
                    }}
                  >
                    <div style={{ display: "flex", gap: 8 }}>
                      {Array.from({ length: 4 }, (_, s) => (
                        <div
                          key={s}
                          style={{
                            flex: 1,
                            height: 58,
                            borderRadius: 6,
                            background: broken
                              ? `rgba(120,20,16,${0.5 + 0.4 * rand(n + s)})`
                              : `rgba(${110 + flick * 60},${150 + flick * 70},${220 + flick * 30},${0.14 + flick * 0.26})`,
                            border: `1px solid rgba(160,190,240,${0.12 + flick * 0.2})`,
                          }}
                        />
                      ))}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 12,
                          background: broken ? "#FF4A3D" : led > 0.5 ? accent : "#20344A",
                          opacity: broken ? flick : 0.9,
                        }}
                      />
                      <div style={{ flex: 1, height: 5, borderRadius: 4, background: "rgba(140,170,220,0.14)" }}>
                        <div
                          style={{
                            width: `${(broken ? rand(n + t) * 0.4 : (led * 0.75 + 0.2)) * 100}%`,
                            height: 5,
                            borderRadius: 4,
                            background: broken ? "#FF4A3D" : accent,
                            opacity: 0.7,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(4,7,14,0.6) 0%, rgba(4,7,14,0) 26%, rgba(4,7,14,0) 68%, rgba(4,7,14,0.8) 100%)`,
        }}
      />
      <Dust t={t} accent={accent} n={26} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ chain

const chainPts = [
  { x: 300, y: 900 },
  { x: 530, y: 856 },
  { x: 760, y: 900 },
];

export const ChainWorld: React.FC<WorldProps> = ({ t, tone, variant, drive }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const eventual = variant === 1;
  const close = variant === 2;
  const pts = chainPts;
  const period = 54 / drive;
  const p = (t / period) % 1;
  const forward = clamp(p / 0.5);
  const back = clamp((p - 0.5) / 0.5);
  const fork = p < 0.5;
  const px = fork ? pts[0].x + (pts[2].x - pts[0].x) * forward : pts[2].x + (pts[0].x - pts[2].x) * back;
  const py = fork ? pts[0].y + (pts[2].y - pts[0].y) * forward : pts[2].y + (pts[0].y - pts[2].y) * back;
  const ack = back * (1 - back) * 4;
  const headPulse = fork ? 0 : Math.max(0, 1 - back * 2) + ack * 0.2;
  const floorPhase = (t * 0.018 * drive) % 1;

  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 16 }, (_, i) => {
          const z = ((i + floorPhase) % 16) / 16;
          const y = 1080 + Math.pow(z, 2.2) * 900;
          return (
            <line key={i} x1={0} y1={y} x2={1080} y2={y} stroke={accent} strokeWidth={1.4} opacity={y > 1900 ? 0 : 0.16} />
          );
        })}
        {Array.from({ length: 13 }, (_, k) => (
          <line
            key={`v${k}`}
            x1={540}
            y1={1080}
            x2={540 + (k - 6) * 210}
            y2={1920}
            stroke={accent}
            strokeWidth={1.2}
            opacity={0.15}
          />
        ))}
        <ellipse cx={540} cy={1080} rx={460} ry={80} fill={accent} opacity={0.08} />

        {eventual ? (
          <>
            {Array.from({ length: 7 }, (_, i) => {
              const x = 225 + (i % 4) * 175 + Math.sin(t * 0.03 + i) * 26;
              const y = 730 + Math.floor(i / 4) * 290 + Math.cos(t * 0.027 + i * 2) * 20;
              const pulse = 0.5 + 0.5 * Math.sin(t * 0.1 + i * 1.3);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={58 + pulse * 6} fill={`${accent}18`} stroke={accent} strokeWidth={3} opacity={0.7} />
                  <circle cx={x} cy={y} r={16} fill={accent} opacity={0.8} />
                </g>
              );
            })}
            {Array.from({ length: 26 }, (_, i) => {
              const x = 120 + rand(i * 2.1) * 840 + Math.sin(t * 0.02 + i) * 90;
              const y = 640 + ((rand(i * 5.7) * 600 + t * (0.8 + rand(i) * 1.4) * drive) % 640);
              return <circle key={i} cx={x} cy={y} r={4 + rand(i) * 5} fill={accent2} opacity={0.35 + 0.35 * Math.sin(t * 0.05 + i)} />;
            })}
            <text x={540} y={1210} textAnchor="middle" fontFamily={mono} fontSize={46} letterSpacing={8} fill={accent} opacity={0.85}>
              EVENTUAL
            </text>
          </>
        ) : (
          <>
            <line x1={pts[0].x} y1={pts[0].y} x2={pts[2].x} y2={pts[2].y} stroke={accent} strokeWidth={5} opacity={0.3} />
            <line
              x1={pts[0].x}
              y1={pts[0].y}
              x2={pts[0].x + (pts[2].x - pts[0].x) * forward}
              y2={pts[0].y + (pts[2].y - pts[0].y) * forward}
              stroke={accent2}
              strokeWidth={7}
              opacity={fork ? 0.65 : 0.15}
              strokeLinecap="round"
            />
            {pts.map((pt, i) => {
              const pulse = i === 0 ? headPulse : 0.5 + 0.5 * Math.sin(t * 0.12 - i);
              return (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r={72 + pulse * 8} fill={`${accent}16`} stroke={accent} strokeWidth={4} />
                  <circle cx={pt.x} cy={pt.y} r={46} fill={i === 0 ? `${accent2}44` : `${accent}2e`} stroke={accent2} strokeWidth={3} />
                  <text x={pt.x} y={pt.y + 16} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={44} fill="#F2F8FF">
                    {i + 1}
                  </text>
                </g>
              );
            })}
            <circle cx={px} cy={py} r={18} fill={fork ? accent2 : "#FFFFFF"} opacity={0.95} />
            <circle cx={px} cy={py} r={38} fill={fork ? accent2 : accent} opacity={0.22} />
            {close &&
              Array.from({ length: 3 }, (_, k) => {
                const pp = (t / period + k / 3) % 1;
                const f = pp < 0.5;
                const u = f ? pp / 0.5 : (pp - 0.5) / 0.5;
                const x = f ? pts[0].x + (pts[2].x - pts[0].x) * u : pts[2].x + (pts[0].x - pts[2].x) * u;
                const y = f ? pts[0].y + (pts[2].y - pts[0].y) * u : pts[2].y + (pts[0].y - pts[2].y) * u + (f ? -34 : 34);
                return <circle key={k} cx={x} cy={y} r={9} fill={accent2} opacity={0.7} />;
              })}
            <text x={540} y={1210} textAnchor="middle" fontFamily={mono} fontSize={46} letterSpacing={8} fill={accent} opacity={0.85}>
              CRAQ · STRONG
            </text>
          </>
        )}
      </svg>
      <Dust t={t} accent={accent} n={24} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ rings

export const RingsWorld: React.FC<WorldProps> = ({ t, tone, variant, drive }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const cx = 540;
  const cy = 925;
  const v2 = variant === 2;
  const labels = [
    { text: "FUSE", x: 330, y: 650 },
    { text: "USRBIO", x: 760, y: 650 },
    { text: "NATIVE FS", x: 320, y: 1204 },
    { text: "BLOB CLIENT", x: 690, y: 1204 },
  ];
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[130, 195, 260, 325].map((r, i) => {
          const rot = (t * (0.018 + i * 0.006) * drive * (i % 2 ? -1 : 1) * 180) / Math.PI;
          const pulse = 0.5 + 0.5 * Math.sin(t * 0.11 - i * 1.1);
          return (
            <g key={r} transform={`rotate(${rot} ${cx} ${cy})`} opacity={v2 && i === 3 ? 0.4 : 1}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={i === 3 ? accent2 : accent}
                strokeWidth={i === 0 ? 5 : 3}
                strokeDasharray={i % 2 ? `${18 + pulse * 10} ${14 + (1 - pulse) * 10}` : `${120} ${40}`}
                opacity={0.4 + pulse * 0.45}
              />
              <circle
                cx={cx + Math.cos(t * 0.03 * drive + i) * r}
                cy={cy + Math.sin(t * 0.03 * drive + i) * r}
                r={9}
                fill={accent2}
                opacity={0.85}
              />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={86} fill={`${accent}26`} stroke={accent2} strokeWidth={5} />
        <circle cx={cx} cy={cy} r={58 + Math.sin(t * 0.14) * 6} fill={`${accent}44`} />
        <text x={cx} y={cy + 18} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={52} fill="#F4F8FF">
          3FS
        </text>
        {v2 && (
          <>
            {Array.from({ length: 10 }, (_, i) => {
              const a0 = (i / 10) * Math.PI * 2 - Math.PI / 2 + 0.05;
              const a1 = ((i + 1) / 10) * Math.PI * 2 - Math.PI / 2 - 0.05;
              const r = 388;
              const on = ((Math.floor(t / 7) + i) % 10) < 9;
              return (
                <path
                  key={i}
                  d={`M ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r}`}
                  fill="none"
                  stroke={on ? accent : "#233046"}
                  strokeWidth={22}
                  strokeLinecap="round"
                  opacity={on ? 0.85 : 0.45}
                />
              );
            })}
            <line x1={cx + 70} y1={cy} x2={800} y2={cy} stroke={accent2} strokeWidth={4} opacity={0.5} strokeDasharray="14 12" />
            {Array.from({ length: 4 }, (_, k) => {
              const u = (t * 0.022 * drive + k / 4) % 1;
              return <circle key={k} cx={cx + 70 + u * 190} cy={cy + Math.sin(u * 8 + k) * 8} r={11} fill={accent2} opacity={0.9} />;
            })}
            <circle cx={800} cy={cy} r={54} fill={`${accent}22`} stroke={accent} strokeWidth={3} />
            <text x={800} y={cy + 14} textAnchor="middle" fontFamily={mono} fontSize={36} fill="#F4F8FF">
              EC
            </text>
          </>
        )}
      </svg>
      {!v2 && labels.map((l) => (
        <Label key={l.text} x={l.x} y={l.y} size={38} spacing={4} color={accent2} opacity={0.75 + 0.2 * Math.sin(t * 0.1 + l.x)}>
          {l.text}
        </Label>
      ))}
      {v2 && (
        <>
          <Label x={540} y={640} size={40} spacing={6} color={accent2}>
            EC · KVCACHE CLIENT
          </Label>
          <Label x={640} y={cy + 74} size={36} spacing={2} color={accent2}>
            chunk API
          </Label>
          <Label x={640} y={cy + 122} size={36} spacing={2} color={accent2} opacity={0.7}>
            storage service
          </Label>
        </>
      )}
      <Dust t={t} accent={accent} n={26} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ stream

export const StreamWorld: React.FC<WorldProps> = ({ t, tone, variant, drive, seed }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const write = variant === 2;
  const dir = write ? -1 : 1;
  const speed = drive * (write ? 0.72 : 1);
  const color = write ? "#FFB05C" : accent;
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((k) => {
          const pts: string[] = [];
          for (let x = -40; x <= 1120; x += 40) {
            const y =
              960 +
              Math.sin(x * 0.008 - dir * t * 0.045 * speed + k * 0.7 + seed) * (96 + k * 44) +
              Math.sin(x * 0.019 + t * 0.03 * direction(write) + k) * 32;
            pts.push(`${x},${y.toFixed(1)}`);
          }
          return (
            <polyline
              key={k}
              points={pts.join(" ")}
              fill="none"
              stroke={k === 1 ? accent2 : color}
              strokeWidth={k === 1 ? 7 : 3}
              opacity={0.42 - k * 0.1}
            />
          );
        })}
        {Array.from({ length: 130 }, (_, i) => {
          const y = 180 + rand(i * 3.7) * 1640;
          const thick = 1.5 + rand(i * 9.1) * 6;
          const len = 110 + rand(i * 1.9) * 320;
          const sp = (0.016 + rand(i * 4.3) * 0.035) * speed;
          const raw = (rand(i * 7.1) + t * sp) % 1;
          const u = dir === 1 ? raw : 1 - raw;
          const x = u * (1080 + len) - len;
          const a = 0.26 + rand(i * 2.2) * 0.58;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x + len * dir}
              y2={y}
              stroke={i % 4 === 0 ? accent2 : color}
              strokeWidth={thick}
              strokeLinecap="round"
              opacity={a}
            />
          );
        })}
        {Array.from({ length: 6 }, (_, i) => {
          const y = 340 + i * 232;
          const u = (t * 0.02 * speed + i * 0.17) % 1;
          const x = dir === 1 ? u * 1300 - 110 : 1190 - u * 1300;
          return <rect key={`b${i}`} x={x} y={y} width={220} height={5} rx={3} fill={accent2} opacity={0.35} />;
        })}
        {Array.from({ length: 34 }, (_, i) => {
          const y = 280 + rand(i * 5.3) * 1500;
          const sp = (0.03 + rand(i * 2.7) * 0.055) * speed;
          const raw = (rand(i * 3.9) + t * sp) % 1;
          const u = dir === 1 ? raw : 1 - raw;
          const x = u * 1240 - 70;
          const r = 3 + rand(i * 8.4) * 7;
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? "#FFFFFF" : accent2} opacity={0.5 + rand(i) * 0.4} />;
        })}
      </svg>
      <GlowDot x={write ? 820 : 260} y={960} r={520} color={color} opacity={0.14} />
      <Dust t={t} accent={color} n={34} speed={1.6 * speed} />
    </SimShell>
  );
};

const direction = (write: boolean) => (write ? -1 : 1);

// ------------------------------------------------------------------ lattice

const latticeCells = (cols: number, rows: number) => {
  const out: { x: number; y: number; r: number; row: number; col: number }[] = [];
  for (let row = 0; row < rows; row++) {
    const depth = 0.24 + Math.pow(row / (rows - 1), 1.55) * 0.76;
    const y = 520 + Math.pow(row / (rows - 1), 1.5) * 880;
    for (let col = 0; col < cols; col++) {
      const u = cols === 1 ? 0.5 : col / (cols - 1) - 0.5;
      out.push({
        x: 540 + u * 860 * depth,
        y,
        r: 3.5 + depth * 9,
        row,
        col,
      });
    }
  }
  return out;
};

const L240 = latticeCells(16, 15);
const L300 = latticeCells(20, 15);

export const LatticeWorld: React.FC<WorldProps> = ({ t, tone, variant, drive, seed }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const cells = variant === 0 ? L240 : variant === 3 ? null : L300;
  if (variant === 3) {
    // Transactional KV store: paired key/value slabs with commit waves.
    const rows = 7;
    const cols = 4;
    const wave = (t * 0.045 * drive) % (rows + 4);
    return (
      <SimShell tone={tone}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
              const x = 130 + c * 210;
              const y = 690 + r * 74;
              const lit = Math.max(0, 1 - Math.abs(r + c * 0.4 - wave) / 1.6);
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={188}
                    height={54}
                    rx={10}
                    fill={lit > 0.15 ? `${accent}${Math.round(40 + lit * 110).toString(16).padStart(2, "0")}` : "#0C1624"}
                    stroke={lit > 0.15 ? accent2 : "#22324A"}
                    strokeWidth={2}
                  />
                  <rect x={x + 14} y={y + 16} width={54} height={8} rx={4} fill={accent} opacity={0.7} />
                  <rect x={x + 14} y={y + 32} width={98} height={8} rx={4} fill={accent2} opacity={0.4} />
                  <circle cx={x + 164} cy={y + 27} r={9} fill={lit > 0.3 ? accent2 : "#26364E"} />
                </g>
              );
            }),
          )}
          {Array.from({ length: 20 }, (_, i) => {
            const r = Math.floor(rand(i * 3.1) * rows);
            const c = Math.floor(rand(i * 7.7) * cols);
            const u = (t * 0.04 * drive + rand(i)) % 1;
            return (
              <circle
                key={i}
                cx={130 + c * 210 + 94}
                cy={690 + r * 74 + 27 - u * 140}
                r={5}
                fill={accent2}
                opacity={(1 - u) * 0.8}
              />
            );
          })}
        </svg>
        <Label x={540} y={1200} size={44} spacing={5} color={accent2} opacity={0.9}>
          FOUNDATIONDB
        </Label>
        <Label x={540} y={1152} size={36} spacing={4} color={accent} opacity={0.75}>
          TRANSACTIONAL KV
        </Label>
      </SimShell>
    );
  }
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {(cells ?? []).map((c, i) => {
          let a = 0.22 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.1 - c.row * 0.55 - c.col * 0.32));
          if (variant === 2) {
            const hit = Math.sin(Math.floor(t / 3) * 1.7 + i * 12.9898) * 43758.5453;
            const frac = hit - Math.floor(hit);
            a = frac < 0.62 ? 0.95 : 0.16;
          }
          if (variant === 0) a *= 0.8 + 0.2 * Math.sin(t * 0.05 + i);
          const fill = variant === 2 && a > 0.6 ? "#EFFFF8" : i % 9 === 0 ? accent2 : accent;
          return (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r={c.r * 1.9} fill={fill} opacity={a * 0.18} />
              <circle cx={c.x} cy={c.y} r={c.r} fill={fill} opacity={a} />
            </g>
          );
        })}
        {(cells ?? []).filter((c) => c.row % 3 === 0).map((c, i) => (
          <line
            key={i}
            x1={c.x}
            y1={c.y}
            x2={c.x + Math.cos(t * 0.02 + c.col) * 30}
            y2={c.y + 40}
            stroke={accent}
            strokeWidth={1.2}
            opacity={0.14}
          />
        ))}
      </svg>
      {variant === 1 && (
        <Label x={540} y={1210} size={40} spacing={5} color={accent2} opacity={0.8}>
          ~100 PiB · 300 NODE
        </Label>
      )}
      {variant === 2 && (
        <Label x={540} y={1210} size={40} spacing={5} color={accent2} opacity={0.8}>
          HIT ~95% · TTL 2.7–7.7 NGÀY
        </Label>
      )}
      <Dust t={t} accent={accent} n={24} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ shuffle

export const ShuffleWorld: React.FC<WorldProps> = ({ t, tone, variant, drive, seed }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const red = "#FF6154";
  const N = 8;
  // A new permutation every 16 frames; positions ease between them.
  const step = Math.floor(t / 16);
  const sub = clamp((t % 16) / 9);
  const perm = (k: number, i: number) => {
    const a = Math.sin((k * 7 + i * 13.3 + seed) * 12.9898) * 43758.5453;
    return Math.floor((a - Math.floor(a)) * 1000) % N;
  };
  const posOf = (i: number) => {
    const from = perm(step - 1, i);
    const to = perm(step, i);
    const d = ((to - from + N + N / 2) % N) - N / 2;
    return from + d * sub;
  };
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {variant === 1 ? (
          <>
            {Array.from({ length: 26 }, (_, i) => {
              const side = i % 2;
              const x = side === 0 ? 70 + ((t * 0.9 + rand(i) * 300) % 300) : 1010 - ((t * 0.9 + rand(i) * 300) % 300);
              const y = 620 + ((rand(i * 3.3) * 780 + t * 2.2) % 780);
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={54}
                  height={16}
                  rx={5}
                  fill={side === 0 ? "#7E9BFF" : red}
                  opacity={0.28 + (i % 3) * 0.14}
                />
              );
            })}
            <line x1={90} y1={960} x2={990} y2={960} stroke={accent} strokeWidth={3} opacity={0.3} />
            {Array.from({ length: N }, (_, i) => {
              const x = 110 + posOf(i) * 110;
              const drifted = Math.abs(posOf(i) - i) > 0.6;
              return (
                <g key={i}>
                  <rect
                    x={x - 42}
                    y={914}
                    width={84}
                    height={92}
                    rx={16}
                    fill={drifted ? `${red}30` : `${accent}26`}
                    stroke={drifted ? red : accent2}
                    strokeWidth={3}
                  />
                  <circle cx={x} cy={960} r={16} fill={drifted ? red : accent2} opacity={0.9} />
                </g>
              );
            })}
            <text x={210} y={1160} textAnchor="middle" fontFamily={mono} fontSize={54} fill="#8FA8FF">
              g++10
            </text>
            <text x={870} y={1160} textAnchor="middle" fontFamily={mono} fontSize={54} fill={red}>
              g++11
            </text>
            <text x={540} y={734} textAnchor="middle" fontFamily={mono} fontSize={44} letterSpacing={4} fill={accent2} opacity={0.8}>
              std::shuffle
            </text>
          </>
        ) : (
          <>
            {Array.from({ length: 3 }, (_, row) =>
              Array.from({ length: 26 }, (_, col) => {
                const k = Math.floor(t / 12 + row * 3) + col;
                const h = 44 + (Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1) * 190;
                const mixer = Math.sin(t * 0.06 * drive + col * 0.6 + row) * 0.5 + 0.5;
                const hot = Math.abs(Math.sin(k * 4.7)) > 0.76;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={46 + col * 38}
                    y={980 + row * 86 - h / 2}
                    width={26}
                    height={h}
                    rx={8}
                    fill={hot ? red : mixer > 0.5 ? accent : "#7E9BFF"}
                    opacity={hot ? 0.9 : 0.25 + mixer * 0.5}
                  />
                );
              }),
            )}
            <text x={540} y={840} textAnchor="middle" fontFamily={mono} fontSize={46} letterSpacing={4} fill={accent2} opacity={0.85}>
              stripe 20000
            </text>
          </>
        )}
      </svg>
      <Dust t={t} accent={accent} n={22} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ clash

export const ClashWorld: React.FC<WorldProps> = ({ t, tone, variant, drive, seed }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const red = "#FF5A4E";
  const blue = "#7E9BFF";
  const hot = variant === 2;
  const hit = hot ? Math.max(0, 1 - t / 26) : 0;
  const jitter = Math.sin(t * 1.7) * (hot ? 10 : 4);
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, transform: `translate(${jitter}px, ${Math.cos(t * 1.3) * (hot ? 6 : 2)}px)` }}>
        {Array.from({ length: 34 }, (_, i) => {
          const u = (t * (0.03 + rand(i) * 0.03) * drive + rand(i * 2.3)) % 1;
          const y = 640 + rand(i * 5.1) * 640;
          const isLeft = i % 2 === 0;
          const x = isLeft ? 40 + u * 470 : 1040 - u * 470;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={isLeft ? 70 : -70}
              height={14}
              rx={5}
              fill={isLeft ? blue : red}
              opacity={0.3 + u * 0.55}
            />
          );
        })}
        <circle cx={540} cy={960} r={80 + hit * 120} fill={red} opacity={0.12 + hit * 0.35} />
        <circle cx={540} cy={960} r={40 + hit * 40} fill="#FFFFFF" opacity={0.12 + hit * 0.3} />
        {Array.from({ length: 22 }, (_, i) => {
          const a = (i / 22) * Math.PI * 2;
          const r0 = 60 + hit * 40;
          const r1 = r0 + 80 + ((t * 3 * drive + i * 17) % 140) * (0.4 + hit);
          return (
            <line
              key={i}
              x1={540 + Math.cos(a) * r0}
              y1={960 + Math.sin(a) * r0}
              x2={540 + Math.cos(a) * r1}
              y2={960 + Math.sin(a) * r1}
              stroke={i % 2 ? red : accent2}
              strokeWidth={4}
              opacity={0.3 + hit * 0.5}
            />
          );
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const y = 580 + rand(i * 3.7) * 760;
          const off = Math.sin(t * 0.5 + i * 2) * (hot ? 80 * (0.4 + hit) : 26);
          return (
            <rect key={i} x={off + rand(i) * 200} y={y} width={300 + rand(i * 2) * 300} height={6 + rand(i) * 10} fill={i % 2 ? red : blue} opacity={0.14 + hit * 0.3} />
          );
        })}
        <text x={250} y={770} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={58} fill={blue}>
          g++10
        </text>
        <text x={830} y={770} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={58} fill={red}>
          g++11
        </text>
        <text x={540} y={1150} textAnchor="middle" fontFamily={mono} fontSize={46} letterSpacing={4} fill={hot ? "#FFD2CC" : accent2} opacity={0.9}>
          HỎNG DỮ LIỆU
        </text>
      </svg>
      {hot && hit > 0.05 && <AbsoluteFill style={{ background: red, opacity: hit * 0.35 }} />}
      <Dust t={t} accent={accent} n={26} speed={1.5} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ juice

const lemniscate = (cx: number, cy: number, a: number, phase: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const u = (i / 80) * Math.PI * 2 + phase;
    const x = cx + a * Math.sin(u);
    const y = cy + a * 0.36 * Math.sin(2 * u);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

export const JuiceWorld: React.FC<WorldProps> = ({ t, tone, variant, drive, seed }) => {
  const accent = tone === "green" ? ACC(tone) : JUICE_MINT;
  const accent2 = ACC2(tone);
  const g1 = tone === "green" ? "#4FE3A1" : JUICE_MINT;
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {variant === 1 && (
          <>
            {[0, 1, 2].map((k) => {
              const phase = t * 0.018 * drive + k * 2.1;
              return (
                <polyline
                  key={k}
                  points={lemniscate(540, 930, 330 - k * 58, phase)}
                  fill="none"
                  stroke={k === 1 ? accent2 : g1}
                  strokeWidth={k === 1 ? 10 : 5}
                  opacity={0.6 - k * 0.15}
                  strokeLinecap="round"
                />
              );
            })}
            {Array.from({ length: 16 }, (_, i) => {
              const u = t * 0.032 * drive + i * 0.7;
              const a = 330;
              const x = 540 + a * Math.sin(u);
              const y = 930 + a * 0.36 * Math.sin(2 * u);
              return <circle key={i} cx={x} cy={y} r={6 + (i % 3) * 3} fill={i % 2 ? "#FFFFFF" : accent2} opacity={0.75} />;
            })}
          </>
        )}
        {variant === 2 && (
          <>
            {[
              { label: "64 MiB", x: 220 },
              { label: "Slice", x: 520 },
              { label: "4 MiB", x: 800 },
            ].map((s) => (
              <text key={s.label} x={s.x} y={720} textAnchor="middle" fontFamily={mono} fontSize={44} letterSpacing={2} fill={accent2} opacity={0.85}>
                {s.label}
              </text>
            ))}
            <rect x={130} y={820} width={180} height={200} rx={22} fill={`${g1}2e`} stroke={g1} strokeWidth={4} />
            {Array.from({ length: 3 }, (_, i) => (
              <rect
                key={i}
                x={356 + i * 26}
                y={840 + i * 14}
                width={58}
                height={190 - i * 24}
                rx={12}
                fill={`${accent}33`}
                stroke={accent2}
                strokeWidth={3}
                opacity={0.8}
              />
            ))}
            {Array.from({ length: 10 }, (_, i) => {
              const u = (t * 0.03 * drive + i / 10) % 1;
              const x = 600 + u * 220;
              const y = 870 + Math.sin(u * 7 + i) * 56;
              return (
                <rect key={i} x={x} y={y} width={38} height={38} rx={9} fill={i % 3 === 0 ? accent2 : g1} opacity={(1 - u * 0.4) * 0.85} />
              );
            })}
            <line x1={200} y1={1040} x2={840} y2={1040} stroke={accent} strokeWidth={2} opacity={0.3} />
          </>
        )}
        {variant === 3 && (
          <>
            {[
              { label: "Redis", y: 800 },
              { label: "SQLite", y: 960 },
              { label: "MySQL", y: 1120 },
            ].map((n, i) => {
              const pulse = 0.5 + 0.5 * Math.sin(t * 0.12 + i * 1.4);
              return (
                <g key={n.label}>
                  <circle cx={220} cy={n.y} r={54 + pulse * 6} fill={`${accent}24`} stroke={accent2} strokeWidth={3} />
                  <text x={220} y={n.y + 14} textAnchor="middle" fontFamily={mono} fontSize={36} fill="#F2FFF9">
                    {n.label}
                  </text>
                  <line
                    x1={280}
                    y1={n.y}
                    x2={640}
                    y2={960}
                    stroke={i === 1 ? accent2 : accent}
                    strokeWidth={3}
                    opacity={0.25 + pulse * 0.35}
                    strokeDasharray="12 12"
                  />
                </g>
              );
            })}
            {[
              { x: 648, y: 820 },
              { x: 716, y: 930 },
              { x: 654, y: 1040 },
              { x: 752, y: 1120 },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y={b.y} width={110} height={70} rx={14} fill={`${g1}2a`} stroke={g1} strokeWidth={3} />
                <rect x={b.x + 14} y={b.y + 18} width={82} height={10} rx={5} fill={accent2} opacity={0.6} />
                <rect x={b.x + 14} y={b.y + 40} width={52} height={10} rx={5} fill={accent} opacity={0.45} />
              </g>
            ))}
            <text x={716} y={740} textAnchor="middle" fontFamily={mono} fontSize={42} letterSpacing={3} fill={accent2} opacity={0.85}>
              object storage
            </text>
            <text x={220} y={700} textAnchor="middle" fontFamily={mono} fontSize={40} letterSpacing={3} fill={accent2} opacity={0.85}>
              metadata
            </text>
            {Array.from({ length: 10 }, (_, i) => {
              const u = (t * 0.025 * drive + rand(i)) % 1;
              const x1 = 280;
              const y1 = i % 3 === 0 ? 800 : i % 3 === 1 ? 960 : 1120;
              const x = x1 + (680 - x1) * u;
              const y = y1 + (960 - y1) * u + Math.sin(u * 6 + i) * 18;
              return <circle key={i} cx={x} cy={y} r={7} fill={accent2} opacity={0.8} />;
            })}
          </>
        )}
      </svg>
      <GlowDot x={variant === 3 ? 760 : 540} y={variant === 3 ? 960 : 930} r={460} color={g1} opacity={0.16} />
      <Dust t={t} accent={accent} n={28} speed={1.2} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ single file

export const SingleFileWorld: React.FC<WorldProps> = ({ t, tone, variant, drive }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const g1 = "#4FE3A1";
  if (variant === 3) {
    return (
      <SimShell tone={tone}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <text x={540} y={1090} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={170} fill={accent2}>
            10×
          </text>
          {["EFS", "S3FS"].map((l, i) => (
            <g key={l}>
              <rect x={104} y={660 + i * 140} width={200} height={92} rx={18} fill={`${g1}26`} stroke={g1} strokeWidth={3} />
              <text x={204} y={720 + i * 140} textAnchor="middle" fontFamily={mono} fontSize={44} fill="#EFFFF8">
                {l}
              </text>
            </g>
          ))}
          {["3FS", "Ceph"].map((l, i) => (
            <g key={l}>
              <rect x={620} y={660 + i * 140} width={200} height={92} rx={18} fill="#101A26" stroke="#40506A" strokeWidth={3} />
              <text x={720} y={720 + i * 140} textAnchor="middle" fontFamily={mono} fontSize={44} fill="#7C8CA6">
                {l}
              </text>
            </g>
          ))}
          {Array.from({ length: 6 }, (_, i) => {
            const u = (t * 0.03 * drive + i / 6) % 1;
            return <circle key={i} cx={316 + u * 150} cy={706 + (i % 2) * 140} r={8} fill={accent2} opacity={1 - u * 0.5} />;
          })}
          {Array.from({ length: 6 }, (_, i) => {
            const u = (t * 0.03 * drive + i / 6) % 1;
            return <circle key={i} cx={608 - u * 70} cy={706 + (i % 2) * 140} r={7} fill="#5C6C86" opacity={0.6 - u * 0.4} />;
          })}
          <text x={540} y={1190} textAnchor="middle" fontFamily={mono} fontSize={40} letterSpacing={3} fill={accent2} opacity={0.85}>
            SO VỚI EFS · S3FS
          </text>
        </svg>
        <Dust t={t} accent={accent} n={24} />
      </SimShell>
    );
  }
  const many = variant === 2;
  const clients = many
    ? Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.004;
        return { x: 540 + Math.cos(a) * 320, y: 900 + Math.sin(a) * 262, ok: i < 2 };
      })
    : [
        { x: 230, y: 720, ok: true },
        { x: 850, y: 760, ok: false },
        { x: 240, y: 1110, ok: false },
        { x: 840, y: 1090, ok: false },
      ];
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={400} y={730} width={280} height={400} rx={34} fill={`${g1}1E`} stroke={g1} strokeWidth={5} />
        <rect x={436} y={780} width={208} height={18} rx={9} fill={accent2} opacity={0.55} />
        <rect x={436} y={824} width={150} height={18} rx={9} fill={accent} opacity={0.4} />
        <text x={540} y={960} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={46} fill="#F2FFF9">
          SQLite
        </text>
        <text x={540} y={1020} textAnchor="middle" fontFamily={mono} fontSize={38} fill={accent2} opacity={0.8}>
          1 file
        </text>
        {clients.map((c, i) => {
          const u = (t * 0.035 * drive + i * 0.23) % 1;
          const targetX = 540 + (c.x - 540) * 0.42;
          const targetY = 930 + (c.y - 930) * 0.42;
          const x = c.ok ? c.x + (targetX - c.x) * u : c.x + (targetX - c.x) * Math.sin(u * Math.PI) * 0.82;
          const y = c.ok ? c.y + (targetY - c.y) * u : c.y + (targetY - c.y) * Math.sin(u * Math.PI) * 0.82;
          return (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r={34} fill={c.ok ? `${accent}33` : "#0E1826"} stroke={c.ok ? accent2 : "#3A4A62"} strokeWidth={3} />
              <circle cx={x} cy={y} r={9} fill={c.ok ? accent2 : "#8194B0"} opacity={0.9} />
              {!c.ok && Math.sin(u * Math.PI) > 0.85 && <circle cx={c.x} cy={c.y} r={52} fill="none" stroke="#8194B0" strokeWidth={3} opacity={0.5} />}
            </g>
          );
        })}
      </svg>
      <GlowDot x={540} y={930} r={360} color={g1} opacity={0.16} />
      <Dust t={t} accent={accent} n={24} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ ceph

export const CephWorld: React.FC<WorldProps> = ({ t, tone, variant, drive }) => {
  const accent = tone === "ceph" ? ACC(tone) : CEPH_CORAL;
  const accent2 = ACC2(tone);
  const cx = 540;
  const cy = 900;
  const rings = [120, 200, 280, 360];
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {rings.map((r, i) => {
          const rot = (t * (0.02 + i * 0.007) * drive * (i % 2 ? -1 : 1) * 180) / Math.PI;
          const migrate = variant === 3 ? clamp(t / 70) : 0;
          const rr = r + (variant === 3 ? (1 - migrate) * 90 : 0) + Math.sin(t * 0.08 + i) * 6;
          const erode = variant === 2;
          const broken = erode && (i === 1 || i === 3);
          const pulse = 0.5 + 0.5 * Math.sin(t * 0.1 - i * 1.2);
          return (
            <g key={r} transform={`rotate(${rot} ${cx} ${cy})`}>
              <circle
                cx={cx}
                cy={cy}
                r={rr}
                fill="none"
                stroke={i === 0 ? accent2 : accent}
                strokeWidth={i === 0 ? 12 : 18}
                strokeLinecap="round"
                strokeDasharray={broken ? `70 34 160 48` : `${i % 2 ? 150 : 230} ${i % 2 ? 44 : 22}`}
                opacity={(broken ? 0.32 : 0.55) + pulse * 0.35}
              />
              {erode &&
                Array.from({ length: 6 }, (_, k) => {
                  const a = (k / 6) * Math.PI * 2 + i;
                  const d = (t * 0.8 * drive + k * 40) % 220;
                  return (
                    <rect
                      key={k}
                      x={cx + Math.cos(a) * (rr + d) - 14}
                      y={cy + Math.sin(a) * (rr + d) - 14}
                      width={28}
                      height={28}
                      rx={6}
                      fill={accent}
                      opacity={Math.max(0, 0.7 - d / 220)}
                      transform={`rotate(${(a * 180) / Math.PI} ${cx + Math.cos(a) * (rr + d)} ${cy + Math.sin(a) * (rr + d)})`}
                    />
                  );
                })}
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={70 + (variant === 3 ? 18 * Math.sin(t * 0.12) : 0)} fill={`${accent}2e`} stroke={accent2} strokeWidth={5} />
        <circle cx={cx} cy={cy} r={34} fill={accent} opacity={0.75} />
        {variant === 3 &&
          Array.from({ length: 14 }, (_, i) => {
            const u = (t * 0.02 * drive + rand(i)) % 1;
            const a = rand(i * 4.3) * Math.PI * 2;
            const r = 420 * (1 - u);
            return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={7} fill={accent2} opacity={0.85 * (1 - u * 0.2)} />;
          })}
      </svg>
      {variant === 3 && (
        <Label x={540} y={1110} size={46} spacing={4} color={accent2} opacity={0.9}>
          cephadm
        </Label>
      )}
      <Dust t={t} accent={accent} n={24} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ vps

export const VpsWorld: React.FC<WorldProps> = ({ t, tone, variant, drive }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const floorPhase = (t * 0.016 * drive) % 1;
  if (variant === 2) {
    // 32 GiB RAM banks + 60 GiB disk ring filling.
    const fill = clamp(t / 65);
    return (
      <SimShell tone={tone}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 8 }, (_, i) => {
            const on = i / 8 < fill;
            return (
              <g key={i}>
                <rect x={200} y={790 + i * 50} width={270} height={38} rx={9} fill="#0D1724" stroke="#2A3B52" strokeWidth={2} />
                <rect x={200} y={790 + i * 50} width={270 * (on ? 1 : 0.05 + 0.1 * Math.sin(t * 0.2 + i))} height={38} rx={9} fill={on ? accent : "#1A283A"} opacity={on ? 0.85 : 0.6} />
              </g>
            );
          })}
          <text x={335} y={756} textAnchor="middle" fontFamily={mono} fontSize={42} letterSpacing={2} fill={accent2}>
            32 GiB RAM
          </text>
          <circle cx={680} cy={960} r={128} fill="none" stroke="#1B2A3E" strokeWidth={24} />
          <circle
            cx={680}
            cy={960}
            r={128}
            fill="none"
            stroke={accent}
            strokeWidth={24}
            strokeLinecap="round"
            strokeDasharray={`${fill * 804} 804`}
            transform="rotate(-90 680 960)"
            opacity={0.9}
          />
          <circle cx={680} cy={960} r={80} fill={`${accent}1C`} stroke={accent2} strokeWidth={3} />
          <text x={680} y={974} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={42} fill="#F4F8FF">
            {Math.round(fill * 60)} GiB
          </text>
          <text x={680} y={1196} textAnchor="middle" fontFamily={mono} fontSize={38} letterSpacing={2} fill={accent2} opacity={0.85}>
            60 GiB đĩa trống
          </text>
        </svg>
        <GlowDot x={540} y={900} r={420} color={accent} opacity={0.12} />
        <Dust t={t} accent={accent} n={24} />
      </SimShell>
    );
  }
  if (variant === 3) {
    // One small VPS under a field of hundreds of benchmark nodes.
    const cells = latticeCells(18, 8);
    return (
      <SimShell tone={tone}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {cells.map((c, i) => (
            <circle
              key={i}
              cx={c.x}
              cy={430 + (c.y - 520) * 0.42}
              r={c.r * 0.72 + 1}
              fill={accent}
              opacity={0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.1 + i * 0.3))}
            />
          ))}
          <text x={540} y={700} textAnchor="middle" fontFamily={mono} fontSize={42} letterSpacing={4} fill={accent2} opacity={0.85}>
            240–300 NODE · RDMA
          </text>
          <ellipse cx={540} cy={1160} rx={420} ry={90} fill={accent} opacity={0.08} />
          <rect x={454} y={950} width={172} height={212} rx={20} fill="#0C1624" stroke={accent2} strokeWidth={4} />
          {Array.from({ length: 4 }, (_, i) => (
            <rect key={i} x={478} y={978 + i * 42} width={124} height={22} rx={6} fill={i === 1 ? accent : "#20344C"} opacity={i === 1 ? 0.85 : 0.8} />
          ))}
          <text x={540} y={1212} textAnchor="middle" fontFamily={mono} fontSize={44} fill="#F4F8FF">
            1 VPS
          </text>
        </svg>
        <GlowDot x={540} y={1100} r={340} color={accent} opacity={0.18} />
        <Dust t={t} accent={accent} n={26} />
      </SimShell>
    );
  }
  // Lone tower on a dark plane, radar rings expanding.
  const descend = clamp(t / Math.max(1, 60));
  return (
    <SimShell tone={tone}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 14 }, (_, i) => {
          const z = ((i + floorPhase) % 14) / 14;
          const y = 1180 + Math.pow(z, 2.1) * 820;
          return <line key={i} x1={0} y1={y} x2={1080} y2={y} stroke={accent} strokeWidth={1.4} opacity={0.16 * (y < 1900 ? 1 : 0)} />;
        })}
        {Array.from({ length: 11 }, (_, k) => (
          <line key={k} x1={540} y1={1180} x2={540 + (k - 5) * 210} y2={1920} stroke={accent} strokeWidth={1.2} opacity={0.14} />
        ))}
        <ellipse cx={540} cy={1180} rx={480} ry={84} fill={accent} opacity={0.1} />
        {[0, 1, 2].map((k) => {
          const u = (t * 0.014 * drive + k / 3) % 1;
          return <ellipse key={k} cx={540} cy={1180} rx={80 + u * 460} ry={16 + u * 70} fill="none" stroke={accent2} strokeWidth={3} opacity={(1 - u) * 0.5} />;
        })}
        <g transform={`translate(540 ${1180 - descend * 26}) scale(${1 + descend * 0.12}) translate(-540 -1180)`}>
          <rect x={430} y={820} width={220} height={310} rx={26} fill="#0B1524" stroke={accent2} strokeWidth={5} />
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i}>
              <rect x={458} y={856 + i * 52} width={164} height={26} rx={7} fill="#152540" />
              <circle cx={470} cy={869 + i * 52} r={6} fill={(Math.sin(t * 0.18 + i * 1.7) + 1) / 2 > 0.35 ? accent : "#26364E"} />
              <rect x={486} y={863 + i * 52} width={118} height={12} rx={6} fill={accent} opacity={0.35 + 0.3 * Math.sin(t * 0.09 + i)} />
            </g>
          ))}
        </g>
      </svg>
      <GlowDot x={540} y={980} r={420} color={accent} opacity={0.16} />
      <Dust t={t} accent={accent} n={28} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ words

export const WordsWorld: React.FC<WorldProps> = ({ t, tone, drive, words, seed }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const list = words && words.length ? words : ["3FS"];
  const spacing = 142;
  const layerH = spacing * list.length;
  const speed = 1.1 * drive;
  const offset = (t * speed + seed * 13) % layerH;
  // One list, one string per row, repeated only so the scroll never shows a gap.
  const rows = [...list, ...list, ...list, ...list];
  return (
    <SimShell tone={tone}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: -offset - layerH }}>
          {rows.map((w, idx) => {
            const i = idx % list.length;
            const isFoundation = w === "FoundationDB";
            const size = Math.max(38, Math.min(68, Math.floor(760 / (w.length * 0.6))));
            return (
              <div
                key={idx}
                style={{
                  height: spacing,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingLeft: 104,
                  paddingRight: 200,
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    fontFamily: mono,
                    fontWeight: isFoundation ? 700 : i % 2 === 0 ? 700 : 500,
                    fontSize: size,
                    letterSpacing: 1.5,
                    color: isFoundation ? accent2 : i % 3 === 0 ? accent2 : i % 3 === 1 ? "#F2F7FF" : accent,
                    opacity: isFoundation ? 0.7 : 0.5 + 0.16 * Math.sin(t * 0.09 + i * 0.9),
                    whiteSpace: "nowrap",
                    textShadow: "0 2px 18px rgba(0,0,0,0.9)",
                  }}
                >
                  {w}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(4,7,14,0.99) 0%, rgba(4,7,14,0.98) 28%, rgba(4,7,14,0.78) 35%, rgba(4,7,14,0.42) 43%, rgba(4,7,14,0.42) 54%, rgba(4,7,14,0.78) 60%, rgba(4,7,14,0.99) 64%, rgba(4,7,14,0.99) 100%)`,
        }}
      />
      <GlowDot x={540} y={960} r={520} color={accent} opacity={0.16} />
      <Dust t={t} accent={accent} n={26} speed={1.3} />
    </SimShell>
  );
};

// ------------------------------------------------------------------ cta

export const CtaWorld: React.FC<WorldProps> = ({ t, tone }) => {
  const accent = ACC(tone);
  const accent2 = ACC2(tone);
  const enter = (delay: number) => {
    const p = clamp((t - delay) / 16);
    return 1 - Math.pow(1 - p, 3);
  };
  const head = enter(0);
  const lines = [
    { text: "Lưu video để thử JuiceFS sau", at: 0 },
    { text: "Follow để xem thêm", at: 140 },
    { text: "240 node và repo chưa release: tính sau", at: 290 },
  ];
  const bar = clamp(t / 70);
  return (
    <SimShell tone={tone}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 560 + i * 148 + ((t * 0.5) % 148) - 148,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${accent}33, transparent)`,
            }}
          />
        ))}
      </AbsoluteFill>
      <GlowDot x={540} y={900} r={560} color={accent} opacity={0.2} />
      <div
        style={{
          position: "absolute",
          left: 104,
          width: 776,
          top: 630,
          textAlign: "center",
          opacity: head,
          transform: `translateY(${(1 - head) * 22}px)`,
        }}
      >
        <div
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 92,
            lineHeight: 1.06,
            letterSpacing: -2,
            color: "#FFF4E4",
            textShadow: "0 4px 30px rgba(0,0,0,0.9)",
            textWrap: "balance",
          }}
        >
          Lưu lại, thử sau
        </div>
        <div
          style={{
            margin: "16px auto 0",
            width: 460 * bar,
            height: 5,
            borderRadius: 3,
            background: accent,
            opacity: 0.85,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 170,
          width: 680,
          top: 845,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {lines.map((l, i) => {
          const p = enter(l.at);
          return (
            <div
              key={l.text}
              style={{
                padding: "14px 0",
                borderTop: `1px solid ${i === 0 ? `${accent}88` : "rgba(255,220,180,0.18)"}`,
                borderBottom: i === lines.length - 1 ? `1px solid rgba(255,220,180,0.18)` : undefined,
                textAlign: "center",
                fontFamily: sans,
                fontWeight: i === 0 ? 700 : 500,
                fontSize: 46,
                lineHeight: 1.24,
                letterSpacing: 0.4,
                color: i === 0 ? accent2 : "#EAF1FF",
                opacity: p,
                transform: `translateY(${(1 - p) * 16}px)`,
                textWrap: "balance",
                textShadow: "0 3px 22px rgba(0,0,0,0.92)",
              }}
            >
              {l.text}
            </div>
          );
        })}
      </div>
      <Dust t={t} accent={accent} n={26} speed={1.1} />
    </SimShell>
  );
};

export const World: React.FC<{ kind: string; props: WorldProps }> = ({ kind, props }) => {
  switch (kind) {
    case "drives":
      return <DrivesWorld {...props} />;
    case "chain":
      return <ChainWorld {...props} />;
    case "rings":
      return <RingsWorld {...props} />;
    case "stream":
      return <StreamWorld {...props} />;
    case "lattice":
      return <LatticeWorld {...props} />;
    case "shuffle":
      return <ShuffleWorld {...props} />;
    case "clash":
      return <ClashWorld {...props} />;
    case "juice":
      return <JuiceWorld {...props} />;
    case "single":
      return <SingleFileWorld {...props} />;
    case "ceph":
      return <CephWorld {...props} />;
    case "vps":
      return <VpsWorld {...props} />;
    case "words":
      return <WordsWorld {...props} />;
    case "cta":
      return <CtaWorld {...props} />;
    default:
      return null;
  }
};

