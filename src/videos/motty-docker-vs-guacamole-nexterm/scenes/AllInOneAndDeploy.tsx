import { siDocker } from "simple-icons";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TYPE_DELAY, buildUp, mono, sans } from "../../../kit";
import {
  ChapterCard,
  DockerTerminal,
  RankStage,
  RepoCard,
  SectionHeading,
  SimpleIcon,
  dockerTypingFrames,
} from "../components";
import {
  EASE_OUT,
  MAP,
  RANKS,
  REPOS,
  SCENE_TIMING,
  condensed,
  prog,
  riseStyle,
  slamStyle,
  snapLocal,
} from "../theme";

export const MOTTY_DOCKER_LINES = [
  "docker run -d --name motty \\",
  "  -p 8090:8090 \\",
  "  -e MOTTY_PASSWORD='change-me' \\",
  "  -v motty-data:/data \\",
  "  t8y2/motty-web:latest",
];

export const MOTTY_TYPING_FRAMES = dockerTypingFrames(MOTTY_DOCKER_LINES);

// Exact local frame of the music drop (20.062s = global 1204) inside s3 (start 1034)
export const S3_DROP_LOCAL = MAP.drops[0] - SCENE_TIMING.s3.start; // 170

export const Scene3AllInOne: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s3;
  const globalF = start + f;
  const r = RANKS[4];

  const dropLocal = S3_DROP_LOCAL; // 170
  const pauseStart = dropLocal - 16; // half-beat tension pause before the drop
  const rise = buildUp(MAP, globalF, 8);

  // One-off drop flash: strictly 0 before dropLocal!
  const dropFlash =
    f < dropLocal
      ? 0
      : interpolate(f - dropLocal, [0, 4, 18], [0.65, 0.28, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const inDrop = f >= dropLocal;
  const afterDrop = f - dropLocal;

  const modules = [
    { name: "Web UI", sub: "Mở trên trình duyệt", offset: 14 },
    { name: "SSH", sub: "PTY 5000 dòng", offset: 58 },
    { name: "SFTP", sub: "Kéo thả file mượt", offset: 104 },
    { name: "Port Forward", sub: "Bật tắt ngay trên UI", offset: 152 },
    { name: "VNC / RDP", sub: "Màn hình trong tab", offset: 202 },
    { name: "AI Assistant", sub: "Ask & Agent liền mạch", offset: 254 },
  ];

  const cardAt = dropLocal + 28;

  return (
    <RankStage
      rank={4}
      sceneStart={start}
      voiceFrames={voiceFrames}
      numeralY={190}
      hideWatermark={!inDrop}
    >
      {/* Chapter #4 Title Card during build-up */}
      <ChapterCard
        rank={4}
        title="Một tab cho mọi thao tác"
        subtitle="Gộp toàn bộ công cụ VPS vào 1 container"
        endFrame={pauseStart}
      />

      {/* Half-beat tension pause right before the music drop */}
      {f >= pauseStart && f < dropLocal && (
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 160,
              color: r.accent,
              fontVariantNumeric: "tabular-nums",
              transform: `scale(${1 + rise * 0.14})`,
              lineHeight: 0.9,
            }}
          >
            :8090
          </div>
        </div>
      )}

      {/* Post-drop unified workbench reveal */}
      {inDrop && (
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ ...slamStyle(prog(afterDrop, 0, 14), 1.12), transformOrigin: "left top" }}>
            <SectionHeading
              text="Motty gộp tất cả vào một tab"
              rank={4}
              delay={dropLocal}
              size={76}
            />
          </div>

          {/* Browser workbench shell housing 2x3 modular grid */}
          <div
            style={{
              backgroundColor: r.surface,
              border: `2px solid ${r.border}`,
              borderRadius: 28,
              padding: 22,
              boxShadow:
                "0 22px 54px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.10)",
              ...slamStyle(prog(afterDrop, 4, 16), 1.08),
            }}
          >
            {/* Browser address bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 18,
                marginBottom: 20,
                borderBottom: `1px solid ${r.border}`,
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#FF5F56" }} />
                <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#FFBD2E" }} />
                <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#27C93F" }} />
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 34,
                  color: r.accent,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                localhost:8090
              </div>
            </div>

            {/* 2x3 module tiles */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              {modules.map((m) => {
                const hitAt = snapLocal(
                  start + dropLocal,
                  m.offset,
                  MAP.beats,
                  m.offset - 18,
                  m.offset + 18,
                );
                const p = prog(afterDrop, hitAt, 14);
                const active = afterDrop >= hitAt && afterDrop < hitAt + 76;
                return (
                  <div
                    key={m.name}
                    style={{
                      backgroundColor: active ? r.surfaceRaised : "rgba(9, 21, 25, 0.72)",
                      border: `2px solid ${active ? r.accent : r.border}`,
                      borderRadius: 18,
                      padding: "20px 18px",
                      ...riseStyle(p, 18),
                    }}
                  >
                    <div
                      style={{
                        fontFamily: condensed,
                        fontWeight: 800,
                        fontSize: 46,
                        color: active ? r.accent : r.text,
                        lineHeight: 1.04,
                      }}
                    >
                      {m.name}
                    </div>
                    <div
                      style={{
                        fontFamily: sans,
                        fontWeight: 500,
                        fontSize: 34,
                        color: r.muted,
                        lineHeight: 1.24,
                        marginTop: 6,
                        textWrap: "balance",
                      }}
                    >
                      {m.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Anchor RepoCard with real GitHub stars */}
          <RepoCard
            repo={REPOS.motty}
            rank={4}
            delay={cardAt}
            compact
            highlight
            extraMeta="Mở trình duyệt là dùng ngay"
          />
        </div>
      )}

      {/* Drop hit flash */}
      {dropFlash > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#C8FFF6",
            opacity: dropFlash,
            pointerEvents: "none",
          }}
        />
      )}
    </RankStage>
  );
};

export const Scene4Docker: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s4;
  const r = RANKS[4];

  const archAt = snapLocal(start, 180, MAP.beats, 150, 210);
  const regAt = snapLocal(start, 245, MAP.beats, 215, 280);
  const passAt = snapLocal(start, 320, MAP.beats, 285, 360);

  const archP = prog(f, archAt, 15);
  const regP = prog(f, regAt, 15);
  const passP = prog(f, passAt, 16);

  return (
    <RankStage
      rank={4}
      sceneStart={start}
      voiceFrames={voiceFrames}
      numeralY={220}
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top header with Docker mark */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 14,
              ...riseStyle(prog(f, 0, 14), 16),
            }}
          >
            <SimpleIcon path={siDocker.path} size={50} color={r.secondary} />
            <span
              style={{
                fontFamily: mono,
                fontWeight: 700,
                fontSize: 36,
                color: r.secondary,
              }}
            >
              Linux VPS · Docker
            </span>
          </div>

          <SectionHeading
            text="Chạy ngay bằng một lệnh Docker"
            rank={4}
            delay={6}
            size={76}
          />
        </div>

        {/* Centerpiece: Exact multi-line Docker command typing character by character */}
        <div style={{ ...riseStyle(prog(f, 10, 14), 18) }}>
          <DockerTerminal
            lines={MOTTY_DOCKER_LINES}
            accent={r.accent}
            border={r.border}
            fontSize={34}
            startFrame={TYPE_DELAY}
          />
        </div>

        {/* Lower half: Architectures + Registries + Password reminder */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingBottom: 12 }}>
          {/* Multi-arch row */}
          <div style={{ display: "flex", gap: 16, ...riseStyle(archP, 18) }}>
            {["linux/amd64", "linux/arm64"].map((arch) => (
              <div
                key={arch}
                style={{
                  flex: 1,
                  backgroundColor: r.surface,
                  border: `2px solid ${r.border}`,
                  borderRadius: 18,
                  padding: "14px 20px",
                  textAlign: "center",
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 36,
                  color: r.text,
                }}
              >
                {arch}
              </div>
            ))}
          </div>

          {/* Image registries */}
          <div
            style={{
              backgroundColor: r.surface,
              border: `2px solid ${r.border}`,
              borderRadius: 18,
              padding: "16px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              ...riseStyle(regP, 18),
            }}
          >
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 35, color: r.accent }}>
              t8y2/motty-web
            </div>
            <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 34, color: r.muted }}>
              ghcr.io/t8y2/motty
            </div>
          </div>

          {/* Password change callout */}
          <div
            style={{
              borderLeft: `6px solid ${r.accent}`,
              paddingLeft: 20,
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 35,
              color: r.text,
              lineHeight: 1.25,
              ...riseStyle(passP, 16),
            }}
          >
            Đổi ngay{" "}
            <span style={{ fontFamily: mono, color: r.accent }}>
              MOTTY_PASSWORD
            </span>{" "}
            khi chạy
          </div>
        </div>
      </div>
    </RankStage>
  );
};

export const Scene5Security: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s5;
  const r = RANKS[4];

  // Cut from Shot A (Architecture vault diagram) to Shot B (Checklist & secure cookie)
  // around 5.6s (~336f), snapped to downbeat.
  const shotBAt = snapLocal(start, 350, MAP.downbeats, 300, 410);
  const inShotB = f >= shotBAt;
  const localB = f - shotBAt;

  const shotAExit = interpolate(f, [shotBAt - 10, shotBAt], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const nodes = [
    { label: "Trình duyệt HTTPS", sub: "Kết nối mã hóa đầu cuối", at: 18 },
    { label: "Reverse Proxy TLS", sub: "Đặt phía trước cổng 8090", at: 82 },
    { label: "Motty Container · :8090", sub: "Xác thực mật khẩu / token", at: 146 },
    { label: "Volume /data · AES-256-GCM", sub: "Lưu toàn bộ vault mã hóa", at: 210 },
  ];

  const rule1At = 16;
  const rule2At = snapLocal(start + shotBAt, 110, MAP.beats, 80, 150);

  return (
    <RankStage
      rank={4}
      sceneStart={start}
      voiceFrames={voiceFrames}
      numeralY={200}
    >
      {!inShotB ? (
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: shotAExit,
          }}
        >
          <SectionHeading
            text="Vault mã hóa lưu trong /data"
            rank={4}
            delay={0}
            size={74}
          />

          {/* Vertical security architecture flow */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              justifyContent: "center",
              gap: 0,
              marginTop: 12,
            }}
          >
            {nodes.map((n, i) => {
              const p = prog(f, n.at, 16);
              const lineP = prog(f, n.at + 14, 18);
              const isVault = i === nodes.length - 1;
              return (
                <div key={n.label}>
                  <div
                    style={{
                      backgroundColor: isVault ? r.surfaceRaised : r.surface,
                      border: `2px solid ${isVault ? r.accent : r.border}`,
                      borderLeft: `8px solid ${isVault ? r.accent : r.secondary}`,
                      borderRadius: 20,
                      padding: "20px 24px",
                      ...riseStyle(p, 18),
                    }}
                  >
                    <div
                      style={{
                        fontFamily: condensed,
                        fontWeight: 800,
                        fontSize: 48,
                        color: isVault ? r.accent : r.text,
                        lineHeight: 1.05,
                      }}
                    >
                      {n.label}
                    </div>
                    <div
                      style={{
                        fontFamily: sans,
                        fontWeight: 500,
                        fontSize: 34,
                        color: r.muted,
                        marginTop: 6,
                      }}
                    >
                      {n.sub}
                    </div>
                  </div>
                  {i < nodes.length - 1 && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        height: 44,
                        alignItems: "center",
                      }}
                    >
                      <svg width={28} height={44} viewBox="0 0 28 44">
                        <line
                          x1={14}
                          y1={0}
                          x2={14}
                          y2={34 * lineP}
                          stroke={r.accent}
                          strokeWidth={4}
                          strokeLinecap="round"
                        />
                        {lineP > 0.7 && (
                          <polyline
                            points="6,26 14,36 22,26"
                            fill="none"
                            stroke={r.accent}
                            strokeWidth={4}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Shot B: Two mandatory hardening steps before going public */
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <SectionHeading
            text="Bảo mật trước khi mở ra ngoài"
            rank={4}
            delay={shotBAt}
            size={80}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              flex: 1,
              justifyContent: "space-between",
              marginTop: 26,
            }}
          >
            {/* Step 1: TLS Reverse Proxy */}
            <div
              style={{
                backgroundColor: r.surface,
                border: `2px solid ${r.border}`,
                borderLeft: `8px solid ${r.secondary}`,
                borderRadius: 24,
                padding: "28px 26px",
                ...riseStyle(prog(localB, rule1At, 15), 22),
              }}
            >
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 900,
                  fontSize: 56,
                  color: r.secondary,
                  lineHeight: 1.02,
                }}
              >
                1. Reverse Proxy TLS
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 36,
                  color: r.text,
                  lineHeight: 1.32,
                  marginTop: 12,
                }}
              >
                Bọc HTTPS trước cổng 8090 để bảo vệ phiên SSH và mật khẩu đã lưu.
              </div>
            </div>

            {/* Step 2: MOTTY_SECURE_COOKIES=1 */}
            <div
              style={{
                backgroundColor: r.surfaceRaised,
                border: `2px solid ${r.accent}`,
                borderRadius: 24,
                padding: "30px 26px",
                boxShadow: "0 20px 46px rgba(0,0,0,0.45)",
                ...riseStyle(prog(localB, rule2At, 15), 22),
              }}
            >
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 900,
                  fontSize: 56,
                  color: r.accent,
                  lineHeight: 1.02,
                }}
              >
                2. Khóa cookie chỉ qua HTTPS
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 38,
                  color: r.text,
                  marginTop: 18,
                  paddingBottom: 12,
                  borderBottom: `4px solid ${r.accent}`,
                }}
              >
                MOTTY_SECURE_COOKIES=1
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 35,
                  color: r.muted,
                  marginTop: 14,
                }}
              >
                Cookie đăng nhập chỉ gửi qua kênh HTTPS.
              </div>
            </div>

            {/* Bottom persistent volume anchor */}
            <div
              style={{
                borderTop: `2px solid ${r.border}`,
                paddingTop: 18,
                paddingBottom: 8,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                ...riseStyle(prog(localB, rule2At + 24, 16), 16),
              }}
            >
              <span
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 34,
                  color: r.accent,
                  whiteSpace: "nowrap",
                }}
              >
                /data · AES-256-GCM
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 34,
                  color: r.muted,
                  whiteSpace: "nowrap",
                }}
              >
                Giữ khi nâng cấp
              </span>
            </div>
          </div>
        </div>
      )}
    </RankStage>
  );
};
