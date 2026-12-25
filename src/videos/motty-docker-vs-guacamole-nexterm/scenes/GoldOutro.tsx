import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { mono, sans, videoAsset } from "../../../kit";
import {
  ChapterCard,
  RankStage,
  RepoCard,
  SectionHeading,
  StarGlyph,
} from "../components";
import {
  MAP,
  RANKS,
  REPOS,
  SCENE_TIMING,
  SLUG,
  condensed,
  formatStars,
  prog,
  riseStyle,
  snapLocal,
} from "../theme";

export const Scene10Outro: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s10;
  const r = RANKS[1];

  const cardEnd = snapLocal(start, 68, MAP.beats, 56, 82);
  const inMain = f >= cardEnd;
  const local = f - cardEnd;

  // Short gold flash when revealing the #1 winner board after the chapter card
  const revealFlash =
    f < cardEnd
      ? 0
      : interpolate(f - cardEnd, [0, 4, 16], [0.5, 0.22, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const multiAt = snapLocal(start + cardEnd, 145, MAP.downbeats, 110, 185);
  const ctaAt = snapLocal(start + cardEnd, 295, MAP.downbeats, 250, 345);

  const runners = [
    { repo: REPOS.nexterm, port: ":6989", role: "Team · Proxmox" },
    { repo: REPOS.guacamole, port: ":4822", role: "Doanh nghiệp" },
  ];

  return (
    <RankStage
      rank={1}
      sceneStart={start}
      voiceFrames={voiceFrames}
      footage={{
        file: "footage/smiling-developer-typing-laptop-pixabay-10822.mp4",
        loopFrames: 660,
        objectPosition: "50% 42%",
        darken: 0.72,
      }}
      numeralY={180}
      hideWatermark={!inMain}
    >
      <ChapterCard
        rank={1}
        title="Chốt kèo #1 cho cá nhân"
        subtitle="Một container cổng 8090 gọn nhẹ từ đầu tới cuối"
        endFrame={cardEnd}
        flash
      />

      {inMain && (
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Gold Headline */}
          <div>
            <SectionHeading
              text="Lưu lại để tối test trên Docker"
              rank={1}
              delay={cardEnd}
              size={78}
            />
          </div>

          {/* #1 Gold Winner Card — Motty */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              ...riseStyle(prog(local, 6, 16), 24),
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: condensed,
                  fontWeight: 900,
                  fontSize: 58,
                  color: r.accent,
                  lineHeight: 1,
                }}
              >
                #1 Quản trị một mình
              </span>
              <span
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 40,
                  color: r.secondary,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                :8090
              </span>
            </div>

            <RepoCard
              repo={REPOS.motty}
              rank={1}
              delay={cardEnd + 8}
              highlight
              extraMeta="Gọn nhẹ · Go · 1 container Docker"
              style={{
                boxShadow:
                  "0 22px 60px rgba(250, 204, 62, 0.24), inset 0 1px 0 rgba(255, 240, 166, 0.35)",
              }}
            />
          </div>

          {/* Multi-user runners-up comparison block */}
          <div
            style={{
              backgroundColor: r.surface,
              border: `2px solid rgba(255, 255, 255, 0.16)`,
              borderRadius: 24,
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              ...riseStyle(prog(local, multiAt, 16), 22),
            }}
          >
            <div
              style={{
                fontFamily: condensed,
                fontWeight: 800,
                fontSize: 46,
                color: r.muted,
                lineHeight: 1.04,
              }}
            >
              Hợp team & đa người dùng
            </div>

            {runners.map((item) => (
              <div
                key={item.repo.repo}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  paddingTop: 12,
                  borderTop: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <Img
                  src={videoAsset(SLUG, item.repo.avatar)}
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 14,
                    objectFit: "cover",
                    backgroundColor: "#FFFFFF",
                    outline: "1px solid rgba(255,255,255,0.14)",
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: condensed,
                      fontWeight: 800,
                      fontSize: 44,
                      color: r.text,
                      lineHeight: 1.05,
                    }}
                  >
                    {item.repo.name}
                  </div>
                  <div
                    style={{
                      fontFamily: sans,
                      fontSize: 34,
                      color: r.muted,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.role} · {item.port}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: mono,
                    fontWeight: 700,
                    fontSize: 36,
                    color: r.secondary,
                    fontVariantNumeric: "tabular-nums",
                    flexShrink: 0,
                  }}
                >
                  <StarGlyph size={28} color={r.secondary} />
                  <span>{formatStars(item.repo.stars)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA line */}
          <div
            style={{
              borderTop: `3px solid ${r.accent}`,
              paddingTop: 18,
              paddingBottom: 10,
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 36,
              color: r.text,
              lineHeight: 1.25,
              ...riseStyle(prog(local, ctaAt, 16), 16),
            }}
          >
            Test ngay <span style={{ fontFamily: mono, color: r.accent }}>t8y2/motty-web</span> · Follow nhé!
          </div>
        </div>
      )}

      {/* Short gold reveal flash */}
      {revealFlash > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#FFF2B2",
            opacity: revealFlash,
            pointerEvents: "none",
          }}
        />
      )}
    </RankStage>
  );
};
