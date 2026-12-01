import { interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, mono, sans } from "../../kit";
import { C, FOOTAGE_SERVER, PHOTO, display } from "./palette";
import { BrandMark, CheckMark, LowerThird, ProjectCard, Stage, pAt, type BgShot } from "./components";
import { siRust } from "simple-icons";

export const TICKER_1 = [
  "OPEN-GPU-KERNEL-MODULES: 17,663 SAO",
  "CHỈ HỖ TRỢ TURING TRỞ LÊN",
  "DRIVER ĐÓNG: MÃ NGUỒN KHÉP KÍN",
  "NOUVEAU THIẾU HỖ TRỢ CUDA",
];
export const TICKER_2 = [
  "NVDRIVER: 1,628 SAO",
  "RUST #![NO_STD]",
  "MODULE NVIDIA_RS.KO",
  "KIỂM TOÁN KERNEL ABI 10/10",
  "USERSPACE NVIDIA KHÔNG CHỈNH SỬA",
];
export const TICKER_3 = [
  "TESLA V100: HBM2 1107 MHZ",
  "+26.2% BĂNG THÔNG",
  "1,041.7 GB/S MỖI CARD",
  "RESIZABLE BAR1 MẶC ĐỊNH",
  "PCIE P2P",
  "CẢM BIẾN /SYS/CLASS/HWMON",
];

const serverShots: BgShot[] = [
  { src: FOOTAGE_SERVER, video: true, from: 0, to: 90, pos: "50% 22%", zoom: [1.12, 1.16] },
  { src: FOOTAGE_SERVER, video: true, from: 90, to: 180, pos: "50% 36%", zoom: [1.22, 1.26] },
  { src: FOOTAGE_SERVER, video: true, from: 180, to: 270, pos: "50% 18%", zoom: [1.32, 1.36] },
  { src: FOOTAGE_SERVER, video: true, from: 270, to: 330, pos: "50% 44%", zoom: [1.18, 1.22] },
];

const s2Shots: BgShot[] = [
  { src: PHOTO.server, from: 0, to: 110, pos: "50% 35%", zoom: [1.08, 1.14] },
  { src: PHOTO.server, from: 110, to: 229, pos: "45% 58%", zoom: [1.22, 1.28] },
  { src: PHOTO.server, from: 229, to: 360, pos: "52% 20%", zoom: [1.12, 1.18] },
  { src: PHOTO.server, from: 360, to: 488, pos: "55% 68%", zoom: [1.24, 1.3] },
];

const s3Shots: BgShot[] = [
  { src: PHOTO.code, from: 0, to: 133, pos: "50% 30%", zoom: [1.08, 1.15] },
  { src: PHOTO.code, from: 133, to: 264, pos: "42% 20%", zoom: [1.3, 1.36] },
  { src: PHOTO.code, from: 264, to: 394, pos: "55% 55%", zoom: [1.14, 1.2] },
  { src: PHOTO.code, from: 394, to: 523, pos: "45% 72%", zoom: [1.28, 1.34] },
];

const s4Shots: BgShot[] = [
  { src: PHOTO.code, from: 0, to: 133, pos: "60% 20%", zoom: [1.28, 1.34] },
  { src: PHOTO.code, from: 133, to: 264, pos: "50% 42%", zoom: [1.12, 1.18] },
  { src: PHOTO.code, from: 264, to: 395, pos: "50% 82%", zoom: [1.16, 1.22] },
  { src: PHOTO.code, from: 395, to: 507, pos: "40% 55%", zoom: [1.3, 1.36] },
];

const s5Shots: BgShot[] = [
  { src: PHOTO.code, from: 0, to: 150, pos: "50% 24%", zoom: [1.08, 1.14] },
  { src: PHOTO.code, from: 150, to: 281, pos: "55% 50%", zoom: [1.18, 1.24] },
  { src: PHOTO.code, from: 281, to: 412, pos: "50% 78%", zoom: [1.14, 1.2] },
  { src: PHOTO.code, from: 412, to: 543, pos: "45% 35%", zoom: [1.25, 1.3] },
  { src: PHOTO.code, from: 543, to: 661, pos: "55% 85%", zoom: [1.2, 1.26] },
];

const lineIn = (p: number, dy = 44) => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dy}px)`,
});

// ---------------------------------------------------------------------------
// s1 — cold open. Brand, 1/3, giant question headline over the datacenter footage.

export const S1: React.FC<{ len: number; start: number }> = ({ len, start }) => {
  const f = useCurrentFrame();
  const l1 = pAt(f, 0, 16);
  const l2 = pAt(f, 20, 16);
  const l3 = pAt(f, 40, 16);
  const rule = pAt(f, 30, 14);
  return (
    <Stage
      shots={serverShots}
      story={1}
      start={start}
      storyStart={0}
      barText="CUDA KHÔNG CẦN DRIVER"
      barOffset={140}
      storyLabel="VẤN ĐỀ"
      ticker={TICKER_1}
      brand
      counterTop={250}
      dark={0.5}
    >
      <div style={{ position: "absolute", top: 210, left: 0, right: 0 }}>
        <div style={{ height: 5, width: 132, background: C.red, transform: `scaleX(${rule})`, transformOrigin: "left" }} />
        <div
          style={{
            ...lineIn(l1, 70),
            fontFamily: display,
            fontWeight: 900,
            fontSize: 156,
            lineHeight: 0.84,
            letterSpacing: "-0.045em",
            color: C.white,
            marginTop: 22,
          }}
        >
          CUDA
        </div>
        <div
          style={{
            ...lineIn(l2, 60),
            fontFamily: display,
            fontWeight: 900,
            fontSize: 108,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            color: C.white,
          }}
        >
          KHÔNG CẦN
        </div>
        <div
          style={{
            ...lineIn(l3, 50),
            fontFamily: display,
            fontWeight: 900,
            fontSize: 92,
            lineHeight: 0.94,
            letterSpacing: "-0.035em",
            color: C.red,
          }}
        >
          DRIVER ĐÓNG?
        </div>
      </div>
      <LowerThird
        at={40}
        until={len - 8}
        label="TRÊN LINUX"
        title="GPU Nvidia chạy PyTorch"
        lines={["Không dùng driver đóng độc quyền"]}
        titleSize={60}
      />
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s2 — the official driver: proprietary, then the Turing cutoff.

export const S2: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const arch = pAt(f, 300, 12);
  const row1 = pAt(f, 300, 12);
  const row2 = pAt(f, 345, 12);
  const verdict = pAt(f, 430, 12);
  return (
    <Stage
      shots={s2Shots}
      story={1}
      start={start}
      storyStart={0}
      barText="DRIVER MỞ: CHỈ TỪ TURING"
      storyLabel="VẤN ĐỀ"
      ticker={TICKER_1}
    >
      <LowerThird
        at={8}
        until={176}
        label="DRIVER NHÂN"
        title="Driver đóng"
        lines={["Mã nguồn khép kín"]}
        titleSize={62}
      />
      <ProjectCard
        at={229}
        name="open-gpu-kernel-modules"
        owner="NVIDIA"
        avatar="repos/NVIDIA.png"
        stars={17663}
        language="C"
        top={230}
        nameSize={56}
      />
      <div style={{ position: "absolute", top: 560, left: 0, width: CONTENT_W, opacity: arch }}>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>HỖ TRỢ KIẾN TRÚC</div>
        <div
          style={{
            marginTop: 16,
            borderTop: `2px solid ${C.line}`,
            paddingTop: 16,
            opacity: row1,
            transform: `translateY(${(1 - row1) * 18}px)`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.steelDim }}>TRƯỚC TURING</div>
          <div
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: 46,
              color: C.steelDim,
              textDecoration: "line-through",
              textDecorationColor: C.red,
              textDecorationThickness: 4,
              marginTop: 4,
            }}
          >
            Maxwell, Pascal, Volta
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            borderTop: `2px solid ${C.red}`,
            paddingTop: 16,
            opacity: row2,
            transform: `translateY(${(1 - row2) * 18}px)`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>TỪ TURING TRỞ LÊN</div>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 46, color: C.white, marginTop: 4 }}>
            Turing, Ampere, Ada, Blackwell
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 92,
          fontFamily: display,
          fontWeight: 800,
          fontSize: 54,
          color: C.white,
          opacity: verdict,
          transform: `translateY(${(1 - verdict) * 18}px)`,
        }}
      >
        Không hỗ trợ card cũ
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s3 — Nouveau lacks CUDA; nvdriver arrives as a drop-in replacement.

export const S3: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const stamp = pAt(f, 90, 12);
  const stampOut = interpolate(f, [232, 252], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const swap = pAt(f, 394, 12);
  const open = pAt(f, 330, 12);
  return (
    <Stage
      shots={s3Shots}
      story={2}
      start={start}
      storyStart={818}
      barText="NVDRIVER THAY NVIDIA.KO"
      storyLabel="DỰ ÁN"
      ticker={TICKER_2}
      dark={0.58}
    >
      <LowerThird
        at={6}
        until={230}
        label="ĐỐI THỦ"
        title="Nouveau thiếu CUDA"
        lines={["Không đủ hỗ trợ CUDA"]}
        titleSize={58}
      />
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 0,
          opacity: stamp * stampOut,
          transform: `translateY(${(1 - stamp) * 24}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>NOUVEAU</div>
        <div
          style={{
            fontFamily: display,
            fontWeight: 900,
            fontSize: 148,
            color: C.white,
            textDecoration: "line-through",
            textDecorationColor: C.red,
            textDecorationThickness: 9,
            lineHeight: 1,
            marginTop: 6,
            letterSpacing: "-0.03em",
          }}
        >
          CUDA
        </div>
      </div>
      <ProjectCard
        at={264}
        name="nvdriver"
        owner="QuixiAI"
        avatar="repos/QuixiAI.png"
        avatarFit="cover"
        stars={1628}
        language="Rust"
        top={238}
        nameSize={84}
      />
      <div style={{ position: "absolute", top: 540, left: 0, width: CONTENT_W, opacity: swap }}>
        <div style={{ display: "flex", width: CONTENT_W, borderTop: `3px solid ${C.red}` }}>
          <div style={{ flex: 1, boxSizing: "border-box", padding: "16px 18px", background: "rgba(4,13,26,0.9)" }}>
            <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.steelDim }}>DRIVER ĐÓNG</div>
            <div
              style={{
                fontFamily: mono,
                fontSize: 48,
                fontWeight: 700,
                color: C.steel,
                marginTop: 8,
                textDecoration: "line-through",
                textDecorationColor: C.red,
                textDecorationThickness: 4,
              }}
            >
              nvidia.ko
            </div>
          </div>
          <div style={{ width: 8, background: C.red }} />
          <div style={{ flex: 1, boxSizing: "border-box", padding: "16px 18px", background: "rgba(4,13,26,0.9)" }}>
            <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>THAY THẾ</div>
            <div style={{ fontFamily: mono, fontSize: 48, fontWeight: 700, color: C.white, marginTop: 8 }}>
              nvidia_rs.ko
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 770,
          fontFamily: display,
          fontWeight: 800,
          fontSize: 70,
          lineHeight: 1,
          color: C.white,
          opacity: open,
          transform: `translateY(${(1 - open) * 20}px)`,
        }}
      >
        Thay thế trực tiếp
        <div style={{ height: 5, width: 420, background: C.red, marginTop: 14 }} />
        <div style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.red, marginTop: 14 }}>MÃ NGUỒN MỞ</div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s4 — pure Rust, no_std, the kernel module and its ABI audit.

export const S4: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const rust = pAt(f, 60, 14);
  const mod = pAt(f, 212, 12);
  const modBig = pAt(f, 264, 14);
  const audit = pAt(f, 330, 12);
  const a1 = pAt(f, 360, 10);
  const a2 = pAt(f, 390, 10);
  const a3 = pAt(f, 420, 10);
  const a4 = pAt(f, 450, 10);
  const rows = [
    { p: a1, text: "GOT relocations: 0" },
    { p: a2, text: "SIMD / x87: 0" },
    { p: a3, text: "memcpy / memset: 0" },
    { p: a4, text: "Stack frame ≤ 1,024 B" },
  ];
  return (
    <Stage
      shots={s4Shots}
      story={2}
      start={start}
      storyStart={818}
      barText="RUST NO_STD: NVIDIA_RS"
      storyLabel="DỰ ÁN"
      ticker={TICKER_2}
      dark={0.58}
    >
      <div style={{ position: "absolute", top: 90, left: 0, width: CONTENT_W, opacity: rust }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <BrandMark path={siRust.path} color={C.white} size={84} />
          <div style={{ fontFamily: display, fontWeight: 900, fontSize: 92, lineHeight: 1, color: C.white, letterSpacing: "-0.03em" }}>
            RUST
          </div>
        </div>
        <div style={{ fontFamily: mono, fontSize: 70, fontWeight: 700, color: C.red, marginTop: 10 }}>#![no_std]</div>
        <div style={{ fontFamily: sans, fontSize: 40, fontWeight: 500, color: C.steel, marginTop: 8 }}>
          Không dùng thư viện chuẩn
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          opacity: mod,
          transform: `translateY(${(1 - mod) * 16}px)`,
          fontFamily: mono,
          fontSize: 40,
          fontWeight: 700,
          color: C.steel,
        }}
      >
        Module nhân Linux
      </div>
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 0,
          opacity: modBig,
          transform: `translateY(${(1 - modBig) * 22}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 84, fontWeight: 700, color: C.white, letterSpacing: "-0.02em" }}>
          nvidia_rs.ko
        </div>
        <div style={{ height: 5, width: 560, background: C.red, marginTop: 8, transform: `scaleX(${modBig})`, transformOrigin: "left" }} />
      </div>
      <div style={{ position: "absolute", top: 575, left: 0, width: CONTENT_W, opacity: audit }}>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>KIỂM TOÁN KERNEL ABI</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 4 }}>
          <span style={{ fontFamily: display, fontWeight: 900, fontSize: 112, color: C.white, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
            10/10
          </span>
          <span style={{ fontFamily: sans, fontSize: 38, color: C.steel }}>đạt chuẩn</span>
        </div>
        <div style={{ marginTop: 18, borderTop: `2px solid ${C.line}` }}>
          {rows.map((row) => (
            <div
              key={row.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                height: 62,
                borderBottom: `1px solid rgba(247,255,255,0.12)`,
                opacity: row.p,
                transform: `translateX(${(1 - row.p) * -18}px)`,
              }}
            >
              <CheckMark size={30} color={C.red} />
              <span style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.white }}>{row.text}</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s5 — unmodified NVIDIA userspace. The inventory fills as the voice lists it.

export const S5: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const header = pAt(f, 16, 12);
  const stack = pAt(f, 100, 12);
  const listHead = pAt(f, 210, 10);
  const items = [
    { name: "CUDA", at: 340 },
    { name: "cuDNN", at: 360 },
    { name: "PyTorch", at: 380 },
    { name: "NCCL", at: 400 },
    { name: "llama.cpp", at: 420 },
    { name: "nvidia-smi", at: 450 },
    { name: "NVENC", at: 480 },
  ];
  const zero = pAt(f, 543, 14);
  return (
    <Stage
      shots={s5Shots}
      story={2}
      start={start}
      storyStart={818}
      barText="USERSPACE KHÔNG CẦN VÁ"
      storyLabel="DỰ ÁN"
      ticker={TICKER_2}
      dark={0.58}
    >
      <div
        style={{
          position: "absolute",
          top: 66,
          left: 0,
          opacity: header,
          transform: `translateY(${(1 - header) * 18}px)`,
        }}
      >
        <div style={{ fontFamily: display, fontWeight: 900, fontSize: 60, lineHeight: 1, color: C.white, letterSpacing: "-0.03em" }}>
          USERSPACE NVIDIA
        </div>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red, marginTop: 4 }}>KHÔNG CHỈNH SỬA</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 0,
          width: CONTENT_W,
          display: "flex",
          opacity: stack,
          transform: `translateY(${(1 - stack) * 16}px)`,
        }}
      >
        <div style={{ flex: 1, boxSizing: "border-box", background: "rgba(4,13,26,0.9)", borderTop: `3px solid ${C.white}`, padding: "8px 14px" }}>
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.white }}>USERSPACE</div>
          <div style={{ fontFamily: sans, fontSize: 34, color: C.steel }}>giữ nguyên</div>
        </div>
        <div style={{ width: 8, background: C.red }} />
        <div style={{ flex: 1, boxSizing: "border-box", background: "rgba(4,13,26,0.9)", borderTop: `3px solid ${C.red}`, padding: "8px 14px" }}>
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>NHÂN LINUX</div>
          <div style={{ fontFamily: sans, fontSize: 34, color: C.steel }}>nvidia_rs.ko</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 292, left: 0, opacity: listHead, fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>
        THƯ VIỆN ĐI KÈM
      </div>
      <div style={{ position: "absolute", top: 340, left: 0, width: CONTENT_W, display: "flex", flexWrap: "wrap" }}>
        {items.map((item) => {
          const p = pAt(f, item.at, 10);
          return (
            <div
              key={item.name}
              style={{
                width: "50%",
                height: 68,
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: p,
                transform: `translateX(${(1 - p) * -16}px)`,
              }}
            >
              <CheckMark size={28} color={C.red} />
              <span style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.white }}>{item.name}</span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 96,
          display: "flex",
          alignItems: "baseline",
          gap: 18,
          opacity: zero,
          transform: `translateY(${(1 - zero) * 22}px)`,
        }}
      >
        <span style={{ fontFamily: display, fontWeight: 900, fontSize: 190, lineHeight: 0.9, color: C.red, fontVariantNumeric: "tabular-nums" }}>
          0
        </span>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 58, lineHeight: 1, color: C.white }}>
          thư viện
          <br />
          bị vá
        </span>
      </div>
    </Stage>
  );
};
