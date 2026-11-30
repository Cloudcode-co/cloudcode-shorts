import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, display, easeOut, sans, useIn } from "../../kit";
import {
  Avatar,
  BeatScene,
  BigNo,
  C,
  Frame,
  Headline,
  Label,
  NumberRow,
  Picture,
  Plate,
  ProjectCard,
  Rule,
  StarIcon,
  Underline,
} from "./parts";
import { Brand } from "../../kit";

const DEV = "footage/frustrated-developer-at-desk-pixabay-232538.mp4";
const BOARD = "footage/whiteboard-diagram-drawing-pixabay-2303.mp4";
const RACK = "footage/server-rack-network-cables-pixabay-14900.mp4";
const SWITCH = "footage/network-switch-ethernet-ports-pixabay-378976.mp4";

/* ================= scene 1: draw.io pixel dragging ================= */

// Eight switch ports, one dragged a few pixels off the line.
const PixelStrip: React.FC = () => {
  const f = useCurrentFrame();
  const drag = interpolate(f, [10, 54], [0, 34], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 900,
        width: CONTENT_W,
        height: 210,
        background: "rgba(6,17,32,0.9)",
        borderTop: `3px solid ${C.line}`,
        display: "flex",
        alignItems: "center",
        paddingLeft: 28,
        gap: 20,
        boxSizing: "border-box",
      }}
    >
      {Array.from({ length: 7 }).map((_, i) => {
        const dragged = i === 4;
        return (
          <div
            key={i}
            style={{
              width: 74,
              height: 104,
              background: dragged ? C.red : "#18324F",
              border: dragged ? "none" : `2px solid rgba(244,248,253,0.4)`,
              transform: dragged ? `translate(${drag}px, ${-drag * 0.5}px)` : undefined,
              position: "relative",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                bottom: 16,
                height: 22,
                background: dragged ? "#fff" : "rgba(0,0,0,0.55)",
              }}
            />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 28 + 4 * 94,
          top: 30,
          height: 100,
          width: 4,
          borderLeft: `4px dashed ${C.red}`,
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 164,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 38,
          color: C.white,
          whiteSpace: "nowrap",
        }}
      >
        kéo từng pixel
      </div>
    </div>
  );
};

const S1A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={DEV} dur={dur} from={0.4} pos="52% 42%" />
    <Brand />
    <BigNo n={1} size={132} at={4} top={344} left={SAFE.left} />
    <Headline top={496} size={112} at={12} lineHeight={1.0}>
      Kéo pixel
      <br />
      trên draw.io?
    </Headline>
    <Underline top={790} width={250} at={26} />
    <PixelStrip />
  </Frame>
);

// The draw.io board: boxes and arrows, one box being nudged off the grid.
const SketchBoard: React.FC = () => {
  const f = useCurrentFrame();
  const dx = interpolate(f, [8, 70], [0, 26], { extrapolateRight: "clamp" });
  const dy = interpolate(f, [8, 70], [0, -18], { extrapolateRight: "clamp" });
  const draw = interpolate(f, [4, 34], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={360} viewBox="0 0 780 360" style={{ display: "block" }}>
      <defs>
        <pattern id="dots1" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" fill="rgba(244,248,253,0.18)" />
        </pattern>
        <marker id="arr1" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0 0 L9 4.5 L0 9 z" fill="rgba(244,248,253,0.75)" />
        </marker>
      </defs>
      <rect x="0" y="0" width="780" height="360" fill="url(#dots1)" />
      <g
        fill="none"
        stroke="rgba(244,248,253,0.72)"
        strokeWidth="3"
        markerEnd="url(#arr1)"
        strokeDasharray="520"
        strokeDashoffset={520 * (1 - draw)}
      >
        <path d="M190 68 C 250 68 250 150 300 150" />
        <path d="M190 292 C 250 292 250 206 300 206" />
        <path d="M470 150 C 530 150 530 68 600 68" />
        <path d="M470 206 C 530 206 530 292 600 292" />
      </g>
      {[
        { x: 40, y: 36, label: "VM" },
        { x: 40, y: 260, label: "VM" },
        { x: 600, y: 36, label: "GW" },
        { x: 600, y: 260, label: "AP" },
      ].map((b) => (
        <g key={b.label + b.y}>
          <rect x={b.x} y={b.y} width={150} height={64} fill="rgba(12,35,64,0.95)" stroke="rgba(244,248,253,0.65)" strokeWidth="2" />
          <text x={b.x + 75} y={b.y + 44} textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="36" fill={C.white}>
            {b.label}
          </text>
        </g>
      ))}
      <rect x={300} y={130} width={170} height={96} fill="rgba(12,35,64,0.95)" stroke={C.white} strokeWidth="3" />
      <text x={385} y={180} textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="38" fill={C.white}>
        SW
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={315 + i * 28} y={196} width={16} height={10} fill="rgba(244,248,253,0.6)" />
      ))}
      <rect x={320 + dx} y={262 + dy} width={160} height={68} fill={C.red} opacity={0.94} />
      <text x={400 + dx} y={306 + dy} textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="38" fill="#fff">
        VM
      </text>
      <rect x={320} y={262} width={160} height={68} fill="none" stroke="rgba(244,248,253,0.4)" strokeWidth="2" strokeDasharray="8 8" />
      <line x1={320 + dx} y1={262 + dy} x2={320 + dx} y2={262} stroke={C.red} strokeWidth="3" strokeDasharray="6 6" />
      <line x1={480 + dx} y1={262 + dy} x2={480 + dx} y2={262} stroke={C.red} strokeWidth="3" strokeDasharray="6 6" />
      <line x1={320} y1={262 + dy} x2={320 + dx} y2={262 + dy} stroke={C.red} strokeWidth="3" strokeDasharray="6 6" />
      <line x1={480} y1={262 + dy} x2={480 + dx} y2={262 + dy} stroke={C.red} strokeWidth="3" strokeDasharray="6 6" />
      <g transform={`translate(${408 + dx}, ${292 + dy})`}>
        <path d="M0 0 L0 34 L9 26 L15 40 L23 36 L17 23 L29 22 Z" fill="#fff" stroke="#000" strokeWidth="2" />
      </g>
    </svg>
  );
};

const S1B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={DEV} dur={dur} from={3.2} pos="48% 50%" dim={0.5} />
    <Label top={330} size={40} color={C.muted}>
      draw.io
    </Label>
    <Headline top={386} size={82} at={6}>
      Kéo thả từng pixel
    </Headline>
    <Plate top={730} height={400} rail={false} style={{ background: "rgba(6,17,32,0.82)" }}>
      <div style={{ paddingTop: 20 }}>
        <SketchBoard />
      </div>
    </Plate>
  </Frame>
);

// One port, off by a few pixels, measured against the grid.
const PortCloseup: React.FC = () => {
  const f = useCurrentFrame();
  const off = interpolate(f, [0, 50], [0, 22], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 640,
        width: CONTENT_W,
        height: 400,
        background: "rgba(6,17,32,0.92)",
        borderTop: `3px solid ${C.line}`,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", left: 40, top: 66, display: "flex", gap: 26 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{ width: 120, height: 180, background: i === 2 ? "#1B3A5C" : "#12283F", border: "2px solid rgba(244,248,253,0.35)" }}>
            <div style={{ margin: "26px 24px 0", height: 40, background: "rgba(0,0,0,0.5)" }} />
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 40 + 2 * 146 + off,
          top: 40,
          width: 120,
          height: 180,
          background: C.red,
          transform: "translateY(-18px)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ margin: "26px 24px 0", height: 40, background: "#fff" }} />
      </div>
      <div style={{ position: "absolute", left: 40 + 2 * 146 + off, top: 226, width: 120, height: 4, background: C.red }} />
      <div style={{ position: "absolute", left: 40 + 2 * 146, top: 250, width: 120, height: 4, background: "rgba(244,248,253,0.4)" }} />
      {f > 34 && (
        <div
          style={{
            position: "absolute",
            left: 40 + 2 * 146 + 128,
            top: 262,
            fontFamily: display,
            fontWeight: 800,
            fontSize: 44,
            color: C.red,
          }}
        >
          +px
        </div>
      )}
      <div style={{ position: "absolute", left: 40, bottom: 40, fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.white }}>
        Lệch một cổng, lệch cả sơ đồ
      </div>
    </div>
  );
};

const S1C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={DEV} dur={dur} from={6} pos="62% 38%" dim={0.52} zoom={[1.1, 1.18]} />
    <Headline top={330} size={74} at={6}>
      Căn chỉnh thủ công từng cổng
    </Headline>
    <PortCloseup />
  </Frame>
);

const ProblemLine: React.FC<{ text: string; top: number; at: number }> = ({ text, top, at }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top,
        width: CONTENT_W,
        display: "flex",
        gap: 22,
        alignItems: "flex-start",
        opacity: p,
        transform: `translateX(${(1 - p) * 60}px)`,
      }}
    >
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 60, lineHeight: 0.9, color: C.red, width: 48, flexShrink: 0 }}>
        ×
      </div>
      <div style={{ fontFamily: display, fontWeight: 800, fontSize: 58, lineHeight: 1.08, color: C.white, textWrap: "balance", flex: 1 }}>
        {text}
      </div>
    </div>
  );
};

const S1D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={DEV} dur={dur} from={8.6} pos="50% 52%" dim={0.55} zoom={[1.12, 1.2]} />
    <Headline top={480} size={116} at={4} lineHeight={1.0}>
      Kéo pixel
      <br />
      trên draw.io?
    </Headline>
    <Underline top={762} width={300} at={16} />
    <ProblemLine text="Căn chỉnh switch port thủ công" top={880} at={22} />
    <ProblemLine text="Mất thời gian vẽ lại sơ đồ" top={1018} at={30} />
  </Frame>
);

const S1_LENS = [85, 90, 90, 88];

export const S1: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S1A, S1B, S1C, S1D]}
    lens={S1_LENS}
    story={1}
    items={[
      { text: "Căn chỉnh switch port thủ công", at: 4 },
      { text: "Mất thời gian vẽ lại sơ đồ", at: 176 },
    ]}
    wipe={10}
  />
);

/* ================= scene 2: hand-drawn diagrams ================= */

// Six identical boxes, arrows that go round in a loop.
const BoxBoard: React.FC = () => {
  const f = useCurrentFrame();
  const p = useIn(0, 22);
  const draw = interpolate(f, [4, 32], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  const pulse = 0.5 + 0.5 * Math.sin(f / 10);
  return (
    <svg width={CONTENT_W} height={400} viewBox="0 0 780 400" style={{ display: "block", opacity: p }}>
      <defs>
        <pattern id="dots2" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" fill="rgba(244,248,253,0.14)" />
        </pattern>
        <marker id="arr2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0 0 L9 4.5 L0 9 z" fill="rgba(244,248,253,0.6)" />
        </marker>
      </defs>
      <rect width="780" height="400" fill="url(#dots2)" />
      <g fill="none" stroke="rgba(244,248,253,0.55)" strokeWidth="3" markerEnd="url(#arr2)" strokeDasharray="420" strokeDashoffset={420 * (1 - draw)}>
        <path d="M200 100 H 330" />
        <path d="M450 100 H 580" />
        <path d="M580 140 C 660 200 660 240 580 300" />
        <path d="M450 320 H 330" />
        <path d="M200 320 H 130" />
        <path d="M130 280 C 60 220 60 180 130 140" />
      </g>
      {[
        { x: 50, y: 78 },
        { x: 330, y: 78 },
        { x: 580, y: 78 },
        { x: 580, y: 298 },
        { x: 330, y: 298 },
        { x: 50, y: 298 },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={120} height={60} fill="rgba(12,35,64,0.95)" stroke="rgba(244,248,253,0.55)" strokeWidth="2" />
          <text x={b.x + 60} y={b.y + 42} textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="36" fill="rgba(244,248,253,0.75)">
            ?
          </text>
        </g>
      ))}
      <g opacity={0.55 + pulse * 0.45}>
        <rect x="273" y="198" width="234" height="72" fill="none" stroke={C.red} strokeWidth="3" strokeDasharray="10 9" />
        <text x="390" y="246" textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="36" fill={C.red}>
          VLAN?
        </text>
      </g>
    </svg>
  );
};

const MiniBoxes: React.FC = () => {
  const f = useCurrentFrame();
  const p = useIn(22, 20);
  const x = interpolate(f, [30, 70], [0, 26], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 936,
        width: CONTENT_W,
        height: 210,
        borderTop: `3px solid ${C.line}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 26,
        opacity: p,
      }}
    >
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <div style={{ width: 130, height: 74, border: "3px solid rgba(244,248,253,0.55)", background: "rgba(12,35,64,0.7)" }} />
          {i < 2 && (
            <div style={{ position: "relative", width: 60, height: 3, background: "rgba(244,248,253,0.55)" }}>
              <div style={{ position: "absolute", right: 0, top: -8, width: 0, height: 0, borderTop: "9px solid transparent", borderBottom: "9px solid transparent", borderLeft: `14px solid rgba(244,248,253,0.55)` }} />
            </div>
          )}
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 300 + x, top: 40, fontFamily: display, fontWeight: 800, fontSize: 44, color: C.red }}>
        ?
      </div>
    </div>
  );
};

const S2A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={BOARD} dur={dur} from={0.5} pos="50% 45%" dim={0.46} />
    <Headline top={356} size={104} at={6} lineHeight={1.02}>
      Hạn chế của
      <br />
      sơ đồ vẽ tay
    </Headline>
    <Rule top={700} width={220} color={C.red} h={8} />
    <Label top={752} width={620} size={54} color={C.muted}>
      “Khối hình vô tri”
    </Label>
    <Label top={838} width={660} size={38} color={C.white}>
      Thêm một máy ảo là phải căn chỉnh lại từ đầu.
    </Label>
    <MiniBoxes />
  </Frame>
);

const S2B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={BOARD} dur={dur} from={3.6} pos="45% 50%" dim={0.54} />
    <Headline top={330} size={78} at={4}>
      Hộp và mũi tên thông thường
    </Headline>
    <Plate top={580} height={500} rail={false}>
      <div style={{ paddingTop: 30 }}>
        <BoxBoard />
      </div>
    </Plate>
  </Frame>
);

// A new VM drops in and shoves the boxes out of alignment.
const ShiftBoard: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [8, 34], [-220, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  const shift = interpolate(f, [30, 58], [0, 42], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={390} viewBox="0 0 780 390" style={{ display: "block" }}>
      <defs>
        <pattern id="dots3" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" fill="rgba(244,248,253,0.16)" />
        </pattern>
      </defs>
      <rect width="780" height="390" fill="url(#dots3)" />
      <g transform={`translate(${shift},0)`}>
        {[40, 220, 400].map((x) => (
          <g key={x}>
            <rect x={x} y={60} width={140} height={66} fill="rgba(12,35,64,0.95)" stroke="rgba(244,248,253,0.6)" strokeWidth="2" />
            <rect x={x} y={250} width={140} height={66} fill="rgba(12,35,64,0.95)" stroke="rgba(244,248,253,0.6)" strokeWidth="2" />
          </g>
        ))}
        <line x1="40" y1="180" x2="540" y2="180" stroke="rgba(244,248,253,0.45)" strokeWidth="3" strokeDasharray="10 10" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={100 + i * 180} y={160} width={140} height={66} fill="rgba(12,35,64,0.95)" stroke="rgba(244,248,253,0.6)" strokeWidth="2" />
        ))}
      </g>
      <g transform={`translate(560, ${150 + drop})`}>
        <rect x="0" y="0" width={150} height={72} fill={C.red} />
        <text x={75} y={46} textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="36" fill="#fff">
          VM mới
        </text>
      </g>
      <g opacity={0.8}>
        <rect x={40} y={60} width={140} height={66} fill="none" stroke={C.red} strokeWidth="3" strokeDasharray="8 8" transform={`translate(${-shift},0)`} />
        <rect x={40} y={250} width={140} height={66} fill="none" stroke={C.red} strokeWidth="3" strokeDasharray="8 8" transform={`translate(${-shift},0)`} />
      </g>
      <text x="60" y={370} fontFamily={sans} fontWeight="700" fontSize="36" fill="rgba(244,248,253,0.85)">
        căn lại từ đầu
      </text>
    </svg>
  );
};

const S2C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={BOARD} dur={dur} from={6.4} pos="58% 50%" dim={0.56} />
    <Headline top={330} size={74} at={4}>
      Thêm máy ảo, lệch cả bố cục
    </Headline>
    <Plate top={580} height={500} rail={false}>
      <div style={{ paddingTop: 30 }}>
        <ShiftBoard />
      </div>
    </Plate>
  </Frame>
);

const S2D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={BOARD} dur={dur} from={9.6} pos="40% 55%" dim={0.5} zoom={[1.08, 1.16]} />
    <Headline top={380} size={88} at={4}>
      Không hiểu logic mạng nội bộ
    </Headline>
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 780,
        width: CONTENT_W,
        height: 300,
        borderTop: `3px solid ${C.line}`,
        display: "flex",
        alignItems: "stretch",
      }}
    >
      {[
        { big: "Hộp", small: "chỉ là khối", red: false },
        { big: "Mũi tên", small: "chỉ là nét", red: false },
        { big: "?", small: "VLAN", red: true },
      ].map((t, i) => (
        <div
          key={t.big}
          style={{
            flex: 1,
            borderRight: i < 2 ? `3px solid ${C.line}` : undefined,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 72, color: t.red ? C.red : C.white }}>{t.big}</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.muted }}>{t.small}</div>
        </div>
      ))}
    </div>
  </Frame>
);

const S2E: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Frame>
      <Picture file={BOARD} dur={dur} from={12.4} pos="50% 40%" dim={0.75} zoom={[1.14, 1.2]} />
      <div style={{ position: "absolute", inset: 0, background: C.red, opacity: 0.78 * p }} />
      <div style={{ position: "absolute", left: SAFE.left, top: 560, width: CONTENT_W, fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1.02, color: "#fff", textWrap: "balance", opacity: p }}>
        Hộp và mũi tên
        <br />
        không đủ
      </div>
      <div style={{ position: "absolute", left: SAFE.left, top: 820, width: 160, height: 8, background: "#fff", opacity: p }} />
      <div style={{ position: "absolute", left: SAFE.left, top: 870, width: CONTENT_W, fontFamily: sans, fontWeight: 700, fontSize: 42, color: "#fff", opacity: p }}>
        Cần một công cụ hiểu switch port, VLAN và Proxmox.
      </div>
    </Frame>
  );
};

const S2_LENS = [90, 83, 90, 90, 54];

export const S2: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S2A, S2B, S2C, S2D, S2E]}
    lens={S2_LENS}
    story={1}
    items={[
      { text: "Hộp và mũi tên thông thường", at: 4 },
      { text: "Không hiểu logic mạng nội bộ", at: 178 },
    ]}
  />
);

/* ================= scene 3: the tool, logo, stars ================= */

const S3A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={0.5} pos="50% 40%" dim={0.55} />
    <BigNo n={2} size={150} at={2} top={336} left={SAFE.left} />
    <div style={{ position: "absolute", left: SAFE.left, top: 500, fontFamily: sans, fontWeight: 700, fontSize: 46, color: C.red, letterSpacing: 2 }}>
      CÔNG CỤ
    </div>
    <Headline top={570} size={88} at={10}>
      homelab-diagram
    </Headline>
    <Underline top={706} width={280} at={24} />
    <Label top={770} size={40} color={C.muted} width={680}>
      Sơ đồ mạng homelab biết switch port, VLAN và Proxmox.
    </Label>
    <div style={{ position: "absolute", left: SAFE.left, top: 920, display: "flex", alignItems: "center", gap: 16, fontFamily: display, fontWeight: 800, fontSize: 64, color: C.white }}>
      <StarIcon size={48} />
      <span style={{ fontVariantNumeric: "tabular-nums" }}>2.121</span>
      <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.muted }}>sao trên GitHub</span>
    </div>
    <Rule top={1030} width={CONTENT_W} />
  </Frame>
);

const S3B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={1.5} pos="50% 50%" dim={0.58} />
    <Headline top={330} size={64} at={4}>
      Dự án mã nguồn mở
    </Headline>
    <ProjectCard top={600} at={8} />
  </Frame>
);

const S3C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={4.6} pos="64% 45%" dim={0.56} />
    <Headline top={330} size={72} at={2}>
      Công cụ hiểu cấu trúc mạng
    </Headline>
    <Rule top={500} width={CONTENT_W} />
    <NumberRow n="01" text="Switch port" top={600} at={16} size={64} />
    <NumberRow n="02" text="VLAN" top={780} at={42} size={64} />
    <NumberRow n="03" text="Proxmox container" top={960} at={66} size={64} />
  </Frame>
);

// Router, switch, Proxmox; cables draw themselves.
const Topology: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [10, 52], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={560} viewBox="0 0 780 560" style={{ display: "block" }}>
      <g fill="rgba(12,35,64,0.96)" stroke="rgba(244,248,253,0.6)" strokeWidth="2">
        <rect x="290" y="10" width="200" height="70" />
        <rect x="200" y="150" width="380" height="120" />
        <rect x="230" y="360" width="320" height="170" />
      </g>
      <g fontFamily={display} fontWeight="800" fontSize="36" fill={C.white} textAnchor="middle">
        <text x="390" y="55">Router</text>
        <text x="390" y="196">Switch</text>
        <text x="390" y="406">Proxmox</text>
      </g>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={238 + i * 40}
          y={226}
          width={26}
          height={22}
          fill={i < 3 ? C.red : i < 6 ? "rgba(244,248,253,0.85)" : "rgba(244,248,253,0.35)"}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={255 + i * 90} y={430} width={60} height={44} fill="rgba(244,248,253,0.14)" stroke="rgba(244,248,253,0.4)" />
          <text x={285 + i * 90} y={461} textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.white}>
            VM
          </text>
        </g>
      ))}
      <g fill="none" stroke={C.white} strokeWidth="4" strokeDasharray="400" strokeDashoffset={400 * (1 - draw)}>
        <path d="M390 80 V 150" strokeWidth="9" />
        <path d="M300 270 V 360" />
        <path d="M390 270 V 360" />
        <path d="M480 270 V 360" />
      </g>
      <g opacity={draw > 0.85 ? 1 : 0}>
        <line x1="580" y1="237" x2="612" y2="237" stroke={C.red} strokeWidth="3" />
        <text x="620" y="248" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.white}>
          VLAN
        </text>
      </g>
    </svg>
  );
};

const S3D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={8} pos="50% 58%" dim={0.6} />
    <Headline top={330} size={64} at={4}>
      Từng cổng vào đúng mạng
    </Headline>
    <Plate top={580} height={590} rail={false} style={{ background: "rgba(6,17,32,0.6)" }}>
      <div style={{ padding: "14px 0" }}>
        <Topology />
      </div>
    </Plate>
  </Frame>
);

const ConceptRow: React.FC<{ i: number; text: string; at: number }> = ({ i, text, at }) => {
  const p = useIn(at, 14);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 24,
        borderBottom: `2px solid ${C.line}`,
        padding: "22px 0",
        opacity: p,
        transform: `translateX(${(1 - p) * 70}px)`,
      }}
    >
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 48, color: C.red }}>0{i + 1}</span>
      <span style={{ fontFamily: display, fontWeight: 800, fontSize: 72, color: C.white, whiteSpace: "nowrap" }}>{text}</span>
    </div>
  );
};

const S3E: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={9} pos="55% 45%" dim={0.6} zoom={[1.08, 1.16]} />
    <Headline top={350} size={88} at={4}>
      Công cụ hiểu cấu trúc mạng
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 620, width: CONTENT_W }}>
      {["Switch port", "VLAN", "Proxmox container"].map((t, i) => (
        <ConceptRow key={t} i={i} text={t} at={14 + i * 10} />
      ))}
    </div>
  </Frame>
);

const S3F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={SWITCH} dur={dur} from={14} pos="50% 50%" dim={0.7} zoom={[1.14, 1.18]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 640, width: CONTENT_W, display: "flex", alignItems: "center", gap: 26, opacity: p, transform: `scale(${0.96 + p * 0.04})`, transformOrigin: "left center" }}>
        <Avatar size={150} />
        <div>
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 62, color: C.white, lineHeight: 1 }}>homelab-diagram</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12, fontFamily: display, fontWeight: 800, fontSize: 56, color: C.white }}>
            <StarIcon size={40} />
            <span style={{ fontVariantNumeric: "tabular-nums" }}>2.121</span>
            <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.muted }}>sao</span>
          </div>
        </div>
      </div>
    </Frame>
  );
};

const S3_LENS = [68, 90, 90, 90, 90, 70];

export const S3: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S3A, S3B, S3C, S3D, S3E, S3F]}
    lens={S3_LENS}
    story={2}
    items={[
      { text: "Goblinmine/homelab-diagram", at: 4 },
      { text: "Mã nguồn mở MIT, viết bằng C# Blazor", at: 78 },
      { text: "Hiểu switch port, VLAN, Proxmox", at: 168 },
    ]}
  />
);

export const LENS = {
  s1: S1_LENS,
  s2: S2_LENS,
  s3: S3_LENS,
};
