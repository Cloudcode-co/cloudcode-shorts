import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  spring,
  useCurrentFrame,
} from "remotion";
import { FPS, mono, SAFE, sans, Terminal, videoAsset } from "../../../kit";
import {
  CodeToken,
  CountdownFrame,
  INNER_W,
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

export const S9_CMDS = [
  "curl -fsSL https://raw.githubusercontent.com/cleett/amda/main/scripts/install.sh | bash",
  "amda doctor",
];

export const S10_CMDS = [
  "amda-run ./llama-bench -m Qwen3.8-27B-Q4_0.gguf -p 1024 -n 64 -ngl 99",
];

// ============================================================================
// SCENE 9 — RANK #1 (GOLD TREATMENT + SHORT FLASH): BƯỚC 1 CÀI NHANH (87.63s -> 95.03s)
// Champion Gold #1 slam + gold flash + cleett/amda gold card + exact kit <Terminal>.
// ============================================================================
export const Scene9Install: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s9;
  const theme = RANK_THEMES[1];

  const repoAt = snapLocal(start, 26, MAP.beats, 14, 42);
  const termAt = snapLocal(start, 10, MAP.beats, 6, 22);
  const stepCheckAt = snapLocal(start, 148, MAP.beats, 130, 172);
  const topoAt = snapLocal(start, 248, MAP.beats, 228, 272);

  const termP = prog(frame, termAt, 12);
  const checkP = prog(frame, stepCheckAt, 12);
  const topoP = prog(frame, topoAt, 12);

  return (
    <CountdownFrame
      rank={1}
      startFrame={start}
      slam={true}
      slamAt={0}
      numeralPos="top-right"
      flashAt={0}
      bgSlot={
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 75% 18%, rgba(255,212,59,0.28) 0%, rgba(30,24,13,0) 62%)",
          }}
        />
      }
    >
      {/* Top: Champion Gold #1 Headline */}
      <RankHeadline
        rank={1}
        headline="Bước 1: Cài nhanh và kiểm tra GPU"
        delay={2}
        fontSize={64}
      />

      {/* Champion Gold Repo Card */}
      <RepoCard
        repo={REPOS.amda}
        accent={theme.accent}
        surface={theme.surface}
        borderColor={theme.surfaceBorder}
        delay={repoAt}
        compact
        isGold
        subtitle="Linux x86_64 (7,21 MiB)"
      />

      {/* Exact kit <Terminal> with gold frame */}
      <div
        style={{
          opacity: termP,
          transform: `translateY(${(1 - termP) * 18}px)`,
          borderRadius: 30,
          border: `3px solid ${theme.accent}`,
          boxShadow:
            "0 20px 44px rgba(0,0,0,0.52), 0 0 28px rgba(255, 212, 59, 0.22)",
          overflow: "hidden",
        }}
      >
        <Terminal
          cmds={S9_CMDS}
          width={INNER_W - 6}
          fontSize={36}
          minHeight={365}
          bg="#16130D"
          fg="#FFFDF5"
          accent={theme.accent}
        />
      </div>

      {/* Bottom status callouts syncing to the voice ("gõ amda doctor kiểm tra GPU") */}
      <div style={{ display: "flex", gap: 16 }}>
        <div
          style={{
            flex: 1,
            opacity: checkP,
            transform: `translateY(${(1 - checkP) * 16}px)`,
            padding: "16px 20px",
            borderRadius: 18,
            backgroundColor: theme.bgElevated,
            border: `2px solid ${theme.surfaceBorder}`,
          }}
        >
          <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 42, color: theme.accentBright }}>
            Cài bản x86_64
          </div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted, marginTop: 2 }}>
            Check SHA-256
          </div>
        </div>
        <div
          style={{
            flex: 1,
            opacity: topoP,
            transform: `translateY(${(1 - topoP) * 16}px)`,
            padding: "16px 20px",
            borderRadius: 18,
            backgroundColor: theme.bgElevated,
            border: `2px solid ${theme.surfaceBorder}`,
          }}
        >
          <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 42, color: COLORS.pass }}>
            amda doctor
          </div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted, marginTop: 2 }}>
            Soi topology GPU
          </div>
        </div>
      </div>
    </CountdownFrame>
  );
};

// ============================================================================
// SCENE 10 — RANK #1 PT.2 (GOLD): BƯỚC 2 BỌC LỆNH QUA amda-run (95.03s -> 103.819s)
// Distinct layout: Top isolation header, mid kit <Terminal>, bottom cache reminder.
// ============================================================================
export const Scene10Run: React.FC = () => {
  const frame = useCurrentFrame();
  const { start } = SCENE_TIMING.s10;
  const theme = RANK_THEMES[1];

  const cleanAt = snapLocal(start, 118, MAP.beats, 96, 140);
  const cacheAt = snapLocal(start, 248, MAP.beats, 224, 276);
  const pulseAt = snapLocal(start, 360, MAP.beats, 336, 390);

  const cleanP = prog(frame, cleanAt, 12);
  const cacheP = prog(frame, cacheAt, 12);
  const pulseP = prog(frame, pulseAt, 12);

  return (
    <CountdownFrame
      rank={1}
      startFrame={start}
      slam={false}
      numeralPos="top-right"
      bgSlot={
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 24% 80%, rgba(255,212,59,0.24) 0%, rgba(30,24,13,0) 60%)",
          }}
        />
      }
    >
      {/* Top headline — gold left-bar accent (no eyebrow label) */}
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
            backgroundColor: theme.accent,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: 72,
            lineHeight: 1.04,
            color: COLORS.ink,
          }}
        >
          Bước 2: Bọc lệnh
          <br />
          qua amda-run
        </div>
      </div>

      {/* Exact kit <Terminal> (fontSize 39 wraps cleanly at spaces: after -m and -p) */}
      <div
        style={{
          borderRadius: 30,
          border: `3px solid ${theme.accent}`,
          boxShadow:
            "0 20px 44px rgba(0,0,0,0.52), 0 0 28px rgba(255, 212, 59, 0.2)",
          overflow: "hidden",
        }}
      >
        <Terminal
          cmds={S10_CMDS}
          width={INNER_W - 6}
          fontSize={39}
          minHeight={290}
          bg="#16130D"
          fg="#FFFDF5"
          accent={theme.accent}
        />
      </div>

      {/* System cleanliness card */}
      <div
        style={{
          opacity: cleanP,
          transform: `translateY(${(1 - cleanP) * 20}px)`,
          padding: "22px 24px",
          borderRadius: 22,
          backgroundColor: theme.surface,
          border: `2px solid ${theme.surfaceBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontFamily: condensed, fontWeight: 800, fontSize: 48, color: COLORS.ink }}>
            Không đụng thư viện hệ thống
          </div>
          <div style={{ marginTop: 4, fontFamily: mono, fontWeight: 700, fontSize: 34, color: theme.accentBright }}>
            AMDA_BACKEND=kfd
          </div>
        </div>
        <span style={{ fontFamily: condensed, fontWeight: 900, fontSize: 52, color: COLORS.pass }}>
          ✓
        </span>
      </div>

      {/* Important upgrade tip: clear ~/.cache/amda */}
      <div
        style={{
          opacity: cacheP,
          transform: `translateY(${(1 - cacheP) * 20}px) scale(${1 + pulseP * 0.02})`,
          padding: "22px 24px",
          borderRadius: 22,
          backgroundColor: "rgba(44, 34, 16, 0.94)",
          border: `3px solid ${theme.accent}`,
          boxShadow: "0 14px 32px rgba(0,0,0,0.44)",
        }}
      >
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: theme.accentBright }}>
          Lưu ý khi nâng cấp bản mới
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 38,
            lineHeight: 1.25,
            color: COLORS.ink,
          }}
        >
          Nhớ dọn <CodeToken color={theme.accent}>~/.cache/amda</CodeToken>
        </div>
      </div>
    </CountdownFrame>
  );
};

// ============================================================================
// SCENE 11 — OUTRO / CTA (103.819s -> 112.567s)
// Real developer typing laptop footage + Champion Gold finale card + all 5 dots lit gold!
// ============================================================================
export const Scene11Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { start, len } = SCENE_TIMING.s11;
  const theme = RANK_THEMES[1];
  const globalFrame = frame + start;
  const pump = bgPump(globalFrame, true);

  const statAt = snapLocal(start, 62, MAP.beats, 42, 82);
  const repoAt = snapLocal(start, 146, MAP.beats, 126, 170);
  const ctaAt = snapLocal(start, 240, MAP.beats, 218, 266);

  const statP = prog(frame, statAt, 12);
  const ctaP = prog(frame, ctaAt, 14);

  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaAt),
    fps: FPS,
    config: { damping: 14, stiffness: 200 },
  });

  const bgZoom = interpolate(frame, [0, len], [1.04, 1.12], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141008", overflow: "hidden" }}>
      {/* Real developer typing laptop footage, darkened & slowly pushing in */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgZoom + pump})`,
          transformOrigin: "center center",
        }}
      >
        <OffthreadVideo
          src={videoAsset(SLUG, FOOTAGE.laptop)}
          muted
          trimBefore={60}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 60%",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(20,16,8,0.68) 0%, rgba(24,19,10,0.54) 48%, rgba(16,13,6,0.84) 100%)",
          }}
        />
        {/* Gold top horizon accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: theme.accent,
          }}
        />
      </AbsoluteFill>

      {/* Safe Content Area */}
      <AbsoluteFill
        style={{
          padding: `${SAFE.top}px ${SAFE.right + RAIL_RESERVE}px ${SAFE.bottom}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: sans,
          color: COLORS.ink,
          zIndex: 5,
        }}
      >
        {/* Top headline */}
        <div
          style={{
            opacity: prog(frame, 4, 12),
            transform: `translateY(${(1 - prog(frame, 4, 12)) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 82,
              lineHeight: 1.02,
              color: COLORS.ink,
              textWrap: "balance",
            }}
          >
            Lưu lại để thử bỏ ROCm 25 GB
          </div>
          <div
            style={{
              marginTop: 14,
              height: 6,
              width: 220,
              borderRadius: 3,
              backgroundColor: theme.accent,
            }}
          />
        </div>

        {/* Gold Recap Stat Bar: 7,21 MiB vs 25 GB & 9,5x AllReduce */}
        <div
          style={{
            opacity: statP,
            transform: `translateY(${(1 - statP) * 20}px)`,
            display: "flex",
            gap: 16,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "22px 20px",
              borderRadius: 22,
              backgroundColor: "rgba(38, 30, 14, 0.92)",
              border: `2px solid ${theme.surfaceBorder}`,
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
              Runtime Rust
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 66,
                lineHeight: 0.95,
                color: theme.accent,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              7,21 MiB
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: "22px 20px",
              borderRadius: 22,
              backgroundColor: "rgba(38, 30, 14, 0.92)",
              border: `2px solid ${theme.surfaceBorder}`,
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: COLORS.inkMuted }}>
              AllReduce
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 66,
                lineHeight: 0.95,
                color: theme.accentBright,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              9,5×
            </div>
          </div>
        </div>

        {/* Champion Gold Repo Card */}
        <RepoCard
          repo={REPOS.amda}
          accent={theme.accent}
          surface="rgba(38, 30, 14, 0.94)"
          borderColor={theme.accent}
          delay={repoAt}
          isGold
          subtitle="Rust (Zero-ROCm)"
        />

        {/* Bottom CTA Card */}
        <div
          style={{
            opacity: ctaP,
            transform: `scale(${0.95 + ctaSpring * 0.05})`,
            padding: "26px 28px",
            borderRadius: 24,
            backgroundColor: theme.accent,
            color: "#141008",
            boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontFamily: condensed, fontWeight: 900, fontSize: 54, lineHeight: 1.04 }}>
            Lưu video để test cuối tuần
          </div>
          <div style={{ marginTop: 6, fontFamily: sans, fontWeight: 700, fontSize: 36, color: "#2D220A" }}>
            Follow xem thêm kèo Linux
          </div>
        </div>
      </AbsoluteFill>

      {/* All 5 dots glowing gold on the finale */}
      <ProgressRail activeRank={1} allLit />
    </AbsoluteFill>
  );
};
