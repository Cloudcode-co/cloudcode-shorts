import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { FPS, mono, sans } from "../../../kit";
import { CountdownFrame, RankHeadline, RepoCard } from "../components";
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
// SCENE 5 — RANK #3: ALLREDUCE TRÊN 8x MI300X NHANH GẤP 9,5 LẦN (39.1s -> 50.684s)
// Timeline DROP starts right here! Hero 9,5x + 8-GPU cluster + Latency Race bars.
// ============================================================================
export const Scene5AllReduce: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s5;
  const theme = RANK_THEMES[3];

  // Beat-snapped fast cuts (every <= 1.5s) — latency bars enter early so the card is never empty
  const clusterAt = snapLocal(start, 18, MAP.beats, 10, 34);
  const amdaBarAt = snapLocal(start, 56, MAP.beats, 42, 74);
  const rocmBarAt = snapLocal(start, 86, MAP.beats, 72, 104);
  const hero95At = snapLocal(start, 250, MAP.beats, 228, 276);
  const repoAt = snapLocal(start, 326, MAP.beats, 304, 352);

  const clusterP = prog(frame, clusterAt, 12);
  const amdaP = prog(frame, amdaBarAt, 14);
  const rocmP = prog(frame, rocmBarAt, 26); // slower crawl emphasizes 9.5x slower latency
  const heroP = prog(frame, hero95At, 12);

  const heroSpring = spring({
    frame: Math.max(0, frame - hero95At),
    fps: FPS,
    config: { damping: 13, stiffness: 220 },
  });

  const amdaUs = interpolate(amdaP, [0, 1], [0, 18.97]);
  const rocmUs = interpolate(rocmP, [0, 1], [0, 180.1]);

  // Brief impact flash on 9,5x slam (strictly 0 before hero95At)
  const impactGlow =
    frame < hero95At
      ? 0
      : interpolate(frame - hero95At, [0, 4, 18], [0.32, 0.22, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        });

  return (
    <CountdownFrame
      rank={3}
      startFrame={start}
      slam={true}
      slamAt={0}
      numeralPos="top-right"
      bgSlot={
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 78% 22%, rgba(255,140,26,0.24) 0%, rgba(22,17,20,0) 60%)",
          }}
        />
      }
    >
      {/* Top: #3 Rank headline */}
      <RankHeadline
        rank={3}
        headline="AllReduce trên 8× MI300X nhanh gấp 9,5 lần"
        delay={2}
        fontSize={64}
      />

      {/* 8x MI300X OAM GPU Cluster Grid */}
      <div
        style={{
          opacity: clusterP,
          transform: `translateY(${(1 - clusterP) * 18}px)`,
          padding: "16px 22px",
          borderRadius: 22,
          backgroundColor: theme.bgElevated,
          border: `2px solid ${theme.surfaceBorder}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 16,
            marginBottom: 12,
          }}
        >
          <span style={{ fontFamily: condensed, fontWeight: 800, fontSize: 42, color: COLORS.ink }}>
            8× MI300X OAM
          </span>
          <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 34, color: theme.accentBright }}>
            4 KiB (f16)
          </span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 10,
          }}
        >
          {Array.from({ length: 8 }).map((_, idx) => {
            const lit = frame >= clusterAt + idx * 5;
            const pulse = Math.floor(frame / 15) % 8 === idx;
            return (
              <div
                key={idx}
                style={{
                  height: 44,
                  borderRadius: 10,
                  backgroundColor: pulse
                    ? theme.accentBright
                    : lit
                      ? "rgba(255, 140, 26, 0.3)"
                      : "rgba(255,255,255,0.06)",
                  border: `2px solid ${lit ? theme.accent : "rgba(255,255,255,0.14)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 34,
                  color: pulse ? "#161114" : COLORS.ink,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {idx + 1}
              </div>
            );
          })}
        </div>
      </div>

      {/* Latency Race Bars (18,97 us vs 180,1 us) — enters with first bar so container is never empty */}
      <div
        style={{
          opacity: amdaP,
          transform: `translateY(${(1 - amdaP) * 20}px)`,
          padding: "22px 24px",
          borderRadius: 24,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.surfaceBorder}`,
          boxShadow: "0 18px 38px rgba(0,0,0,0.45)",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Bar 1: AMDA 18,97 us */}
        <div style={{ opacity: amdaP }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 10,
            }}
          >
            <span style={{ fontFamily: condensed, fontWeight: 800, fontSize: 44, color: theme.accentBright }}>
              AMDA
            </span>
            <span
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 56,
                color: COLORS.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {amdaUs.toFixed(2).replace(".", ",")} µs
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: 36,
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${10.5 * amdaP}%`,
                height: "100%",
                borderRadius: 10,
                backgroundColor: theme.accentBright,
                boxShadow: `0 0 20px ${theme.accent}`,
              }}
            />
          </div>
        </div>

        {/* Bar 2: Stock ROCm 10.2 — 180,1 us */}
        <div style={{ opacity: rocmP }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 10,
            }}
          >
            <span style={{ fontFamily: condensed, fontWeight: 700, fontSize: 42, color: COLORS.inkMuted }}>
              Stock ROCm 10.2
            </span>
            <span
              style={{
                fontFamily: condensed,
                fontWeight: 800,
                fontSize: 52,
                color: COLORS.inkMuted,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {rocmUs.toFixed(1).replace(".", ",")} µs
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: 36,
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${100 * rocmP}%`,
                height: "100%",
                borderRadius: 10,
                backgroundColor: "#5E555C",
              }}
            />
          </div>
        </div>
      </div>

      {/* Monumental 9,5x Hero Callout + Compact Repo Card */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          paddingBottom: 14,
        }}
      >
        <div
          style={{
            opacity: heroP,
            transform: `scale(${0.92 + heroSpring * 0.08})`,
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 126,
              lineHeight: 0.86,
              color: theme.accentBright,
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "-0.03em",
            }}
          >
            9,5×
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 36,
              color: COLORS.ink,
            }}
          >
            Nhanh hơn ROCm
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <RepoCard
            repo={REPOS.amda}
            accent={theme.accentBright}
            surface={theme.surface}
            borderColor={theme.surfaceBorder}
            delay={repoAt}
            compact
            subtitle="Rust"
          />
        </div>
      </div>

      {/* Subtle amber pulse on 9,5x reveal */}
      {impactGlow > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: theme.accentBright,
            opacity: impactGlow,
            pointerEvents: "none",
            zIndex: 25,
          }}
        />
      )}
    </CountdownFrame>
  );
};

// ============================================================================
// SCENE 6 — RANK #3 PT.2: HƠN Ở MODEL NHỎ, THUA Ở QWEN4-35B-A3B (50.684s -> 65.533s)
// Distinct layout: Split Win-vs-Loss Scorecard with animated gauges & tabular counters.
// ============================================================================
export const Scene6Llama: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s6;
  const theme = RANK_THEMES[3];

  // Voice pivot: Qwen2.5-0.5B (0..6.6s) -> Qwen4-35B-A3B (6.6s..13.95s)
  const winCardAt = snapLocal(start, 36, MAP.beats, 20, 56);
  const winSpeedAt = snapLocal(start, 130, MAP.beats, 112, 152);
  const winBarAt = snapLocal(start, 232, MAP.beats, 212, 256);
  const lossCardAt = snapLocal(start, 396, MAP.beats, 375, 420);
  const lossPrefillAt = snapLocal(start, 412, MAP.beats, 404, 428);
  const lossDecodeAt = snapLocal(start, 434, MAP.beats, 422, 444);

  const winP = prog(frame, winCardAt, 12);
  const speedP = prog(frame, winSpeedAt, 20);
  const winBarP = prog(frame, winBarAt, 16);
  const lossP = prog(frame, lossCardAt, 12);
  const prefillP = prog(frame, lossPrefillAt, 16);
  const decodeP = prog(frame, lossDecodeAt, 16);

  const tokCount = interpolate(speedP, [0, 1], [0, 1007.3]);
  const tokFormatted = tokCount
    .toFixed(1)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  // Spotlight shift when Qwen4 enters
  const winDim = frame >= lossCardAt ? 0.68 : 1;

  return (
    <CountdownFrame
      rank={3}
      startFrame={start}
      slam={false}
      numeralPos="center-right"
      bgSlot={
        <AbsoluteFill
          style={{
            background:
              frame >= lossCardAt
                ? "radial-gradient(circle at 30% 78%, rgba(255,77,79,0.22) 0%, rgba(22,17,20,0) 60%)"
                : "radial-gradient(circle at 30% 30%, rgba(74,222,128,0.18) 0%, rgba(22,17,20,0) 58%)",
          }}
        />
      }
    >
      {/* Top headline */}
      <div
        style={{
          opacity: prog(frame, 2, 12),
          transform: `translateY(${(1 - prog(frame, 2, 12)) * 18}px)`,
        }}
      >
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: 66,
            lineHeight: 1.04,
            color: COLORS.ink,
          }}
        >
          Hơn ở model nhỏ,
          <br />
          thua ở Qwen4-35B-A3B
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 34,
            color: theme.accentBright,
          }}
        >
          llama.cpp trên 1× MI300X
        </div>
      </div>

      {/* UPPER SCORECARD: WIN — Qwen2.5-0.5B Q4_0 */}
      <div
        style={{
          marginRight: 20,
          opacity: winP * winDim,
          transform: `translateY(${(1 - winP) * 24}px)`,
          padding: "24px 24px",
          borderRadius: 24,
          backgroundColor: "#17241E",
          border: `3px solid ${COLORS.pass}`,
          boxShadow: "0 16px 36px rgba(0,0,0,0.44)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: condensed, fontWeight: 800, fontSize: 44, color: COLORS.ink }}>
            Qwen2.5-0.5B Q4_0
          </span>
          <span
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 58,
              color: COLORS.pass,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            1,28×
          </span>
        </div>

        {/* Animated throughput counter */}
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 900,
            fontSize: 94,
            lineHeight: 0.92,
            color: COLORS.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {tokFormatted}
          <span style={{ fontSize: 44, marginLeft: 10, color: COLORS.pass }}>tok/s</span>
        </div>

        {/* Comparison bar: AMDA 1007.3 vs ROCm 788.3 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, opacity: winBarP }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 120, fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.pass }}>
              AMDA
            </span>
            <div style={{ flex: 1, height: 22, borderRadius: 6, backgroundColor: "rgba(255,255,255,0.1)" }}>
              <div
                style={{
                  width: `${100 * winBarP}%`,
                  height: "100%",
                  borderRadius: 6,
                  backgroundColor: COLORS.pass,
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 120, fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
              ROCm
            </span>
            <div style={{ flex: 1, height: 22, borderRadius: 6, backgroundColor: "rgba(255,255,255,0.1)" }}>
              <div
                style={{
                  width: `${78.2 * winBarP}%`,
                  height: "100%",
                  borderRadius: 6,
                  backgroundColor: "#6B7280",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* LOWER SCORECARD: LOSS — Qwen4-35B-A3B Q8_0 */}
      <div
        style={{
          marginRight: 20,
          opacity: lossP,
          transform: `translateY(${(1 - lossP) * 28}px) scale(${0.96 + lossP * 0.04})`,
          padding: "24px 24px",
          borderRadius: 24,
          backgroundColor: "#261519",
          border: `3px solid ${COLORS.fail}`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: condensed, fontWeight: 800, fontSize: 44, color: COLORS.ink }}>
            Qwen4-35B-A3B Q8_0
          </span>
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.fail }}>
            Chậm hơn
          </span>
        </div>

        {/* Two side-by-side metric gauges: Prefill 0,81x & Decode 0,85x */}
        <div style={{ display: "flex", gap: 18 }}>
          {/* Prefill */}
          <div
            style={{
              flex: 1,
              opacity: prefillP,
              padding: "16px 18px",
              borderRadius: 16,
              backgroundColor: "rgba(255, 77, 79, 0.12)",
              border: "2px solid rgba(255, 77, 79, 0.4)",
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
              Prefill
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 82,
                lineHeight: 0.95,
                color: COLORS.fail,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              0,81×
            </div>
            <div
              style={{
                marginTop: 10,
                height: 14,
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${81 * prefillP}%`,
                  height: "100%",
                  backgroundColor: COLORS.fail,
                }}
              />
            </div>
          </div>

          {/* Decode */}
          <div
            style={{
              flex: 1,
              opacity: decodeP,
              padding: "16px 18px",
              borderRadius: 16,
              backgroundColor: "rgba(255, 77, 79, 0.12)",
              border: "2px solid rgba(255, 77, 79, 0.4)",
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
              Decode
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 82,
                lineHeight: 0.95,
                color: "#FF7875",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              0,85×
            </div>
            <div
              style={{
                marginTop: 10,
                height: 14,
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${85 * decodeP}%`,
                  height: "100%",
                  backgroundColor: "#FF7875",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </CountdownFrame>
  );
};
