import { siAmd, siNvidia, siRust } from "simple-icons";
import {
  AbsoluteFill,
  interpolate,
  Loop,
  OffthreadVideo,
  spring,
  useCurrentFrame,
} from "remotion";
import { BRAND_SPACE, FPS, mono, SAFE, sans, videoAsset } from "../../../kit";
import {
  BrandGlyph,
  CodeToken,
  CountdownFrame,
  ProgressRail,
  RAIL_RESERVE,
  RankHeadline,
  RepoCard,
} from "../components";
import {
  bgPump,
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
import { buildUp } from "../../../kit";

// ============================================================================
// SCENE 1 — HOOK (0s -> 5.811s)
// Full-bleed datacenter server footage, <Brand /> top-left, fast-cut hook.
// ============================================================================
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s1;
  const globalFrame = frame + start;
  const pump = bgPump(globalFrame, true);

  // Fast-cut beat anchors: fill the frame within the first 1.0s, then punch every <= 1.5s
  const slashAt = 24;
  const headlineAt = 12;
  const bridgeAt = 34;
  const noRocmAt = snapLocal(start, 126, MAP.beats, 110, 145);
  const highlightAt = snapLocal(start, 218, MAP.beats, 200, 240);

  const strikeP = prog(frame, slashAt, 10);
  const headP = prog(frame, headlineAt, 12);
  const bridgeP = prog(frame, bridgeAt, 12);
  const footP = prog(frame, noRocmAt, 12);
  const hiP = prog(frame, highlightAt, 10);

  // Subtle slow camera push on background footage only (never on text)
  const bgScale = interpolate(frame, [0, 350], [1.02, 1.1], {
    extrapolateRight: "clamp",
  });

  // Animated signal dot traveling from CUDA binary to AMD GPU
  const pulsePos = ((frame - bridgeAt) % 40) / 40;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBase, overflow: "hidden" }}>
      {/* Looped 5s vertical datacenter footage so it never freezes */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale + pump})`,
          transformOrigin: "center center",
        }}
      >
        <Loop durationInFrames={290}>
          <OffthreadVideo
            src={videoAsset(SLUG, FOOTAGE.datacenter)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </Loop>
        {/* Dark cinematic scrim for strong text contrast */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(8,10,16,0.78) 0%, rgba(10,11,16,0.64) 45%, rgba(8,10,16,0.88) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Safe content area starting BRAND_SPACE below SAFE.top to clear <Brand /> */}
      <AbsoluteFill
        style={{
          padding: `${SAFE.top + BRAND_SPACE + 18}px ${SAFE.right + RAIL_RESERVE}px ${SAFE.bottom}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: sans,
          color: COLORS.ink,
          zIndex: 5,
        }}
      >
        {/* Top punch: ROCm 25 GB slashed out */}
        <div
          style={{
            position: "relative",
            alignSelf: "flex-start",
            opacity: prog(frame, 4, 10),
            transform: `translateY(${(1 - prog(frame, 4, 10)) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 122,
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              fontVariantNumeric: "tabular-nums",
              color: strikeP > 0.5 ? "rgba(255,255,255,0.45)" : COLORS.ink,
            }}
          >
            ROCm 25 GB
          </div>
          {/* Bold crimson slash drawn straight across 25 GB */}
          <svg
            width={560}
            height={116}
            viewBox="0 0 560 116"
            style={{
              position: "absolute",
              left: -10,
              top: 2,
              overflow: "visible",
              pointerEvents: "none",
            }}
          >
            <line
              x1={0}
              y1={96}
              x2={540 * strikeP}
              y2={96 - 80 * strikeP}
              stroke="#FF3B30"
              strokeWidth={14}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Center hero hook headline */}
        <div
          style={{
            opacity: headP,
            transform: `translateY(${(1 - headP) * 26}px) scale(${0.96 + headP * 0.04})`,
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.04,
              color: COLORS.ink,
              textWrap: "balance",
            }}
          >
            Chạy thẳng binary CUDA trên GPU AMD?
          </div>
          <div
            style={{
              marginTop: 18,
              height: 6,
              width: `${headP * 240}px`,
              backgroundColor: RANK_THEMES[4].accent,
              borderRadius: 3,
            }}
          />
        </div>

        {/* Lower-mid hardware bridge card: CUDA binary -> AMD GPU */}
        <div
          style={{
            opacity: bridgeP,
            transform: `translateY(${(1 - bridgeP) * 24}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "26px 28px",
            borderRadius: 24,
            backgroundColor: "rgba(18, 20, 28, 0.88)",
            border: "2px solid rgba(255, 255, 255, 0.16)",
            boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 16,
                backgroundColor: "rgba(118, 185, 0, 0.16)",
                border: `2px solid ${COLORS.cudaGreen}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BrandGlyph icon={siNvidia} size={50} color={COLORS.cudaGreen} />
            </div>
            <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 40, color: COLORS.ink }}>
              Binary CUDA
            </div>
          </div>

          {/* Animated SVG conduit (no text arrow) */}
          <svg width={180} height={48} viewBox="0 0 180 48">
            <line
              x1={8}
              y1={24}
              x2={156}
              y2={24}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="10 10"
            />
            <polygon points="154,12 176,24 154,36" fill={RANK_THEMES[4].accentBright} />
            {frame >= bridgeAt && (
              <circle
                cx={16 + pulsePos * 132}
                cy={24}
                r={8}
                fill={RANK_THEMES[1].accent}
              />
            )}
          </svg>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 16,
                backgroundColor: "rgba(237, 28, 36, 0.18)",
                border: "2px solid #ED1C24",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BrandGlyph icon={siAmd} size={50} color="#FF454B" />
            </div>
            <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 40, color: COLORS.ink }}>
              GPU AMD
            </div>
          </div>
        </div>

        {/* Bottom line: Không cài /opt/rocm */}
        <div
          style={{
            opacity: footP,
            transform: `translateY(${(1 - footP) * 18}px) scale(${1 + hiP * 0.025})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 26px",
            borderRadius: 20,
            backgroundColor: hiP > 0.3 ? "rgba(255, 90, 44, 0.24)" : "rgba(230, 57, 70, 0.16)",
            border: `2px solid ${hiP > 0.3 ? "#FF7B54" : "rgba(255, 92, 104, 0.45)"}`,
          }}
        >
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: COLORS.ink }}>
            Không cài <CodeToken color="#FF7B54">/opt/rocm</CodeToken>
          </span>
        </div>
      </AbsoluteFill>

      {/* Progress rail introduced at 0 (waiting for #5) */}
      <ProgressRail activeRank={0} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 — RANK #5: CHỈ 7,21 MiB BẰNG RUST THUẦN (5.811s -> 15.462s)
// Proportional Size-Tower comparison + cleett/amda logo card (224 stars).
// ============================================================================
export const Scene2Size: React.FC = () => {
  const frame = useCurrentFrame();
  const { start, len } = SCENE_TIMING.s2;
  const theme = RANK_THEMES[5];
  const globalFrame = frame + start;

  // Build-up riser toward the 16.045s music drop!
  const rise = buildUp(MAP, globalFrame, 8);

  // Beat-snapped fast cuts (<= 1.5s apart)
  const rustAt = snapLocal(start, 78, MAP.beats, 60, 96);
  const debAt = snapLocal(start, 165, MAP.beats, 148, 185);
  const tarAt = snapLocal(start, 268, MAP.beats, 250, 290);
  const rocmAt = snapLocal(start, 355, MAP.beats, 338, 378);
  const shrinkAt = snapLocal(start, 455, MAP.beats, 435, 480);

  const rustP = prog(frame, rustAt, 12);
  const debP = prog(frame, debAt, 14);
  const tarP = prog(frame, tarAt, 12);
  const rocmP = prog(frame, rocmAt, 14);
  const shrinkP = prog(frame, shrinkAt, 14);

  // Animated tabular counter for 7,21 MiB
  const debVal = interpolate(debP, [0, 1], [0, 7.21]);
  const debText = debVal.toFixed(2).replace(".", ",");

  const slamSpring = spring({
    frame: Math.max(0, frame - debAt),
    fps: FPS,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <CountdownFrame
      rank={5}
      startFrame={start}
      slam={true}
      slamAt={0}
      numeralPos="top-right"
      bgSlot={
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 80% 18%, rgba(230,57,70,${0.18 + rise * 0.14}) 0%, rgba(15,10,12,0) 58%)`,
          }}
        />
      }
    >
      {/* Top: #5 Rank headline */}
      <RankHeadline
        rank={5}
        headline="Chỉ 7,21 MiB bằng Rust thuần"
        delay={4}
        fontSize={68}
      />

      {/* Repo Logo Card with real stars */}
      <RepoCard
        repo={REPOS.amda}
        accent={theme.accentBright}
        surface={theme.surface}
        borderColor={theme.surfaceBorder}
        delay={14}
        subtitle="Rust (Apache-2.0)"
      />

      {/* Rust std-only strip */}
      <div
        style={{
          opacity: rustP,
          transform: `translateY(${(1 - rustP) * 18}px)`,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "18px 24px",
          borderRadius: 20,
          backgroundColor: theme.bgElevated,
          border: `2px solid ${theme.surfaceBorder}`,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 14,
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <BrandGlyph icon={siRust} size={42} color="#111111" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: COLORS.ink }}>
            Rust std-only
          </div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: COLORS.inkMuted }}>
            0 crate ngoài
          </div>
        </div>
      </div>

      {/* Centerpiece: Proportional Size Comparison Towers (fills lower half!) */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 24,
          height: 440,
          padding: "24px 24px 22px",
          borderRadius: 26,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.surfaceBorder}`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
          transform: `scale(${1 + rise * 0.025})`,
        }}
      >
        {/* Left column: AMDA 7,21 MiB */}
        <div
          style={{
            flex: 1.28,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 14,
          }}
        >
          <div
            style={{
              opacity: debP,
              transform: `scale(${0.92 + slamSpring * 0.08})`,
              transformOrigin: "left bottom",
            }}
          >
            <div
              style={{
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 36,
                color: theme.accentBright,
              }}
            >
              AMDA (.deb)
            </div>
            <div
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 108,
                lineHeight: 0.9,
                fontVariantNumeric: "tabular-nums",
                color: COLORS.ink,
              }}
            >
              {debText}
              <span style={{ fontSize: 52, marginLeft: 8, color: theme.accentBright }}>MiB</span>
            </div>
          </div>

          {/* Tarball sub-line */}
          <div
            style={{
              opacity: tarP,
              transform: `translateY(${(1 - tarP) * 14}px)`,
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 34,
              color: COLORS.inkMuted,
              whiteSpace: "nowrap",
            }}
          >
            tarball 13,86 MiB
          </div>

          {/* Proportional razor-thin AMDA bar (7.21 MiB vs 25,000 MiB) */}
          <div
            style={{
              width: "100%",
              height: 22,
              borderRadius: 8,
              backgroundColor: theme.accentBright,
              boxShadow: `0 0 22px ${theme.accent}`,
              transformOrigin: "left center",
              transform: `scaleX(${debP})`,
            }}
          />
        </div>

        {/* Right column: ROCm 10–25 GB towering monolith */}
        <div
          style={{
            flex: 0.85,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 10,
            opacity: rocmP,
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 800,
              fontSize: 44,
              lineHeight: 1.0,
              color: shrinkP > 0.3 ? COLORS.inkMuted : COLORS.ink,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            10–25 GB
          </div>
          <div
            style={{
              width: "100%",
              height: `${rocmP * 330}px`,
              borderRadius: 16,
              backgroundColor: shrinkP > 0.3 ? "#2B2226" : "#3A252B",
              border: `3px dashed ${shrinkP > 0.3 ? "rgba(255,255,255,0.22)" : "rgba(255,92,104,0.55)"}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 14,
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 54,
                color: shrinkP > 0.3 ? "rgba(255,255,255,0.45)" : COLORS.ink,
              }}
            >
              ROCm
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: mono,
                fontWeight: 700,
                fontSize: 34,
                color: COLORS.inkMuted,
              }}
            >
              /opt/rocm
            </div>
          </div>
        </div>
      </div>

      {/* Silent spacing anchor keeping exact len reference clean */}
      {frame > len && null}
    </CountdownFrame>
  );
};
