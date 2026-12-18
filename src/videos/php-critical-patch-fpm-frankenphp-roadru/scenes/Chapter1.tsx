import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { BRAND_SPACE, easeOut, mono, sans, snap, videoAsset } from "../../../kit";
import {
  DateStamp,
  docEnter,
  DocFootage,
  HairlineRule,
  LowerThird,
  reveal,
  SafeFrame,
} from "../components";
import { C, MAP, serif, SLUG, START } from "../palette";

const BRANCHES = ["8.2.37", "8.3.38", "8.4.29", "8.5.14", "8.6.1"];

// Scene 1: Opening hook (5.34s). Carries <Brand /> (rendered in Video.tsx),
// so every shot keeps content BRAND_SPACE + 18 below SAFE.top.
export const Scene1: React.FC<{ len: number }> = ({ len }) => {
  // Snap internal cut to the beat around 2.58s (global frame 155).
  const cutAt = snap(MAP.beats, START.s1 + 152) - START.s1;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s1-footage">
        <Scene1Footage len={cutAt} />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s1-five-branches">
        <Scene1Branches len={len - cutAt} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene1Footage: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const pLogo = reveal(frame, 4, 16);
  const pHead = reveal(frame, 10, 18);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/developer-at-desk-night-pixabay-3145.mp4"
        len={len}
        globalStart={START.s1}
        clipDurationSec={43}
        trimBeforeSec={4}
        objectPosition="52% 45%"
        dim={0.56}
        scrimOpacity={0.72}
        pushEnd={1.06}
      />
      <SafeFrame topOffset={BRAND_SPACE + 18}>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <DateStamp text="17/12/2026 · php.net" accent={C.crimson} delay={2} />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              marginTop: 8,
              ...docEnter(pLogo, 16),
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 20,
                backgroundColor: "rgba(18, 22, 34, 0.92)",
                border: "1px solid rgba(255,255,255,0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 10,
                boxSizing: "border-box",
              }}
            >
              <Img
                src={videoAsset(SLUG, "repos/php.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.phpBright,
                }}
              >
                php/php-src
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  fontWeight: 500,
                  color: C.inkMuted,
                }}
              >
                Bản vá bảo mật khẩn cấp
              </span>
            </div>
          </div>

          <div
            style={{
              fontFamily: serif,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.08,
              color: C.ink,
              textWrap: "balance",
              marginTop: 12,
              ...docEnter(pHead, 22),
            }}
          >
            5 nhánh PHP vừa có vá{" "}
            <span style={{ color: C.crimson }}>CRITICAL</span>
          </div>
        </div>

        <LowerThird
          title="Anh em đã cập nhật server chưa?"
          subtitle="Phát hành ngày 17/12/2026"
          accent={C.crimson}
          delay={22}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const Scene1Branches: React.FC<{ len: number }> = () => {
  const frame = useCurrentFrame();
  const pNum = reveal(frame, 0, 16);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame topOffset={BRAND_SPACE + 12}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 30,
              opacity: pNum,
              transform: `scale(${0.93 + pNum * 0.07})`,
              transformOrigin: "left bottom",
            }}
          >
            <span
              style={{
                fontFamily: serif,
                fontSize: 248,
                fontWeight: 700,
                lineHeight: 0.88,
                color: C.crimson,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              5
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span
                style={{
                  fontFamily: serif,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: C.ink,
                }}
              >
                nhánh PHP
              </span>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 36,
                  fontWeight: 500,
                  color: C.inkMuted,
                }}
              >
                đồng loạt phát hành vá
              </span>
            </div>
          </div>

          <HairlineRule delay={8} color={C.crimson} thickness={2} style={{ marginTop: 18 }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "28px 28px",
              marginTop: 30,
            }}
          >
            {BRANCHES.map((ver, i) => {
              const p = reveal(frame, 10 + i * 7, 14);
              const isLatest = i === 4;
              return (
                <div
                  key={ver}
                  style={{
                    gridColumn: isLatest ? "1 / -1" : undefined,
                    borderLeft: `5px solid ${isLatest ? C.crimson : C.phpBright}`,
                    backgroundColor: isLatest
                      ? "rgba(217, 72, 72, 0.1)"
                      : "rgba(255, 255, 255, 0.03)",
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    ...docEnter(p, 16),
                  }}
                >
                  <div
                    style={{
                      fontFamily: mono,
                      fontSize: 54,
                      fontWeight: 700,
                      color: C.ink,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {ver}
                  </div>
                  {isLatest && (
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: 34,
                        fontWeight: 700,
                        color: C.crimson,
                      }}
                    >
                      Nhánh mới nhất
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <DateStamp text="17/12/2026 · Mức độ CRITICAL" accent={C.crimson} delay={28} />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Scene 2: Non-default config + PHP <= 8.1 EOL warning (8.21s).
export const Scene2: React.FC<{ len: number }> = ({ len }) => {
  // Voice reaches "PHP 8.1 trở xuống" around 3.5s -> snap to beat (local ~209).
  const cutAt = snap(MAP.beats, START.s2 + 210) - START.s2;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s2-config">
        <Scene2Config len={cutAt} />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s2-eol">
        <Scene2Eol />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene2Config: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const pQuote = reveal(frame, 6, 18);
  const pMeta = reveal(frame, 20, 16);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/software-code-screen-programming-pixabay-348042.mp4"
        len={len}
        globalStart={START.s2}
        clipDurationSec={10}
        objectPosition="50% 35%"
        dim={0.54}
        scrimOpacity={0.74}
        pushEnd={1.06}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          <DateStamp text="17/12/2026 · Thông báo php.net" accent={C.phpBright} delay={0} />

          <div
            style={{
              backgroundColor: C.panel,
              borderLeft: `6px solid ${C.crimson}`,
              borderTop: `1px solid ${C.panelBorder}`,
              borderRight: `1px solid ${C.panelBorder}`,
              borderBottom: `1px solid ${C.panelBorder}`,
              padding: "36px 34px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              marginTop: 18,
              ...docEnter(pQuote, 20),
            }}
          >
            <div
              style={{
                fontFamily: serif,
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.15,
                color: C.ink,
                textWrap: "balance",
              }}
            >
              Lỗi <span style={{ color: C.crimson }}>CRITICAL</span> nằm ở cấu hình đặc biệt
            </div>
            <div
              style={{
                fontFamily: sans,
                fontSize: 36,
                fontWeight: 500,
                lineHeight: 1.38,
                color: C.inkMuted,
                textWrap: "pretty",
              }}
            >
              Ảnh hưởng tới các máy chủ dùng cấu hình không mặc định.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              ...docEnter(pMeta, 14),
            }}
          >
            <Img
              src={videoAsset(SLUG, "repos/php.png")}
              style={{ width: 64, height: 64, objectFit: "contain" }}
            />
            <span
              style={{
                fontFamily: mono,
                fontSize: 34,
                fontWeight: 500,
                color: C.inkMuted,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              php/php-src · 41,931 ★
            </span>
          </div>
        </div>

        <LowerThird
          title="Chu kỳ vá bảo mật 4 tuần"
          subtitle="Áp dụng cho 5 nhánh còn được hỗ trợ"
          accent={C.phpBright}
          delay={26}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const Scene2Eol: React.FC = () => {
  const frame = useCurrentFrame();
  const pHero = reveal(frame, 0, 16);
  const pActive = reveal(frame, 18, 16);
  const pEol = reveal(frame, 32, 16);
  const barFill = interpolate(frame, [20, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 204,
              fontWeight: 700,
              lineHeight: 0.92,
              color: C.crimson,
              fontVariantNumeric: "tabular-nums",
              opacity: pHero,
              transform: `scale(${0.93 + pHero * 0.07})`,
              transformOrigin: "left bottom",
            }}
          >
            ≤ 8.1
          </div>

          <div
            style={{
              fontFamily: serif,
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.15,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(reveal(frame, 8, 16), 16),
            }}
          >
            PHP 8.1 trở xuống đã ngừng hỗ trợ
          </div>

          <HairlineRule delay={14} color={C.rule} style={{ marginTop: 12 }} />

          {/* Clean editorial support comparison bars filling the frame */}
          <div style={{ display: "flex", flexDirection: "column", gap: 38, marginTop: 26 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, ...docEnter(pActive, 14) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.phpBright }}>
                  PHP 8.2 – 8.6
                </span>
                <span style={{ fontFamily: sans, fontSize: 36, fontWeight: 700, color: C.rrTeal }}>
                  Có bản vá
                </span>
              </div>
              <div style={{ width: "100%", height: 22, backgroundColor: "rgba(255,255,255,0.1)" }}>
                <div
                  style={{
                    width: `${barFill * 100}%`,
                    height: "100%",
                    backgroundColor: C.phpBright,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 500,
                  color: C.inkMuted,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                8.2.37 – 8.6.1 (5 nhánh hỗ trợ)
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, ...docEnter(pEol, 14) }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.crimson }}>
                  PHP ≤ 8.1
                </span>
                <span style={{ fontFamily: sans, fontSize: 36, fontWeight: 700, color: C.crimson }}>
                  Ngừng vá
                </span>
              </div>
              <div style={{ width: "100%", height: 22, backgroundColor: "rgba(217,72,72,0.18)" }}>
                <div
                  style={{
                    width: `${barFill * 34}%`,
                    height: "100%",
                    backgroundColor: C.crimson,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: sans,
                  fontSize: 34,
                  fontWeight: 500,
                  color: C.inkMuted,
                }}
              >
                Không còn bản vá bảo mật từ php.net
              </span>
            </div>
          </div>
        </div>

        <LowerThird
          title="Hết bản vá từ php.net"
          subtitle="Nâng nhánh PHP hoặc dùng bản vá LTS"
          accent={C.crimson}
          delay={38}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};
