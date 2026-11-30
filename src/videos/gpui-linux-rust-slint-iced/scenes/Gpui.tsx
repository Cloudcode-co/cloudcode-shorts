import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  Brand,
  CONTENT_W,
  SAFE,
  Sfx,
  Terminal,
  Voice,
  display,
  easeOut,
  hit,
  mono,
  sans,
  sectionAt,
  typingFrames,
} from "../../../kit";
import { Backdrop, LowerThird, StoryCard, rise, useAt } from "../bits";
import { C, a } from "../theme";
import { LEN, MAP, SC, SHOT, beatIn } from "../timing";

const CONTENDER = [
  { avatar: "repos/zed-industries.png", name: "GPUI" },
  { avatar: "repos/slint-ui.png", name: "Slint" },
  { avatar: "repos/iced-rs.png", name: "Iced" },
];

const Contender: React.FC<{ avatar: string; name: string; at: number }> = ({ avatar, name, at }) => {
  const p = useAt(at, 14);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(p, 18) }}>
      <Img
        src={a(avatar)}
        style={{ width: 72, height: 72, objectFit: "cover", border: `2px solid rgba(245,248,253,0.5)` }}
      />
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 38, color: C.white }}>{name}</span>
    </div>
  );
};

// s1 — the cold open: the question, on the code picture, with the brand.
const S1: React.FC = () => {
  const rule = useAt(8, 18);
  const title = useAt(14, 20);
  const sub1 = useAt(52, 14);
  const sub2 = useAt(116, 14);
  return (
    <AbsoluteFill>
      <Brand />
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 470,
          width: CONTENT_W,
          fontFamily: sans,
        }}
      >
        <div
          style={{
            width: 128,
            height: 9,
            backgroundColor: C.red,
            transform: `scaleX(${rule})`,
            transformOrigin: "0% 50%",
            marginBottom: 24,
          }}
        />
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: C.white,
            textWrap: "balance",
            textShadow: "0 4px 24px rgba(0,0,0,0.75)",
            ...rise(title, 30),
          }}
        >
          GPUI đối đầu Slint và Iced
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 42 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14, ...rise(sub1, 16) }}>
            <span style={{ width: 12, height: 12, marginTop: 17, backgroundColor: C.red, flexShrink: 0 }} />
            <span style={{ fontSize: 40, fontWeight: 700, color: "#E4ECF8", lineHeight: 1.25, textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
              Khung GUI Rust từ Zed
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14, ...rise(sub2, 16) }}>
            <span style={{ width: 12, height: 12, marginTop: 17, backgroundColor: C.red, flexShrink: 0 }} />
            <span style={{ fontSize: 40, fontWeight: 700, color: "#E4ECF8", lineHeight: 1.25, textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>
              Hiệu năng trên Linux ra sao?
            </span>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 930,
          width: CONTENT_W,
          borderTop: "2px solid rgba(245,248,253,0.26)",
          paddingTop: 28,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {CONTENDER.map((c, i) => (
          <Contender key={c.name} {...c} at={176 + i * 12} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// s2 — what GPUI is: hybrid immediate + retained, on the GPU.
const S2: React.FC = () => {
  const boxAt = beatIn("s2", 0.46);
  const gpuAt = beatIn("s2", 0.76);
  const boxes = interpolate(useCurrentFrame(), [boxAt, boxAt + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const gpu = interpolate(useCurrentFrame(), [gpuAt, gpuAt + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const box: CSSProperties = {
    width: 330,
    height: 96,
    boxSizing: "border-box",
    border: "2px solid rgba(245,248,253,0.55)",
    backgroundColor: "rgba(4,15,30,0.92)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: display,
    fontWeight: 800,
    fontSize: 38,
    color: C.white,
  };
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SAFE.left, top: 636, width: CONTENT_W, fontFamily: sans }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            opacity: boxes,
            transform: `translateY(${(1 - boxes) * 18}px)`,
          }}
        >
          <div style={box}>Immediate</div>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 42, color: C.red }}>+</div>
          <div style={box}>Retained</div>
        </div>
        <div
          style={{
            width: 2,
            height: 34,
            backgroundColor: C.red,
            margin: "0 auto",
            transform: `scaleY(${gpu})`,
            transformOrigin: "50% 0%",
          }}
        />
        <div
          style={{
            width: CONTENT_W,
            height: 92,
            backgroundColor: C.red,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            opacity: gpu,
            transform: `scale(${0.965 + gpu * 0.035})`,
          }}
        >
          <span style={{ fontFamily: display, fontWeight: 800, fontSize: 50, color: C.white }}>GPU</span>
          <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#FFE3E7" }}>
            tăng tốc dựng hình
          </span>
        </div>
      </div>
      <LowerThird
        kicker="GPUI"
        headline="GPUI là gì?"
        len={LEN[1]}
        lines={[
          { text: "Từ đội ngũ Zed và Delta", at: beatIn("s2", 0.16) },
          { text: "Lai giữa Immediate và Retained mode", at: beatIn("s2", 0.54) },
          { text: "Tăng tốc trực tiếp bằng GPU", at: beatIn("s2", 0.74) },
        ]}
      />
    </AbsoluteFill>
  );
};

// s3 — the Tailwind-style API, set as real GPUI code.
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const at = 34; // the drop lands here
  const p = interpolate(f, [at, at + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const label = interpolate(f, [at + 6, at + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursor = Math.floor(f / 16) % 2 === 0;
  const code = ["div()", "    .flex()", "    .flex_col()", "    .gap_3()"];
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 634,
          width: CONTENT_W,
          boxSizing: "border-box",
          backgroundColor: "rgba(4,15,30,0.95)",
          border: "2px solid rgba(167,186,212,0.34)",
          borderTop: `7px solid ${C.red}`,
          padding: "18px 26px 22px",
          opacity: p,
          transform: `translateY(${(1 - p) * 22}px) scale(${1.035 - p * 0.035})`,
          fontFamily: mono,
        }}
      >
        <div
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            color: C.steel,
            opacity: label,
            marginBottom: 10,
          }}
        >
          Cú pháp kiểu Tailwind
        </div>
        {code.map((line, i) => (
          <div
            key={line}
            style={{
              fontSize: 36,
              lineHeight: 1.5,
              color: i === 3 ? C.red : "#E9F0FA",
              whiteSpace: "pre",
            }}
          >
            {line}
            {i === 3 && (
              <span
                style={{
                  display: "inline-block",
                  width: "0.52em",
                  height: "1.05em",
                  marginLeft: 8,
                  verticalAlign: "-0.16em",
                  backgroundColor: cursor ? C.red : "transparent",
                }}
              />
            )}
          </div>
        ))}
      </div>
      <LowerThird
        kicker="GPUI"
        headline="Định kiểu giao diện kiểu Tailwind"
        len={LEN[2]}
        lines={[
          { text: "Dựng view bằng cây phần tử", at: beatIn("s3", 0.4) },
          { text: "API định kiểu như Tailwind CSS", at: beatIn("s3", 0.66) },
          { text: "Biến cây phần tử thành pixel mượt mà", at: beatIn("s3", 0.86) },
        ]}
      />
    </AbsoluteFill>
  );
};

const Arrow: React.FC<{ label?: string; at: number; flowAt?: number; phase?: number }> = ({
  label,
  at,
  flowAt,
  phase = 0,
}) => {
  const f = useCurrentFrame();
  const p = useAt(at, 12);
  const flow = flowAt != null && f >= flowAt ? ((f - flowAt + phase * 48) % 96) / 96 : 0;
  const dot = flowAt != null && f >= flowAt ? Math.sin(Math.PI * flow) * p : 0;
  return (
    <div style={{ position: "relative", width: 72, height: 96 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 45,
          display: "flex",
          alignItems: "center",
          opacity: p,
          transform: `scaleX(${p})`,
          transformOrigin: "0% 50%",
        }}
      >
        <div style={{ flex: 1, height: 3, backgroundColor: C.white }} />
        <div
          style={{
            width: 11,
            height: 11,
            borderTop: `3px solid ${C.red}`,
            borderRight: `3px solid ${C.red}`,
            transform: "rotate(45deg)",
            marginRight: -2,
          }}
        />
      </div>
      {flowAt != null ? (
        <div
          style={{
            position: "absolute",
            left: flow * 58,
            top: 39,
            width: 14,
            height: 14,
            backgroundColor: C.red,
            opacity: dot,
          }}
        />
      ) : null}
      {label ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 58,
            textAlign: "center",
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            color: C.white,
            opacity: p,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};

// s4 — Entities, owned by GPUI, reached through an Rc-like pointer.
// The diagram opens as one finished flow: all three nodes and both routes are
// in place before the voice names them, then the routes keep carrying data.
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = beatIn("s4", 0.1); // the card lands
  const a2 = beatIn("s4", 0.5); // "con trỏ thông minh" — Entity comes into focus
  const open = a1;
  const panelP = interpolate(f, [open - 6, open + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const ring = interpolate(f, [a2, a2 + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const cell = (text: string, filled: boolean, at: number): ReactNode => {
    const p = interpolate(f, [at, at + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOut,
    });
    return (
      <div
        style={{
          width: 200,
          height: 96,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: display,
          fontWeight: 800,
          fontSize: 35,
          backgroundColor: filled ? C.white : "rgba(4,15,30,0.92)",
          color: filled ? C.navy : C.white,
          border: filled ? "none" : "2px solid rgba(245,248,253,0.55)",
          outline: filled ? `${5 * ring}px solid ${C.red}` : "none",
          outlineOffset: filled ? 4 : 0,
          opacity: p,
          transform: `translateY(${(1 - p) * 16}px)`,
        }}
      >
        {text}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 622,
          width: CONTENT_W,
          boxSizing: "border-box",
          backgroundColor: "rgba(4,15,30,0.88)",
          borderTop: `6px solid ${C.red}`,
          padding: "24px 16px 20px",
          fontFamily: sans,
          opacity: panelP,
          transform: `translateY(${(1 - panelP) * 18}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
          {cell("Application", false, open)}
          <Arrow label="tạo" at={open + 10} flowAt={open + 30} />
          {cell("Entity", true, open + 4)}
          <Arrow label="vẽ" at={open + 12} flowAt={open + 30} phase={0.5} />
          {cell("View", false, open + 8)}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            marginTop: 18,
            opacity: interpolate(f, [open + 14, open + 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span style={{ width: 2, height: 24, backgroundColor: C.red }} />
          <span style={{ fontSize: 34, fontWeight: 700, color: f >= a2 ? C.red : C.white }}>con trỏ thông minh ≈ Rc</span>
        </div>
        <div
          style={{
            marginTop: 26,
            paddingTop: 16,
            borderTop: "2px solid rgba(167,186,212,0.3)",
            opacity: interpolate(f, [open + 22, open + 36], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: easeOut,
            }),
          }}
        >
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.white, lineHeight: 1.3 }}>
            Entity do GPUI sở hữu
          </div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 35, color: C.steel, lineHeight: 1.3, marginTop: 4 }}>
            Chỉ truy cập qua con trỏ owned
          </div>
        </div>
      </div>
      <LowerThird
        kicker="GPUI"
        headline="Quản lý trạng thái qua Entities"
        len={LEN[3]}
        lines={[
          { text: "GPUI sở hữu toàn bộ Entities", at: beatIn("s4", 0.2) },
          { text: "Truy cập qua con trỏ thông minh như Rc", at: beatIn("s4", 0.56) },
          { text: "Kiểm soát luồng dữ liệu an toàn", at: beatIn("s4", 0.82) },
        ]}
      />
    </AbsoluteFill>
  );
};

// s5 — one command adds the crate.
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const at = 116;
  const p = interpolate(f, [at, at + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top: 666,
          width: 762,
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
        }}
      >
        <Sequence from={at} durationInFrames={LEN[4] - at} layout="none" name="terminal">
          <Terminal
            cmds={["cargo add gpui"]}
            width={762}
            fontSize={48}
            minHeight={236}
            bg="#04101F"
            fg={C.white}
            accent={C.red}
          />
        </Sequence>
      </div>
      <LowerThird
        kicker="GPUI"
        headline="Cài đặt GPUI"
        len={LEN[4]}
        lines={[
          { text: "Yêu cầu Rust stable mới nhất", at: beatIn("s5", 0.26) },
          { text: "Hỗ trợ macOS và Linux", at: beatIn("s5", 0.56) },
        ]}
      />
      <Sfx id="typing" at={at + 16} volume={0.24} frames={typingFrames(["cargo add gpui"]) + 12} />
    </AbsoluteFill>
  );
};

// s6 — pre-1.0, the API is still moving.
const S6: React.FC = () => {
  const vAt = beatIn("s6", 0.02);
  const wAt = beatIn("s6", 0.3);
  const ver = useAt(vAt, 14);
  const warn = useAt(wAt, 14);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SAFE.left, top: 640, width: CONTENT_W }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, ...rise(ver, 22) }}>
          <span
            style={{
              fontFamily: display,
              fontWeight: 700,
              fontSize: 56,
              color: C.white,
              textShadow: "0 3px 14px rgba(0,0,0,0.85)",
            }}
          >
            v
          </span>
          <span
            style={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: 148,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: C.white,
              fontVariantNumeric: "tabular-nums",
              textShadow: "0 4px 24px rgba(0,0,0,0.75)",
            }}
          >
            0.2.2
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 34, ...rise(warn, 18) }}>
          <svg width={78} height={70} viewBox="0 0 78 70" aria-hidden>
            <path d="M39 5L74 66H4z" fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" />
            <rect x={35} y={26} width={8} height={22} fill={C.red} />
            <rect x={35} y={53} width={8} height={7} fill={C.red} />
          </svg>
          <div>
            <div
              style={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: 46,
                color: C.red,
                lineHeight: 1.05,
                textShadow: "0 3px 14px rgba(0,0,0,0.85)",
              }}
            >
              Pre-1.0
            </div>
            <div
              style={{
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 35,
                color: "#E4ECF8",
                marginTop: 4,
                textShadow: "0 2px 10px rgba(0,0,0,0.9)",
              }}
            >
              API thay đổi thường xuyên
            </div>
          </div>
        </div>
      </div>
      <LowerThird
        kicker="GPUI"
        headline="Giai đoạn Pre-1.0"
        len={LEN[5]}
        lines={[
          { text: "Thường xuyên có breaking changes", at: beatIn("s6", 0.34) },
          { text: "Mã nguồn vẫn gắn chặt với repo Zed", at: beatIn("s6", 0.7) },
        ]}
      />
    </AbsoluteFill>
  );
};

export const ShotGpui: React.FC = () => {
  const f = useCurrentFrame();
  const g = SHOT.gpui.start + f;
  const sec = sectionAt(MAP, g);
  const pump = sec.energy > 0.5 ? 0.016 * hit(MAP.downbeats, g, 12) : 0;
  return (
    <AbsoluteFill>
      <Backdrop
        src="images/source-code-on-computer-screen-pixabay-1568556.jpg"
        image
        open={SHOT.gpui.start}
        len={SHOT.gpui.len}
        dim={0.6}
        pos="50% 44%"
        pump={pump}
      />
      <StoryCard
        at={SC.s2 + 8}
        avatar="repos/zed-industries.png"
        name="GPUI"
        meta="Zed & Delta"
        stars={2718}
      />
      <Sequence from={0} durationInFrames={LEN[0]} name="s1">
        <S1 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s1" />
      </Sequence>
      <Sequence from={SC.s2} durationInFrames={LEN[1]} name="s2">
        <S2 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s2" />
      </Sequence>
      <Sequence from={SC.s3} durationInFrames={LEN[2]} name="s3">
        <S3 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s3" />
        <Sfx id="thud" at={34} volume={0.3} />
      </Sequence>
      <Sequence from={SC.s4} durationInFrames={LEN[3]} name="s4">
        <S4 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s4" />
      </Sequence>
      <Sequence from={SC.s5} durationInFrames={LEN[4]} name="s5">
        <S5 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s5" />
      </Sequence>
      <Sequence from={SC.s6} durationInFrames={LEN[5]} name="s6">
        <S6 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s6" />
      </Sequence>
    </AbsoluteFill>
  );
};
