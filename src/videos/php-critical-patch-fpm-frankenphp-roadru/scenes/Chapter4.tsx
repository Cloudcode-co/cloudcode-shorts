import { AbsoluteFill, Img, interpolate, Sequence, useCurrentFrame } from "remotion";
import { siCaddy } from "simple-icons";
import { easeOut, mono, sans, snap, videoAsset } from "../../../kit";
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

// Scene 10: Chapter IV title card + Documentary decision matrix over laptop typing footage (10.38s).
export const Scene10: React.FC<{ len: number }> = ({ len }) => {
  const cardLen = snap(MAP.beats, START.s10 + 78) - START.s10;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cardLen} name="s10-chapter-card">
        <ChapterCard
          chapter="Chương IV"
          title="Chọn stack nào cho VPS?"
          subtitle="Tùy ưu tiên của hệ thống bạn đang vận hành"
          accent={C.ink}
        />
      </Sequence>
      <Sequence from={cardLen} durationInFrames={len - cardLen} name="s10-verdict">
        <Scene10Verdict len={len - cardLen} startOffset={cardLen} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene10Verdict: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();

  // Show all three options immediately (quick stagger) so the frame stays full,
  // while spotlighting each option as the voiceover reaches it:
  // ~0.2s (local 0..175): PHP-FPM
  // ~3.0s (local 175..350): FrankenPHP
  // ~5.9s (local 350..end): RoadRunner
  const rows = [
    {
      name: "PHP-FPM",
      desc: "Quen thuộc, tách biệt rõ",
      meta: "41,931 ★ · php/php-src",
      accent: C.phpBright,
      entryAt: 4,
      focusFrom: 0,
      focusUntil: 175,
      mark: (
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 16,
            backgroundColor: "rgba(119,123,180,0.18)",
            border: "1px solid rgba(255,255,255,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <Img
            src={videoAsset(SLUG, "repos/php.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      ),
    },
    {
      name: "FrankenPHP",
      desc: "Một binary, Caddy, build vá mỗi ngày",
      meta: "11,602 ★ · php/frankenphp",
      accent: C.caddy,
      entryAt: 14,
      focusFrom: 175,
      focusUntil: 350,
      mark: (
        <SimpleIconMark
          path={siCaddy.path}
          color={C.caddy}
          size={42}
          boxSize={72}
          bg="rgba(56, 189, 248, 0.14)"
        />
      ),
    },
    {
      name: "RoadRunner",
      desc: "Tách process từng worker, nhiều plugin",
      meta: "8,524 ★ · roadrunner-server",
      accent: C.rrTeal,
      entryAt: 24,
      focusFrom: 350,
      focusUntil: 9999,
      mark: (
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <Img
            src={videoAsset(SLUG, "repos/roadrunner-server.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      ),
    },
  ];

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/programmer-typing-on-laptop-pixabay-10822.mp4"
        len={len}
        globalStart={START.s10 + startOffset}
        clipDurationSec={12}
        dim={0.34}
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
              lineHeight: 1.12,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(reveal(frame, 0, 14), 16),
            }}
          >
            Ba hướng đi cho VPS PHP
          </div>

          <HairlineRule delay={8} color={C.rule} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: 8 }}>
            {rows.map((r, i) => {
              const pIn = reveal(frame, r.entryAt, 14);
              const isFocus = frame >= r.focusFrom && frame < r.focusUntil;
              const focusLevel =
                r.focusFrom === 0
                  ? interpolate(frame, [r.focusUntil - 6, r.focusUntil + 12], [1, 0.62], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: easeOut,
                    })
                  : interpolate(
                      frame,
                      [r.focusFrom - 6, r.focusFrom + 12, r.focusUntil - 6, r.focusUntil + 12],
                      [0.62, 1, 1, 0.62],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                        easing: easeOut,
                      },
                    );
              const rowOpacity = pIn * focusLevel;

              return (
                <div
                  key={r.name}
                  style={{
                    borderTop: i === 0 ? "none" : `1px solid ${C.rule}`,
                    borderLeft: `6px solid ${isFocus ? r.accent : "rgba(255,255,255,0.22)"}`,
                    backgroundColor: isFocus
                      ? "rgba(12, 16, 26, 0.92)"
                      : "rgba(10, 13, 21, 0.72)",
                    padding: "36px 26px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 22,
                    opacity: rowOpacity,
                    transform: `translateY(${(1 - pIn) * 16}px)`,
                  }}
                >
                  {r.mark}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <span style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.ink }}>
                      {r.name}
                    </span>
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: 36,
                        fontWeight: 500,
                        lineHeight: 1.3,
                        color: C.ink,
                        textWrap: "pretty",
                      }}
                    >
                      {r.desc}
                    </span>
                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: 34,
                        fontWeight: 500,
                        color: r.accent,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {r.meta}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <DateStamp text="17/12/2026 · Tổng kết stack PHP" accent={C.ink} delay={28} />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Scene 11: Calm documentary sign-off over checking-phone footage (9.71s).
export const Scene11: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const pHead = reveal(frame, 8, 20);
  const pLine1 = reveal(frame, 36, 18);
  const pLine2 = reveal(frame, 180, 18);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <DocFootage
        file="footage/developer-checking-phone-smiling-pixabay-38084.mp4"
        len={len}
        globalStart={START.s11}
        clipDurationSec={8}
        playbackRate={0.76}
        objectPosition="55% 42%"
        dim={0.54}
        scrimOpacity={0.74}
        pushEnd={1.065}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <DateStamp text="17/12/2026 · 8.2.37 – 8.6.1" accent={C.crimson} delay={0} />

          <div
            style={{
              fontFamily: serif,
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.1,
              color: C.ink,
              textWrap: "balance",
              marginTop: 24,
              ...docEnter(pHead, 22),
            }}
          >
            Lưu lại để kiểm tra server tối nay
          </div>

          <HairlineRule delay={22} color={C.crimson} width={180} thickness={3} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ ...docEnter(pLine1, 16) }}>
            <LowerThird
              title="Lưu video để thử trên VPS sau"
              subtitle="Rà lại phiên bản PHP kẻo muộn bản vá"
              accent={C.phpBright}
              delay={36}
            />
          </div>
          <div style={{ ...docEnter(pLine2, 16) }}>
            <LowerThird
              title="Follow để cập nhật bản vá mới"
              subtitle="Theo dõi diễn biến của cả 5 nhánh PHP"
              accent={C.rrTeal}
              delay={180}
            />
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};
