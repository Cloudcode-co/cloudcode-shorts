import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Terminal, typingFrames } from "../../../kit";
import {
  Area,
  Avatar,
  Backdrop,
  Bar,
  LowerThird,
  RedSquare,
  TitleCard,
  rise,
  slam,
  useAt,
} from "../bits";
import { C, asset, grotesk } from "../theme";
import { TITLE } from "../timing";
import type { SceneProps } from "./Story1";

const FONT: React.CSSProperties = { fontFamily: grotesk };

const IMG_MIXER = asset("images/sound-engineer-audio-pixabay-4922426.jpg");
const IMG_HEADPHONES = asset("images/headphones-music-studio-pixabay-8559592.jpg");
const IMG_DJ = asset("images/audio-mixer-console-pixabay-7857071.jpg");
const IMG_CODE = asset("images/source-code-screen-pixabay-1568556.jpg");
const IMG_TERM = asset("images/laptop-terminal-code-pixabay-4259595.jpg");
const VID_DESK = asset("footage/developer-desk-night-computer-pixabay-369865.mp4");
const AVATAR = asset("repos/marcoarment.png");

const BUILD_CMDS = ["cd lame", "sh configure --disable-shared --enable-static", "make"];
const ENCODE_CMDS = ["lame/frontend/lame --cbr -b 64 input.wav output.mp3"];

// ---------------------------------------------------------------------------
// s4 — 128k of LAME at 96k: the 25% bandwidth saving.
// ---------------------------------------------------------------------------

const S4ShotA: React.FC = () => {
  const f = useCurrentFrame();
  const ctx = useAt(38, 12);
  const label = useAt(42, 12);
  const big = slam(f, 42, 12);
  const barP = interpolate(f, [46, 108], [0.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const cap = useAt(60, 12);
  return (
    <Area>
      <div style={{ ...FONT, fontSize: 44, fontWeight: 600, color: C.steel, ...rise(ctx, 16) }}>
        Thường hạ bitrate là mất chất lượng
      </div>

      <div style={{ ...FONT, marginTop: 70, ...rise(label, 16) }}>
        <div style={{ fontSize: 42, fontWeight: 700, color: C.steel }}>LAME · đa số podcast lớn</div>
        <div
          style={{
            fontSize: 296,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.95,
            letterSpacing: -8,
            fontVariantNumeric: "tabular-nums",
            opacity: big,
            transform: `scale(${1.1 - big * 0.1})`,
            transformOrigin: "0% 100%",
          }}
        >
          128k
        </div>
      </div>

      <div style={{ ...FONT, marginTop: 18 }}>
        <Bar p={barP} width={700} color={C.white} height={46} trackWidth={700} />
      </div>

      <div
        style={{
          ...FONT,
          marginTop: 44,
          fontSize: 46,
          fontWeight: 700,
          color: C.white,
          ...rise(cap, 16),
        }}
      >
        Đa số podcast lớn: 128k
      </div>
    </Area>
  );
};

const S4ShotB: React.FC = () => {
  const f = useCurrentFrame();
  const head = useAt(409, 12);
  const r1 = useAt(411, 12);
  const r2 = useAt(418, 12);
  const b1 = interpolate(f, [411, 445], [0.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const b2 = interpolate(f, [422, 462], [0.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  return (
    <Area>
      <div
        style={{
          ...FONT,
          fontSize: 56,
          fontWeight: 800,
          color: C.white,
          lineHeight: 1.08,
          ...rise(head, 20),
        }}
      >
        <div>96k tương đương</div>
        <div>chất lượng 128k</div>
      </div>

      <div style={{ ...FONT, marginTop: 34, ...rise(r1, 18) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontSize: 108, fontWeight: 800, color: C.white, lineHeight: 1 }}>128k</span>
          <span style={{ fontSize: 42, fontWeight: 700, color: C.steel }}>LAME</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <Bar p={b1} width={700} color={C.steelDim} height={48} trackWidth={700} />
        </div>
      </div>

      <div style={{ ...FONT, marginTop: 42, ...rise(r2, 18) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontSize: 108, fontWeight: 800, color: C.red, lineHeight: 1 }}>96k</span>
          <span style={{ fontSize: 42, fontWeight: 700, color: C.red }}>FLAME</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <Bar p={b2} width={525} color={C.red} height={48} trackWidth={700} />
        </div>
      </div>

      <LowerThird at={440} kicker="SO SÁNH" text="96k tương đương chất lượng 128k" />
    </Area>
  );
};

const S4ShotC: React.FC = () => {
  const f = useCurrentFrame();
  const k = useAt(641, 10);
  const big = slam(f, 641, 10);
  const line = useAt(648, 12);
  return (
    <Area>
      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, ...rise(k, 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 46, fontWeight: 700, color: C.steel }}>Tiết kiệm băng thông</div>
      </div>
      <div
        style={{
          ...FONT,
          marginTop: 26,
          fontSize: 300,
          fontWeight: 800,
          color: C.white,
          lineHeight: 0.95,
          letterSpacing: -8,
          fontVariantNumeric: "tabular-nums",
          opacity: big,
          transform: `scale(${1.16 - big * 0.16})`,
          transformOrigin: "0% 100%",
        }}
      >
        25<span style={{ color: C.red }}>%</span>
      </div>
      <div style={{ ...FONT, marginTop: 34, fontSize: 54, fontWeight: 700, color: C.white, ...rise(line, 18) }}>
        128k xuống 96k
      </div>
      <div style={{ ...FONT, marginTop: 34 }}>
        <Bar p={useAt(648, 40)} width={700} color={C.steelDim} height={26} trackWidth={700} />
        <div style={{ marginTop: 14 }}>
          <Bar p={useAt(648, 40)} width={525} color={C.red} height={26} trackWidth={700} />
        </div>
      </div>
    </Area>
  );
};

export const S4: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_MIXER} kind="image" globalStart={start} sceneLen={len} pos="50% 45%" />
      {f >= TITLE && f < 409 ? <S4ShotA /> : null}
      {f >= 409 && f < 641 ? <S4ShotB /> : null}
      {f >= 641 ? <S4ShotC /> : null}
      <TitleCard
        kicker="HỒ SƠ 02 · SỐ ĐO"
        lines={[{ text: "128k xuống 96k" }, { text: "tiết kiệm 25%", red: true }]}
        size={84}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s5 — ViSQOL scores at 64 kbps, then the balanced-set equivalents.
// ---------------------------------------------------------------------------

const S5Shot1: React.FC = () => {
  const b1 = useAt(100, 60);
  const v1 = useAt(96, 12);
  const b2 = useAt(225, 60);
  const v2 = useAt(220, 12);
  const foot = useAt(40, 14);
  return (
    <Area>
      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, ...rise(useAt(0, 12), 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 52, fontWeight: 700, color: C.white }}>ViSQOL ở 64 kbps</div>
      </div>

      <div style={{ ...FONT, marginTop: 54, ...rise(v1, 18) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 46, fontWeight: 800, color: C.red }}>FLAME</span>
          <span
            style={{
              fontSize: 176,
              fontWeight: 800,
              color: C.white,
              lineHeight: 0.95,
              letterSpacing: -4,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            4.238
          </span>
        </div>
        <div style={{ marginTop: 14 }}>
          <Bar p={b1} width={659} color={C.red} height={40} />
        </div>
      </div>

      <div style={{ ...FONT, marginTop: 44, ...rise(v2, 18) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 46, fontWeight: 800, color: C.steel }}>LAME gốc</span>
          <span
            style={{
              fontSize: 176,
              fontWeight: 800,
              color: C.steel,
              lineHeight: 0.95,
              letterSpacing: -4,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            2.863
          </span>
        </div>
        <div style={{ marginTop: 14 }}>
          <Bar p={b2} width={445} color={C.steelDim} height={40} />
        </div>
      </div>

      <div
        style={{
          ...FONT,
          position: "absolute",
          bottom: 16,
          left: 0,
          fontSize: 38,
          fontWeight: 600,
          color: C.steel,
          ...rise(foot, 14),
        }}
      >
        271 excerpt, 3.958 lần encode
      </div>
    </Area>
  );
};

const S5Shot2A: React.FC = () => {
  const head = useAt(399, 12);
  const a = useAt(405, 12);
  const eq = useAt(418, 10);
  const b = slam(useCurrentFrame(), 424, 12);
  const foot = useAt(430, 12);
  const foot2 = useAt(440, 12);
  return (
    <Area>
      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, ...rise(head, 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 54, fontWeight: 700, color: C.white }}>Trên bộ balanced</div>
      </div>

      <div style={{ ...FONT, marginTop: 46, ...rise(a, 20) }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: C.red }}>FLAME</div>
        <div
          style={{
            fontSize: 152,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.95,
            letterSpacing: -4,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          64 kbps
        </div>
      </div>

      <div
        style={{
          ...FONT,
          fontSize: 74,
          fontWeight: 700,
          color: C.steel,
          lineHeight: 1,
          marginTop: 4,
          opacity: eq,
          transform: `translateY(${(1 - eq) * 12}px)`,
        }}
      >
        =
      </div>

      <div
        style={{
          ...FONT,
          marginTop: 4,
          opacity: b,
          transform: `scale(${1.1 - b * 0.1})`,
          transformOrigin: "0% 100%",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, color: C.steel }}>LAME</div>
        <div
          style={{
            fontSize: 152,
            fontWeight: 800,
            color: C.red,
            lineHeight: 0.95,
            letterSpacing: -4,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          87 kbps
        </div>
      </div>

      <div
        style={{
          ...FONT,
          marginTop: 30,
          fontSize: 42,
          fontWeight: 700,
          color: C.white,
          ...rise(foot, 14),
        }}
      >
        64 kbps tương đương 87 kbps
      </div>
      <div style={{ ...FONT, position: "absolute", bottom: 10, left: 0, fontSize: 36, fontWeight: 600, color: C.steel, ...rise(foot2, 14) }}>
        271 excerpt, 3.958 lần encode
      </div>
    </Area>
  );
};

const S5Shot2B: React.FC = () => {
  const head = useAt(759, 12);
  const a = useAt(765, 12);
  const mid = useAt(775, 12);
  const b = slam(useCurrentFrame(), 780, 12);
  return (
    <Area>
      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, ...rise(head, 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 44, fontWeight: 700, color: C.steel }}>Trên bộ balanced</div>
      </div>

      <div style={{ ...FONT, marginTop: 34, ...rise(a, 20) }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: C.red }}>FLAME</div>
        <div
          style={{
            fontSize: 148,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.95,
            letterSpacing: -4,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          80 kbps
        </div>
      </div>

      <div
        style={{
          ...FONT,
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginTop: 8,
          ...rise(mid, 12),
        }}
      >
        <div style={{ height: 4, width: 150, background: C.red }} />
        <div style={{ fontSize: 42, fontWeight: 700, color: C.steel }}>tương đương</div>
        <div style={{ height: 4, flex: 1, background: C.red }} />
      </div>

      <div
        style={{
          ...FONT,
          marginTop: 8,
          opacity: b,
          transform: `scale(${1.1 - b * 0.1})`,
          transformOrigin: "0% 100%",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, color: C.steel }}>LAME</div>
        <div
          style={{
            fontSize: 166,
            fontWeight: 800,
            color: C.red,
            lineHeight: 0.95,
            letterSpacing: -4,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          105 kbps
        </div>
      </div>

      <div style={{ ...FONT, position: "absolute", bottom: 10, left: 0, fontSize: 36, fontWeight: 600, color: C.steel }}>
        271 excerpt, 3.958 lần encode
      </div>
    </Area>
  );
};

export const S5: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_HEADPHONES} kind="image" globalStart={start} sceneLen={len} pos="50% 50%" />
      {f < 399 ? <S5Shot1 /> : null}
      {f >= 399 && f < 759 ? <S5Shot2A /> : null}
      {f >= 759 ? <S5Shot2B /> : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s6 — model estimate, not a listening test; Opus is still ahead at 64 kbps.
// ---------------------------------------------------------------------------

export const S6: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  const h1 = useAt(0, 12);
  const h2 = useAt(6, 12);
  const chart = useAt(12, 12);
  const r1 = useAt(24, 12);
  const r2 = useAt(44, 12);
  const b1 = useAt(40, 60);
  const b2 = useAt(60, 60);
  const opusAt = 351;
  const opus = interpolate(f, [opusAt, opusAt + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const opusVal = slam(f, 421, 10);
  const b3 = interpolate(f, [opusAt, 421], [0.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_DJ} kind="image" globalStart={start} sceneLen={len} pos="50% 50%" />
      <Area>
        <div style={{ ...FONT, fontSize: 58, fontWeight: 800, color: C.white, lineHeight: 1.05 }}>
          <div style={rise(h1, 18)}>Ước lượng mô hình,</div>
          <div style={{ ...rise(h2, 18), color: C.red }}>không phải nghe thử</div>
        </div>

        <div style={{ ...FONT, marginTop: 26, fontSize: 40, fontWeight: 700, color: C.steel, ...rise(chart, 14) }}>
          ViSQOL ở 64 kbps
        </div>

        <div style={{ ...FONT, marginTop: 14, width: 700, ...rise(r1, 16) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 46, fontWeight: 800, color: C.red }}>FLAME</span>
            <span style={{ fontSize: 60, fontWeight: 800, color: C.white, fontVariantNumeric: "tabular-nums" }}>
              4.238
            </span>
          </div>
          <div style={{ marginTop: 8 }}>
            <Bar p={b1} width={594} color={C.red} height={26} trackWidth={700} />
          </div>
        </div>

        <div style={{ ...FONT, marginTop: 22, width: 700, ...rise(r2, 16) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 46, fontWeight: 800, color: C.steel }}>LAME gốc</span>
            <span style={{ fontSize: 60, fontWeight: 800, color: C.steel, fontVariantNumeric: "tabular-nums" }}>
              2.863
            </span>
          </div>
          <div style={{ marginTop: 8 }}>
            <Bar p={b2} width={401} color={C.steelDim} height={26} trackWidth={700} />
          </div>
        </div>

        {f >= opusAt ? (
          <div style={{ ...FONT, marginTop: 22, width: 700, opacity: opus }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 46, fontWeight: 800, color: C.white }}>Opus</span>
              <span
                style={{
                  fontSize: 62,
                  fontWeight: 800,
                  color: C.white,
                  fontVariantNumeric: "tabular-nums",
                  display: "inline-block",
                  opacity: 0.25 + opusVal * 0.75,
                  transform: `scale(${1.14 - opusVal * 0.14})`,
                  transformOrigin: "100% 100%",
                }}
              >
                4.524
              </span>
            </div>
            <div style={{ marginTop: 6 }}>
              <Bar p={b3} width={633} color={C.white} height={18} trackWidth={700} />
            </div>
          </div>
        ) : null}

        <LowerThird at={231} kicker="LƯU Ý" text="Chưa có blind listening test" />
      </Area>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s7 — 174.8x vs 110x on Apple M6, no Linux VPS benchmark yet.
// ---------------------------------------------------------------------------

export const S7: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  const head = useAt(0, 12);
  const r1 = useAt(50, 12);
  const n1 = slam(f, 210, 12);
  const b1 = interpolate(f, [210, 262], [0.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const r2 = useAt(230, 12);
  const n2 = slam(f, 390, 12);
  const b2 = interpolate(f, [390, 442], [0.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const foot = useAt(482, 12);

  const bHead = useAt(603, 12);
  const bApple = useAt(605, 14);
  const bRule = useAt(612, 12);
  const bNo = useAt(614, 12);
  const bVps = useAt(622, 14);
  const bFoot = useAt(630, 12);

  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={VID_DESK} kind="video" globalStart={start} sceneLen={len} pos="50% 50%" loopFrames={590} />
      {f < 603 ? (
        <Area>
          <div style={{ ...FONT, fontSize: 46, fontWeight: 700, color: C.steel, ...rise(head, 16) }}>
            Tốc độ ở 128 kbps stereo
          </div>

          <div style={{ ...FONT, marginTop: 44, ...rise(r1, 16) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 48, fontWeight: 800, color: C.red }}>FLAME</span>
              <span
                style={{
                  fontSize: 176,
                  fontWeight: 800,
                  color: C.white,
                  lineHeight: 0.95,
                  letterSpacing: -3,
                  fontVariantNumeric: "tabular-nums",
                  display: "inline-block",
                  opacity: n1,
                  transform: `scale(${1.1 - n1 * 0.1})`,
                  transformOrigin: "100% 100%",
                }}
              >
                174,8×
              </span>
            </div>
            <div style={{ marginTop: 12 }}>
              <Bar p={b1} width={777} color={C.red} height={40} />
            </div>
          </div>

          <div style={{ ...FONT, marginTop: 44, ...rise(r2, 16) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 48, fontWeight: 800, color: C.steel }}>LAME gốc</span>
              <span
                style={{
                  fontSize: 164,
                  fontWeight: 800,
                  color: C.white,
                  lineHeight: 0.95,
                  letterSpacing: -3,
                  fontVariantNumeric: "tabular-nums",
                  display: "inline-block",
                  opacity: n2,
                  transform: `scale(${1.1 - n2 * 0.1})`,
                  transformOrigin: "100% 100%",
                }}
              >
                110×
              </span>
            </div>
            <div style={{ marginTop: 12 }}>
              <Bar p={b2} width={489} color={C.steelDim} height={40} />
            </div>
          </div>

          <div
            style={{
              ...FONT,
              position: "absolute",
              bottom: 12,
              left: 0,
              fontSize: 40,
              fontWeight: 600,
              color: C.steel,
              ...rise(foot, 14),
            }}
          >
            Apple M6 · 128 kbps stereo
          </div>
        </Area>
      ) : (
        <Area>
          <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, ...rise(bHead, 16) }}>
            <RedSquare size={16} />
            <div style={{ fontSize: 44, fontWeight: 600, color: C.steel }}>Số đo trên</div>
          </div>
          <div
            style={{
              ...FONT,
              marginTop: 8,
              fontSize: 152,
              fontWeight: 800,
              color: C.white,
              lineHeight: 0.98,
              letterSpacing: -4,
              ...rise(bApple, 22),
            }}
          >
            Apple M6
          </div>
          <div
            style={{
              ...FONT,
              marginTop: 18,
              height: 10,
              width: 320,
              background: C.red,
              transformOrigin: "0% 50%",
              transform: `scaleX(${bRule})`,
            }}
          />
          <div style={{ ...FONT, marginTop: 32, fontSize: 64, fontWeight: 700, color: C.steel, ...rise(bNo, 18) }}>
            Chưa benchmark
          </div>
          <div
            style={{
              ...FONT,
              marginTop: 4,
              fontSize: 108,
              fontWeight: 800,
              color: C.red,
              lineHeight: 1,
              letterSpacing: -3,
              ...rise(bVps, 22),
            }}
          >
            trên VPS Linux
          </div>
          <div
            style={{
              ...FONT,
              position: "absolute",
              bottom: 12,
              left: 0,
              fontSize: 40,
              fontWeight: 600,
              color: C.steel,
              ...rise(bFoot, 14),
            }}
          >
            128 kbps stereo · chưa có số nào cho VPS Linux
          </div>
        </Area>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s8 — no release: build from source with three commands.
// ---------------------------------------------------------------------------

export const S8: React.FC<SceneProps> = ({ start, len }) => {
  const row = useAt(0, 10);
  const head = useAt(0, 12);
  const f1 = useAt(30, 12);
  const f2 = useAt(44, 12);
  const f3 = useAt(58, 12);
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_CODE} kind="image" globalStart={start} sceneLen={len} pos="50% 50%" dim={0.66} />
      <Area>
        <div
          style={{
            ...FONT,
            display: "flex",
            alignItems: "center",
            gap: 14,
            whiteSpace: "nowrap",
            ...rise(row, 14),
          }}
        >
          <Avatar src={AVATAR} size={76} />
          <div style={{ fontSize: 50, fontWeight: 800, color: C.white }}>FLAME</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: C.white }}>878 sao</div>
          <div style={{ fontSize: 34, fontWeight: 600, color: C.steel }}>marcoarment/flame</div>
        </div>

        <div
          style={{
            ...FONT,
            marginTop: 20,
            fontSize: 62,
            fontWeight: 800,
            color: C.white,
            lineHeight: 1.02,
            letterSpacing: -1,
            ...rise(head, 18),
          }}
        >
          <div>Chưa có release,</div>
          <div>build từ source</div>
        </div>

        <div style={{ position: "absolute", top: 282, left: 0 }}>
          <Terminal
            cmds={BUILD_CMDS}
            width={777}
            fontSize={34}
            minHeight={256}
            bg="#06152C"
            fg={C.white}
            accent={C.redSoft}
          />
        </div>

        <div
          style={{
            ...FONT,
            position: "absolute",
            top: 566,
            left: 0,
            right: 0,
            background: C.navyPanel,
            borderTop: `3px solid ${C.red}`,
            padding: "12px 16px 14px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 700, color: C.white, lineHeight: 1.22, ...rise(f1, 14) }}>
            Dựa trên LAME 4.1 beta 1, r7153
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 36,
              fontWeight: 600,
              color: C.steel,
              lineHeight: 1.22,
              textWrap: "balance",
              ...rise(f2, 14),
            }}
          >
            Vá bản gốc: patch -p1 trên checkout r7153
          </div>
          <div style={{ marginTop: 6, fontSize: 36, fontWeight: 600, color: C.steel, lineHeight: 1.22, ...rise(f3, 14) }}>
            build-dylib.sh chỉ dành cho macOS
          </div>
        </div>
      </Area>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s9 — encoding CBR 64 kbps: FLAME is on by default.
// ---------------------------------------------------------------------------

export const S9: React.FC<SceneProps> = ({ start, len }) => {
  const head = useAt(0, 12);
  const hero = useAt(6, 12);
  const note = useAt(290, 12);
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_TERM} kind="image" globalStart={start} sceneLen={len} pos="50% 45%" dim={0.58} />
      <Area>
        <div style={{ ...FONT, fontSize: 62, fontWeight: 800, color: C.white, lineHeight: 1.02, letterSpacing: -1 }}>
          <div style={rise(head, 18)}>Bật sẵn,</div>
          <div style={{ ...rise(useAt(5, 12), 18), color: C.white }}>không cần thêm flag</div>
        </div>

        <div
          style={{
            ...FONT,
            marginTop: 20,
            display: "flex",
            alignItems: "baseline",
            gap: 16,
            whiteSpace: "nowrap",
            ...rise(hero, 18),
          }}
        >
          <span style={{ fontSize: 84, fontWeight: 800, color: C.red, lineHeight: 1 }}>CBR</span>
          <span
            style={{
              fontSize: 128,
              fontWeight: 800,
              color: C.white,
              lineHeight: 0.95,
              letterSpacing: -3,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            64 kbps
          </span>
        </div>

        <Sequence from={20} layout="none">
          <div style={{ position: "absolute", top: 318, left: 0, fontFamily: grotesk }}>
            <Terminal
              cmds={ENCODE_CMDS}
              width={777}
              fontSize={40}
              minHeight={190}
              bg="#041E1B"
              fg={C.white}
              accent={C.redSoft}
            />
          </div>
        </Sequence>

        <div
          style={{
            ...FONT,
            position: "absolute",
            top: 560,
            left: 0,
            right: 0,
            fontSize: 42,
            fontWeight: 700,
            color: C.white,
            lineHeight: 1.2,
            ...rise(note, 16),
          }}
        >
          Không cần thêm flag hay gọi thư viện
        </div>

        <LowerThird at={190} kicker="BẬT SẴN" text="FLAME bật mặc định cho CBR" />
      </Area>
    </AbsoluteFill>
  );
};

// re-exported for the sfx timing in Video.tsx
export const TYPING = {
  s8: 16,
  s8Frames: typingFrames(BUILD_CMDS) + 12,
  s9: 36,
  s9Frames: typingFrames(ENCODE_CMDS) + 12,
};
