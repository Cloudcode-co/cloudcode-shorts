import { siAmd, siLinux, siNvidia, siPython, siPytorch } from "simple-icons";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { FPS, mono, sans } from "../../../kit";
import {
  BrandGlyph,
  CountdownFrame,
  RankHeadline,
  RepoCard,
} from "../components";
import {
  COLORS,
  condensed,
  EASE_OUT,
  MAP,
  prog,
  RANK_THEMES,
  REPOS,
  SCENE_TIMING,
  snapLocal,
} from "../theme";

// ============================================================================
// SCENE 3 — RANK #4: GIAO TIẾP THẲNG NHÂN LINUX QUA /dev/kfd (15.462s -> 27.516s)
// Music DROP lands at 16.045s = local frame 35!
// Custom 9:16 portrait architecture diagram: Bypass ROCm -> Direct /dev/kfd + AQL + 42 HSACO.
// ============================================================================
export const Scene3Kfd: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s3;
  const theme = RANK_THEMES[4];

  // Exact beatmap drop frame inside s3: 16.045s = global 963 -> local 35!
  const dropLocal = Math.max(18, Math.round(MAP.drops[0] - start)); // ~35

  // Fast-cut beats every <= 1.5s across the 12s scene
  const oldPathAt = 2;
  const bypassAt = dropLocal; // 35f (0.58s) - DROP!
  const kfdAt = snapLocal(start, 150, MAP.beats, 120, 175); // ~2.5s
  const aqlAt = snapLocal(start, 290, MAP.beats, 265, 315); // ~4.8s
  const packetAt = snapLocal(start, 395, MAP.beats, 375, 420); // ~6.6s
  const hsacoAt = snapLocal(start, 515, MAP.beats, 495, 545); // ~8.6s

  // Pre-drop tension pause (last half-beat 24..34 before drop)
  const preDropFreeze = frame >= dropLocal - 12 && frame < dropLocal;

  const oldP = prog(frame, oldPathAt, 10);
  const bypassP = prog(frame, bypassAt, 12);
  const kfdP = prog(frame, kfdAt, 14);
  const aqlP = prog(frame, aqlAt, 12);
  const hsacoP = prog(frame, hsacoAt, 14);

  // Flowing 64-byte AQL packet offset along direct conduit
  const packetPhase = frame >= kfdAt ? ((frame - kfdAt) % 48) / 48 : 0;

  // How many of the 42 embedded HSACO modules have lit up
  const litModules = Math.round(
    interpolate(frame, [hsacoAt, hsacoAt + 42], [0, 42], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }),
  );

  return (
    <CountdownFrame
      rank={4}
      startFrame={start}
      slam={true}
      slamAt={dropLocal}
      numeralPos="top-right"
      flashAt={dropLocal}
      bgSlot={
        <AbsoluteFill
          style={{
            background: preDropFreeze
              ? "#0B080A"
              : `radial-gradient(circle at 75% 24%, rgba(255,90,44,0.22) 0%, rgba(19,13,14,0) 60%)`,
          }}
        />
      }
    >
      {/* Top: #4 Headline */}
      <RankHeadline
        rank={4}
        headline="Giao tiếp thẳng nhân Linux qua /dev/kfd"
        delay={4}
        fontSize={64}
      />

      {/* Compact Repo Card */}
      <RepoCard
        repo={REPOS.amda}
        accent={theme.accentBright}
        surface={theme.surface}
        borderColor={theme.surfaceBorder}
        delay={bypassAt}
        compact
        subtitle="Rust (Zero-ROCm)"
      />

      {/* Centerpiece: Portrait Architecture Flow Comparison */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
          padding: "22px 22px",
          borderRadius: 24,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.surfaceBorder}`,
          boxShadow: "0 18px 38px rgba(0,0,0,0.46)",
        }}
      >
        {/* Lane 1: Traditional path (dimmed & bypassed on drop) */}
        <div
          style={{
            opacity: oldP * (1 - bypassP * 0.52),
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "2px dashed rgba(255,255,255,0.2)",
            position: "relative",
          }}
        >
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted, marginBottom: 8 }}>
            Cách cũ
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <span style={{ fontFamily: condensed, fontWeight: 800, fontSize: 42, color: COLORS.ink }}>
              App CUDA
            </span>
            <svg width={56} height={24} viewBox="0 0 56 24">
              <line x1={2} y1={12} x2={42} y2={12} stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
              <polygon points="40,5 54,12 40,19" fill="rgba(255,255,255,0.4)" />
            </svg>
            <span
              style={{
                fontFamily: condensed,
                fontWeight: 800,
                fontSize: 42,
                color: COLORS.fail,
                textDecoration: bypassP > 0.3 ? "line-through" : "none",
              }}
            >
              Userspace ROCm
            </span>
          </div>
        </div>

        {/* Lane 2: Direct AMDA -> /dev/kfd -> Linux Kernel conduit */}
        <div
          style={{
            opacity: kfdP,
            transform: `translateY(${(1 - kfdP) * 20}px)`,
            padding: "20px 20px",
            borderRadius: 18,
            backgroundColor: "rgba(255, 90, 44, 0.14)",
            border: `2px solid ${theme.accent}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <span style={{ fontFamily: condensed, fontWeight: 900, fontSize: 44, color: theme.accentBright }}>
              AMDA trực tiếp
            </span>
            <BrandGlyph icon={siLinux} size={42} color="#FCC624" />
          </div>

          {/* Animated SVG Kernel Conduit */}
          <svg width="100%" height={124} viewBox="0 0 640 124">
            {/* Node 1: App */}
            <rect x={0} y={24} width={160} height={76} rx={14} fill="#181214" stroke={theme.accent} strokeWidth={3} />
            <text
              x={80}
              y={74}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={condensed}
              fontWeight={800}
              fontSize={38}
            >
              App
            </text>

            {/* Conduit line 1 */}
            <line x1={164} y1={62} x2={232} y2={62} stroke={theme.accentBright} strokeWidth={5} />
            <polygon points="228,50 246,62 228,74" fill={theme.accentBright} />

            {/* Node 2: /dev/kfd */}
            <rect x={248} y={16} width={196} height={92} rx={16} fill={theme.accent} />
            <text
              x={346}
              y={74}
              textAnchor="middle"
              fill="#120B0D"
              fontFamily={mono}
              fontWeight={700}
              fontSize={34}
            >
              /dev/kfd
            </text>

            {/* Conduit line 2 */}
            <line x1={448} y1={62} x2={504} y2={62} stroke={theme.accentBright} strokeWidth={5} />
            <polygon points="500,50 518,62 500,74" fill={theme.accentBright} />

            {/* Node 3: GPU */}
            <rect x={520} y={24} width={120} height={76} rx={14} fill="#181214" stroke="#FF7B54" strokeWidth={3} />
            <text
              x={580}
              y={74}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={condensed}
              fontWeight={800}
              fontSize={38}
            >
              GPU
            </text>

            {/* Animated 64-byte AQL packet moving along the pipe */}
            {frame >= packetAt && (
              <>
                <circle cx={166 + packetPhase * 70} cy={62} r={8} fill="#FFF099" />
                <circle cx={450 + packetPhase * 58} cy={62} r={8} fill="#FFF099" />
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Bottom 2-column hardware spec proof: 64-byte AQL + 42 HSACO grid */}
      <div style={{ display: "flex", gap: 18 }}>
        {/* Left: HSA AQL 64-byte */}
        <div
          style={{
            flex: 1,
            opacity: aqlP,
            transform: `translateY(${(1 - aqlP) * 20}px)`,
            padding: "20px 20px",
            borderRadius: 22,
            backgroundColor: theme.bgElevated,
            border: `2px solid ${theme.surfaceBorder}`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
            Hàng đợi AQL
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 74,
              lineHeight: 0.95,
              color: theme.accentBright,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            64-byte
          </div>
          {/* 8 byte-slot visual indicator */}
          <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
            {Array.from({ length: 8 }).map((_, idx) => {
              const activeSlot = Math.floor((frame - aqlAt) / 6) % 8 === idx;
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: 12,
                    borderRadius: 4,
                    backgroundColor: activeSlot ? "#FFF099" : theme.accent,
                    opacity: activeSlot ? 1 : 0.45,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Right: 42 module HSACO */}
        <div
          style={{
            flex: 1,
            opacity: hsacoP,
            transform: `translateY(${(1 - hsacoP) * 20}px)`,
            padding: "20px 20px",
            borderRadius: 22,
            backgroundColor: theme.bgElevated,
            border: `2px solid ${theme.surfaceBorder}`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
            Module HSACO
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 74,
              lineHeight: 0.95,
              color: COLORS.ink,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {litModules}
            <span style={{ fontSize: 38, marginLeft: 8, color: theme.accentBright }}>nhúng sẵn</span>
          </div>
          {/* 7x6 = 42 micro-module matrix lighting up */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(14, 1fr)",
              gap: 4,
              marginTop: 12,
            }}
          >
            {Array.from({ length: 42 }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: 10,
                  borderRadius: 2,
                  backgroundColor: i < litModules ? theme.accentBright : "rgba(255,255,255,0.12)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </CountdownFrame>
  );
};

// ============================================================================
// SCENE 4 — RANK #4 PT.2: CHẠY THẲNG PYTORCH & VLLM KHÔNG BUILD LẠI (27.516s -> 39.1s)
// Distinct layout: 3-tier Drop-In Shim Stack (Binary -> libcuda shim -> Frameworks).
// ============================================================================
export const Scene4Shim: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s4;
  const theme = RANK_THEMES[4];

  // Fast-cut beat anchors (<= 1.5s apart)
  const shimAt = snapLocal(start, 24, MAP.beats, 12, 42);
  const archAt = snapLocal(start, 114, MAP.beats, 96, 136);
  const ptAt = snapLocal(start, 224, MAP.beats, 200, 250);
  const tritonAt = snapLocal(start, 322, MAP.beats, 298, 348);
  const vllmAt = snapLocal(start, 412, MAP.beats, 388, 438);
  const noBuildAt = snapLocal(start, 515, MAP.beats, 490, 545);

  const shimP = prog(frame, shimAt, 12);
  const archP = prog(frame, archAt, 12);
  const noBuildP = prog(frame, noBuildAt, 12);

  const archSteps = ["sm_61", "sm_75", "sm_80", "sm_86", "sm_90"];
  const frameworks = [
    { name: "PyTorch 2.16", detail: "cu130 wheel", icon: siPytorch, color: "#EE4C2C", at: ptAt },
    { name: "Triton 3.9", detail: "Kernel compiler", icon: siPython, color: "#4BA3E3", at: tritonAt },
    { name: "vLLM 0.35", detail: "Serving V1", icon: siAmd, color: "#FF5A2C", at: vllmAt },
  ];

  return (
    <CountdownFrame
      rank={4}
      startFrame={start}
      slam={false}
      numeralPos="bottom-left"
      bgSlot={
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 22% 82%, rgba(255,90,44,0.20) 0%, rgba(19,13,14,0) 58%)",
          }}
        />
      }
    >
      {/* Top headline — fresh asymmetric left-accent lockup (distinct from s3) */}
      <div
        style={{
          display: "flex",
          gap: 18,
          alignItems: "stretch",
          opacity: prog(frame, 2, 12),
          transform: `translateY(${(1 - prog(frame, 2, 12)) * 18}px)`,
        }}
      >
        <div
          style={{
            width: 10,
            borderRadius: 5,
            backgroundColor: theme.accentBright,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: 66,
            lineHeight: 1.04,
            color: COLORS.ink,
            textWrap: "balance",
          }}
        >
          Chạy thẳng PyTorch và vLLM không build lại
        </div>
      </div>

      {/* Tier 1: Shim Layer Panel */}
      <div
        style={{
          opacity: shimP,
          transform: `translateY(${(1 - shimP) * 20}px)`,
          padding: "22px 24px",
          borderRadius: 24,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.accent}`,
          boxShadow: "0 16px 36px rgba(0,0,0,0.42)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: theme.accentBright }}>
            Lớp shim thay thế CUDA
          </span>
          <BrandGlyph icon={siNvidia} size={40} color={COLORS.cudaGreen} />
        </div>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 38,
            lineHeight: 1.32,
            color: COLORS.ink,
          }}
        >
          libcuda.so.1
          <br />
          libcudart.so
        </div>
      </div>

      {/* Tier 2: Binary architecture range sm_61 đến sm_90 (continuous hardware ruler) */}
      <div
        style={{
          opacity: archP,
          transform: `translateY(${(1 - archP) * 20}px)`,
          padding: "20px 24px",
          borderRadius: 22,
          backgroundColor: theme.bgElevated,
          border: `2px solid ${theme.surfaceBorder}`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            marginBottom: 16,
          }}
        >
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
            Binary CUDA gốc
          </span>
          <span
            style={{
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 40,
              color: COLORS.cudaGreen,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            sm_61 đến sm_90
          </span>
        </div>
        {/* Clean continuous range track with calibrated tick marks (no pill boxes) */}
        <div style={{ position: "relative", paddingTop: 12 }}>
          <div
            style={{
              height: 8,
              borderRadius: 4,
              backgroundColor: "rgba(255,255,255,0.14)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${interpolate(frame, [archAt, archAt + 56], [0, 100], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                })}%`,
                height: "100%",
                backgroundColor: theme.accentBright,
              }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            {archSteps.map((sm, idx) => {
              const stepLit = frame >= archAt + idx * 14;
              return (
                <span
                  key={sm}
                  style={{
                    fontFamily: mono,
                    fontWeight: 700,
                    fontSize: 34,
                    color: stepLit ? COLORS.ink : COLORS.inkDim,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {sm.replace("sm_", "")}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tier 3: Frameworks slamming in on the beats */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {frameworks.map((fw) => {
          const p = prog(frame, fw.at, 12);
          const pop = spring({
            frame: Math.max(0, frame - fw.at),
            fps: FPS,
            config: { damping: 16, stiffness: 220 },
          });
          return (
            <div
              key={fw.name}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * 32}px) scale(${0.95 + pop * 0.05})`,
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "18px 22px",
                borderRadius: 22,
                backgroundColor: theme.surface,
                border: `2px solid ${theme.surfaceBorder}`,
                boxShadow: "0 10px 26px rgba(0,0,0,0.38)",
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 14,
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <BrandGlyph icon={fw.icon} size={42} color={fw.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 48, lineHeight: 1.0, color: COLORS.ink }}>
                  {fw.name}
                </div>
                <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted, marginTop: 2 }}>
                  {fw.detail}
                </div>
              </div>
              <div style={{ fontFamily: condensed, fontWeight: 900, fontSize: 44, color: COLORS.pass }}>
                ✓
              </div>
            </div>
          );
        })}
      </div>

      {/* Final punch line with baseline underline */}
      <div
        style={{
          opacity: noBuildP,
          transform: `translateY(${(1 - noBuildP) * 16}px)`,
          alignSelf: "flex-start",
          paddingBottom: 6,
          borderBottom: `4px solid ${theme.accentBright}`,
          fontFamily: condensed,
          fontWeight: 800,
          fontSize: 44,
          color: COLORS.ink,
        }}
      >
        Chạy thẳng, không cần build lại
      </div>
    </CountdownFrame>
  );
};
