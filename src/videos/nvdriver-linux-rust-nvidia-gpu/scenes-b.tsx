import { interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, Terminal, mono, sans } from "../../kit";
import { C, PHOTO, display } from "./palette";
import { CheckMark, ProjectCard, BigStat, Stage, pAt, type BgShot } from "./components";

// Each story beat gets its own ticker: the bar never repeats the previous
// scene's subject, so a still can't read the wrong story into the frame.
export const TICKER_STATS = [
  "TESLA V100: HBM2 1107 MHZ",
  "+26.2% BĂNG THÔNG",
  "1,041.7 GB/S MỖI CARD",
  "8× V100: 8.33 TB/S TOÀN HỆ THỐNG",
];
export const TICKER_SOFT = [
  "RESIZABLE BAR1 MẶC ĐỊNH",
  "PCIE P2P + DYNAMIC BAR1",
  "TÍNH TOÁN CARD CMP",
  "GỠ GIỚI HẠN PHẦN MỀM",
];
export const TICKER_HWMON = [
  "/SYS/CLASS/HWMON",
  "BTOP, NVTOP, PROMETHEUS",
  "CẢM BIẾN NHIỆT & ĐIỆN NĂNG",
  "KHÔNG CẦN LIBNVIDIA-ML.SO",
];
export const TICKER_VFIO = [
  "MÁY ẢO VFIO CÁCH LY",
  "X86_64 + ARM64",
  "VALIDATE_ALL.SH",
  "RUN_VFIO_GUEST.PY",
  "CÀI BẰNG INSTALL.SH",
];
export const TICKER_0 = [
  "CHỈ XÁC THỰC TRÊN SILICON V100",
  "CÁC KIẾN TRÚC KHÁC: XÁC THỰC OFFLINE",
  "LƯU VIDEO ĐỂ THỬ NGHIỆM",
];

const s6Shots: BgShot[] = [
  { src: PHOTO.gpu, from: 0, to: 70, pos: "50% 26%", zoom: [1.18, 1.22] },
  { src: PHOTO.gpu, from: 70, to: 132, pos: "45% 46%", zoom: [1.3, 1.34] },
  { src: PHOTO.gpu, from: 132, to: 200, pos: "55% 30%", zoom: [1.22, 1.26] },
  { src: PHOTO.gpu, from: 200, to: 263, pos: "50% 56%", zoom: [1.32, 1.36] },
  { src: PHOTO.gpu, from: 263, to: 330, pos: "46% 66%", zoom: [1.16, 1.2] },
  { src: PHOTO.gpu, from: 330, to: 395, pos: "55% 46%", zoom: [1.25, 1.3] },
  { src: PHOTO.gpu, from: 395, to: 462, pos: "50% 30%", zoom: [1.3, 1.34] },
  { src: PHOTO.gpu, from: 462, to: 525, pos: "45% 56%", zoom: [1.18, 1.22] },
  { src: PHOTO.gpu, from: 525, to: 600, pos: "55% 70%", zoom: [1.25, 1.3] },
  { src: PHOTO.gpu, from: 600, to: 680, pos: "50% 46%", zoom: [1.16, 1.2] },
  { src: PHOTO.gpu, from: 680, to: 758, pos: "45% 66%", zoom: [1.28, 1.32] },
];

const s7Shots: BgShot[] = [
  { src: PHOTO.gpu, from: 0, to: 100, pos: "50% 36%", zoom: [1.12, 1.18] },
  { src: PHOTO.gpu, from: 100, to: 200, pos: "45% 56%", zoom: [1.25, 1.3] },
  { src: PHOTO.gpu, from: 200, to: 291, pos: "55% 40%", zoom: [1.15, 1.2] },
  { src: PHOTO.circuit, from: 291, to: 372, pos: "50% 46%", zoom: [1.25, 1.3] },
  { src: PHOTO.circuit, from: 372, to: 422, pos: "40% 60%", zoom: [1.35, 1.4] },
  { src: PHOTO.gpu, from: 422, to: 480, pos: "50% 72%", zoom: [1.2, 1.25] },
  { src: PHOTO.gpu, from: 480, to: 537, pos: "55% 50%", zoom: [1.3, 1.34] },
];

const s8Shots: BgShot[] = [
  { src: PHOTO.circuit, from: 0, to: 90, pos: "50% 36%", zoom: [1.18, 1.24] },
  { src: PHOTO.circuit, from: 90, to: 180, pos: "40% 56%", zoom: [1.28, 1.34] },
  { src: PHOTO.circuit, from: 180, to: 278, pos: "55% 66%", zoom: [1.2, 1.26] },
  { src: PHOTO.circuit, from: 278, to: 360, pos: "45% 30%", zoom: [1.32, 1.38] },
  { src: PHOTO.circuit, from: 360, to: 409, pos: "50% 50%", zoom: [1.22, 1.28] },
  { src: PHOTO.circuit, from: 409, to: 480, pos: "40% 66%", zoom: [1.3, 1.36] },
  { src: PHOTO.circuit, from: 480, to: 574, pos: "55% 46%", zoom: [1.18, 1.24] },
];

const s9Shots: BgShot[] = [
  { src: PHOTO.code, from: 0, to: 96, pos: "50% 30%", zoom: [1.12, 1.18] },
  { src: PHOTO.code, from: 96, to: 180, pos: "45% 56%", zoom: [1.25, 1.3] },
  { src: PHOTO.code, from: 180, to: 227, pos: "50% 80%", zoom: [1.18, 1.22] },
  { src: PHOTO.code, from: 227, to: 300, pos: "55% 36%", zoom: [1.3, 1.35] },
  { src: PHOTO.code, from: 300, to: 380, pos: "45% 84%", zoom: [1.22, 1.27] },
  { src: PHOTO.code, from: 380, to: 474, pos: "50% 50%", zoom: [1.15, 1.2] },
];

const s10Shots: BgShot[] = [
  { src: PHOTO.gpu, from: 0, to: 90, pos: "50% 36%", zoom: [1.2, 1.25] },
  { src: PHOTO.gpu, from: 90, to: 180, pos: "45% 56%", zoom: [1.3, 1.35] },
  { src: PHOTO.gpu, from: 180, to: 263, pos: "55% 46%", zoom: [1.18, 1.24] },
  { src: PHOTO.gpu, from: 263, to: 360, pos: "50% 26%", zoom: [1.28, 1.33] },
  { src: PHOTO.gpu, from: 360, to: 460, pos: "45% 66%", zoom: [1.2, 1.25] },
  { src: PHOTO.gpu, from: 460, to: 530, pos: "55% 50%", zoom: [1.3, 1.35] },
  { src: PHOTO.gpu, from: 530, to: 613, pos: "50% 40%", zoom: [1.18, 1.24] },
];

// ---------------------------------------------------------------------------
// s6 — the drop. V100 HBM2 unlocks to 1107 MHz, +26.2%, 1,041.7 GB/s.

export const S6: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const open = pAt(f, 0, 12);
  const sub = pAt(f, 60, 12);
  const close = interpolate(f, [238, 258], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const footer = pAt(f, 656, 12);
  return (
    <Stage
      shots={s6Shots}
      story={3}
      start={start}
      storyStart={2508}
      barText="V100: +26.2% BĂNG THÔNG"
      storyLabel="KẾT QUẢ"
      ticker={TICKER_STATS}
      pump
      dark={0.5}
    >
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          opacity: open * close,
          transform: `translateY(${(1 - open) * 46}px) scale(${1.14 - open * 0.14})`,
          transformOrigin: "left top",
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>MỞ KHÓA PHẦN CỨNG</div>
        <div
          style={{
            fontFamily: display,
            fontWeight: 900,
            fontSize: 116,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            color: C.white,
            marginTop: 8,
          }}
        >
          TESLA V100
        </div>
        <div style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.steel, marginTop: 14, opacity: sub }}>
          GV100 · DATACENTER
        </div>
      </div>
      <BigStat
        at={263}
        until={400}
        label="XUNG HBM2 · CHUẨN V100S"
        value={1107}
        unit="MHz"
        top={250}
        size={220}
        plain
        sub="Card Tesla V100 (GV100)"
      />
      <BigStat
        at={395}
        until={535}
        label="BĂNG THÔNG BỘ NHỚ"
        value={26.2}
        unit="%"
        prefix="+"
        decimals={1}
        top={280}
        size={208}
        sub="Tăng 26.2% băng thông bộ nhớ"
      />
      <BigStat
        at={525}
        label="MỖI CARD V100"
        value={1041.7}
        unit="GB/s"
        decimals={1}
        top={300}
        size={140}
        sub="1,041.7 GB/s mỗi card"
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 96,
          opacity: footer,
          transform: `translateY(${(1 - footer) * 16}px)`,
        }}
      >
        <div style={{ height: 4, width: 540, background: C.red }} />
        <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.white, marginTop: 12 }}>
          8× V100: 8.33 TB/s toàn hệ thống
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s7 — software locks removed: Resizable BAR1, PCIe P2P, CMP compute.

const Toggle: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const p = pAt(f, at, 10);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div
        style={{
          width: 148,
          height: 66,
          border: `3px solid ${C.white}`,
          background: p > 0.5 ? C.red : "rgba(4,13,26,0.6)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 6,
            left: 6 + p * 82,
            width: 48,
            height: 48,
            background: C.white,
          }}
        />
      </div>
      <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: p > 0.5 ? C.red : C.steelDim }}>
        {p > 0.5 ? "BẬT" : "TẮT"}
      </div>
    </div>
  );
};

export const S7: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  // Everything this scene is about is already in frame on its first frame:
  // the reviewer's still of any moment in s7 must read as the software-limit
  // story, never as the bandwidth stat that closed s6.
  const head = pAt(f, -14, 14);
  const strike = pAt(f, 20, 14);
  const bar = pAt(f, -14, 14);
  const state = pAt(f, 180, 10);
  const p2p = pAt(f, -6, 14);
  const p2p2 = pAt(f, 300, 12);
  const cmp = pAt(f, -4, 14);
  const footer = pAt(f, 30, 14);
  const packet = (f * 4) % 181;
  return (
    <Stage
      shots={s7Shots}
      story={3}
      start={start}
      storyStart={2508}
      barText="RESIZABLE BAR1 + P2P"
      storyLabel="KẾT QUẢ"
      ticker={TICKER_SOFT}
      pump
    >
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 0,
          opacity: head,
          transform: `translateY(${(1 - head) * 20}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>PHẦN MỀM</div>
        <div style={{ fontFamily: display, fontWeight: 900, fontSize: 64, lineHeight: 0.98, color: C.white, letterSpacing: "-0.03em" }}>
          GỠ BỎ
        </div>
        <div
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: display,
            fontWeight: 900,
            fontSize: 64,
            lineHeight: 1.02,
            color: C.white,
            letterSpacing: "-0.03em",
            marginTop: 2,
          }}
        >
          GIỚI HẠN PHẦN MỀM
          <div style={{ position: "absolute", top: "50%", left: 0, height: 7, width: `${strike * 100}%`, background: C.red }} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 270,
          left: 0,
          width: CONTENT_W,
          boxSizing: "border-box",
          background: "rgba(4,13,26,0.9)",
          borderLeft: `10px solid ${C.red}`,
          padding: "18px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: bar,
          transform: `translateY(${(1 - bar) * 18}px)`,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 42, fontWeight: 700, color: C.white }}>RESIZABLE BAR1</div>
          <div style={{ fontFamily: sans, fontSize: 38, fontWeight: 500, color: state > 0.5 ? C.red : C.steel, marginTop: 4 }}>
            {state > 0.5 ? "Bật mặc định" : "Mặc định"}
          </div>
        </div>
        <Toggle at={160} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 440,
          left: 0,
          width: CONTENT_W,
          height: 230,
          boxSizing: "border-box",
          background: "rgba(4,13,26,0.78)",
          borderTop: `3px solid ${C.line}`,
          padding: "16px 18px",
          opacity: p2p,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>PCIE P2P · DYNAMIC BAR1</div>
        <div style={{ display: "flex", alignItems: "center", gap: 0, marginTop: 18 }}>
          <div style={{ width: 272, boxSizing: "border-box", border: `2px solid ${C.white}`, padding: "10px 12px" }}>
            <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>GPU</div>
            <div style={{ fontFamily: display, fontWeight: 800, fontSize: 34, color: C.white, lineHeight: 1.05 }}>
              NGƯỜI DÙNG
            </div>
          </div>
          <div style={{ position: "relative", width: 197, height: 80 }}>
            <div style={{ position: "absolute", top: 39, left: 0, right: 0, height: 3, background: C.white }} />
            <div
              style={{
                position: "absolute",
                top: 31,
                left: packet,
                width: 16,
                height: 16,
                background: C.red,
                opacity: p2p2,
              }}
            />
          </div>
          <div style={{ width: 272, boxSizing: "border-box", border: `2px solid ${C.white}`, padding: "10px 12px" }}>
            <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>GPU</div>
            <div style={{ fontFamily: display, fontWeight: 800, fontSize: 34, color: C.white, lineHeight: 1.05 }}>
              DATACENTER
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 700,
          left: 0,
          width: CONTENT_W,
          boxSizing: "border-box",
          background: "rgba(4,13,26,0.9)",
          borderTop: `3px solid ${C.red}`,
          padding: "16px 18px",
          opacity: cmp,
          transform: `translateY(${(1 - cmp) * 18}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span style={{ fontFamily: display, fontWeight: 900, fontSize: 64, lineHeight: 1, color: C.white, letterSpacing: "-0.03em" }}>
            CMP
          </span>
          <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>TÍNH TOÁN ĐÀO COIN</span>
        </div>
        <div style={{ fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.white, marginTop: 10 }}>
          CMP 100-210, 170HX, 90HX, 70HX
        </div>
        <div style={{ fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.white }}>50HX, 40HX, 30HX</div>
        <div style={{ fontFamily: sans, fontSize: 36, fontWeight: 500, color: C.steel, marginTop: 8 }}>
          Hỗ trợ tính toán cho card CMP
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 96,
          opacity: footer,
          transform: `translateY(${(1 - footer) * 16}px)`,
        }}
      >
        <div style={{ height: 4, width: 500, background: C.red }} />
        <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.white, marginTop: 10 }}>
          3 giới hạn phần mềm đã gỡ
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s8 — hwmon sensors exposed to the standard Linux tooling.

export const S8: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const head = pAt(f, 16, 12);
  const readers = pAt(f, 278, 12);
  const r1 = pAt(f, 278, 10);
  const r2 = pAt(f, 300, 10);
  const r3 = pAt(f, 322, 10);
  const strike = pAt(f, 409, 12);
  const rows = [
    { name: "temp1_input", at: 60 },
    { name: "power1_average", at: 95 },
    { name: "in0_input", at: 130 },
    { name: "gpc_clock_mhz", at: 165 },
    { name: "mem_clock_mhz", at: 200 },
    { name: "gpu_util_pct", at: 235 },
    { name: "mem_util_pct", at: 270 },
  ];
  return (
    <Stage
      shots={s8Shots}
      story={3}
      start={start}
      storyStart={2508}
      barText="CẢM BIẾN QUA HWMON"
      storyLabel="KẾT QUẢ"
      ticker={TICKER_HWMON}
      pump
    >
      <div
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          opacity: head,
          transform: `translateY(${(1 - head) * 18}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>CẢM BIẾN CHUẨN LINUX</div>
        <div style={{ fontFamily: mono, fontSize: 62, fontWeight: 700, color: C.white, marginTop: 6, letterSpacing: "-0.02em" }}>
          /sys/class/hwmon
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 0,
          width: CONTENT_W,
          boxSizing: "border-box",
          background: "rgba(4,13,26,0.9)",
          borderLeft: `10px solid ${C.red}`,
          padding: "14px 20px",
        }}
      >
        {rows.map((row) => {
          const p = pAt(f, row.at, 9);
          return (
            <div
              key={row.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                height: 50,
                borderBottom: `1px solid rgba(247,255,255,0.1)`,
                opacity: p,
                transform: `translateX(${(1 - p) * -14}px)`,
              }}
            >
              <span style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.red }}>›</span>
              <span style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: C.white }}>{row.name}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 610, left: 0, opacity: readers }}>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>ĐỌC TRỰC TIẾP</div>
        {[
          { text: "btop", p: r1 },
          { text: "nvtop", p: r2 },
          { text: "Prometheus", p: r3 },
        ].map((row) => (
          <div
            key={row.text}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              height: 62,
              opacity: row.p,
              transform: `translateX(${(1 - row.p) * -16}px)`,
            }}
          >
            <div style={{ width: 46, height: 4, background: C.red }} />
            <span style={{ fontFamily: display, fontWeight: 800, fontSize: 52, color: C.white }}>{row.text}</span>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 170,
          opacity: strike,
          transform: `translateY(${(1 - strike) * 16}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.steel }}>KHÔNG CẦN</div>
        <div style={{ position: "relative", display: "inline-block", marginTop: 4 }}>
          <span style={{ fontFamily: mono, fontSize: 58, fontWeight: 700, color: C.white }}>libnvidia-ml.so</span>
          <div style={{ position: "absolute", top: "52%", left: 0, height: 6, width: `${strike * 100}%`, background: C.red }} />
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s9 — compile, test in an isolated VFIO VM, then install.

export const COMMANDS = [
  "sh tools/validate_all.sh",
  "sudo python3 tools/vm/run_vfio_guest.py --bdf 0000:b3:00.0 --driver rust",
  "./install.sh",
];

export const S9: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  // The compile/test card is what this scene is; it is in frame from the
  // first frame, with the isolated-VM and install cards beside it.
  const head = pAt(f, -14, 14);
  const vm = pAt(f, -14, 14);
  const vm2 = pAt(f, 20, 12);
  const install = pAt(f, -8, 12);
  const arch = pAt(f, 120, 12);
  return (
    <Stage
      shots={s9Shots}
      story={3}
      start={start}
      storyStart={2508}
      barText="KIỂM THỬ VFIO TRƯỚC"
      storyLabel="KẾT QUẢ"
      ticker={TICKER_VFIO}
      pump
    >
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 0,
          right: 0,
          opacity: head,
          transform: `translateY(${(1 - head) * 16}px)`,
        }}
      >
        <div style={{ fontFamily: display, fontWeight: 900, fontSize: 54, lineHeight: 1, color: C.white, letterSpacing: "-0.02em" }}>
          KIỂM THỬ TRƯỚC KHI CÀI
        </div>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red, marginTop: 8 }}>
          MÁY ẢO VFIO · X86_64 + ARM64
        </div>
        {/* In normal flow, so the terminal can never ride up over the
            subtitle when the headline wraps. */}
        <div style={{ marginTop: 26 }}>
          <Terminal
            cmds={COMMANDS}
            width={CONTENT_W}
            fontSize={42}
            minHeight={400}
            bg="#061526"
            fg={C.white}
            accent={C.red}
          />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 690,
          left: 0,
          width: CONTENT_W,
          display: "flex",
          alignItems: "center",
          opacity: vm,
          transform: `translateY(${(1 - vm) * 16}px)`,
        }}
      >
        <div style={{ flex: 1, boxSizing: "border-box", border: `2px solid ${C.white}`, padding: "12px 16px" }}>
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>MÁY ẢO</div>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 42, color: C.white }}>VFIO</div>
          <div style={{ fontFamily: sans, fontSize: 34, color: C.steel }}>Kiểm tra cách ly</div>
        </div>
        <div style={{ width: 80, display: "flex", justifyContent: "center", opacity: vm2 }}>
          <CheckMark size={44} color={C.red} />
        </div>
        <div style={{ flex: 1, boxSizing: "border-box", border: `2px solid ${C.red}`, padding: "12px 16px" }}>
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>MÁY CHỦ</div>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 42, color: C.white }}>CÀI ĐẶT</div>
          <div style={{ fontFamily: sans, fontSize: 34, color: C.steel, opacity: install }}>./install.sh</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 900, left: 0, right: 0, opacity: arch }}>
        <div style={{ height: 4, width: 420, background: C.red }} />
        <div style={{ fontFamily: sans, fontSize: 38, fontWeight: 500, color: C.white, marginTop: 12 }}>
          Biên dịch, kiểm tra cách ly trong VM rồi cài đặt
        </div>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.steel, marginTop: 6 }}>
          Hỗ trợ x86_64 và ARM64
        </div>
      </div>
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// s10 — caveat, save and follow end card.

export const S10: React.FC<{ len: number; start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  // The GV100 caveat is the scene's first line, so it is on screen from frame
  // 0 and stays there while the save/follow CTA lands underneath it.
  const warn = pAt(f, -14, 14);
  const facts = pAt(f, -10, 14);
  const save = pAt(f, -14, 14);
  const saveRule = pAt(f, -12, 14);
  const follow = pAt(f, -10, 14);
  const followRule = pAt(f, -8, 14);
  const end = pAt(f, 40, 16);
  const card = pAt(f, -12, 14);
  return (
    <Stage
      shots={s10Shots}
      story={0}
      start={start}
      storyStart={4851}
      barText="MỚI XÁC THỰC TRÊN V100"
      ticker={TICKER_0}
      dark={0.56}
    >
      <div style={{ position: "absolute", top: 64, left: 0, right: 0, opacity: card }}>
        <ProjectCard
          at={-12}
          name="nvdriver"
          owner="QuixiAI"
          avatar="repos/QuixiAI.png"
          avatarFit="cover"
          stars={1628}
          language="Rust"
          top={0}
          nameSize={64}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 310,
          left: 0,
          right: 0,
          opacity: warn,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 80,
              height: 80,
              background: C.red,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: display,
              fontWeight: 900,
              fontSize: 64,
              color: C.white,
              flexShrink: 0,
            }}
          >
            !
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.red }}>PHẠM VI</div>
            <div style={{ fontFamily: sans, fontSize: 34, fontWeight: 500, color: C.steel, marginTop: 2 }}>
              Đã xác thực thực tế
            </div>
          </div>
        </div>
        <div style={{ fontFamily: display, fontWeight: 900, fontSize: 56, lineHeight: 0.98, color: C.white, marginTop: 16, letterSpacing: "-0.03em" }}>
          MỚI XÁC THỰC
          <br />
          TRÊN SILICON V100
        </div>
        <div
          style={{
            marginTop: 18,
            borderTop: `3px solid ${C.red}`,
            paddingTop: 14,
            opacity: facts,
            transform: `translateY(${(1 - facts) * 18}px)`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.white }}>GV100, V100-SXM2</div>
          <div style={{ fontFamily: sans, fontSize: 34, fontWeight: 500, color: C.steel, marginTop: 6 }}>
            Các kiến trúc khác: xác thực offline
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 700,
          left: 0,
          opacity: save,
          transform: `translateY(${(1 - save) * 24}px)`,
          fontFamily: display,
          fontWeight: 900,
          fontSize: 88,
          lineHeight: 1,
          color: C.red,
          letterSpacing: "-0.03em",
        }}
      >
        LƯU VIDEO
      </div>
      <div
        style={{
          position: "absolute",
          top: 826,
          left: 0,
          opacity: follow,
          transform: `translateY(${(1 - follow) * 24}px)`,
          fontFamily: display,
          fontWeight: 900,
          fontSize: 76,
          lineHeight: 1,
          color: C.white,
          letterSpacing: "-0.03em",
        }}
      >
        BẤM THEO DÕI
      </div>
      <div style={{ position: "absolute", top: 802, left: 0, height: 5, width: `${saveRule * 420}px`, background: C.red }} />
      <div style={{ position: "absolute", top: 916, left: 0, height: 5, width: `${followRule * 420}px`, background: C.red }} />
      <div
        style={{
          position: "absolute",
          top: 946,
          left: 0,
          right: 0,
          opacity: end,
          transform: `translateY(${(1 - end) * 22}px)`,
        }}
      >
        <div style={{ height: 5, width: `${end * 100}%`, background: C.red }} />
        <div style={{ fontFamily: display, fontWeight: 900, fontSize: 78, lineHeight: 1, color: C.white, marginTop: 14, letterSpacing: "-0.04em" }}>
          nvdriver
        </div>
        <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.steel, marginTop: 6 }}>
          QuixiAI/nvdriver · 1,628 sao
        </div>
      </div>
    </Stage>
  );
};
