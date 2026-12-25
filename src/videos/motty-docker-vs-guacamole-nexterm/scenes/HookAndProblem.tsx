import { siDocker, siGo } from "simple-icons";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND_SPACE, mono, sans } from "../../../kit";
import {
  RankStage,
  RepoCard,
  SectionHeading,
  SimpleIcon,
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

export const Scene1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s1;
  const r = RANKS[5];

  const portP = prog(f, 0, 14);
  const mottyAt = 16;
  const vsAt = 28;
  const guacAt = 34;
  const footAt = 46;

  const vsP = prog(f, vsAt, 14);
  const footP = prog(f, footAt, 16);

  return (
    <RankStage
      rank={5}
      sceneStart={start}
      voiceFrames={voiceFrames}
      footage={{
        file: "footage/developer-at-desk-night-pixabay-3145.mp4",
        objectPosition: "52% 45%",
        darken: 0.74,
      }}
      numeralSlam
      numeralY={250}
      topOffset={BRAND_SPACE}
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top hero: giant port :8090 + headline */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 22,
              ...slamStyle(portP, 1.18),
              transformOrigin: "left center",
            }}
          >
            <span
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 148,
                lineHeight: 0.88,
                color: r.accent,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "-0.02em",
              }}
            >
              :8090
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <SimpleIcon path={siDocker.path} size={46} color={r.accent} />
              <span
                style={{
                  fontFamily: condensed,
                  fontWeight: 700,
                  fontSize: 48,
                  color: r.text,
                  lineHeight: 1,
                }}
              >
                1 container
              </span>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <SectionHeading
              text="Một container cổng 8090 thay cả cụm?"
              rank={5}
              delay={10}
              size={76}
            />
          </div>
        </div>

        {/* Middle showdown: Motty vs Apache Guacamole */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <RepoCard
            repo={REPOS.motty}
            rank={5}
            delay={mottyAt}
            highlight
            compact
            extraMeta="Go · 1 container Docker"
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: vsP,
              transform: `scale(${0.92 + vsP * 0.08})`,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 2,
                backgroundColor: "rgba(255,255,255,0.20)",
              }}
            />
            <span
              style={{
                fontFamily: condensed,
                fontWeight: 900,
                fontSize: 46,
                letterSpacing: "0.06em",
                color: r.accent,
              }}
            >
              VS
            </span>
            <div
              style={{
                flex: 1,
                height: 2,
                backgroundColor: "rgba(255,255,255,0.20)",
              }}
            />
          </div>

          <RepoCard
            repo={REPOS.guacamole}
            rank={5}
            delay={guacAt}
            compact
            extraMeta="C · Cụm guacd cổng 4822"
          />
        </div>

        {/* Bottom capability line */}
        <div
          style={{
            borderTop: `2px solid ${r.border}`,
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            ...riseStyle(footP, 18),
          }}
        >
          <span
            style={{
              fontFamily: mono,
              fontWeight: 700,
              fontSize: 36,
              color: r.text,
            }}
          >
            SSH · SFTP · VNC/RDP · AI
          </span>
        </div>
      </div>
    </RankStage>
  );
};

export const Scene2Problem: React.FC = () => {
  const f = useCurrentFrame();
  const { start, voiceFrames } = SCENE_TIMING.s2;
  const r = RANKS[5];

  // Cut from Shot A (Motty Go intro) to Shot B (App sprawl) on a beat right
  // where voice transitions to "Thường thì anh em phải mở..." (~4.3s = 258f).
  const shotBAt = snapLocal(start, 260, MAP.beats, 235, 290);
  const inShotB = f >= shotBAt;
  const localB = f - shotBAt;

  // Quick-shot B window slams synced to beats as voice names each app
  const w1At = 8;
  const w2At = snapLocal(start + shotBAt, 52, MAP.beats, 36, 72);
  const w3At = snapLocal(start + shotBAt, 98, MAP.beats, 78, 120);

  const shotAExit = interpolate(f, [shotBAt - 10, shotBAt], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const truths = [
    "Miễn phí hoàn toàn",
    "Không cần tài khoản",
    "Không gắn telemetry",
  ];

  const windows = [
    {
      title: "1. Terminal SSH riêng",
      detail: "Gõ lệnh trên từng cửa sổ VPS",
      at: w1At,
      rot: -1.6,
    },
    {
      title: "2. App SFTP riêng",
      detail: "Mở thêm phần mềm kéo thả file",
      at: w2At,
      rot: 1.4,
    },
    {
      title: "3. Tab VNC / RDP riêng",
      detail: "Cài thêm client xem màn hình",
      at: w3At,
      rot: -1.1,
    },
  ];

  return (
    <RankStage
      rank={5}
      sceneStart={start}
      voiceFrames={voiceFrames}
      numeralY={210}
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
          {/* Shot A: Motty Go + Apache-2.0 identity */}
          <div>
            <SectionHeading
              text="Được luôn với Motty"
              rank={5}
              delay={0}
              size={84}
            />
            <div style={{ marginTop: 28 }}>
              <RepoCard repo={REPOS.motty} rank={5} delay={12} highlight />
            </div>
          </div>

          {/* 2-column architectural language & license panel */}
          <div
            style={{
              display: "flex",
              gap: 20,
              ...riseStyle(prog(f, 44, 16), 24),
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: r.surface,
                border: `2px solid ${r.border}`,
                borderRadius: 24,
                padding: "26px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <SimpleIcon path={siGo.path} size={56} color={r.accent} />
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: 52,
                  color: r.text,
                  lineHeight: 1.05,
                }}
              >
                Viết bằng Go
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  color: r.muted,
                  lineHeight: 1.25,
                }}
              >
                Gọn nhẹ, không webview
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: r.surface,
                border: `2px solid ${r.border}`,
                borderRadius: 24,
                padding: "26px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 40,
                  color: r.accent,
                }}
              >
                Apache-2.0
              </div>
              <div
                style={{
                  fontFamily: condensed,
                  fontWeight: 800,
                  fontSize: 50,
                  color: r.text,
                  lineHeight: 1.05,
                }}
              >
                Mã nguồn mở
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  color: r.muted,
                  lineHeight: 1.25,
                }}
              >
                Tự host trên VPS
              </div>
            </div>
          </div>

          {/* Bottom 3 clean truths */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              borderLeft: `6px solid ${r.accent}`,
              paddingLeft: 24,
              paddingBottom: 16,
            }}
          >
            {truths.map((t, i) => {
              const p = prog(f, 88 + i * 24, 15);
              return (
                <div
                  key={t}
                  style={{
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 40,
                    color: r.text,
                    lineHeight: 1.2,
                    ...riseStyle(p, 16),
                  }}
                >
                  {t}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Shot B: Fragmented multi-app pain point */
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <SectionHeading
            text="Thường phải mở nhiều app rời rạc"
            rank={5}
            delay={shotBAt}
            size={78}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 30,
              flex: 1,
              justifyContent: "space-evenly",
              marginTop: 18,
            }}
          >
            {windows.map((w) => {
              const p = prog(localB, w.at, 15);
              const shiftX = (1 - p) * (w.rot > 0 ? 70 : -70);
              return (
                <div
                  key={w.title}
                  style={{
                    backgroundColor: r.surfaceRaised,
                    border: `2px solid ${r.border}`,
                    borderLeft: `8px solid ${r.accent}`,
                    borderRadius: 22,
                    padding: "34px 28px",
                    opacity: p,
                    transform: `translateX(${shiftX}px) rotate(${w.rot}deg)`,
                    boxShadow: "0 18px 40px rgba(0,0,0,0.42)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: condensed,
                        fontWeight: 800,
                        fontSize: 52,
                        color: r.text,
                        lineHeight: 1.05,
                      }}
                    >
                      {w.title}
                    </span>
                    <div style={{ display: "flex", gap: 8 }}>
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: "rgba(255,255,255,0.28)",
                        }}
                      />
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: "rgba(255,255,255,0.28)",
                        }}
                      />
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: sans,
                      fontWeight: 500,
                      fontSize: 36,
                      color: r.muted,
                    }}
                  >
                    {w.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </RankStage>
  );
};
