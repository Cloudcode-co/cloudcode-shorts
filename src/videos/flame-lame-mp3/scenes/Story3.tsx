import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Area,
  Avatar,
  Backdrop,
  LowerThird,
  RedSquare,
  TitleCard,
  rise,
  useAt,
} from "../bits";
import { C, asset, grotesk } from "../theme";
import { TITLE } from "../timing";
import type { SceneProps } from "./Story1";

const FONT: React.CSSProperties = { fontFamily: grotesk };

const IMG_CHROME = asset("images/computer-screen-code-dark-pixabay-1734494.jpg");
const IMG_VINYL = asset("images/vinyl-record-turntable-pixabay-3557749.jpg");
const VID_HEADPHONES = asset("footage/headphones-music-listening-closeup-pixabay-161062.mp4");
const VID_SERVERS = asset("footage/server-room-racks-blinking-lights-pixabay-377880.mp4");
const AVATAR = asset("repos/marcoarment.png");

// ---------------------------------------------------------------------------
// s10 — limits: VBR/ABR unchanged, only CBR 44.1/48 kHz up to 160 kbps/ch.
// ---------------------------------------------------------------------------

const S10Main: React.FC = () => {
  const head = useAt(38, 12);
  const big = useAt(40, 12);
  const nd = useAt(146, 12);
  const panel = useAt(38, 12);
  const rule = useAt(360, 12);
  const emph = useAt(564, 12);
  const foot = useAt(46, 14);

  return (
    <Area>
      <div style={{ ...FONT, fontSize: 54, fontWeight: 700, color: C.white, lineHeight: 1.05, ...rise(head, 16) }}>
        VBR và ABR không đổi
      </div>

      <div style={{ ...FONT, display: "flex", gap: 54, marginTop: 22, ...rise(big, 22) }}>
        <div style={{ fontSize: 124, fontWeight: 800, color: C.steel, lineHeight: 0.95 }}>VBR</div>
        <div style={{ fontSize: 124, fontWeight: 800, color: C.steel, lineHeight: 0.95 }}>ABR</div>
      </div>

      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 16, marginTop: 14, ...rise(nd, 16) }}>
        <div style={{ width: 64, height: 8, background: C.red }} />
        <div style={{ fontSize: 58, fontWeight: 800, color: C.red, lineHeight: 1 }}>Không đổi</div>
      </div>

      <div
        style={{
          ...FONT,
          position: "relative",
          marginTop: 28,
          background: C.navyPanel,
          border: "1px solid rgba(255,255,255,0.12)",
          padding: "22px 24px",
          boxSizing: "border-box",
          ...rise(panel, 18),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background: C.red,
            transformOrigin: "0% 50%",
            transform: `scaleX(${rule})`,
          }}
        />
        <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
          <span style={{ fontSize: 98, fontWeight: 800, color: C.red, lineHeight: 1 }}>CBR</span>
          <span style={{ fontSize: 54, fontWeight: 800, color: C.white, lineHeight: 1 }}>44.1 / 48 kHz</span>
        </div>
        <div style={{ marginTop: 8 }}>
          <span
            style={{
              fontSize: 46,
              fontWeight: 700,
              color: C.white,
              lineHeight: 1.15,
            }}
          >
            tới{" "}
            <span style={{ color: emph > 0.5 ? C.red : C.white, fontWeight: 800 }}>160 kbps</span> mỗi kênh
          </span>
          <div
            style={{
              marginTop: 6,
              height: 5,
              width: 300,
              background: C.red,
              transformOrigin: "0% 50%",
              transform: `scaleX(${emph})`,
            }}
          />
        </div>
      </div>

      <div style={{ ...FONT, marginTop: 30, ...rise(foot, 14) }}>
        {["Trên 48 kHz: resample về 48 kHz", "32 kHz hoặc trên 160 kbps/kênh: fallback CBR"].map((line) => (
          <div key={line} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginTop: 8 }}>
            <RedSquare size={10} style={{ marginTop: 14 }} />
            <div style={{ fontSize: 36, fontWeight: 600, color: C.steel, lineHeight: 1.25, textWrap: "balance" }}>
              {line}
            </div>
          </div>
        ))}
      </div>
    </Area>
  );
};

export const S10: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop
        src={VID_HEADPHONES}
        kind="video"
        globalStart={start}
        sceneLen={len}
        pos="50% 45%"
        loopFrames={590}
      />
      {f >= TITLE ? <S10Main /> : null}
      <TitleCard
        kicker="HỒ SƠ 03 · GIỚI HẠN"
        lines={[{ text: "VBR và ABR" }, { text: "không đổi", red: true }]}
        note="Chỉ CBR 44.1 / 48 kHz"
        size={92}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s11 — decoder-driven defaults off: scfsi and mixed blocks; AI-written patch.
// ---------------------------------------------------------------------------

export const S11: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  const h1 = useAt(0, 12);
  const h2 = useAt(5, 12);
  const chart = useAt(8, 12);
  const spikeP = interpolate(f, [118, 170], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const burst = useAt(138, 12);
  const r1 = useAt(14, 12);
  const t1 = useAt(20, 12);
  const r2 = useAt(30, 12);
  const t2 = useAt(313, 12);
  const plate = useAt(40, 12);
  const aiRule = useAt(547, 14);

  const pts: string[] = [];
  for (let x = 0; x <= 777; x += 7) {
    const base = 122;
    const wave = 9 * Math.sin(x / 17 + 0.5) + 4 * Math.sin(x / 6.1);
    const gauss = Math.exp(-Math.pow(x - 548, 2) / (2 * 30 * 30));
    const y = Math.max(8, base + wave - gauss * 102 * spikeP);
    pts.push(`${x},${y.toFixed(1)}`);
  }

  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_CHROME} kind="image" globalStart={start} sceneLen={len} pos="50% 50%" dim={0.58} />
      <Area>
        <div style={{ ...FONT, fontSize: 54, fontWeight: 800, color: C.white, lineHeight: 1.03 }}>
          <div style={rise(h1, 16)}>Tắt mặc định</div>
          <div style={{ ...rise(h2, 16), color: C.red }}>vì lỗi decoder</div>
        </div>

        <div style={{ marginTop: 8, ...rise(chart, 14) }}>
          <svg width={777} height={160} viewBox="0 0 777 160" style={{ display: "block" }}>
            <line x1={0} y1={34} x2={777} y2={34} stroke="rgba(255,255,255,0.55)" strokeWidth={2} strokeDasharray="10 9" />
            <text x={777} y={24} textAnchor="end" fill={C.steel} fontFamily={grotesk} fontSize={34} fontWeight={600}>
              full scale
            </text>
            <polyline points={pts.join(" ")} fill="none" stroke={spikeP > 0.05 ? C.red : C.white} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>

        <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 12, marginTop: 2, ...rise(burst, 12) }}>
          <RedSquare size={12} />
          <div style={{ fontSize: 36, fontWeight: 700, color: C.red }}>burst vượt full scale</div>
        </div>

        <div
          style={{
            ...FONT,
            marginTop: 12,
            paddingBottom: 10,
            borderBottom: "1px solid rgba(255,255,255,0.16)",
            ...rise(r1, 16),
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span style={{ fontSize: 60, fontWeight: 800, color: C.white, lineHeight: 1.05, whiteSpace: "nowrap" }}>
              scfsi
            </span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: C.red,
                opacity: t1,
                transform: `translateY(${(1 - t1) * 10}px)`,
                whiteSpace: "nowrap",
              }}
            >
              TẮT MẶC ĐỊNH
            </span>
          </div>
          <div style={{ marginTop: 2, fontSize: 36, fontWeight: 600, color: C.steel, whiteSpace: "nowrap" }}>
            burst trên FFmpeg/Chrome
          </div>
        </div>

        <div style={{ ...FONT, marginTop: 12, ...rise(r2, 16) }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span style={{ fontSize: 40, fontWeight: 800, color: C.white, lineHeight: 1.05, whiteSpace: "nowrap" }}>
              Mixed long/short blocks
            </span>
            <span
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: C.red,
                opacity: t2,
                transform: `translateY(${(1 - t2) * 10}px)`,
                whiteSpace: "nowrap",
              }}
            >
              TẮT MẶC ĐỊNH
            </span>
          </div>
          <div style={{ marginTop: 2, fontSize: 34, fontWeight: 600, color: C.steel, whiteSpace: "nowrap" }}>
            Chrome render full-scale burst
          </div>
        </div>

        <div
          style={{
            ...FONT,
            position: "relative",
            marginTop: 16,
            background: C.navyPanel,
            padding: "14px 18px",
            boxSizing: "border-box",
            ...rise(plate, 14),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: C.red,
              transformOrigin: "0% 50%",
              transform: `scaleX(${Math.min(1, aiRule + 0.08)})`,
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <RedSquare size={14} />
            <div style={{ fontSize: 42, fontWeight: 700, color: C.white, lineHeight: 1.15 }}>
              Phần sửa + tài liệu do AI viết
            </div>
          </div>
        </div>
      </Area>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s12 — no Navidrome/Jellyfin/VPS Linux mention; only CLI and a macOS dylib.
// ---------------------------------------------------------------------------

const S12ShotA: React.FC = () => {
  const head = useAt(0, 12);
  const rows = [
    { name: "Navidrome", at: 16, tagAt: 76 },
    { name: "Jellyfin", at: 34, tagAt: 96 },
    { name: "VPS Linux", at: 52, tagAt: 116 },
  ];
  return (
    <Area>
      <div style={{ ...FONT, fontSize: 54, fontWeight: 700, color: C.white, lineHeight: 1.04, ...rise(head, 18) }}>
        <div>Chưa có tích hợp</div>
        <div>Navidrome/Jellyfin</div>
      </div>

      <div style={{ marginTop: 22 }}>
        {rows.map((r) => {
          const p = useAt(r.at, 12);
          const tag = useAt(r.tagAt, 12);
          return (
            <div
              key={r.name}
              style={{
                ...FONT,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                height: 130,
                paddingRight: 28,
                borderBottom: "1px solid rgba(255,255,255,0.16)",
                ...rise(p, 18),
              }}
            >
              <span style={{ fontSize: 80, fontWeight: 800, color: C.white, lineHeight: 1, letterSpacing: -2 }}>
                {r.name}
              </span>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: C.red,
                  opacity: tag,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  transform: `translateX(${(1 - tag) * 16}px)`,
                }}
              >
                KHÔNG NHẮC TỚI
              </span>
            </div>
          );
        })}
      </div>

      <LowerThird at={170} kicker="TRONG REPO" text="Không có hướng dẫn cho thư viện nhạc" />
    </Area>
  );
};

const S12ShotB: React.FC = () => {
  const kick = useAt(356, 12);
  const cli = useAt(360, 14);
  const dylib = useAt(368, 14);
  const plate = useAt(362, 12);
  const rule = useAt(478, 12);
  return (
    <Area>
      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, ...rise(kick, 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 44, fontWeight: 600, color: C.steel }}>Trong repo chỉ có</div>
      </div>

      <div style={{ marginTop: 8, ...rise(cli, 22) }}>
        <div
          style={{
            fontSize: 268,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.92,
            letterSpacing: -6,
          }}
        >
          CLI
        </div>
      </div>

      <div
        style={{
          ...FONT,
          display: "flex",
          alignItems: "baseline",
          gap: 20,
          marginTop: 10,
          ...rise(dylib, 22),
        }}
      >
        <span style={{ fontSize: 84, fontWeight: 700, color: C.red, lineHeight: 1 }}>+</span>
        <span style={{ fontSize: 98, fontWeight: 800, color: C.white, lineHeight: 1, letterSpacing: -2 }}>
          dylib macOS
        </span>
      </div>

      <div
        style={{
          ...FONT,
          position: "relative",
          marginTop: 40,
          background: C.navyPanel,
          borderTop: `4px solid ${C.red}`,
          padding: "16px 22px",
          boxSizing: "border-box",
          ...rise(plate, 14),
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, color: C.white, lineHeight: 1.15 }}>
          Chỉ CLI + dylib macOS
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 44,
            fontWeight: 800,
            color: C.red,
            lineHeight: 1.15,
          }}
        >
          Encode tĩnh bằng CLI
        </div>
        <div
          style={{
            marginTop: 10,
            height: 5,
            width: 300,
            background: C.red,
            transformOrigin: "0% 50%",
            transform: `scaleX(${rule})`,
          }}
        />
      </div>
    </Area>
  );
};

export const S12: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={VID_SERVERS} kind="video" globalStart={start} sceneLen={len} pos="50% 50%" />
      {f < 356 ? <S12ShotA /> : <S12ShotB />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// s13 — outro: save it for later, recap 128k at 96k, only CBR.
// ---------------------------------------------------------------------------

const S13Main: React.FC = () => {
  const row = useAt(38, 12);
  const hero = useAt(40, 14);
  const follow = useAt(150, 12);
  const recap = useAt(260, 14);
  return (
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
        <div style={{ fontSize: 48, fontWeight: 800, color: C.white }}>FLAME</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.white }}>878 sao</div>
        <div style={{ fontSize: 34, fontWeight: 600, color: C.steel }}>marcoarment/flame</div>
      </div>

      <div style={{ ...FONT, marginTop: 30, ...rise(hero, 24) }}>
        <div
          style={{
            fontSize: 190,
            fontWeight: 800,
            color: C.white,
            lineHeight: 0.92,
            letterSpacing: -5,
          }}
        >
          Lưu lại
        </div>
        <div
          style={{
            fontSize: 104,
            fontWeight: 800,
            color: C.red,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          để thử sau
        </div>
      </div>

      <div style={{ ...FONT, display: "flex", alignItems: "center", gap: 14, marginTop: 34, ...rise(follow, 16) }}>
        <RedSquare size={16} />
        <div style={{ fontSize: 50, fontWeight: 700, color: C.white }}>Follow để xem thêm</div>
      </div>

      <div
        style={{
          ...FONT,
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          background: C.navyPanel,
          borderLeft: `8px solid ${C.red}`,
          padding: "16px 22px",
          boxSizing: "border-box",
          ...rise(recap, 20),
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 800, color: C.white, lineHeight: 1.1 }}>
          128k ở 96k, <span style={{ color: C.red }}>chỉ CBR</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 38, fontWeight: 600, color: C.steel, lineHeight: 1.2 }}>
          128k của LAME, FLAME làm ở 96k
        </div>
      </div>
    </Area>
  );
};

export const S13: React.FC<SceneProps> = ({ start, len }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: grotesk }}>
      <Backdrop src={IMG_VINYL} kind="image" globalStart={start} sceneLen={len} pos="50% 50%" />
      {f >= TITLE ? <S13Main /> : null}
      <TitleCard
        kicker="GHI CHÚ CUỐI"
        lines={[{ text: "Lưu lại" }, { text: "để thử sau", red: true }]}
        size={112}
      />
    </AbsoluteFill>
  );
};
