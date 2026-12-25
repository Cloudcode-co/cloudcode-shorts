import {
  siAmd,
  siArchlinux,
  siDebian,
  siGnome,
  siHyprland,
  siIntel,
  siKde,
  siLinux,
  siNvidia,
  siSway,
  siUbuntu,
} from "simple-icons";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { easeOut } from "../../../kit";
import {
  Dateline,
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
// SCENE 4 — REVEAL: 240 MS BELGIUM-TO-TOKYO BENCHMARK (32.17s – 43.59s, 686f)
// "Trong bài đo 240 ms từ Bỉ sang Tokyo, TailRemote đạt 53.22 fps trên trình duyệt
//  mà không đứng hình lần nào. Con số này vượt cả Sunshine và RustDesk."
// ============================================================================
export const Scene4Benchmark: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s4;
  const c1 = snapLocal(MAP.beats, start, 84, 72, 96);
  const c2 = snapLocal(MAP.beats, start, 168, 156, 182);
  const c3 = snapLocal(MAP.beats, start, 258, 244, 274);
  const c4 = snapLocal(MAP.beats, start, 342, 328, 358);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 4a: Tokyo night skyline with real documentary date & place stamp */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.tokyoNight}
          clipDurationSec={14}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={0}
          objectPosition="50% 45%"
          dim={0.34}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Dateline text="Bỉ — Tokyo · 9.500 km · 14/12/2026" />
          <LowerThird
            headline="Bài đo xuyên lục địa 240 ms"
            subline="Host tại Bỉ · Máy xem tại Tokyo · 1440p60"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 4b: Huge on black — 240 ms RTT */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <NumberPlate
          value="240"
          unit="ms"
          dateline="Bỉ — Tokyo · 9.500 km"
          caption="Độ trễ đường truyền xuyên lục địa"
          detail="Đo đồng thời 9 ứng dụng remote desktop ở 1440p60"
          valueSize={192}
        />
      </Sequence>

      {/* 4c: Huge on black — 53.22 fps */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <NumberPlate
          value="53.22"
          unit="fps"
          dateline="Bỉ — Tokyo · 240 ms RTT"
          accent={C.tailremote}
          logo={AVATARS.tailremote}
          caption="TailRemote chạy trên trình duyệt"
          detail="Đạt tốc độ cao nhất trong toàn bộ 9 công cụ thử nghiệm"
          valueSize={164}
        />
      </Sequence>

      {/* 4d: Zero freeze punch over Tokyo night skyline */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <DocFootage
          file={FOOTAGE.tokyoNight}
          clipDurationSec={14}
          shotFrames={c4 - c3}
          sceneStartGlobal={start + c3}
          trimBeforeSec={5.5}
          objectPosition="50% 35%"
          dim={0.5}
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
            <RepoMark file={AVATARS.tailremote} size={76} />
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 42, color: C.ink }}>
              TailRemote
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: serif,
                fontWeight: 900,
                fontSize: 168,
                lineHeight: 0.96,
                color: C.tailremote,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              0 freeze
            </div>
            <div style={{ width: "100%", height: 3, backgroundColor: C.tailremote, marginTop: 18 }} />
          </div>

          <LowerThird
            headline="Không đứng hình lần nào"
            subline="Tỉ lệ rớt khung hình thấp nhất: 11.41%"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 4e: Validated dark-mode horizontal bar chart comparing all 3 tools */}
      <Sequence from={c4} durationInFrames={totalLen - c4}>
        <S4BenchmarkChart />
      </Sequence>
    </AbsoluteFill>
  );
};

// Dataviz-validated dark-mode bar chart:
// Colors: #10B981 (TailRemote), #EA580C (Sunshine), #3B82F6 (RustDesk) on #080A0D.
// Text strictly wears #F2F0EB / #C8CDD6 text ink (never series color); avatars + bars carry identity.
const S4BenchmarkChart: React.FC = () => {
  const frame = useCurrentFrame();

  const items = [
    {
      name: "TailRemote",
      fps: 53.22,
      freeze: "0 freeze · Trình duyệt",
      color: C.tailremote,
      logo: AVATARS.tailremote,
      delay: 6,
    },
    {
      name: "Moonlight + Sunshine",
      fps: 49.34,
      freeze: "1 freeze · App riêng",
      color: C.sunshine,
      logo: AVATARS.sunshine,
      delay: 88,
    },
    {
      name: "RustDesk",
      fps: 33.36,
      freeze: "2 freeze · Chỉnh tay H.265",
      color: C.rustdesk,
      logo: AVATARS.rustdesk,
      delay: 172,
    },
  ];

  const noteP = interpolate(frame, [246, 264], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  const MAX_FPS = 60;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <Dateline text="Bỉ — Tokyo · 240 ms RTT · Đích 60 fps" />
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.15,
              color: C.ink,
              marginTop: 12,
              textWrap: "balance",
            }}
          >
            Khung hình trung bình (fps)
          </div>
        </div>

        {/* Plot area with subtle 60 fps ceiling line */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 46 }}>
          {items.map((item) => {
            const p = interpolate(frame, [item.delay, item.delay + 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            });
            const widthPct = (item.fps / MAX_FPS) * 100 * p;
            const valShown = (item.fps * p).toFixed(2);

            return (
              <div
                key={item.name}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: interpolate(frame, [item.delay - 4, item.delay + 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <RepoMark file={item.logo} size={58} />
                    <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.ink }}>
                      {item.name}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: mono,
                      fontWeight: 700,
                      fontSize: 42,
                      color: C.ink,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {valShown} fps
                  </span>
                </div>

                {/* Bar track (anchored to 0, 4px rounded data-end) */}
                <div
                  style={{
                    position: "relative",
                    height: 36,
                    width: "100%",
                    backgroundColor: "#14181F",
                    borderRadius: 4,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${widthPct}%`,
                      backgroundColor: item.color,
                      borderRadius: "0 4px 4px 0",
                    }}
                  />
                </div>

                <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft }}>
                  {item.freeze}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            borderTop: `1px solid ${C.rule}`,
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: noteP,
          }}
        >
          <span style={{ fontFamily: serifItalic, fontSize: 36, color: C.inkSoft }}>
            Vượt cả Sunshine và RustDesk
          </span>
          <span style={{ fontFamily: mono, fontSize: 34, color: C.inkMuted, fontVariantNumeric: "tabular-nums" }}>
            1440p60
          </span>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 — HONEST TRADE-OFFS: GAMEPAD & 4:4:4 CHROMA (43.59s – 55.49s, 714f)
// "Tuy nhiên, TailRemote chưa truyền được tay cầm game và chưa có màu 4:4:4.
//  Vì vậy anh em chơi game cần gamepad cứ chọn Sunshine, còn hỗ trợ khách lạ chọn RustDesk."
// ============================================================================
export const Scene5Tradeoffs: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s5;
  const c1 = snapLocal(MAP.beats, start, 86, 72, 100);
  const c2 = snapLocal(MAP.beats, start, 178, 162, 194);
  const c3 = snapLocal(MAP.beats, start, 290, 274, 308);
  const c4 = snapLocal(MAP.beats, start, 406, 390, 424);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 5a: Gamer with controller footage */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.gamer}
          clipDurationSec={16}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={0}
          objectPosition="50% 40%"
          dim={0.42}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <LowerThird
            headline="Điểm giới hạn cần cân nhắc"
            subline="TailRemote không phải lựa chọn cho mọi nhu cầu"
            accent={C.sunshine}
          />
        </SafeFrame>
      </Sequence>

      {/* 5b: Huge on black — 4:2:0 / no gamepad */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <NumberPlate
          value="4:2:0"
          monoValue
          context="Giới hạn hiện tại của TailRemote"
          accent={C.sunshine}
          caption="Chưa có gamepad và màu 4:4:4"
          detail="TailRemote hiện chạy 4:2:0 · Không truyền tay cầm game"
          valueSize={174}
        />
      </Sequence>

      {/* 5c: Sunshine recommendation over controller footage */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <DocFootage
          file={FOOTAGE.gamer}
          clipDurationSec={16}
          shotFrames={c3 - c2}
          sceneStartGlobal={start + c2}
          trimBeforeSec={5.5}
          objectPosition="50% 45%"
          dim={0.46}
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
          <div
            style={{
              padding: "24px 28px",
              backgroundColor: "rgba(17, 21, 27, 0.88)",
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.sunshine}`,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <RepoMark file={AVATARS.sunshine} size={80} />
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
                Sunshine
              </div>
              <div style={{ fontFamily: mono, fontSize: 34, color: C.inkSoft }}>
                Gamepad + Màu 4:4:4
              </div>
            </div>
          </div>

          <LowerThird
            headline="Chơi game cần tay cầm?"
            subline="Chọn Moonlight + Sunshine · Hỗ trợ đủ gamepad và 4:4:4"
            accent={C.sunshine}
          />
        </SafeFrame>
      </Sequence>

      {/* 5d: RustDesk recommendation for ad-hoc IT support */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <DocFootage
          file={FOOTAGE.monitorNight}
          clipDurationSec={10}
          shotFrames={c4 - c3}
          sceneStartGlobal={start + c3}
          trimBeforeSec={2.5}
          objectPosition="45% 42%"
          dim={0.5}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              padding: "24px 28px",
              backgroundColor: "rgba(17, 21, 27, 0.88)",
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.rustdesk}`,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <RepoMark file={AVATARS.rustdesk} size={80} />
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
                RustDesk
              </div>
              <div style={{ fontFamily: mono, fontSize: 34, color: C.inkSoft }}>
                hbbs / hbbr + I444
              </div>
            </div>
          </div>

          <LowerThird
            headline="Hỗ trợ máy khách lạ?"
            subline="Chọn RustDesk · Tự host relay không cần chung Tailnet"
            accent={C.rustdesk}
          />
        </SafeFrame>
      </Sequence>

      {/* 5e: Clean 3-band decision matrix filling full safe area */}
      <Sequence from={c4} durationInFrames={totalLen - c4}>
        <S5DecisionMatrix />
      </Sequence>
    </AbsoluteFill>
  );
};

const S5DecisionMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const choices = [
    {
      tool: "TailRemote",
      logo: AVATARS.tailremote,
      color: C.tailremote,
      role: "Homelab qua trình duyệt",
      spec: "4:2:0 · Chưa có gamepad",
      delay: 4,
    },
    {
      tool: "Sunshine",
      logo: AVATARS.sunshine,
      color: C.sunshine,
      role: "Chơi game & màu chuẩn",
      spec: "Gamepad + 4:4:4 · Moonlight",
      delay: 86,
    },
    {
      tool: "RustDesk",
      logo: AVATARS.rustdesk,
      color: C.rustdesk,
      role: "Hỗ trợ khách ngoài mạng",
      spec: "Tự host hbbs/hbbr + I444",
      delay: 168,
    },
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
          Chọn công cụ đúng nhu cầu
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          {choices.map((c) => {
            const p = interpolate(frame, [c.delay, c.delay + 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            });
            return (
              <div
                key={c.tool}
                style={{
                  padding: "28px 28px",
                  backgroundColor: C.surface,
                  border: `1px solid ${C.outline}`,
                  borderLeft: `7px solid ${c.color}`,
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                <RepoMark file={c.logo} size={76} />
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 42, color: C.ink }}>
                    {c.tool}
                  </div>
                  <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 35, color: C.inkSoft }}>
                    {c.role}
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 34, color: C.inkMuted }}>
                    {c.spec}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: serifItalic, fontSize: 36, color: C.inkMuted }}>
          Cả ba đều mã nguồn mở (AGPL-3.0 / GPL-3.0)
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 — LINUX & WAYLAND REQUIREMENTS (55.49s – 66.66s, 670 frames)
// "Vậy chạy trên homelab hay Linux VPS thì sao? Lưu ý là bản Linux bắt buộc
//  dùng Wayland trên Ubuntu 24.04+, Debian hoặc Arch, chưa hỗ trợ X11."
// ============================================================================
export const Scene6LinuxWayland: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s6;
  const c1 = snapLocal(MAP.beats, start, 90, 76, 104);
  const c2 = snapLocal(MAP.beats, start, 186, 170, 200);
  const c3 = snapLocal(MAP.beats, start, 344, 328, 360);
  const c4 = snapLocal(MAP.beats, start, 502, 486, 518);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 6a: Night terminal footage — Homelab & Linux VPS */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.terminalNight}
          clipDurationSec={40}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={6}
          dim={0.44}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <SimpleGlyph path={siLinux.path} color="#FCC624" size={64} />
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 40, color: C.ink }}>
              Linux Host
            </div>
          </div>

          <LowerThird
            headline="Chạy trên Homelab và Linux VPS"
            subline="Hỗ trợ kiến trúc x64 và ARM64"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 6b: Huge on black — Wayland required, no X11 */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <NumberPlate
          value="Wayland"
          context="Yêu cầu bắt buộc trên Linux"
          accent={C.ink}
          caption="Bắt buộc chạy Wayland"
          detail="Chưa hỗ trợ X11 · Hãy kiểm tra phiên desktop trước khi cài"
          valueSize={144}
        />
      </Sequence>

      {/* 6c: Supported Distros staggered on beats */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <S6DistrosPlate />
      </Sequence>

      {/* 6d: Wayland Compositors over night terminal */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <S6CompositorsPlate len={c4 - c3} startGlobal={start + c3} />
      </Sequence>

      {/* 6e: Hardware Encoding VA-API & NVENC */}
      <Sequence from={c4} durationInFrames={totalLen - c4}>
        <S6HardwareEncode />
      </Sequence>
    </AbsoluteFill>
  );
};

const S6DistrosPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const distros = [
    { name: "Ubuntu 24.04+", sub: "Gói .deb · amd64 & arm64", icon: siUbuntu, color: "#E95420", delay: 4 },
    { name: "Debian", sub: "Gói .deb · systemd user", icon: siDebian, color: "#D70A53", delay: 48 },
    { name: "Arch Linux", sub: "Gói .pkg.tar.zst · dưới 500 KB", icon: siArchlinux, color: "#1793D1", delay: 94 },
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
          Bản Linux hỗ trợ chính thức
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          {distros.map((d) => {
            const p = interpolate(frame, [d.delay, d.delay + 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            });
            return (
              <div
                key={d.name}
                style={{
                  padding: "30px 28px",
                  backgroundColor: C.surface,
                  border: `1px solid ${C.outline}`,
                  borderLeft: `6px solid ${d.color}`,
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 18,
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <SimpleGlyph path={d.icon.path} color={d.color} size={46} />
                </div>
                <div>
                  <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
                    {d.name}
                  </div>
                  <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 6 }}>
                    {d.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.sunshine, fontWeight: 700 }}>
          Lưu ý: Chưa hỗ trợ X11
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S6CompositorsPlate: React.FC<{ len: number; startGlobal: number }> = ({ len, startGlobal }) => {
  const frame = useCurrentFrame();
  const items = [
    { name: "GNOME", icon: siGnome, color: "#4A86CF", delay: 2 },
    { name: "KDE 6", icon: siKde, color: "#1D99F3", delay: 8 },
    { name: "Hyprland", icon: siHyprland, color: "#58E1FF", delay: 14 },
    { name: "Sway", icon: siSway, color: "#A3BE8C", delay: 20 },
  ];

  return (
    <AbsoluteFill>
      <DocFootage
        file={FOOTAGE.terminalNight}
        clipDurationSec={40}
        shotFrames={len}
        sceneStartGlobal={startGlobal}
        trimBeforeSec={18}
        dim={0.56}
      />
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, color: C.ink, textWrap: "balance" }}>
          Compositor Wayland tương thích
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
        >
          {items.map((item) => {
            const p = interpolate(frame, [item.delay, item.delay + 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            });
            return (
              <div
                key={item.name}
                style={{
                  padding: "36px 24px",
                  backgroundColor: "rgba(17, 21, 27, 0.9)",
                  border: `1px solid ${C.outline}`,
                  borderRadius: 18,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 20,
                  opacity: p,
                  transform: `scale(${0.94 + p * 0.06})`,
                }}
              >
                <SimpleGlyph path={item.icon.path} color={item.color} size={64} />
                <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 42, color: C.ink }}>
                  {item.name}
                </div>
              </div>
            );
          })}
        </div>

        <LowerThird
          headline="Wayland Hub gốc"
          subline="Đồng bộ clipboard · Tự đánh thức màn hình"
          accent={C.tailremote}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S6HardwareEncode: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const p2 = interpolate(frame, [74, 90], [0, 1], {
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
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink }}>
          Mã hóa phần cứng trên Linux
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <div
            style={{
              padding: "34px 30px",
              backgroundColor: C.surface,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.tailremote}`,
              borderRadius: 16,
              opacity: p1,
              transform: `translateY(${(1 - p1) * 18}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26, marginBottom: 18 }}>
              <SimpleGlyph path={siAmd.path} color="#ED1C24" size={58} />
              <SimpleGlyph path={siIntel.path} color="#38BDF8" size={58} />
              <SimpleGlyph path={siNvidia.path} color="#76B900" size={58} />
            </div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 52, color: C.ink }}>
              VA-API & NVENC
            </div>
            <div style={{ fontFamily: sans, fontSize: 36, color: C.inkSoft, marginTop: 10 }}>
              Encode phần cứng HEVC / H.264 độ trễ thấp
            </div>
          </div>

          <div
            style={{
              padding: "30px 30px",
              backgroundColor: C.surfaceAlt,
              border: `1px solid ${C.outline}`,
              borderRadius: 16,
              opacity: p2,
              transform: `translateY(${(1 - p2) * 18}px)`,
            }}
          >
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 42, color: C.ink }}>
              PipeWire Audio & Wake-on-LAN
            </div>
            <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 8 }}>
              Truyền âm thanh Opus trực tiếp từ hệ thống
            </div>
          </div>
        </div>

        <div style={{ fontFamily: serifItalic, fontSize: 36, color: C.inkMuted }}>
          Sẵn sàng cho bước cài đặt thực tế
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};
