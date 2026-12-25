import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import {
  CONTENT_W,
  Sfx,
  TYPE_DELAY,
  easeOut,
  typingFrames,
} from "../../../kit";
import { DocTerminal } from "../components/DocTerminal";
import {
  ChapterPlate,
  DocFootage,
  LowerThird,
  NumberPlate,
  RepoMark,
  SafeFrame,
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

export const S7_CMDS = [
  "sudo apt install ./tailremote*amd64.deb",
  "systemctl --user enable --now tailremote-host.service",
];

export const S8_CMDS = [
  "tailremote up",
  "tailremote direct on",
];

export const S9_CMDS = [
  "tailremote display add --width 1920 --height 1080 --hidpi",
  "tailremote status",
];

// ============================================================================
// SCENE 7 — SETUP STEP 1: INSTALL .DEB & SYSTEMD SERVICE (66.66s – 74.56s, 474f)
// "Cài trên Ubuntu hay Debian cực gọn, anh em tải file deb từ trang releases
//  về rồi bật systemd user service lên."
// ============================================================================
export const Scene7Install: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s7;
  const c1 = snapLocal(MAP.beats, start, 76, 62, 90);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 7a: Chapter intertitle 01 */}
      <Sequence from={0} durationInFrames={c1}>
        <ChapterPlate
          stepNumber="01"
          title="Cài gói và bật service"
          subtitle="Ubuntu 24.04+ · Debian (amd64 & arm64)"
          accent={C.tailremote}
        />
      </Sequence>

      {/* 7b: Documentary terminal session over dimmed server rack footage */}
      <Sequence from={c1} durationInFrames={totalLen - c1}>
        <S7TerminalShot len={totalLen - c1} startGlobal={start + c1} />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(S7_CMDS)} volume={0.28} />
      </Sequence>
    </AbsoluteFill>
  );
};

const S7TerminalShot: React.FC<{ len: number; startGlobal: number }> = ({ len, startGlobal }) => {
  const frame = useCurrentFrame();
  const note1 = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const note2 = interpolate(frame, [118, 134], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const note3 = interpolate(frame, [224, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <AbsoluteFill>
      <DocFootage
        file={FOOTAGE.serverRack}
        clipDurationSec={24}
        shotFrames={len}
        sceneStartGlobal={startGlobal}
        trimBeforeSec={14}
        dim={0.78}
      />
      <SafeFrame
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 36, color: C.tailremote }}>
            Bước 1 / 3
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.15,
              color: C.ink,
              marginTop: 8,
              textWrap: "balance",
            }}
          >
            Cài gói và bật service
          </div>
        </div>

        <div
          style={{
            border: `1px solid ${C.outline}`,
            borderRadius: 28,
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
          }}
        >
          <DocTerminal
            cmds={S7_CMDS}
            width={CONTENT_W - 16}
            fontSize={34}
            minHeight={340}
            bg="#0E1218"
            fg={C.ink}
            accent={C.tailremote}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              padding: "24px 26px",
              backgroundColor: "rgba(17, 21, 27, 0.92)",
              border: `1px solid ${C.outline}`,
              borderLeft: `5px solid ${C.tailremote}`,
              borderRadius: 14,
              opacity: note1,
              transform: `translateY(${(1 - note1) * 14}px)`,
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.ink }}>
              Tải file .deb từ GitHub Releases
            </div>
            <div style={{ fontFamily: mono, fontSize: 34, color: C.inkSoft, marginTop: 6 }}>
              Hỗ trợ bản amd64 và arm64
            </div>
          </div>

          <div
            style={{
              padding: "24px 26px",
              backgroundColor: "rgba(17, 21, 27, 0.92)",
              border: `1px solid ${C.outline}`,
              borderLeft: `5px solid ${note3 > 0.5 ? C.tailremote : C.inkSoft}`,
              borderRadius: 14,
              opacity: note2,
              transform: `translateY(${(1 - note2) * 14}px)`,
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.ink }}>
              Kích hoạt systemd user service
            </div>
            <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 6 }}>
              Tự chạy nền trong phiên Wayland
            </div>
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 8 — SETUP STEP 2: TAILREMOTE UP & DIRECT ON (74.56s – 82.46s, 474f)
// "Tiếp theo chạy tailremote up để mở link HTTPS qua Tailscale.
//  Còn nếu dùng mạng LAN nội bộ thì bật chế độ direct."
// ============================================================================
export const Scene8Connect: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s8;
  const c1 = snapLocal(MAP.beats, start, 72, 60, 86);
  const c2 = snapLocal(MAP.beats, start, 356, 340, 376);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 8a: Chapter intertitle 02 */}
      <Sequence from={0} durationInFrames={c1}>
        <ChapterPlate
          stepNumber="02"
          title="Mở kết nối hoặc LAN"
          subtitle="Tailscale HTTPS 7443 · Direct Network 7444"
          accent={C.tailremote}
        />
      </Sequence>

      {/* 8b: Terminal typing + port callouts */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <S8TerminalShot />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(S8_CMDS)} volume={0.28} />
      </Sequence>

      {/* 8c: Stark black split recap of Ports 7443 & 7444 */}
      <Sequence from={c2} durationInFrames={totalLen - c2}>
        <S8PortSplitRecap />
      </Sequence>
    </AbsoluteFill>
  );
};

const S8TerminalShot: React.FC = () => {
  const frame = useCurrentFrame();
  const card1 = interpolate(frame, [30, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const card2 = interpolate(frame, [130, 148], [0, 1], {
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
        <div>
          <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 36, color: C.tailremote }}>
            Bước 2 / 3
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.15,
              color: C.ink,
              marginTop: 8,
              textWrap: "balance",
            }}
          >
            Mở kết nối Tailscale hoặc LAN
          </div>
        </div>

        <div
          style={{
            border: `1px solid ${C.outline}`,
            borderRadius: 28,
            boxShadow: "0 20px 54px rgba(0, 0, 0, 0.5)",
          }}
        >
          <DocTerminal
            cmds={S8_CMDS}
            width={CONTENT_W - 16}
            fontSize={40}
            minHeight={260}
            bg="#0E1218"
            fg={C.ink}
            accent={C.tailremote}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              padding: "26px 28px",
              backgroundColor: C.surface,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.tailremote}`,
              borderRadius: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: card1,
              transform: `translateY(${(1 - card1) * 16}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 40, color: C.ink }}>
                Mở URL Tailscale HTTPS
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 4 }}>
                Tự cấp chứng chỉ HTTPS
              </div>
            </div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 48, color: C.tailremote }}>
              7443
            </div>
          </div>

          <div
            style={{
              padding: "26px 28px",
              backgroundColor: C.surface,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.sunshine}`,
              borderRadius: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: card2,
              transform: `translateY(${(1 - card2) * 16}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 40, color: C.ink }}>
                Chế độ Direct Network
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 4 }}>
                Dùng thẳng qua LAN / VPN
              </div>
            </div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 48, color: C.sunshine }}>
              7444
            </div>
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S8PortSplitRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {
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
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, color: C.ink }}>
          Ghi nhớ hai cổng kết nối
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 48,
            opacity: p,
            transform: `scale(${0.95 + p * 0.05})`,
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 148, lineHeight: 0.95, color: C.tailremote }}>
              7443
            </div>
            <div style={{ width: "100%", height: 2, backgroundColor: C.rule, margin: "18px 0" }} />
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
              Tailscale Serve · HTTPS
            </div>
          </div>

          <div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 148, lineHeight: 0.95, color: C.sunshine }}>
              7444
            </div>
            <div style={{ width: "100%", height: 2, backgroundColor: C.rule, margin: "18px 0" }} />
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
              Direct Network · LAN nội bộ
            </div>
          </div>
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Mở link trên trình duyệt hoặc quét QR từ điện thoại
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 9 — SETUP STEP 3: HEADLESS VIRTUAL DISPLAY (82.46s – 89.71s, 435f)
// "Với server không gắn màn hình, anh em tạo luôn màn hình ảo không cần
//  driver ngoài, rồi kiểm tra trạng thái."
// ============================================================================
export const Scene9VirtualDisplay: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s9;
  const c1 = snapLocal(MAP.beats, start, 70, 58, 84);
  const c2 = snapLocal(MAP.beats, start, 330, 314, 348);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 9a: Chapter intertitle 03 */}
      <Sequence from={0} durationInFrames={c1}>
        <ChapterPlate
          stepNumber="03"
          title="Tạo màn hình ảo cho server"
          subtitle="Server không màn hình · Không cần driver ngoài"
          accent={C.tailremote}
        />
      </Sequence>

      {/* 9b: Terminal + Animated 1920x1080 HiDPI virtual display schematic */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <S9VirtualDisplayTerminal />
        <Sfx id="typing" at={TYPE_DELAY} frames={typingFrames(S9_CMDS)} volume={0.28} />
      </Sequence>

      {/* 9c: Server rack closing shot */}
      <Sequence from={c2} durationInFrames={totalLen - c2}>
        <DocFootage
          file={FOOTAGE.serverRack}
          clipDurationSec={24}
          shotFrames={totalLen - c2}
          sceneStartGlobal={start + c2}
          trimBeforeSec={4}
          dim={0.44}
          pushStart={1.03}
          pushEnd={1.1}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <LowerThird
            headline="Kiểm tra peer, codec và Direct P2P"
            subline="Tất cả hiển thị gọn trong lệnh tailremote status"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>
    </AbsoluteFill>
  );
};

const S9VirtualDisplayTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const displayP = interpolate(frame, [42, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const statusP = interpolate(frame, [72, 88], [0, 1], {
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
        <div>
          <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 36, color: C.tailremote }}>
            Bước 3 / 3 · Headless
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 52,
              lineHeight: 1.15,
              color: C.ink,
              marginTop: 8,
              textWrap: "balance",
            }}
          >
            Tạo màn hình ảo không cần driver
          </div>
        </div>

        <div
          style={{
            border: `1px solid ${C.outline}`,
            borderRadius: 28,
            boxShadow: "0 20px 54px rgba(0, 0, 0, 0.5)",
          }}
        >
          <DocTerminal
            cmds={S9_CMDS}
            width={CONTENT_W - 16}
            fontSize={34}
            minHeight={310}
            bg="#0E1218"
            fg={C.ink}
            accent={C.tailremote}
          />
        </div>

        {/* Virtual display blueprint card */}
        <div
          style={{
            padding: "30px 30px",
            backgroundColor: C.surface,
            border: `2px dashed ${displayP > 0.5 ? C.tailremote : C.outline}`,
            borderRadius: 18,
            opacity: displayP,
            transform: `scale(${0.95 + displayP * 0.05})`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div
              style={{
                fontFamily: mono,
                fontWeight: 700,
                fontSize: 48,
                color: C.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              1920 × 1080
            </div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 38, color: C.tailremote }}>
              HiDPI
            </div>
          </div>
          <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 12 }}>
            Tạo trực tiếp trên Wayland · Không cần driver ngoài
          </div>
          <div
            style={{
              marginTop: 18,
              paddingTop: 16,
              borderTop: `1px solid ${C.rule}`,
              fontFamily: mono,
              fontSize: 34,
              color: C.ink,
              opacity: statusP,
            }}
          >
            status: Peers · Codec · Direct P2P
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 — FIREWALL UDP & AVOIDING DERP RELAY (89.71s – 99.52s, 588f)
// "Nhớ mở tường lửa TCP 7443 và UDP nhé, vì bị chặn UDP là Tailscale đẩy
//  qua DERP relay, khiến hình giật ngay."
// ============================================================================
export const Scene10FirewallDerp: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s10;
  const c1 = snapLocal(MAP.beats, start, 82, 68, 96);
  const c2 = snapLocal(MAP.beats, start, 172, 156, 188);
  const c3 = snapLocal(MAP.beats, start, 344, 326, 360);
  const c4 = snapLocal(MAP.beats, start, 472, 456, 488);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 10a: Urgent huge-on-black UDP warning */}
      <Sequence from={0} durationInFrames={c1}>
        <NumberPlate
          value="UDP"
          monoValue
          context="Cảnh báo tường lửa & NAT"
          accent={C.warning}
          caption="Mở tường lửa tránh rơi vào DERP"
          detail="Chặn UDP sẽ khiến luồng video đi vòng và giật lag"
          valueSize={204}
        />
      </Sequence>

      {/* 10b: Firewall port rules over server rack footage */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <DocFootage
          file={FOOTAGE.serverRack}
          clipDurationSec={24}
          shotFrames={c2 - c1}
          sceneStartGlobal={start + c1}
          trimBeforeSec={12}
          dim={0.52}
        />
        <SafeFrame
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, color: C.ink }}>
            Quy tắc tường lửa cần mở
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                padding: "28px 30px",
                backgroundColor: "rgba(17, 21, 27, 0.92)",
                border: `1px solid ${C.outline}`,
                borderLeft: `6px solid ${C.ink}`,
                borderRadius: 16,
              }}
            >
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 48, color: C.ink }}>
                TCP 7443
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 6 }}>
                Giao diện web HTTPS Tailscale Serve
              </div>
            </div>

            <div
              style={{
                padding: "28px 30px",
                backgroundColor: "rgba(17, 21, 27, 0.92)",
                border: `1px solid ${C.outline}`,
                borderLeft: `6px solid ${C.tailremote}`,
                borderRadius: 16,
              }}
            >
              <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 48, color: C.tailremote }}>
                UDP ephemeral (udp:*)
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 6 }}>
                Luồng media WebRTC truyền thẳng P2P
              </div>
            </div>
          </div>

          <div style={{ fontFamily: serifItalic, fontSize: 36, color: C.inkSoft }}>
            Áp dụng cho cả firewall host và Tailscale grants
          </div>
        </SafeFrame>
      </Sequence>

      {/* 10c: TailRemote signal bar comparison — Green Direct P2P vs Orange DERP */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <S10SignalBars />
      </Sequence>

      {/* 10d: Visual path schematic — Direct P2P vs DERP Relay detour */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <S10PathContrast />
      </Sequence>

      {/* 10e: Stark black takeaway */}
      <Sequence from={c4} durationInFrames={totalLen - c4}>
        <NumberPlate
          value="7443"
          unit="+ UDP"
          monoValue
          context="Tường lửa · Tailscale Grants"
          accent={C.tailremote}
          caption="Mở đủ hai cổng để giữ Direct P2P"
          detail="Bật IPv6 hoặc UPnP / mở UDP 41641 nếu gặp double NAT"
          valueSize={148}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

const SignalBars: React.FC<{ color: string; lit: number }> = ({ color, lit }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 52 }}>
    {[22, 36, 52].map((h, i) => (
      <div
        key={h}
        style={{
          width: 14,
          height: h,
          borderRadius: 4,
          backgroundColor: i < lit ? color : "rgba(255, 255, 255, 0.16)",
        }}
      />
    ))}
  </div>
);

const S10SignalBars: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const p2 = interpolate(frame, [78, 94], [0, 1], {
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
          Trạng thái tín hiệu trên TailRemote
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {/* Direct P2P Green */}
          <div
            style={{
              padding: "36px 32px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: `1px solid ${C.tailremote}`,
              borderRadius: 18,
              opacity: p1,
              transform: `translateY(${(1 - p1) * 18}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 48, color: C.ink }}>
                Xanh lá: Direct P2P
              </div>
              <SignalBars color={C.tailremote} lit={3} />
            </div>
            <div style={{ fontFamily: sans, fontSize: 36, color: C.inkSoft, marginTop: 14 }}>
              Kết nối thẳng qua UDP WireGuard · Hình ảnh mượt
            </div>
          </div>

          {/* DERP Relay Orange */}
          <div
            style={{
              padding: "36px 32px",
              backgroundColor: "rgba(234, 88, 12, 0.14)",
              border: `1px solid ${C.warning}`,
              borderRadius: 18,
              opacity: p2,
              transform: `translateY(${(1 - p2) * 18}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 48, color: C.ink }}>
                Cam (DERP): Qua relay
              </div>
              <SignalBars color={C.warning} lit={1} />
            </div>
            <div style={{ fontFamily: sans, fontSize: 36, color: C.inkSoft, marginTop: 14 }}>
              UDP bị chặn · Đi vòng qua máy chủ relay, hình giật ngay
            </div>
          </div>
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Kiểm tra ngay bằng lệnh tailremote status
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S10PathContrast: React.FC = () => {
  const frame = useCurrentFrame();
  const directDraw = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const relayDraw = interpolate(frame, [52, 92], [0, 1], {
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
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, color: C.ink, textWrap: "balance" }}>
          Vì sao bị chặn UDP lại gây giật?
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 60 }}>
          {/* Direct path */}
          <div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 38, color: C.tailremote, marginBottom: 18 }}>
              Direct P2P · Đi thẳng
            </div>
            <svg width="760" height="110" viewBox="0 0 760 110">
              <circle cx="34" cy="55" r="24" fill={C.surface} stroke={C.tailremote} strokeWidth="5" />
              <circle cx="726" cy="55" r="24" fill={C.surface} stroke={C.tailremote} strokeWidth="5" />
              <line
                x1="64"
                y1="55"
                x2={64 + 632 * directDraw}
                y2="55"
                stroke={C.tailremote}
                strokeWidth="8"
                strokeLinecap="round"
              />
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: sans, fontSize: 34, color: C.inkSoft }}>
              <span>Máy khách</span>
              <span>Linux Host</span>
            </div>
          </div>

          {/* DERP Detour path */}
          <div style={{ opacity: frame >= 44 ? 1 : 0.2 }}>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 38, color: C.warning, marginBottom: 18 }}>
              DERP Relay · Đi vòng trung gian
            </div>
            <svg width="760" height="220" viewBox="0 0 760 220">
              <circle cx="34" cy="175" r="24" fill={C.surface} stroke={C.warning} strokeWidth="5" />
              <rect
                x="291"
                y="18"
                width="178"
                height="68"
                rx="14"
                fill="rgba(234, 88, 12, 0.2)"
                stroke={C.warning}
                strokeWidth="4"
              />
              <text
                x="380"
                y="63"
                textAnchor="middle"
                fill={C.ink}
                fontSize="34"
                fontFamily={mono}
                fontWeight="700"
              >
                DERP
              </text>
              <circle cx="726" cy="175" r="24" fill={C.surface} stroke={C.warning} strokeWidth="5" />
              <polyline
                points="58,162 291,56"
                fill="none"
                stroke={C.warning}
                strokeWidth="7"
                strokeDasharray="300"
                strokeDashoffset={300 * (1 - Math.min(1, relayDraw * 2))}
              />
              <polyline
                points="469,56 702,162"
                fill="none"
                stroke={C.warning}
                strokeWidth="7"
                strokeDasharray="300"
                strokeDashoffset={300 * (1 - Math.max(0, relayDraw * 2 - 1))}
              />
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: sans, fontSize: 34, color: C.inkSoft }}>
              <span>Độ trễ tăng cao</span>
              <span>Hình giật lag</span>
            </div>
          </div>
        </div>

        <div style={{ fontFamily: sans, fontSize: 36, color: C.inkMuted }}>
          Mở TCP 7443 và UDP ephemeral
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 11 — OUTRO: SAVE & FOLLOW (99.52s – 111.01s, 689 frames)
// "Anh em lưu video lại để cuối tuần vọc homelab và follow kênh nhé.
//  Chứ công cụ 0.5 MB mà kéo 120fps trên trình duyệt thế này đáng thử lắm."
// Footage devDesk is 5s -> DocFootage loops it automatically so it never freezes!
// ============================================================================
export const Scene11Outro: React.FC<{ totalLen: number }> = ({ totalLen }) => {
  const start = SCENE_START.s11;
  const c1 = snapLocal(MAP.beats, start, 90, 76, 104);
  const c2 = snapLocal(MAP.beats, start, 192, 178, 208);
  const c3 = snapLocal(MAP.beats, start, 306, 290, 322);
  const c4 = snapLocal(MAP.downbeats, start, 480, 460, 504);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {/* 11a: Developer at desk footage (looped) */}
      <Sequence from={0} durationInFrames={c1}>
        <DocFootage
          file={FOOTAGE.devDesk}
          clipDurationSec={5}
          shotFrames={c1}
          sceneStartGlobal={start}
          trimBeforeSec={0}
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
            headline="Lưu lại để thử trên homelab"
            subline="Cuối tuần dựng nhanh trên Linux Wayland"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 11b: Huge on black recap — 0.5 MB · 120fps */}
      <Sequence from={c1} durationInFrames={c2 - c1}>
        <NumberPlate
          value="0.5 MB"
          context="Tóm tắt · TailRemote"
          accent={C.tailremote}
          logo={AVATARS.tailremote}
          caption="Kéo tới 120fps trên trình duyệt"
          detail="TailRemote · 16.508 ★ GitHub · AGPL-3.0"
          valueSize={164}
        />
      </Sequence>

      {/* 11c: Developer desk second angle */}
      <Sequence from={c2} durationInFrames={c3 - c2}>
        <DocFootage
          file={FOOTAGE.devDesk}
          clipDurationSec={5}
          shotFrames={c3 - c2}
          sceneStartGlobal={start + c2}
          trimBeforeSec={1.5}
          objectPosition="60% 45%"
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
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <RepoMark file={AVATARS.tailremote} size={78} />
            <div>
              <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
                TailRemote
              </div>
              <div style={{ fontFamily: mono, fontSize: 34, color: C.inkSoft }}>
                Thuần C11 · Tailscale & LAN
              </div>
            </div>
          </div>

          <LowerThird
            headline="Đáng thử cho mọi homelab Linux"
            subline="Nhẹ gọn · Không cài app viewer · Miễn phí"
            accent={C.tailremote}
          />
        </SafeFrame>
      </Sequence>

      {/* 11d: Action checklist — Save & Follow */}
      <Sequence from={c3} durationInFrames={c4 - c3}>
        <S11ActionCard />
      </Sequence>

      {/* 11e: Quiet documentary closing plate on black (ends on downbeat, music fades) */}
      <Sequence from={c4} durationInFrames={totalLen - c4}>
        <S11ClosingPlate />
      </Sequence>
    </AbsoluteFill>
  );
};

const S11ActionCard: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const p2 = interpolate(frame, [20, 34], [0, 1], {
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
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 56, color: C.ink, textWrap: "balance" }}>
          Lưu lại để thử trên homelab
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div
            style={{
              padding: "34px 32px",
              backgroundColor: C.surface,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.tailremote}`,
              borderRadius: 16,
              opacity: p1,
              transform: `translateY(${(1 - p1) * 18}px)`,
            }}
          >
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
              Lưu video để test cuối tuần
            </div>
            <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 8 }}>
              Đủ 3 bước cài, mở cổng 7443/7444 và màn hình ảo
            </div>
          </div>

          <div
            style={{
              padding: "34px 32px",
              backgroundColor: C.surface,
              border: `1px solid ${C.outline}`,
              borderLeft: `6px solid ${C.ink}`,
              borderRadius: 16,
              opacity: p2,
              transform: `translateY(${(1 - p2) * 18}px)`,
            }}
          >
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink, textWrap: "balance" }}>
              Follow để xem thêm tool homelab
            </div>
            <div style={{ fontFamily: sans, fontSize: 34, color: C.inkSoft, marginTop: 8 }}>
              Cập nhật công cụ tự host Linux gọn nhẹ hàng tuần
            </div>
          </div>
        </div>

        <div style={{ fontFamily: mono, fontSize: 34, color: C.tailremote }}>
          github.com/LewisOrton/tailremote
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const S11ClosingPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 18], [0, 1], {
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
          alignItems: "flex-start",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: p }}>
          <RepoMark file={AVATARS.tailremote} size={92} />
          <div>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 52, color: C.ink }}>
              TailRemote
            </div>
            <div style={{ fontFamily: mono, fontSize: 34, color: C.inkSoft }}>
              AGPL-3.0 · 16.508 ★
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: p,
            transform: `scale(${0.96 + p * 0.04})`,
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              fontFamily: serif,
              fontWeight: 900,
              fontSize: 136,
              lineHeight: 0.98,
              color: C.ink,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            0.5 MB
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 900,
              fontSize: 120,
              lineHeight: 1.0,
              color: C.tailremote,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            120fps
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 50,
              lineHeight: 1.15,
              color: C.inkSoft,
            }}
          >
            Chạy ngay trên trình duyệt
          </div>
        </div>

        <div style={{ width: "100%", borderTop: `1px solid ${C.rule}`, paddingTop: 26, opacity: p }}>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
            Lưu video và follow kênh
          </div>
          <div style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted, marginTop: 8 }}>
            Xem thêm các tool tự host Linux & Homelab
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};
