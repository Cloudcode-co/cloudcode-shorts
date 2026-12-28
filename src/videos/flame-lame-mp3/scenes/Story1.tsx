import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Area,
  Avatar,
  Backdrop,
  LowerThird,
  RedSquare,
  TitleCard,
  rise,
  slam,
  slideX,
  useAt,
} from "../bits";
import { C, asset, grotesk } from "../theme";
import { TITLE } from "../timing";

export type SceneProps = { start: number; len: number };

const FONT: React.CSSProperties = { fontFamily: grotesk };

const IMG_WAVE = asset("images/audio-waveform-sound-pixabay-5583565.jpg");
const IMG_EQ = asset("images/music-equalizer-display-pixabay-2918684.jpg");
const VID_PODCAST = asset("footage/podcast-host-microphone-studio-pixabay-286879.mp4");
const AVATAR = asset("repos/marcoarment.png");

// ---------------------------------------------------------------------------
// s1 — cold open: title card, then the project card and the 128k = 96k claim.
// ---------------------------------------------------------------------------

const S1Main: React.FC = () => {
  const f = useCurrentFrame();
  const card = useAt(38, 12);
  const k128 = useAt(40, 12);
  const eq = useAt(52, 10);
  const k96 = slam(f, 44, 12);
  const cap = useAt(48, 12);

  return (
    <Area>
      <div
        style={{
          ...FONT,
          display: "flex",
          alignItems: "center",
          gap: 22,
          background: C.navyPanel,
          borderLeft: `8px solid ${C.red}`,
          border: "1px solid rgba(255,255,255,0.12)",
          borderLeftWidth: 8,
          borderLeftColor: C.red,
          borderLeftStyle: "solid",
          padding: "18px 20px",
          height: 168,
          boxSizing: "border-box",
          ...rise(card, 26),
        }}
      >
        <Avatar src={AVATAR} size={128} />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
            <div style={{ fontSize: 72, fontWeight: 800, color: C.white, lineHeight: 1 }}>FLAME</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: C.white, whiteSpace: "nowrap" }}>
              878 sao
            </div>
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: C.steel, marginTop: 8 }}>
            marcoarment/flame
          </div>
          <div style={{ fontSize: 38, fontWeight: 700, color: C.steel, marginTop: 8 }}>
            Bản sửa LAME của Forecast
          </div>
        </div>
      </div>

      <div
        style={{
          ...FONT,
          position: "absolute",
          top: 214,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "flex-end",
          gap: 18,
        }}
      >
        <div style={{ ...rise(k128, 26) }}>
          <div style={{ fontSize: 38, fontWeight: 700, color: C.steel }}>LAME</div>
          <div
            style={{
              fontSize: 140,
              fontWeight: 800,
              color: C.white,
              lineHeight: 0.98,
              letterSpacing: -3,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            128k
          </div>
        </div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            color: C.steel,
            lineHeight: 1,
            marginBottom: 14,
            opacity: eq,
            transform: `translateY(${(1 - eq) * 14}px)`,
          }}
        >
          =
        </div>
        <div
          style={{
            opacity: k96,
            transform: `scale(${1.14 - k96 * 0.14})`,
            transformOrigin: "50% 100%",
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 700, color: C.red }}>FLAME</div>
          <div
            style={{
              fontSize: 140,
              fontWeight: 800,
              color: C.red,
              lineHeight: 0.98,
              letterSpacing: -3,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            96k
          </div>
        </div>
      </div>

      <div
        style={{
          ...FONT,
          position: "absolute",
          top: 452,
          left: 0,
          fontSize: 44,
          fontWeight: 700,
          color: C.white,
          ...rise(cap, 16),
        }}
      >
        Tương đương chất lượng 128k
      </div>

      {f < 205 ? (
        <LowerThird at={50} kicker="FLAME" text="Bản sửa LAME của Forecast" />
      ) : null}
      {f >= 193 ? <LowerThird at={193} kicker="CHỈ CBR" text="Chỉ đúng một chế độ" /> : null}
    </Area>
  );
};

export const S1: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_WAVE} kind="image" globalStart={start} sceneLen={len} pos="50% 42%" />
      {f >= TITLE ? <S1Main /> : null}
      <TitleCard
        brand
        kicker="HỒ SƠ 01"
        lines={[{ text: "128k ở 96k," }, { text: "chỉ CBR", red: true }]}
        size={106}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s2 — Forecast is Marco Arment's podcast app; output stays standard MP3 CBR.
// ---------------------------------------------------------------------------

const S2A: React.FC = () => {
  const head = useAt(4, 12);
  const sub = useAt(60, 12);
  const opt = useAt(140, 14);
  return (
    <Area>
      <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(head, 18) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 42, fontWeight: 600, color: C.white }}>
          FLAME: bản sửa LAME của Forecast
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 64, ...rise(head, 26) }}>
        <Avatar src={AVATAR} size={136} />
        <div
          style={{
            fontSize: 132,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.95,
            letterSpacing: -3,
          }}
        >
          Forecast
        </div>
      </div>

      <div
        style={{
          marginTop: 34,
          fontSize: 46,
          fontWeight: 700,
          color: C.steel,
          ...rise(sub, 18),
        }}
      >
        App podcast của Marco Arment
      </div>

      <div style={{ marginTop: 72, ...rise(opt, 22) }}>
        <div
          style={{
            fontSize: 104,
            fontWeight: 800,
            color: C.white,
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          Tối ưu
          <br />
          cho podcast
        </div>
        <div
          style={{
            marginTop: 18,
            height: 10,
            width: 300,
            background: C.red,
            transformOrigin: "0% 50%",
            transform: `scaleX(${opt})`,
          }}
        />
      </div>
    </Area>
  );
};

const S2B: React.FC = () => {
  const f = useCurrentFrame();
  const lead = useAt(300, 12);
  const mp3 = slam(f, 330, 12);
  const cbr = useAt(344, 12);
  const note = useAt(380, 12);
  return (
    <Area>
      <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(lead, 18) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 44, fontWeight: 600, color: C.white }}>
          Output: MP3 CBR chuẩn
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <div
          style={{
            fontSize: 224,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.9,
            letterSpacing: -6,
            opacity: mp3,
            transform: `scale(${1.12 - mp3 * 0.12})`,
            transformOrigin: "0% 100%",
          }}
        >
          MP3
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 92,
            fontWeight: 800,
            color: C.white,
            lineHeight: 1,
            letterSpacing: -2,
            ...rise(cbr, 22),
          }}
        >
          <span style={{ color: C.red }}>CBR</span> chuẩn
        </div>
      </div>

      <div
        style={{
          marginTop: 34,
          fontSize: 40,
          fontWeight: 600,
          color: C.steel,
          lineHeight: 1.25,
          textWrap: "balance",
          ...rise(note, 16),
        }}
      >
        Chuẩn MP3 CBR, không phải định dạng riêng
      </div>

      <LowerThird at={468} kicker="ĐẦU RA" text="Phát được ở mọi nơi" />
    </Area>
  );
};

const S2_CUT = 298;

export const S2: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      {f < S2_CUT ? (
        <Backdrop
          src={VID_PODCAST}
          kind="video"
          globalStart={start}
          sceneLen={len}
          pos="50% 42%"
          loopFrames={290}
        />
      ) : (
        <Backdrop src={IMG_WAVE} kind="image" globalStart={start + S2_CUT} sceneLen={len - S2_CUT} pos="50% 40%" />
      )}
      {f < S2_CUT ? <S2A /> : <S2B />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s3 — inside FLAME: 48 frames of lookahead and the bit reservoir.
// ---------------------------------------------------------------------------

const S3Main: React.FC = () => {
  const f = useCurrentFrame();
  const head = useAt(38, 12);
  const big = slam(f, 38, 14);
  const word = useAt(48, 12);
  const ruler = useAt(38, 14);
  const cap = useAt(60, 12);
  const fact1 = useAt(58, 12);
  const fact1sub = useAt(316, 14);
  const fact2 = useAt(130, 14);
  const windowStart = Math.floor(Math.max(0, f - 38) / 3) % 48;

  return (
    <Area>
      <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(head, 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 52, fontWeight: 700, color: C.white }}>Nhìn trước 48 frame</div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 22, marginTop: 10 }}>
        <div
          style={{
            fontSize: 276,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.92,
            letterSpacing: -8,
            fontVariantNumeric: "tabular-nums",
            opacity: big,
            transform: `scale(${1.1 - big * 0.1})`,
            transformOrigin: "0% 100%",
          }}
        >
          48
        </div>
        <div
          style={{
            fontSize: 78,
            fontWeight: 600,
            color: C.steel,
            lineHeight: 1.1,
            marginBottom: 26,
            ...rise(word, 18),
          }}
        >
          frame
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          height: 48,
          marginTop: 8,
          opacity: ruler,
        }}
      >
        {Array.from({ length: 48 }, (_, i) => {
          const d = (i - windowStart + 48) % 48;
          const hot = d < 8;
          return (
            <div
              key={i}
              style={{
                width: 8,
                height: hot ? 48 : 26,
                background: hot ? C.red : C.steelDim,
              }}
            />
          );
        })}
      </div>
      <div style={{ marginTop: 12, fontSize: 38, fontWeight: 600, color: C.steel, ...rise(cap, 12) }}>
        48 frame lookahead
      </div>

      <div style={{ marginTop: 34, ...rise(fact1, 20) }}>
        <div style={{ fontSize: 50, fontWeight: 800, color: C.white, lineHeight: 1.1 }}>
          Ước lượng bit reservoir
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 40,
            fontWeight: 600,
            color: C.steel,
            lineHeight: 1.2,
            ...rise(fact1sub, 14),
          }}
        >
          Giữ bit ở đoạn dễ cho đoạn khó
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          background: C.navyPanel,
          borderTop: `4px solid ${C.red}`,
          padding: "14px 20px 16px",
          boxSizing: "border-box",
          ...slideX(fact2, -36),
        }}
      >
        <div style={{ fontSize: 38, fontWeight: 700, color: C.white, lineHeight: 1.22, textWrap: "balance" }}>
          Rate–distortion: thử nhiều cách encode mỗi dải tần
        </div>
      </div>
    </Area>
  );
};

export const S3: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_EQ} kind="image" globalStart={start} sceneLen={len} pos="50% 45%" />
      {f >= TITLE ? <S3Main /> : null}
      <TitleCard
        kicker="HỒ SƠ 01 · CƠ CHẾ"
        lines={[{ text: "Nhìn trước" }, { text: "48 frame", red: true }]}
        note="Rate–distortion trên từng dải tần"
        size={104}
      />
    </AbsoluteFill>
  );
};
