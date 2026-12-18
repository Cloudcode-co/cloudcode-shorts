import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { siCaddy, siGithub, siGo, siNginx } from "simple-icons";
import {
  CONTENT_W,
  easeOut,
  mono,
  sans,
  Sfx,
  snap,
  Terminal,
  TYPE_DELAY,
  typingFrames,
  videoAsset,
} from "../../../kit";
import {
  ChapterCard,
  DateStamp,
  docEnter,
  DocFootage,
  HairlineRule,
  LowerThird,
  reveal,
  SafeFrame,
  SimpleIconMark,
} from "../components";
import { C, MAP, serif, SLUG, START } from "../palette";
import script from "../script.json";

const S6_CMDS = script.scenes[5].commands;

// Scene 5: Chapter III title card + Turning-point 2->1 merge + Key Number "1" (9.42s).
export const Scene5: React.FC<{ len: number }> = ({ len }) => {
  const cardLen = snap(MAP.beats, START.s5 + 76) - START.s5;
  const cut2 = snap(MAP.downbeats, START.s5 + 286) - START.s5;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cardLen} name="s5-chapter-card">
        <ChapterCard
          chapter="Chương III"
          title="FrankenPHP & RoadRunner"
          subtitle="Thế hệ app server mới viết bằng Go"
          accent={C.caddy}
          stamp="v1.14.2 & v3.5.0 · 12/2026"
        />
      </Sequence>
      <Sequence from={cardLen} durationInFrames={cut2 - cardLen} name="s5-merge">
        <Scene5Merge len={cut2 - cardLen} startOffset={cardLen} />
      </Sequence>
      <Sequence from={cut2} durationInFrames={len - cut2} name="s5-one-binary">
        <Scene5OneBinary />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene5Merge: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  // First 64 frames show 2 separate blocks; frames 64..114 collapse them into 1 unified FrankenPHP binary.
  const mergeP = interpolate(frame, [54, 104], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const oldOpacity = interpolate(frame, [66, 94], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const newOpacity = interpolate(frame, [80, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/server-room-cables-lights-dark-pixabay-14900.mp4"
        len={len}
        globalStart={START.s5 + startOffset}
        clipDurationSec={24}
        trimBeforeSec={1}
        dim={0.3}
        scrimOpacity={0.84}
        pushEnd={1.06}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.14,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(reveal(frame, 0, 16), 16),
            }}
          >
            Gộp web server và PHP vào một binary
          </div>

          {/* Animated collapse area */}
          <div
            style={{
              position: "relative",
              height: 580,
              width: "100%",
              marginTop: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Old two services sliding inward and dissolving */}
            {oldOpacity > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 36 * (1 - mergeP),
                  opacity: oldOpacity,
                }}
              >
                <div
                  style={{
                    backgroundColor: C.panel,
                    borderLeft: "6px solid #009639",
                    borderTop: `1px solid ${C.panelBorder}`,
                    borderRight: `1px solid ${C.panelBorder}`,
                    borderBottom: `1px solid ${C.panelBorder}`,
                    padding: "28px 30px",
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    transform: `translateY(${mergeP * 54}px)`,
                  }}
                >
                  <SimpleIconMark
                    path={siNginx.path}
                    color={`#${siNginx.hex}`}
                    size={40}
                    boxSize={70}
                    bg="rgba(0, 150, 57, 0.14)"
                  />
                  <span style={{ fontFamily: serif, fontSize: 46, fontWeight: 700, color: C.ink }}>
                    Nginx
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: C.panel,
                    borderLeft: `6px solid ${C.phpBright}`,
                    borderTop: `1px solid ${C.panelBorder}`,
                    borderRight: `1px solid ${C.panelBorder}`,
                    borderBottom: `1px solid ${C.panelBorder}`,
                    padding: "28px 30px",
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    transform: `translateY(${-mergeP * 54}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 16,
                      backgroundColor: "rgba(119,123,180,0.16)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 8,
                      boxSizing: "border-box",
                    }}
                  >
                    <Img
                      src={videoAsset(SLUG, "repos/php.png")}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </div>
                  <span style={{ fontFamily: serif, fontSize: 46, fontWeight: 700, color: C.ink }}>
                    PHP-FPM
                  </span>
                </div>
              </div>
            )}

            {/* Unified FrankenPHP binary emerging cleanly */}
            {newOpacity > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  backgroundColor: "rgba(11, 18, 28, 0.96)",
                  borderLeft: `6px solid ${C.caddy}`,
                  borderTop: `2px solid rgba(56, 189, 248, 0.4)`,
                  borderRight: `1px solid ${C.panelBorder}`,
                  borderBottom: `1px solid ${C.panelBorder}`,
                  padding: "46px 36px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 26,
                  opacity: newOpacity,
                  transform: `scale(${0.94 + newOpacity * 0.06})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <SimpleIconMark
                    path={siCaddy.path}
                    color={C.caddy}
                    size={42}
                    boxSize={74}
                    bg="rgba(56, 189, 248, 0.14)"
                  />
                  <SimpleIconMark
                    path={siGo.path}
                    color={`#${siGo.hex}`}
                    size={46}
                    boxSize={74}
                    bg="rgba(0, 173, 216, 0.14)"
                  />
                  <div
                    style={{
                      width: 74,
                      height: 74,
                      borderRadius: 16,
                      backgroundColor: "rgba(119,123,180,0.18)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 8,
                      boxSizing: "border-box",
                    }}
                  >
                    <Img
                      src={videoAsset(SLUG, "repos/php.png")}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </div>
                </div>

                <div style={{ fontFamily: serif, fontSize: 64, fontWeight: 700, color: C.ink }}>
                  FrankenPHP
                </div>
                <div
                  style={{
                    fontFamily: sans,
                    fontSize: 36,
                    fontWeight: 500,
                    color: C.inkMuted,
                    lineHeight: 1.32,
                  }}
                >
                  Liên kết tĩnh, kèm sẵn PHP 8.5 và Caddy
                </div>
                <div
                  style={{
                    fontFamily: mono,
                    fontSize: 34,
                    fontWeight: 700,
                    color: C.caddy,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  php/frankenphp · 11,602 ★
                </div>
              </div>
            )}
          </div>
        </div>

        <LowerThird
          title="Bỏ luôn Nginx và PHP-FPM"
          subtitle="Viết bằng Go trên nền Caddy"
          accent={C.caddy}
          delay={84}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const Scene5OneBinary: React.FC = () => {
  const frame = useCurrentFrame();
  const pNum = reveal(frame, 0, 16);
  const specs = [
    { label: "Kiến trúc", value: "Viết bằng Go trên nền Caddy", delay: 14 },
    { label: "Đóng gói", value: "Liên kết tĩnh, kèm sẵn PHP 8.5", delay: 30 },
    { label: "Bản mới", value: "v1.14.2 · phát hành 17/12/2026", delay: 46 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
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
                lineHeight: 0.86,
                color: C.caddy,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              1
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ fontFamily: serif, fontSize: 54, fontWeight: 700, color: C.ink }}>
                binary duy nhất
              </span>
              <span style={{ fontFamily: sans, fontSize: 36, fontWeight: 500, color: C.inkMuted }}>
                thay Nginx + PHP-FPM
              </span>
            </div>
          </div>

          <HairlineRule delay={8} color={C.caddy} thickness={2} style={{ marginTop: 12 }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 36, marginTop: 28 }}>
            {specs.map((s) => {
              const p = reveal(frame, s.delay, 16);
              return (
                <div
                  key={s.label}
                  style={{
                    borderLeft: `5px solid ${C.caddy}`,
                    backgroundColor: "rgba(56, 189, 248, 0.05)",
                    padding: "20px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    ...docEnter(p, 14),
                  }}
                >
                  <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 500, color: C.caddy }}>
                    {s.label}
                  </span>
                  <span
                    style={{
                      fontFamily: sans,
                      fontSize: 40,
                      fontWeight: 700,
                      lineHeight: 1.25,
                      color: C.ink,
                    }}
                  >
                    {s.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <LowerThird
          title="Chạy trên mọi distro Linux"
          subtitle="MIT · Không cần cài thêm thư viện hệ thống"
          accent={C.caddy}
          delay={54}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Scene 6: Daily 00:00 UTC rebuilds over ticking watch footage + FrankenPHP Terminal (9.81s).
export const Scene6: React.FC<{ len: number }> = ({ len }) => {
  const cutAt = snap(MAP.downbeats, START.s6 + 170) - START.s6;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s6-midnight-utc">
        <Scene6Watch len={cutAt} />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s6-commands">
        <Scene6Terminal len={len - cutAt} startOffset={cutAt} />
        <Sfx
          id="typing"
          at={TYPE_DELAY}
          frames={typingFrames(S6_CMDS)}
          volume={0.22}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene6Watch: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const pTime = reveal(frame, 4, 18);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/clock-hands-ticking-close-up-dark-pixabay-146436.mp4"
        len={len}
        globalStart={START.s6}
        clipDurationSec={15}
        dim={0.58}
        scrimOpacity={0.72}
        pushEnd={1.08}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <DateStamp text="Mỗi ngày · Linux & macOS" accent={C.caddy} delay={0} />

          <div
            style={{
              marginTop: 72,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity: pTime,
              transform: `scale(${0.93 + pTime * 0.07})`,
              transformOrigin: "left center",
            }}
          >
            <div
              style={{
                fontFamily: serif,
                fontSize: 186,
                fontWeight: 700,
                lineHeight: 0.92,
                color: C.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              00:00
            </div>
            <div
              style={{
                fontFamily: mono,
                fontSize: 54,
                fontWeight: 700,
                color: C.caddy,
                letterSpacing: "0.06em",
              }}
            >
              UTC
            </div>
          </div>

          <HairlineRule delay={18} color={C.caddy} width={220} thickness={3} />
        </div>

        <LowerThird
          title="Build lại mỗi ngày lúc 0h UTC"
          subtitle="Tự động cập nhật bản vá PHP mới"
          accent={C.caddy}
          delay={22}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const Scene6Terminal: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  const pHead = reveal(frame, 0, 14);
  const pTerm = reveal(frame, 8, 16);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/clock-hands-ticking-close-up-dark-pixabay-146436.mp4"
        len={len}
        globalStart={START.s6 + startOffset}
        clipDurationSec={15}
        trimBeforeSec={4}
        dim={0.26}
        scrimOpacity={0.86}
        pushEnd={1.05}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              ...docEnter(pHead, 14),
            }}
          >
            <SimpleIconMark
              path={siGithub.path}
              color={C.ink}
              size={42}
              boxSize={74}
              bg="rgba(242, 243, 247, 0.1)"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: serif, fontSize: 48, fontWeight: 700, color: C.ink }}>
                Cài đặt & xác thực CI
              </span>
              <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 500, color: C.caddy }}>
                GitHub artifact attestation
              </span>
            </div>
          </div>

          <div
            style={{
              border: `1px solid ${C.panelBorder}`,
              borderRadius: 28,
              overflow: "hidden",
              ...docEnter(pTerm, 18),
            }}
          >
            <Terminal
              cmds={S6_CMDS}
              width={CONTENT_W}
              fontSize={34}
              minHeight={400}
              bg="#0B0F17"
              fg={C.ink}
              accent={C.caddy}
            />
          </div>
        </div>

        <LowerThird
          title="Kiểm tra chữ ký CI qua gh attestation"
          subtitle="Xác minh binary được build từ php/frankenphp"
          accent={C.caddy}
          delay={26}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Scene 7: FrankenPHP caveats — 2 threads/CPU + wall-time max_execution_time (9.73s).
export const Scene7: React.FC<{ len: number }> = ({ len }) => {
  // Voice reaches "tính max_execution_time theo thời gian thực" around 3.6s -> beat local ~216.
  const cutAt = snap(MAP.beats, START.s7 + 216) - START.s7;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s7-threads">
        <Scene7Threads />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s7-wall-time">
        <Scene7WallTime len={len - cutAt} startOffset={cutAt} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene7Threads: React.FC = () => {
  const frame = useCurrentFrame();
  const pNum = reveal(frame, 0, 16);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 28,
              opacity: pNum,
              transform: `scale(${0.93 + pNum * 0.07})`,
              transformOrigin: "left bottom",
            }}
          >
            <span
              style={{
                fontFamily: serif,
                fontSize: 232,
                fontWeight: 700,
                lineHeight: 0.88,
                color: C.amber,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              2×
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ fontFamily: serif, fontSize: 52, fontWeight: 700, color: C.ink }}>
                luồng mỗi CPU
              </span>
              <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 500, color: C.amber }}>
                num_threads
              </span>
            </div>
          </div>

          <HairlineRule delay={10} color={C.amber} thickness={2} style={{ marginTop: 10 }} />

          {/* Visual illustration: 2 CPU cores x 2 threads + max_threads auto */}
          <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 18 }}>
            {[1, 2].map((cpu, idx) => {
              const p = reveal(frame, 16 + idx * 14, 16);
              return (
                <div
                  key={cpu}
                  style={{
                    backgroundColor: C.surface,
                    border: `1px solid ${C.panelBorder}`,
                    padding: "28px 26px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    ...docEnter(p, 16),
                  }}
                >
                  <span style={{ fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.ink }}>
                    CPU Core {cpu}
                  </span>
                  <div style={{ display: "flex", gap: 18 }}>
                    {[1, 2].map((th) => (
                      <div
                        key={th}
                        style={{
                          flex: 1,
                          borderLeft: `4px solid ${C.amber}`,
                          backgroundColor: "rgba(229, 154, 60, 0.14)",
                          padding: "18px 18px",
                          fontFamily: mono,
                          fontSize: 34,
                          fontWeight: 500,
                          color: C.ink,
                        }}
                      >
                        Thread {(cpu - 1) * 2 + th}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            <div
              style={{
                borderLeft: `4px solid ${C.caddy}`,
                paddingLeft: 20,
                paddingTop: 8,
                paddingBottom: 8,
                display: "flex",
                flexDirection: "column",
                gap: 4,
                ...docEnter(reveal(frame, 44, 16), 14),
              }}
            >
              <span style={{ fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.caddy }}>
                max_threads auto
              </span>
              <span style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
                Thay thế pm.max_children và pm = dynamic
              </span>
            </div>
          </div>
        </div>

        <LowerThird
          title="Lưu ý cấu hình mặc định của FrankenPHP"
          accent={C.amber}
          delay={34}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const Scene7WallTime: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  const pHead = reveal(frame, 0, 14);
  const fpmBar = interpolate(frame, [16, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const frankenBar = interpolate(frame, [38, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/code-on-monitor-screen-dark-pixabay-36784.mp4"
        len={len}
        globalStart={START.s7 + startOffset}
        clipDurationSec={15}
        dim={0.22}
        scrimOpacity={0.88}
        pushEnd={1.04}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, ...docEnter(pHead, 16) }}>
            <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.crimson }}>
              max_execution_time
            </div>
            <div
              style={{
                fontFamily: serif,
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1.14,
                color: C.ink,
                textWrap: "balance",
              }}
            >
              Chờ database cũng tính vào giới hạn giờ
            </div>
          </div>

          <HairlineRule delay={10} color={C.rule} />

          {/* Bar 1: PHP-FPM CPU time */}
          <div
            style={{
              backgroundColor: C.panel,
              border: `1px solid ${C.panelBorder}`,
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              ...docEnter(reveal(frame, 12, 16), 14),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: serif, fontSize: 42, fontWeight: 700, color: C.ink }}>
                PHP-FPM (Linux)
              </span>
              <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.phpBright }}>
                CPU time
              </span>
            </div>
            <div style={{ display: "flex", height: 54, gap: 10 }}>
              <div
                style={{
                  width: `${fpmBar * 34}%`,
                  backgroundColor: C.phpBright,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 14,
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.black,
                  overflow: "hidden",
                }}
              >
                CPU
              </div>
              <div
                style={{
                  flex: 1,
                  border: "2px dashed rgba(242,243,247,0.28)",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 16,
                  fontFamily: sans,
                  fontSize: 34,
                  color: C.inkDim,
                }}
              >
                Chờ DB (không tính)
              </div>
            </div>
            <span style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
              Chỉ đếm thời gian CPU thực thi PHP
            </span>
          </div>

          {/* Bar 2: FrankenPHP Wall time */}
          <div
            style={{
              backgroundColor: C.panel,
              borderLeft: `6px solid ${C.crimson}`,
              borderTop: `1px solid ${C.panelBorder}`,
              borderRight: `1px solid ${C.panelBorder}`,
              borderBottom: `1px solid ${C.panelBorder}`,
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              ...docEnter(reveal(frame, 32, 16), 14),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: serif, fontSize: 42, fontWeight: 700, color: C.ink }}>
                FrankenPHP
              </span>
              <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.crimson }}>
                Wall time
              </span>
            </div>
            <div style={{ width: "100%", height: 54, backgroundColor: "rgba(217,72,72,0.16)" }}>
              <div
                style={{
                  width: `${frankenBar * 100}%`,
                  height: "100%",
                  backgroundColor: C.crimson,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 16,
                  fontFamily: sans,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.ink,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                CPU + Chờ DB = Tính đủ
              </div>
            </div>
            <span style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
              Gồm cả truy vấn DB, HTTP và sleep()
            </span>
          </div>
        </div>

        <LowerThird
          title="Worker mode giữ app trong RAM"
          subtitle="Cẩn thận trạng thái toàn cục giữa các request"
          accent={C.amber}
          delay={64}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};
