import { siApache, siDocker, siProxmox } from "simple-icons";
import { useCurrentFrame } from "remotion";
import { mono, sans } from "../../../kit";
import {
  ChapterCard,
  RankStage,
  RepoCard,
  SectionHeading,
  SimpleIcon,
} from "../components";
import {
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

export const Scene8Guacamole: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s8;
  const r = RANKS[2];

  const cardEnd = snapLocal(start, 72, MAP.beats, 58, 86);
  const inMain = f >= cardEnd;
  const local = f - cardEnd;

  const guacdAt = 2;
  const gridAt = 8;
  const missAt = snapLocal(start + cardEnd, 140, MAP.beats, 110, 175);

  const features = [
    { title: "LDAP / AD", sub: "Đồng bộ danh bạ" },
    { title: "MFA", sub: "Xác thực đa yếu tố" },
    { title: "SSO", sub: "Đăng nhập một lần" },
    { title: "Ghi phiên", sub: "Lưu lịch sử phiên" },
  ];

  return (
    <RankStage
      rank={2}
      sceneStart={start}
      voiceFrames={voiceFrames}
      footage={{
        file: "footage/server-room-data-center-pixabay-380334.mp4",
        loopFrames: 450,
        objectPosition: "50% 50%",
        darken: 0.74,
      }}
      numeralY={190}
      hideWatermark={!inMain}
    >
      <ChapterCard
        rank={2}
        title="So kè Guacamole & Nexterm"
        subtitle="Hai cái tên lớn ở mảng quản trị đa người dùng"
        endFrame={cardEnd}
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
          {/* Top: Headline + Apache Guacamole RepoCard */}
          <div>
            <SectionHeading
              text="Guacamole hợp doanh nghiệp"
              rank={2}
              delay={cardEnd}
              size={76}
            />
            <div style={{ marginTop: 22 }}>
              <RepoCard
                repo={REPOS.guacamole}
                rank={2}
                delay={cardEnd + 10}
                highlight
                compact
              />
            </div>
          </div>

          {/* Technical daemon bar: guacd :4822 */}
          <div
            style={{
              backgroundColor: r.surfaceRaised,
              border: `2px solid ${r.border}`,
              borderLeft: `8px solid ${r.accent}`,
              borderRadius: 22,
              padding: "22px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              ...riseStyle(prog(local, guacdAt, 15), 20),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <SimpleIcon path={siApache.path} size={46} color={r.accent} />
              <div>
                <div
                  style={{
                    fontFamily: mono,
                    fontWeight: 700,
                    fontSize: 40,
                    color: r.text,
                    lineHeight: 1.05,
                  }}
                >
                  guacd · viết bằng C
                </div>
                <div
                  style={{
                    fontFamily: sans,
                    fontSize: 34,
                    color: r.muted,
                    marginTop: 4,
                  }}
                >
                  Cụm proxy nhiều thành phần
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 64,
                color: r.accent,
                fontVariantNumeric: "tabular-nums",
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              :4822
            </div>
          </div>

          {/* 2x2 enterprise feature grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {features.map((feat, i) => {
              const p = prog(local, gridAt + i * 5, 12);
              return (
                <div
                  key={feat.title}
                  style={{
                    backgroundColor: r.surface,
                    border: `2px solid ${r.border}`,
                    borderRadius: 20,
                    padding: "20px 20px",
                    ...riseStyle(p, 18),
                  }}
                >
                  <div
                    style={{
                      fontFamily: condensed,
                      fontWeight: 800,
                      fontSize: 48,
                      color: r.secondary,
                      lineHeight: 1.02,
                    }}
                  >
                    {feat.title}
                  </div>
                  <div
                    style={{
                      fontFamily: sans,
                      fontSize: 34,
                      color: r.text,
                      marginTop: 6,
                      lineHeight: 1.2,
                    }}
                  >
                    {feat.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom caveat: heavier + no AI/MCP */}
          <div
            style={{
              backgroundColor: "rgba(65, 16, 30, 0.90)",
              border: `2px solid ${r.accent}`,
              borderRadius: 22,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              ...riseStyle(prog(local, missAt, 16), 20),
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 900,
                  fontSize: 50,
                  color: "#FF8DA6",
                  lineHeight: 1.04,
                }}
              >
                Cồng kềnh hơn cho cá nhân
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 36,
                  color: r.text,
                  marginTop: 6,
                }}
              >
                Chưa tích hợp AI hay MCP
              </div>
            </div>
            <svg width={44} height={44} viewBox="0 0 44 44" style={{ flexShrink: 0 }}>
              <line x1={10} y1={10} x2={34} y2={34} stroke={r.accent} strokeWidth={6} strokeLinecap="round" />
              <line x1={34} y1={10} x2={10} y2={34} stroke={r.accent} strokeWidth={6} strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}
    </RankStage>
  );
};

export const Scene9Nexterm: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s9;
  const r = RANKS[2];

  const portAt = snapLocal(start, 36, MAP.beats, 20, 56);
  const infraAt = snapLocal(start, 145, MAP.downbeats, 115, 180);
  const authAt = snapLocal(start, 275, MAP.downbeats, 235, 315);
  const betaAt = snapLocal(start, 440, MAP.downbeats, 395, 485);

  return (
    <RankStage
      rank={2}
      sceneStart={start}
      voiceFrames={voiceFrames}
      footage={{
        file: "footage/sysadmin-checking-server-monitor-pixabay-171.mp4",
        objectPosition: "50% 50%",
        darken: 0.78,
      }}
      numeralY={205}
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top: Nexterm RepoCard + Headline */}
        <div>
          <RepoCard repo={REPOS.nexterm} rank={2} delay={0} highlight compact />
          <div style={{ marginTop: 22 }}>
            <SectionHeading
              text="Nexterm mạnh quản trị team"
              rank={2}
              delay={12}
              size={76}
            />
          </div>
        </div>

        {/* Port :6989 + Infra management banner */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            borderBottom: `2px solid ${r.border}`,
            paddingBottom: 18,
            ...slamStyle(prog(f, portAt, 15), 1.12),
            transformOrigin: "left center",
          }}
        >
          <span
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 118,
              color: r.accent,
              lineHeight: 0.9,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            :6989
          </span>
          <span
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 38,
              color: r.text,
              textAlign: "right",
            }}
          >
            Phân quyền tổ chức
          </span>
        </div>

        {/* Infrastructure + Security capability stack */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              backgroundColor: r.surface,
              border: `2px solid ${r.border}`,
              borderRadius: 22,
              padding: "24px 24px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              ...riseStyle(prog(f, infraAt, 16), 20),
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 14, flexShrink: 0 }}>
              <SimpleIcon path={siDocker.path} size={42} color="#38BDF8" />
              <SimpleIcon path={siProxmox.path} size={42} color="#FF8A3D" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: 52,
                  color: r.text,
                  lineHeight: 1.04,
                }}
              >
                Docker & Proxmox
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 36,
                  color: r.muted,
                  marginTop: 6,
                }}
              >
                Quản lý LXC và máy ảo QEMU
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: r.surface,
              border: `2px solid ${r.border}`,
              borderLeft: `8px solid ${r.secondary}`,
              borderRadius: 22,
              padding: "22px 24px",
              ...riseStyle(prog(f, authAt, 16), 20),
            }}
          >
            <div
              style={{
                fontFamily: condensed,
                fontWeight: 800,
                fontSize: 50,
                color: r.secondary,
                lineHeight: 1.04,
              }}
            >
              2FA · OIDC SSO · AI · MCP
            </div>
            <div
              style={{
                fontFamily: sans,
                fontSize: 36,
                color: r.text,
                marginTop: 6,
              }}
            >
              Đủ lớp bảo mật cho nhóm vận hành
            </div>
          </div>
        </div>

        {/* Beta & host network caveat */}
        <div
          style={{
            backgroundColor: "rgba(62, 34, 14, 0.90)",
            border: "2px solid #FFB85C",
            borderRadius: 22,
            padding: "22px 26px",
            ...riseStyle(prog(f, betaAt, 16), 20),
          }}
        >
          <div
            style={{
              fontFamily: condensed,
              fontWeight: 900,
              fontSize: 50,
              color: "#FFB85C",
              lineHeight: 1.05,
            }}
          >
            Lưu ý: Vẫn đang bản Beta
          </div>
          <div
            style={{
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 35,
              color: r.text,
              marginTop: 8,
            }}
          >
            Khuyên dùng --network host
          </div>
        </div>
      </div>
    </RankStage>
  );
};
