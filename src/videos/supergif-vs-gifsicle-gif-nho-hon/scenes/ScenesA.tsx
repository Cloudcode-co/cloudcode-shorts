import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, Sequence, useCurrentFrame } from "remotion";
import { SAFE, Terminal, mono, typingFrames } from "../../../kit";
import { C, a, nums, serif } from "../palette";
import { Bed, ChapterCard, Dip, Footage, LowerThird, ease, enter } from "../parts";

const DESK = "footage/developer-desk-night-pixabay-369865.mp4";
const RACKS = "footage/server-room-racks-pixabay-377885.mp4";
const TYPING = "footage/programmer-typing-keyboard-code-pixabay-136268.mp4";
const CHIP = "footage/computer-chip-macro-pixabay-311332.mp4";

// ---------------------------------------------------------------- s1
const S1Number: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = ease(f, 0, 16);
  const b = ease(f, 16, 16);
  return (
    <Bed style={{ justifyContent: "center" }}>
      <div
        style={{
          ...enter(a1, 14),
          fontFamily: serif,
          fontSize: 50,
          lineHeight: 1.25,
          color: C.dim,
          textWrap: "balance",
        }}
      >
        Nhỏ hơn 32,2% so với FFmpeg + gifsicle --lossy=80
      </div>
      <div
        style={{
          fontFamily: nums,
          fontWeight: 900,
          fontSize: 350,
          lineHeight: 0.98,
          color: C.rust,
          opacity: a1,
          transform: `scale(${0.93 + 0.07 * a1})`,
          transformOrigin: "left center",
          marginTop: 12,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        ×15
      </div>
      <div
        style={{
          ...enter(b, 18),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 76,
          lineHeight: 1.12,
          color: C.paper,
          textWrap: "balance",
          marginTop: 46,
        }}
      >
        Chậm hơn ffmpeg khoảng 15 lần
      </div>
    </Bed>
  );
};

export const S1Hook: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={139}>
      <ChapterCard
        brand
        label="Chương I"
        title="Supergif"
        sub="Nhỏ hơn 32%. Chậm hơn 15 lần."
        stamp="18.12.2026 · GitHub"
        size={180}
      />
    </Sequence>
    <Sequence from={139} durationInFrames={120}>
      <Footage file={DESK} len={120} push={0.07} dark={0.24} position="50% 48%">
        <LowerThird
          delay={8}
          stamp="So với baseline FFmpeg + gifsicle"
          title="Nhỏ hơn 32,2%"
          sub="so với FFmpeg + gifsicle --lossy=80"
        />
      </Footage>
    </Sequence>
    <Sequence from={259} durationInFrames={len - 259}>
      <S1Number />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s2
const S2Repo: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 4, 18);
  const name = ease(f, 8, 20);
  const line = ease(f, 18, 16);
  const rows: { label: string; value: string; mono?: boolean; at: number }[] = [
    { label: "Repo", value: "jordanful/supergif", mono: true, at: 118 },
    { label: "License", value: "MIT", at: 148 },
    { label: "Ngày tạo", value: "18/12/2026", at: 176 },
    { label: "Sao trên GitHub", value: "229", at: 204 },
  ];
  return (
    <Bed>
      <div style={{ ...enter(head, 12), fontFamily: serif, fontSize: 40, color: C.dim, letterSpacing: "0.05em" }}>
        18.12.2026 · GitHub
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 34 }}>
        <Img
          src={a("repos/jordanful.png")}
          style={{
            width: 178,
            height: 178,
            borderRadius: 89,
            objectFit: "cover",
            opacity: name,
            transform: `scale(${0.94 + 0.06 * name})`,
            border: `2px solid ${C.lineStrong}`,
          }}
        />
        <div style={{ opacity: name, transform: `translateY(${(1 - name) * 16}px)` }}>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 132, lineHeight: 1.0, color: C.paper }}>
            Supergif
          </div>
          <div style={{ fontFamily: mono, fontSize: 38, color: C.rust, marginTop: 8 }}>
            jordanful/supergif
          </div>
        </div>
      </div>
      <div style={{ height: 2, background: C.line, margin: "36px 0 30px", width: `${line * 100}%` }} />
      <div
        style={{
          ...enter(line, 18),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 64,
          lineHeight: 1.12,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Encoder GIF viết từ đầu bằng Rust
      </div>
      <div style={{ marginTop: 34 }}>
        {rows.map((r) => {
          const p = ease(f, r.at, 16);
          return (
            <div
              key={r.label}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 18,
                padding: "22px 0",
                borderTop: `1px solid ${C.line}`,
                ...enter(p, 14),
              }}
            >
              <span style={{ fontFamily: serif, fontSize: 40, color: C.dim, width: 292, flexShrink: 0 }}>
                {r.label}
              </span>
              <span
                style={{
                  fontFamily: r.mono ? mono : serif,
                  fontWeight: r.mono ? 400 : 600,
                  fontSize: r.mono ? 42 : 56,
                  color: C.paper,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {r.value}
              </span>
            </div>
          );
        })}
      </div>
    </Bed>
  );
};

export const S2WhatsNew: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={308}>
      <Footage file={TYPING} len={308} loop={5} push={0.07} dark={0.3} position="50% 52%">
        <LowerThird
          delay={22}
          title="Chạy ffmpeg, rồi đẩy qua gifsicle"
          sub="Cách làm quen thuộc"
        />
      </Footage>
    </Sequence>
    <Sequence from={308} durationInFrames={len - 308}>
      <S2Repo />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s3
const SCENES = [
  {
    label: "Cảnh 1",
    bg: "linear-gradient(170deg, #6B3B25 0%, #3A2116 62%, #1D120C 100%)",
    sun: "#F2C879",
    hills: ["#2B1911", "#1A100B"],
    palette: ["#F2C879", "#DD7C4E", "#A85632", "#5B3220", "#26160F"],
  },
  {
    label: "Cảnh 2",
    bg: "linear-gradient(170deg, #29454F 0%, #162B33 62%, #0C171C 100%)",
    sun: "#C3DBDD",
    hills: ["#10232A", "#0A1419"],
    palette: ["#C3DBDD", "#7E9BA6", "#466773", "#233D47", "#101E24"],
  },
  {
    label: "Cảnh 3",
    bg: "linear-gradient(170deg, #2C2748 0%, #1A1730 62%, #0E0C1B 100%)",
    sun: "#EADFC8",
    hills: ["#151228", "#0C0A18"],
    palette: ["#EADFC8", "#B8A88E", "#7C6F86", "#3A3454", "#17142A"],
  },
];

const StagePalette: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
    {SCENES.map((s, i) => {
      const p = ease(t, i * 12, 18);
      return (
        <div key={s.label} style={{ width: 232, ...enter(p, 18) }}>
          <div style={{ fontFamily: serif, fontSize: 38, color: C.dim, marginBottom: 10 }}>{s.label}</div>
          <div
            style={{
              position: "relative",
              width: 232,
              height: 268,
              background: s.bg,
              border: `1.5px solid ${C.line}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 126,
                top: 38,
                width: 68,
                height: 68,
                borderRadius: 34,
                background: s.sun,
                opacity: 0.9,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: -20,
                bottom: -40,
                width: 190,
                height: 150,
                borderRadius: "50% 50% 0 0",
                background: s.hills[0],
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -36,
                bottom: -44,
                width: 210,
                height: 130,
                borderRadius: "50% 50% 0 0",
                background: s.hills[1],
              }}
            />
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
            {s.palette.map((c, j) => {
              const q = ease(t, 26 + i * 12 + j * 4, 12);
              return (
                <div
                  key={c}
                  style={{
                    width: 41,
                    height: 41,
                    background: c,
                    opacity: q,
                    transform: `translateY(${(1 - q) * 10}px)`,
                    border: `1px solid ${C.line}`,
                  }}
                />
              );
            })}
          </div>
        </div>
      );
    })}
  </div>
);

const FrameBox: React.FC<{ children: ReactNode; label: string; style?: CSSProperties }> = ({
  children,
  label,
  style,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14, ...style }}>
    <div
      style={{
        position: "relative",
        width: 300,
        height: 360,
        background: C.ink2,
        border: `2px solid ${C.line}`,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
    <div style={{ fontFamily: serif, fontSize: 38, color: C.dim, textAlign: "center" }}>{label}</div>
  </div>
);

const StaticBlock: React.FC<{ outline?: number }> = ({ outline = 0 }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, width: 150, height: 360, background: "#1D1A16" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 22,
            top: 40 + i * 100,
            width: 106,
            height: 66,
            background: i === 1 ? "#3A4A52" : "#2C3A42",
            border: `1px solid ${C.line}`,
          }}
        />
      ))}
    </div>
    {outline > 0 && (
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 150,
          height: 360,
          border: `4px solid ${C.rust}`,
          opacity: outline,
          background: "rgba(221,124,78,0.12)",
          boxSizing: "border-box",
        }}
      />
    )}
  </>
);

const StageReuse: React.FC<{ t: number }> = ({ t }) => {
  const p1 = ease(t, 0, 16);
  const p2 = ease(t, 14, 16);
  const moved = ease(t, 34, 26);
  const mark = ease(t, 52, 14);
  return (
    <div style={{ display: "flex", gap: 26, justifyContent: "center", alignItems: "flex-start" }}>
      <FrameBox label="Khung trước" style={enter(p1, 16)}>
        <StaticBlock />
        <div
          style={{
            position: "absolute",
            left: 184,
            top: 70,
            width: 84,
            height: 84,
            background: C.rust,
          }}
        />
      </FrameBox>
      <FrameBox label="Khung sau" style={enter(p2, 16)}>
        <StaticBlock outline={mark} />
        <div
          style={{
            position: "absolute",
            left: 184,
            top: 70 + moved * 150,
            width: 84,
            height: 84,
            background: C.rust,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 16,
            top: 296,
            fontFamily: serif,
            fontSize: 34,
            fontWeight: 600,
            color: C.rust,
            opacity: mark,
          }}
        >
          tái dùng
        </div>
      </FrameBox>
    </div>
  );
};

const COLS = 12;
const ROWS = 8;

const StagePattern: React.FC<{ t: number }> = ({ t }) => {
  const cells: ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const isPattern = (c + r) % 4 < 2;
      const lit = ease(t, 10 + c * 3 + r * 2, 14);
      cells.push(
        <div
          key={`${r}-${c}`}
          style={{
            width: 34,
            height: 34,
            background: isPattern ? C.rust : "#23201B",
            opacity: isPattern ? 0.16 + 0.84 * lit : 0.9,
            border: `1px solid ${isPattern ? "rgba(221,124,78,0.35)" : "rgba(237,228,211,0.10)"}`,
            boxSizing: "border-box",
          }}
        />,
      );
    }
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, 34px)`,
          gap: 4,
        }}
      >
        {cells}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 20, height: 80 }}>
        <span
          style={{
            ...enter(ease(t, 108, 18), 14),
            fontFamily: nums,
            fontWeight: 700,
            fontSize: 76,
            color: C.rust,
            lineHeight: 1,
          }}
        >
          GIF89a
        </span>
        <span
          style={{
            ...enter(ease(t, 118, 16), 12),
            fontFamily: serif,
            fontSize: 42,
            color: C.paper,
          }}
        >
          Vẫn trong chuẩn GIF89a
        </span>
      </div>
    </div>
  );
};

const S3Diagram: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 18);
  const stage = f < 120 ? 0 : f < 240 ? 1 : 2;
  const caption = [
    "Palette riêng cho từng cảnh",
    "Phần khung trước không đổi thì tái dùng",
    "Tìm pixel pattern bộ nén lưu hiệu quả",
  ][stage];
  const cap = ease(stage === 0 ? f : stage === 1 ? f - 120 : f - 240, 0, 14);
  return (
    <Bed>
      <div
        style={{
          ...enter(head, 16),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 62,
          lineHeight: 1.1,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Palette theo cảnh, tái dùng khung trước
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        {stage === 0 && <StagePalette t={f} />}
        {stage === 1 && <StageReuse t={f - 120} />}
        {stage === 2 && <StagePattern t={f - 240} />}
      </div>
      <div style={{ minHeight: 150, display: "flex", alignItems: "flex-end" }}>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.14,
            color: C.paper,
            textWrap: "balance",
            maxWidth: 760,
            opacity: cap,
            transform: `translateY(${(1 - cap) * 14}px)`,
          }}
        >
          {caption}
        </div>
      </div>
    </Bed>
  );
};

export const S3HowItDraws: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={79}>
      <ChapterCard label="Chương II" title="Cách nó vẽ" sub="Palette, khung trước, pixel pattern" size={130} />
    </Sequence>
    <Sequence from={79} durationInFrames={len - 79}>
      <S3Diagram />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s4
const S4Row: React.FC<{ p: number; label: string; value: string; big?: boolean; color?: string }> = ({
  p,
  label,
  value,
  big,
  color = C.paper,
}) => (
  <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 12, ...enter(p, 16) }}>
    <div style={{ fontFamily: serif, fontSize: 42, lineHeight: 1.2, color: C.dim }}>{label}</div>
    <div
      style={{
        fontFamily: nums,
        fontWeight: 700,
        fontSize: big ? 136 : 118,
        lineHeight: 1.02,
        color,
        marginTop: 4,
        fontVariantNumeric: "tabular-nums",
        transform: `scale(${0.95 + 0.05 * p})`,
        transformOrigin: "left center",
      }}
    >
      {value}
    </div>
  </div>
);

const S4Wall: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 18);
  const r1 = ease(f, 4, 16);
  const r2 = ease(f, 120, 16);
  const r3 = ease(f, 240, 16);
  const foot = ease(f, 360, 16);
  return (
    <Bed>
      <div
        style={{
          ...enter(head, 14),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 56,
          lineHeight: 1.1,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Nhỏ hơn 26–32% ở cùng mức lỗi đo được
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <S4Row p={r1} label="gifski" value="−25,8%" />
        <S4Row p={r2} label="FFmpeg" value="−30,7%" />
        <S4Row p={r3} label="FFmpeg + gifsicle --lossy=80" value="−32,2%" big color={C.rust} />
      </div>
      <div
        style={{
          ...enter(foot, 14),
          borderTop: `1px solid ${C.line}`,
          paddingTop: 14,
          fontFamily: serif,
          fontSize: 42,
          color: C.dim,
        }}
      >
        BD-rate pooled: âm = ít byte hơn
      </div>
    </Bed>
  );
};

export const S4Numbers: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={206}>
      <Footage file={RACKS} len={206} from={0} push={0.08} dark={0.18} position="50% 50%">
        <LowerThird
          delay={20}
          stamp="Trên 11 clip benchmark"
          title="Nhỏ hơn 26–32% ở cùng mức lỗi đo được"
        />
      </Footage>
    </Sequence>
    <Sequence from={206} durationInFrames={len - 206}>
      <S4Wall />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s5
const BREW_CMDS = ["brew install jordanful/tap/supergif", "supergif --fps 20 --width 640 input.mp4 output.gif"];
export const BREW_TYPING = typingFrames(BREW_CMDS);

export const S5Brew: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Bed style={{ justifyContent: "space-between", paddingTop: SAFE.top + 40 }}>
        <div>
          <div style={{ ...enter(ease(f, 4, 16), 14), fontFamily: serif, fontSize: 42, color: C.rust }}>
            macOS hay Linux
          </div>
          <div
            style={{
              ...enter(ease(f, 12, 20), 22),
              fontFamily: serif,
              fontWeight: 600,
              fontSize: 78,
              lineHeight: 1.05,
              color: C.paper,
              textWrap: "balance",
              marginTop: 10,
            }}
          >
            Homebrew: một lệnh là xong
          </div>
        </div>
        <Terminal cmds={BREW_CMDS} fontSize={42} minHeight={330} bg={C.ink2} fg={C.paper} accent={C.rust} />
        <div
          style={{
            ...enter(ease(f, 223, 18), 16),
            minHeight: 100,
            fontFamily: serif,
            fontWeight: 500,
            fontSize: 52,
            lineHeight: 1.2,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          Homebrew kéo theo Python và FFmpeg
        </div>
      </Bed>
      <Dip len={len} />
    </>
  );
};

// ---------------------------------------------------------------- s6
const VPS_CMDS = ["./supergif --version", "./supergif --fps 20 --width 640 input.mp4 output.gif"];
export const VPS_TYPING = typingFrames(VPS_CMDS);

export const S6Vps: React.FC<{ len: number; typingAt: number }> = ({ len, typingAt }) => {
  const f = useCurrentFrame();
  const p1 = ease(f, 20, 16);
  const p2 = ease(f, 62, 16);
  const req = ease(f, 100, 16);
  const folder = ease(f, 280, 18);
  return (
    <>
      <Bed style={{ gap: 22 }}>
        <div
          style={{
            ...enter(ease(f, 4, 18), 16),
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 62,
            lineHeight: 1.08,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          VPS Linux: archive musl đúng kiến trúc
        </div>
        <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 12, ...enter(p1, 14) }}>
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 38, color: C.rust }}>x86-64</div>
          <div style={{ fontFamily: mono, fontSize: 35, color: C.paper, marginTop: 2 }}>
            x86_64-unknown-linux-musl.tar.gz
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 12, ...enter(p2, 14) }}>
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 38, color: C.rust }}>ARM64</div>
          <div style={{ fontFamily: mono, fontSize: 35, color: C.paper, marginTop: 2 }}>
            aarch64-unknown-linux-musl.tar.gz
          </div>
        </div>
        <div
          style={{
            ...enter(req, 14),
            fontFamily: serif,
            fontWeight: 500,
            fontSize: 48,
            lineHeight: 1.18,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          Cần Python 3.11+ và FFmpeg kèm ffprobe
        </div>
        <div style={{ ...enter(folder, 16), display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              border: `2px solid ${C.lineStrong}`,
              borderRadius: 16,
              padding: "16px 22px",
            }}
          >
            {["supergif", "ffmpeg"].map((bin) => (
              <div
                key={bin}
                style={{
                  fontFamily: mono,
                  fontSize: 38,
                  color: C.paper,
                  border: `1.5px solid ${C.line}`,
                  padding: "8px 18px",
                }}
              >
                {bin}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: serif, fontSize: 44, color: C.paper }}>
            Giữ cả hai executable cùng thư mục
          </div>
        </div>
        <div style={{ height: 240, position: "relative", marginTop: 6 }}>
          <Sequence from={typingAt} durationInFrames={len - typingAt}>
            <Terminal cmds={VPS_CMDS} fontSize={38} minHeight={240} bg={C.ink2} fg={C.paper} accent={C.rust} />
          </Sequence>
        </div>
      </Bed>
      <Dip len={len} />
    </>
  );
};

// ---------------------------------------------------------------- s7
const CARGO_CMDS = ["cargo build --release --locked"];
export const CARGO_TYPING = typingFrames(CARGO_CMDS);

export const S7Cargo: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Footage file={CHIP} len={len} from={0} push={0.07} dark={0.66} position="50% 46%">
        <AbsoluteFill
          style={{
            padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 34,
          }}
        >
          <div>
            <div style={{ ...enter(ease(f, 4, 16), 14), fontFamily: serif, fontSize: 42, color: C.rust }}>
              Không thích tải sẵn
            </div>
            <div
              style={{
                ...enter(ease(f, 12, 20), 22),
                fontFamily: serif,
                fontWeight: 600,
                fontSize: 72,
                lineHeight: 1.06,
                color: C.paper,
                textWrap: "balance",
                marginTop: 8,
              }}
            >
              Build từ source với Rust stable
            </div>
          </div>
          <Terminal
            cmds={CARGO_CMDS}
            fontSize={48}
            minHeight={250}
            bg="rgba(12,10,8,0.9)"
            fg={C.paper}
            accent={C.rust}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ ...enter(ease(f, 150, 16), 14), fontFamily: serif, fontSize: 48, color: C.paper }}>
              Cần stable Rust, Python và FFmpeg
            </div>
            <div style={{ ...enter(ease(f, 280, 16), 14), fontFamily: serif, fontSize: 48, color: C.paper }}>
              Chạy ./supergif trong repo root
            </div>
          </div>
        </AbsoluteFill>
      </Footage>
      <Dip len={len} />
    </>
  );
};

