import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  spring,
  useCurrentFrame,
} from "remotion";
import { FPS, mono, sans, videoAsset } from "../../../kit";
import { CountdownFrame, RankHeadline, RepoCard } from "../components";
import {
  COLORS,
  condensed,
  FOOTAGE,
  MAP,
  prog,
  RANK_THEMES,
  REPOS,
  SCENE_TIMING,
  SLUG,
  snapLocal,
} from "../theme";

// ============================================================================
// SCENE 7 — RANK #2: ZLUDA VẪN DỰA VÀO HIP SDK VÀ THIẾU NCCL (65.533s -> 76.542s)
// Head-to-head Repo Duel (cleett/amda 224★ vs Speedstu/CUDA-for-AMD-Windows 360★) + Matrix.
// ============================================================================
export const Scene7Zluda: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s7;
  const theme = RANK_THEMES[2];

  // Fast-cut beat anchors (every <= 1.5s)
  const amdaCardAt = snapLocal(start, 46, MAP.beats, 28, 66);
  const zludaCardAt = snapLocal(start, 134, MAP.beats, 115, 156);
  const row1At = snapLocal(start, 224, MAP.beats, 204, 248);
  const row2At = snapLocal(start, 326, MAP.beats, 304, 350);
  const row3At = snapLocal(start, 434, MAP.beats, 412, 460);

  const rows = [
    {
      label: "ROCm / HIP SDK",
      amda: "Bỏ ROCm",
      amdaState: "ok" as const,
      zluda: "Cần HIP SDK",
      zludaState: "fail" as const,
      at: row1At,
    },
    {
      label: "NCCL đa GPU",
      amda: "Có hỗ trợ",
      amdaState: "ok" as const,
      zluda: "Chưa hỗ trợ",
      zludaState: "fail" as const,
      at: row2At,
    },
    {
      label: "Hệ điều hành & TensorRT",
      amda: "Linux /dev/kfd",
      amdaState: "neutral" as const,
      zluda: "Thiếu TensorRT",
      zludaState: "fail" as const,
      at: row3At,
    },
  ];

  return (
    <CountdownFrame
      rank={2}
      startFrame={start}
      slam={true}
      slamAt={0}
      numeralPos="top-right"
      bgSlot={
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 80% 18%, rgba(255,178,36,0.24) 0%, rgba(25,21,18,0) 60%)",
          }}
        />
      }
    >
      {/* Top: #2 Rank Headline */}
      <RankHeadline
        rank={2}
        headline="ZLUDA vẫn dựa vào HIP SDK và thiếu NCCL"
        delay={2}
        fontSize={64}
      />

      {/* Both Repo Logo Cards with real GitHub avatars & real stars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <RepoCard
          repo={REPOS.amda}
          accent={COLORS.pass}
          surface={theme.surface}
          borderColor="rgba(74, 222, 128, 0.5)"
          delay={amdaCardAt}
          compact
          subtitle="Linux (Rust)"
        />
        <RepoCard
          repo={REPOS.zluda}
          accent={theme.accentBright}
          surface={theme.bgElevated}
          borderColor={theme.surfaceBorder}
          delay={zludaCardAt}
          compact
          subtitle="Windows (ZLUDA)"
        />
      </div>

      {/* Head-to-head 3-Row Feature Matrix */}
      <div
        style={{
          borderRadius: 24,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.surfaceBorder}`,
          padding: "20px 20px",
          boxShadow: "0 18px 38px rgba(0,0,0,0.45)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {/* Column headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            paddingBottom: 10,
            borderBottom: "2px solid rgba(255,255,255,0.12)",
          }}
        >
          <div style={{ fontFamily: condensed, fontWeight: 900, fontSize: 42, color: COLORS.pass }}>
            AMDA (Linux)
          </div>
          <div style={{ fontFamily: condensed, fontWeight: 900, fontSize: 42, color: theme.accentBright }}>
            ZLUDA (Windows)
          </div>
        </div>

        {rows.map((r) => {
          const p = prog(frame, r.at, 12);
          return (
            <div
              key={r.label}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 18}px)`,
                padding: "14px 16px",
                borderRadius: 16,
                backgroundColor: "rgba(0,0,0,0.24)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 34,
                  color: COLORS.inkMuted,
                  marginBottom: 8,
                }}
              >
                {r.label}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    fontFamily: condensed,
                    fontWeight: 800,
                    fontSize: 40,
                    color: r.amdaState === "ok" ? COLORS.pass : COLORS.ink,
                  }}
                >
                  {r.amdaState === "ok" ? "✓ " : ""}
                  {r.amda}
                </div>
                <div
                  style={{
                    fontFamily: condensed,
                    fontWeight: 800,
                    fontSize: 40,
                    color: r.zludaState === "fail" ? COLORS.fail : COLORS.pass,
                  }}
                >
                  {r.zludaState === "fail" ? "✕ " : "✓ "}
                  {r.zluda}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </CountdownFrame>
  );
};

// ============================================================================
// SCENE 8 — RANK #2 PT.2: CARD PHỔ THÔNG NHƯ RX 9070 XT VẪN LỖI (76.542s -> 87.63s)
// Real microchip hardware footage + GPU diagnostic board.
// Peak beatmap energy (0.854) hits at 80.062s = local frame 211 -> RX 9070 XT warning slam!
// ============================================================================
export const Scene8Hardware: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s8;
  const theme = RANK_THEMES[2];

  // Exact peak-energy section transition: 80.062s = global 4804 -> local 211!
  const peakLocal = Math.round(80.062 * FPS) - start; // 211

  const verifiedAt = snapLocal(start, 56, MAP.beats, 38, 76);
  const rx9070At = peakLocal; // 211f (3.5s) - peak energy!
  const garbageAt = snapLocal(start, 316, MAP.beats, 294, 340);
  const cuda135At = snapLocal(start, 434, MAP.beats, 412, 460);

  const verifiedP = prog(frame, verifiedAt, 12);
  const rxP = prog(frame, rx9070At, 12);
  const garbageP = prog(frame, garbageAt, 12);
  const cuda135P = prog(frame, cuda135At, 12);

  const rxSpring = spring({
    frame: Math.max(0, frame - rx9070At),
    fps: FPS,
    config: { damping: 14, stiffness: 230 },
  });

  // Real garbage tokens quoted in cleett/amda Issue #7 (facts.json)
  const garbageStream = "cesofruitntenfruitntenfruit...";
  const typedGarbage = garbageStream.slice(
    0,
    Math.min(
      garbageStream.length,
      Math.max(0, Math.floor((frame - garbageAt) * 0.85)),
    ),
  );

  const bgZoom = interpolate(frame, [0, 665], [1.02, 1.1], {
    extrapolateRight: "clamp",
  });

  return (
    <CountdownFrame
      rank={2}
      startFrame={start}
      slam={false}
      numeralPos="top-right"
      bgSlot={
        <AbsoluteFill style={{ transform: `scale(${bgZoom})` }}>
          <OffthreadVideo
            src={videoAsset(SLUG, FOOTAGE.microchip)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(22,18,16,0.82) 0%, rgba(20,16,14,0.78) 50%, rgba(16,13,12,0.92) 100%)",
            }}
          />
        </AbsoluteFill>
      }
    >
      {/* Top Warning Headline (no eyebrow label; bold left crimson-amber accent bar) */}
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
            backgroundColor: COLORS.fail,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: 70,
            lineHeight: 1.04,
            color: COLORS.ink,
            textWrap: "balance",
          }}
        >
          Card phổ thông như RX 9070 XT vẫn lỗi
        </div>
      </div>

      {/* Tier 1: Verified Datacenter GPUs */}
      <div
        style={{
          opacity: verifiedP,
          transform: `translateY(${(1 - verifiedP) * 20}px)`,
          padding: "22px 24px",
          borderRadius: 24,
          backgroundColor: "rgba(20, 36, 26, 0.92)",
          border: `3px solid ${COLORS.pass}`,
          boxShadow: "0 16px 36px rgba(0,0,0,0.48)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: COLORS.pass }}>
            Đã xác minh kỹ
          </span>
          <span style={{ fontFamily: condensed, fontWeight: 900, fontSize: 48, color: COLORS.pass }}>
            ✓
          </span>
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: condensed,
            fontWeight: 900,
            fontSize: 68,
            lineHeight: 1.0,
            color: COLORS.ink,
          }}
        >
          MI300X & MI325X
        </div>
        <div style={{ marginTop: 6, fontFamily: mono, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
          CDNA3 (gfx942) trên /dev/kfd
        </div>
      </div>

      {/* Tier 2: Consumer GPU Warning — RX 9070 XT (slams at peak energy!) */}
      <div
        style={{
          opacity: rxP,
          transform: `scale(${0.94 + rxSpring * 0.06})`,
          padding: "24px 24px",
          borderRadius: 24,
          backgroundColor: "rgba(44, 18, 22, 0.94)",
          border: `3px solid ${COLORS.fail}`,
          boxShadow: "0 20px 44px rgba(0,0,0,0.56)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: condensed, fontWeight: 900, fontSize: 56, color: COLORS.ink }}>
            RX 9070 XT
          </span>
          <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 34, color: COLORS.fail }}>
            gfx1201
          </span>
        </div>

        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#FF9B9C" }}>
          ✕ llama.cpp sinh ra token rác
        </div>

        {/* Real issue #7 output box */}
        <div
          style={{
            opacity: garbageP,
            padding: "14px 18px",
            borderRadius: 14,
            backgroundColor: "#140B0D",
            border: "2px solid rgba(255, 77, 79, 0.45)",
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 34,
            color: COLORS.fail,
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          {typedGarbage || "GGGGGGGG"}
        </div>
      </div>

      {/* Tier 3: CUDA 13.5 missing symbol */}
      <div
        style={{
          opacity: cuda135P,
          transform: `translateY(${(1 - cuda135P) * 18}px)`,
          padding: "20px 24px",
          borderRadius: 20,
          backgroundColor: "rgba(38, 30, 18, 0.92)",
          border: `2px solid ${theme.accent}`,
        }}
      >
        <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 44, color: theme.accentBright }}>
          Bản CUDA 13.5 còn thiếu symbol
        </div>
        <div style={{ marginTop: 4, fontFamily: mono, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
          libcudart.so.13 (dùng CUDA 12.8)
        </div>
      </div>
    </CountdownFrame>
  );
};
