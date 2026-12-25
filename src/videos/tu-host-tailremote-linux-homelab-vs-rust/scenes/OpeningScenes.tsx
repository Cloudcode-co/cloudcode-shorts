import { siC, siTailscale, siWireguard } from "simple-icons";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { BRAND_SPACE, buildUp, easeOut } from "../../../kit";
import {
  DocFootage,
  LowerThird,
  NumberPlate,
  RepoMark,
  SafeFrame,
  SimpleGlyph,
} from "../components/DocPrimitives";
import {
  AVATARS,
  C,
  FOOTAGE,
  MAP,
  SCENE_START,
  mono,
  sans,
  serif,
  serifItalic,
  snapLocal,
} from "../theme";

// ============================================================================
// SCENE 1 — HOOK (0.00s – 6.70s, 402 frames)
// "Remote desktop 0.5 MB mà chạy 120fps trên trình duyệt, anh em tin không?"
// <Brand /> is mounted by Video.tsx at SAFE.top; every sub-shot offsets by BRAND_SPACE.
// ============================================================================
export const Scene1Hook: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s1;
  const c1 = snapLocal(MAP.beats, start, 85, 72, 98);   // ~1.42s
  const c2 = snapLocal(MAP.beats, start, 166, 152, 180); // ~2.76s
  const c3 = snapLocal(MAP.beats, start, 247, 234, 265); // ~4.11s

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 1a: Establishing graded documentary footage + lower-third */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.monitorNight}
          clipDurationSec={10}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={0}
          objectPosition="52% 45%"
          dim={0.38}
        />
        <SafeFrame
          topOffset={BRAND_SPACE}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 18 }}>
            <RepoMark file={AVATARS.tailremote} size={74} />
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 42, color: C.ink }}>
                TailRemote
              </div>
              <div style={{ fontFamily: serifItalic, fontSize: 34, color: C.inkSoft }}>
                v2.4.0 · 21/12/2026
              </div>
            </div>
          </div>
          <LowerThird
            headline="Remote desktop chỉ 0.5 MB?"
            subline="Chạy thẳng trên trình duyệt · Tới 120fps"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 1b: Huge on black — 0.5 MB */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <NumberPlate
          value="0.5"
          unit="MB"
          context="TailRemote · Dung lượng host"
          caption="Host native thuần C11"
          detail="macOS · Windows · Linux Wayland"
          logo={AVATARS.tailremote}
          topOffset={BRAND_SPACE}
          valueSize={196}
        />
      </Sequence>

      {/* 1c: Huge on black — 120 fps */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <NumberPlate
          value="120"
          unit="fps"
          context="Tốc độ khung hình tối đa"
          accent={C.tailremote}
          caption="Chạy ngay trên trình duyệt"
          detail="Không cần cài app viewer trên máy khách"
          topOffset={BRAND_SPACE}
          valueSize={196}
        />
      </Sequence>

      {/* 1d: Closing hook footage with GitHub proof emerging on downbeat */}
      <Sequence from={c3} durationInFrames={totalLen - c3}>
        <S1ClosingShot len={totalLen - c3} startGlobal={start + c3} />
      </Sequence>
    </AbsoluteFill>
  );
};

const S1ClosingShot: React.FC<{ len: number; startGlobal: number }> = ({ len, startGlobal }) => {
  const frame = useCurrentFrame();
  const cardP = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const statP = interpolate(frame, [58, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <DocFootage
        file={FOOTAGE.monitorNight}
        clipDurationSec={10}
        shotFrames={len}
        sceneStartGlobal={startGlobal}
        trimBeforeSec={4}
        objectPosition="56% 40%"
        dim={0.44}
        pushStart={1.04}
        pushEnd={1.12}
      />
      <SafeFrame
        topOffset={BRAND_SPACE}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            marginTop: 20,
            padding: "24px 28px",
            backgroundColor: "rgba(17, 21, 27, 0.86)",
            border: `1px solid ${C.outline}`,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: cardP,
            transform: `translateY(${(1 - cardP) * 16}px)`,
          }}
        >
          <RepoMark file={AVATARS.tailremote} size={82} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
              TailRemote
            </div>
            <div
              style={{
                fontFamily: mono,
                fontWeight: 500,
                fontSize: 34,
                color: C.tailremote,
                fontVariantNumeric: "tabular-nums",
                opacity: statP,
              }}
            >
              16.508 ★ · AGPL-3.0
            </div>
          </div>
        </div>

        <LowerThird
          headline="Chạy qua Tailscale và LAN"
          subline="Mở link hoặc quét QR là điều khiển P2P"
          accent={C.tailremote}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 — WEIGHT COMPARISON & MUSIC DROP (6.70s – 19.80s, 786 frames)
// DROP at global frame 865 (14.42s) = local frame 463!
// ============================================================================
export const S2_DROP_LOCAL = Math.round(14.42 * 60) - SCENE_START.s2; // 463

export const Scene2WeightAndDrop: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s2;
  const c1 = snapLocal(MAP.beats, start, 88, 75, 102);   // RustDesk intro -> Sunshine compare
  const c2 = snapLocal(MAP.beats, start, 178, 162, 195); // Scale contrast plate
  const c3 = snapLocal(MAP.beats, start, 286, 270, 305); // TailRTC C11 microchip build-up
  const c4 = snapLocal(MAP.beats, start, 376, 362, 392); // Strike WebView / FFmpeg
  const pauseAt = S2_DROP_LOCAL - 13;                    // Half-beat black breath before drop
  const dropAt = S2_DROP_LOCAL;                          // 463: THE DROP!
  const c5 = snapLocal(MAP.beats, start, 554, 540, 572); // Microchip + TailHTTP proof
  const c6 = snapLocal(MAP.beats, start, 648, 632, 668); // 3-row final ledger

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 2a: RustDesk 26–89 MB on dark terminal footage */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.terminalNight}
          clipDurationSec={40}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={1}
          dim={0.52}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <RepoMark file={AVATARS.rustdesk} size={92} />
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 48, color: C.ink }}>
                RustDesk
              </div>
              <div style={{ fontFamily: mono, fontSize: 34, color: C.inkSoft }}>
                137.503 ★ · Rust
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: serif,
                fontWeight: 900,
                fontSize: 138,
                lineHeight: 1.0,
                color: C.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              26–89 MB
            </div>
            <div style={{ width: "100%", height: 4, backgroundColor: C.rustdesk, marginTop: 16 }} />
          </div>

          <LowerThird
            headline="Host thường nặng hàng chục MB"
            subline="RustDesk cần 26 đến 89 MB dung lượng cài"
            accent={C.rustdesk}
          />
        </SafeFrame>
      </Sequence>

      {/* 2b: Sunshine 10–43 MB stacked with RustDesk */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <S2CompetitorStack />
      </Sequence>

      {/* 2c: Proportional scale shock — 89 MB vs 43 MB vs 0.5 MB */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <S2ScaleShock />
      </Sequence>

      {/* 2d: Build-up — Microchip footage + TailRTC C11 */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <S2BuildUpC11 len={c4 - c3} startGlobal={start + c3} />
      </Sequence>

      {/* 2e: Rapid strikethrough — Không WebView · Không FFmpeg */}
      <Sequence from={c4} durationInFrames={pauseAt - c4}>
        <S2StrikeBloat />
      </Sequence>

      {/* Half-beat silence/black tension breath right before the drop */}
      <Sequence from={pauseAt} durationInFrames={dropAt - pauseAt}>
        <AbsoluteFill style={{ backgroundColor: C.black }} />
      </Sequence>

      {/* 2f: THE DROP — Huge on black ~0.5 MB slam! */}
      <Sequence from={dropAt} durationInFrames={c5 - dropAt}>
        <S2DropReveal />
      </Sequence>

      {/* 2g: Microchip detail — TailHTTP 26.4 KiB & zero dependencies */}
      <Sequence from={c5} durationInFrames={c6 - c5}>
        <DocFootage
          file={FOOTAGE.microchip}
          clipDurationSec={9}
          shotFrames={c6 - c5}
          sceneStartGlobal={start + c5}
          trimBeforeSec={3.2}
          dim={0.48}
          pushStart={1.04}
          pushEnd={1.12}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <SimpleGlyph path={siC.path} color={C.ink} size={56} />
            <div style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.tailremote }}>
              TailRTC · TailHTTP
            </div>
          </div>

          <div
            style={{
              padding: "28px 32px",
              backgroundColor: "rgba(17, 21, 27, 0.88)",
              border: `1px solid ${C.outline}`,
              borderRadius: 16,
            }}
          >
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
              Nhẹ hơn tới 90% so với thư viện cũ
            </div>
            <div
              style={{
                fontFamily: mono,
                fontSize: 36,
                color: C.tailremote,
                marginTop: 14,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              TailHTTP Linux: 26.4 KiB
            </div>
          </div>

          <LowerThird
            headline="Không WebView · Không FFmpeg"
            subline="Tự viết thuần C11 trực tiếp trên API hệ điều hành"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 2h: 3-row final host-size ledger */}
      <Sequence from={c6} durationInFrames={totalLen - c6}>
        <S2FinalLedger />
      </Sequence>
    </AbsoluteFill>
  );
};

const S2CompetitorStack: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink, textWrap: "balance" }}>
          Dung lượng host cài đặt
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {/* RustDesk */}
          <div
            style={{
              padding: "30px 30px",
              backgroundColor: C.surface,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.rustdesk}`,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <RepoMark file={AVATARS.rustdesk} size={78} />
              <div>
                <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
                  RustDesk
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
                  Flutter / Rust
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: mono,
                fontWeight: 700,
                fontSize: 46,
                color: C.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              26–89 MB
            </div>
          </div>

          {/* Sunshine */}
          <div
            style={{
              padding: "34px 30px",
              backgroundColor: C.surfaceAlt,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.sunshine}`,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: p,
              transform: `translateY(${(1 - p) * 24}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <RepoMark file={AVATARS.sunshine} size={78} />
              <div>
                <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
                  Sunshine
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
                  C++ · 45.415 ★
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: mono,
                fontWeight: 700,
                fontSize: 46,
                color: C.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              10–43 MB
            </div>
          </div>
        </div>

        <div style={{ fontFamily: serifItalic, fontSize: 38, color: C.inkSoft }}>
          Cả hai đều mang theo hàng chục MB thư viện đi kèm.
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S2ScaleShock: React.FC = () => {
  const frame = useCurrentFrame();
  const bar1 = interpolate(frame, [0, 18], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const bar2 = interpolate(frame, [10, 28], [0, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const reveal3 = interpolate(frame, [44, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink, textWrap: "balance" }}>
          Tỉ lệ kích thước thực tế
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 46 }}>
          {/* RustDesk */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.ink }}>
                RustDesk
              </span>
              <span style={{ fontFamily: mono, fontSize: 38, color: C.inkSoft, fontVariantNumeric: "tabular-nums" }}>
                26–89 MB
              </span>
            </div>
            <div style={{ height: 42, width: "100%", backgroundColor: "#14181F", borderRadius: 4 }}>
              <div
                style={{
                  height: "100%",
                  width: `${bar1}%`,
                  backgroundColor: C.rustdesk,
                  borderRadius: "0 4px 4px 0",
                }}
              />
            </div>
          </div>

          {/* Sunshine */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.ink }}>
                Sunshine
              </span>
              <span style={{ fontFamily: mono, fontSize: 38, color: C.inkSoft, fontVariantNumeric: "tabular-nums" }}>
                10–43 MB
              </span>
            </div>
            <div style={{ height: 42, width: "100%", backgroundColor: "#14181F", borderRadius: 4 }}>
              <div
                style={{
                  height: "100%",
                  width: `${bar2}%`,
                  backgroundColor: C.sunshine,
                  borderRadius: "0 4px 4px 0",
                }}
              />
            </div>
          </div>

          {/* TailRemote sliver */}
          <div style={{ opacity: reveal3, transform: `translateY(${(1 - reveal3) * 16}px)` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.ink }}>
                TailRemote
              </span>
              <span
                style={{
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 40,
                  color: C.tailremote,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ~0.5 MB
              </span>
            </div>
            <div style={{ height: 42, width: "100%", backgroundColor: "#14181F", borderRadius: 4 }}>
              <div
                style={{
                  height: "100%",
                  width: 10,
                  backgroundColor: C.tailremote,
                  borderRadius: "0 4px 4px 0",
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Gói Linux thuần C11 thậm chí dưới 500 KB
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S2BuildUpC11: React.FC<{ len: number; startGlobal: number }> = ({ len, startGlobal }) => {
  const frame = useCurrentFrame();
  const rise = buildUp(MAP, startGlobal + frame, 8);

  return (
    <AbsoluteFill>
      <DocFootage
        file={FOOTAGE.microchip}
        clipDurationSec={9}
        shotFrames={len}
        sceneStartGlobal={startGlobal}
        trimBeforeSec={0}
        dim={0.42}
        pushStart={1.0}
        pushEnd={1.12}
        contrastBoost={rise * 0.28}
      />
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <SimpleGlyph path={siC.path} color={C.ink} size={64} />
          <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 44, color: C.ink }}>
            C11 · TailRTC
          </div>
        </div>
        <LowerThird
          headline="Tự viết nhân TailRTC thuần C11"
          subline="Thay thế toàn bộ Google libwebrtc cồng kềnh"
          accent={C.tailremote}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S2StrikeBloat: React.FC = () => {
  const frame = useCurrentFrame();
  const s1 = interpolate(frame, [2, 16], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const s2 = interpolate(frame, [16, 32], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  const StrikeWord: React.FC<{ word: string; pct: number }> = ({ word, pct }) => (
    <div style={{ position: "relative", display: "inline-block", alignSelf: "flex-start" }}>
      <span
        style={{
          fontFamily: serif,
          fontWeight: 900,
          fontSize: 128,
          lineHeight: 1.05,
          color: pct > 45 ? "rgba(242, 240, 235, 0.36)" : C.ink,
        }}
      >
        {word}
      </span>
      <div
        style={{
          position: "absolute",
          left: -10,
          top: "52%",
          height: 11,
          width: `${pct}%`,
          backgroundColor: C.sunshine,
          transform: "translateY(-50%)",
        }}
      />
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: serifItalic, fontSize: 38, color: C.inkSoft }}>
            Bỏ sạch mọi thành phần nặng nề
          </div>
          <div style={{ width: "100%", height: 1, backgroundColor: C.rule, marginTop: 18 }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <StrikeWord word="WebView" pct={s1} />
          <StrikeWord word="FFmpeg" pct={s2} />
        </div>

        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.inkMuted }}>
          Không kèm thư viện runtime · Thuần C11
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S2DropReveal: React.FC = () => {
  const frame = useCurrentFrame();
  // Impact slam right on the drop frame (settle from 1.06 -> 1.0, never from 0)
  const slam = interpolate(frame, [0, 14], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const flashOpacity =
    frame < 10
      ? interpolate(frame, [0, 10], [0.22, 0], { extrapolateRight: "clamp" })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <AbsoluteFill style={{ transform: `scale(${slam})` }}>
        <NumberPlate
          value="~0.5"
          unit="MB"
          context="Kiến trúc TailRTC thuần C11"
          accent={C.tailremote}
          caption="Thuần C11, bỏ sạch WebView"
          detail="Gói Arch / Debian Linux khoảng 0.30 MB"
          logo={AVATARS.tailremote}
          valueSize={188}
        />
      </AbsoluteFill>
      {flashOpacity > 0 && (
        <AbsoluteFill style={{ backgroundColor: C.tailremote, opacity: flashOpacity }} />
      )}
    </AbsoluteFill>
  );
};

const S2FinalLedger: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { name: "TailRemote", val: "~0.5 MB", sub: "Thuần C11 · TailRTC", color: C.tailremote, logo: AVATARS.tailremote },
    { name: "Sunshine", val: "10–43 MB", sub: "C++ · Cần app Moonlight", color: C.sunshine, logo: AVATARS.sunshine },
    { name: "RustDesk", val: "26–89 MB", sub: "Rust / Flutter", color: C.rustdesk, logo: AVATARS.rustdesk },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink, textWrap: "balance" }}>
          So sánh dung lượng host
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {rows.map((r, i) => {
            const p = interpolate(frame, [i * 8, i * 8 + 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            });
            const isHero = i === 0;
            return (
              <div
                key={r.name}
                style={{
                  padding: "28px 26px",
                  backgroundColor: isHero ? "rgba(16, 185, 129, 0.12)" : C.surface,
                  border: `1px solid ${isHero ? C.tailremote : C.outline}`,
                  borderLeft: `6px solid ${r.color}`,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 18}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <RepoMark file={r.logo} size={72} />
                  <div>
                    <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 42, color: C.ink }}>
                      {r.name}
                    </div>
                    <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft }}>
                      {r.sub}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: mono,
                    fontWeight: 700,
                    fontSize: 42,
                    color: isHero ? C.tailremote : C.ink,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {r.val}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Không WebView · Không FFmpeg · Không DLL rời
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 — NETWORK ARCHITECTURE: TAILSCALE 7443 & LAN 7444 (19.80s – 32.17s, 742f)
// ============================================================================
export const Scene3NetworkP2P: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s3;
  const c1 = snapLocal(MAP.beats, start, 86, 72, 100);
  const c2 = snapLocal(MAP.beats, start, 174, 158, 190);
  const c3 = snapLocal(MAP.beats, start, 356, 340, 375);
  const c4 = snapLocal(MAP.beats, start, 446, 430, 464);
  const c5 = snapLocal(MAP.beats, start, 536, 520, 554);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 3a: Blinking server rack footage */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.serverRack}
          clipDurationSec={24}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={0}
          dim={0.42}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SimpleGlyph path={siTailscale.path} color="#111111" size={44} />
            </div>
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SimpleGlyph path={siWireguard.path} color="#88171A" size={44} />
            </div>
          </div>

          <LowerThird
            headline="Đi thẳng P2P qua Tailscale"
            subline="Luồng video đi thẳng qua đường hầm WireGuard"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 3b: Huge on black — Port 7443 */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <NumberPlate
          value="7443"
          monoValue
          context="Chế độ Tailscale Serve"
          accent={C.tailremote}
          caption="Tailscale Serve · HTTPS TCP"
          detail="Mở endpoint HTTPS tin cậy, không cần reverse proxy"
          valueSize={204}
        />
      </Sequence>

      {/* 3c: Animated vertical P2P network schematic */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <S3NetworkDiagram />
      </Sequence>

      {/* 3d: Server rack second angle — Direct Network LAN / WireGuard */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <DocFootage
          file={FOOTAGE.serverRack}
          clipDurationSec={24}
          shotFrames={c4 - c3}
          sceneStartGlobal={start + c3}
          trimBeforeSec={9}
          objectPosition="65% 50%"
          dim={0.44}
          pushStart={1.04}
          pushEnd={1.12}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <LowerThird
            headline="Không phụ thuộc vào Tailscale"
            subline="Hỗ trợ LAN nội bộ, Headscale hoặc WireGuard tự host"
            accent={C.sunshine}
          />
        </SafeFrame>
      </Sequence>

      {/* 3e: Huge on black — Port 7444 */}
      <Sequence from={c4} durationInFrames={c5 - c4}>
        <NumberPlate
          value="7444"
          monoValue
          context="Chế độ Direct Network"
          accent={C.sunshine}
          caption="Direct Network · LAN & VPN"
          detail="Endpoint bảo vệ bằng token, mở trực tiếp qua mạng nội bộ"
          valueSize={204}
        />
      </Sequence>

      {/* 3f: Dual-mode summary card */}
      <Sequence from={c5} durationInFrames={totalLen - c5}>
        <S3DualModeSummary />
      </Sequence>
    </AbsoluteFill>
  );
};

const S3NetworkDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const step1 = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const step2 = interpolate(frame, [56, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const step3 = interpolate(frame, [66, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const pulseY = interpolate((frame - 70) % 44, [0, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const NodeBox: React.FC<{
    title: string;
    sub: string;
    accent: string;
    opacity?: number;
    highlight?: number;
  }> = ({
    title,
    sub,
    accent,
    opacity = 1,
    highlight = 0,
  }) => (
    <div
      style={{
        padding: "28px 30px",
        backgroundColor:
          highlight > 0.05
            ? `rgba(16, 185, 129, ${(0.1 * highlight).toFixed(3)})`
            : C.surface,
        border: `1px solid ${highlight > 0.35 ? accent : C.outline}`,
        borderLeft: `6px solid ${accent}`,
        borderRadius: 16,
        opacity,
      }}
    >
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 46, color: C.ink }}>{title}</div>
      <div style={{ fontFamily: sans, fontSize: 36, color: C.inkSoft, marginTop: 6 }}>{sub}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, color: C.ink, textWrap: "balance" }}>
          Đường đi của luồng kết nối
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <NodeBox
            title="Trình duyệt máy khách"
            sub="Desktop · iPad · Điện thoại"
            accent={C.ink}
          />

          {/* SVG animated vertical conduits */}
          <div style={{ position: "relative", height: 400, width: "100%" }}>
            <svg width="760" height="400" viewBox="0 0 760 400" style={{ overflow: "visible" }}>
              {/* Left track: TCP 7443 HTTPS signaling */}
              <line
                x1="100"
                y1="10"
                x2="100"
                y2={10 + 380 * step1}
                stroke={C.inkSoft}
                strokeWidth="4"
                strokeDasharray="12 10"
              />
              {/* Right track: UDP P2P WireGuard media */}
              <line
                x1="640"
                y1="10"
                x2="640"
                y2={10 + 380 * step2}
                stroke={C.tailremote}
                strokeWidth="7"
              />
              {frame >= 70 && (
                <circle
                  cx="640"
                  cy={24 + 352 * pulseY}
                  r="13"
                  fill={C.tailremote}
                />
              )}
            </svg>

            {/* Conduit labels >= 34px */}
            <div
              style={{
                position: "absolute",
                left: 136,
                top: 48,
                opacity: step1,
              }}
            >
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 38, color: C.ink }}>
                TCP 7443
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft }}>
                Tailscale Serve HTTPS
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                right: 150,
                bottom: 52,
                textAlign: "right",
                opacity: step2,
              }}
            >
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 40, color: C.tailremote }}>
                UDP P2P
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.ink }}>
                WebRTC qua WireGuard
              </div>
            </div>
          </div>

          <NodeBox
            title="Linux Host · TailRemote"
            sub="Video · Audio · Bàn phím & Chuột"
            accent={C.tailremote}
            opacity={0.88 + step3 * 0.12}
            highlight={step3}
          />
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Không đi qua server trung gian khi mở UDP
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S3DualModeSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const focusDirect = frame >= 92;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink, textWrap: "balance" }}>
          Hai chế độ kết nối linh hoạt
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <div
            style={{
              padding: "36px 32px",
              backgroundColor: !focusDirect ? "rgba(16, 185, 129, 0.12)" : C.surface,
              border: `1px solid ${!focusDirect ? C.tailremote : C.outline}`,
              borderLeft: `6px solid ${C.tailremote}`,
              borderRadius: 16,
            }}
          >
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 48, color: C.tailremote }}>
              TCP 7443 + UDP P2P
            </div>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink, marginTop: 12 }}>
              Tailscale Serve
            </div>
            <div style={{ fontFamily: sans, fontSize: 36, color: C.inkSoft, marginTop: 8 }}>
              HTTPS tự động · Truy cập từ xa qua WireGuard
            </div>
          </div>

          <div
            style={{
              padding: "36px 32px",
              backgroundColor: focusDirect ? "rgba(234, 88, 12, 0.14)" : C.surface,
              border: `1px solid ${focusDirect ? C.sunshine : C.outline}`,
              borderLeft: `6px solid ${C.sunshine}`,
              borderRadius: 16,
            }}
          >
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 48, color: C.sunshine }}>
              Port 7444 · Direct
            </div>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink, marginTop: 12 }}>
              LAN hoặc WireGuard tự host
            </div>
            <div style={{ fontFamily: sans, fontSize: 36, color: C.inkSoft, marginTop: 8 }}>
              Mạng nội bộ · Headscale · NetBird · ZeroTier
            </div>
          </div>
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Chuyển chế độ chỉ bằng một dòng lệnh CLI
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};
