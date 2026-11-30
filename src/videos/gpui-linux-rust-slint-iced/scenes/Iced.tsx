import { AbsoluteFill, Img, Sequence, interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, Voice, display, easeOut, hit, sans, sectionAt } from "../../../kit";
import { Backdrop, LowerThird, StoryCard, StarIcon, useAt } from "../bits";
import { C, a, fmt } from "../theme";
import { LEN, MAP, SHOT, beatIn } from "../timing";

const NODE_W = 210;
const NODE_H = 84;

const ElmNode: React.FC<{
  x: number;
  y: number;
  label: string;
  p: number;
}> = ({ x, y, label, p }) => (
  <g opacity={p} transform={`translate(0 ${(1 - p) * 10})`}>
    <rect
      x={x}
      y={y}
      width={NODE_W}
      height={NODE_H}
      fill="rgba(4,15,30,0.86)"
      stroke="rgba(167,186,212,0.75)"
      strokeWidth={2}
    />
    <rect x={x} y={y} width={8} height={NODE_H} fill={C.red} opacity={0.9} />
    <text
      x={x + NODE_W / 2 + 4}
      y={y + 53}
      textAnchor="middle"
      fontFamily={display}
      fontWeight={700}
      fontSize={36}
      fill={C.white}
    >
      {label}
    </text>
  </g>
);

const ElmArrow: React.FC<{ d: string; p: number }> = ({ d, p }) => (
  <path
    d={d}
    fill="none"
    stroke={C.steel}
    strokeWidth={2.5}
    markerEnd="url(#elmArrow)"
    pathLength={1}
    strokeDasharray={1}
    strokeDashoffset={1 - p}
    opacity={p}
  />
);

const S8: React.FC = () => {
  const stateAt = beatIn("s8", 0.29);
  const msgAt = beatIn("s8", 0.37);
  const viewAt = beatIn("s8", 0.45);
  const updAt = beatIn("s8", 0.53);
  const pState = useAt(stateAt, 10);
  const pMsg = useAt(msgAt, 10);
  const pView = useAt(viewAt, 10);
  const pUpd = useAt(updAt, 10);
  const arrowTop = useAt(Math.max(viewAt, stateAt) + 4, 12);
  const arrowRight = useAt(Math.max(msgAt, viewAt) + 4, 12);
  const arrowBottom = useAt(Math.max(updAt, msgAt) + 4, 12);
  const arrowLeft = useAt(Math.max(updAt, stateAt) + 4, 12);
  return (
    <AbsoluteFill>
      <StoryCard
        at={8}
        avatar="repos/iced-rs.png"
        name="Iced"
        meta="Kiến trúc Elm"
        stars={32166}
      />
      <div style={{ position: "absolute", left: SAFE.left, top: 636, width: CONTENT_W }}>
        <svg width={CONTENT_W} height={260} viewBox={`0 0 ${CONTENT_W} 260`} aria-hidden>
          <defs>
            <marker id="elmArrow" viewBox="0 0 10 8" refX={9} refY={4} markerWidth={7} markerHeight={6} orient="auto">
              <path d="M0,0 L10,4 L0,8 z" fill={C.red} />
            </marker>
          </defs>
          <ElmArrow d={`M ${NODE_W + 10} 42 H ${CONTENT_W - NODE_W - 18}`} p={arrowTop} />
          <ElmArrow d={`M ${CONTENT_W - NODE_W / 2} ${NODE_H + 12} V ${172 - 12}`} p={arrowRight} />
          <ElmArrow d={`M ${CONTENT_W - NODE_W - 12} 214 H ${NODE_W + 18}`} p={arrowBottom} />
          <ElmArrow d={`M ${NODE_W / 2} ${172 - 12} V ${NODE_H + 12}`} p={arrowLeft} />
          <ElmNode x={0} y={0} label="State" p={pState} />
          <ElmNode x={CONTENT_W - NODE_W} y={0} label="View" p={pView} />
          <ElmNode x={CONTENT_W - NODE_W} y={172} label="Messages" p={pMsg} />
          <ElmNode x={0} y={172} label="Update" p={pUpd} />
        </svg>
      </div>
      <LowerThird
        kicker="Iced"
        headline="Iced và kiến trúc The Elm"
        len={LEN[7]}
        lines={[
          { text: "Mô hình State, Messages, View, Update", at: beatIn("s8", 0.32) },
          { text: "Renderer wgpu hỗ trợ Vulkan trên Linux", at: beatIn("s8", 0.7) },
          { text: "Nền tảng của desktop COSMIC", at: beatIn("s8", 0.87) },
        ]}
      />
    </AbsoluteFill>
  );
};

const ROWS = [
  {
    name: "Slint",
    avatar: "repos/slint-ui.png",
    stars: 24770,
    strength: "Ổn định và đa nền tảng",
    at: 0.12,
  },
  {
    name: "Iced",
    avatar: "repos/iced-rs.png",
    stars: 32166,
    strength: "Hệ sinh thái trên Linux",
    at: 0.42,
  },
  {
    name: "GPUI",
    avatar: "repos/zed-industries.png",
    stars: 2718,
    strength: "Tốc độ dựng hình GPU",
    at: 0.7,
  },
];

const BoardRow: React.FC<{ row: (typeof ROWS)[number] }> = ({ row }) => {
  const f = useCurrentFrame();
  const at = beatIn("s9", row.at);
  const p = interpolate(f, [at, at + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "320px 190px 267px",
        alignItems: "center",
        height: 170,
        borderBottom: "1px solid rgba(245,248,253,0.18)",
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px)`,
        fontFamily: sans,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Img src={a(row.avatar)} style={{ width: 64, height: 64, objectFit: "cover", border: "2px solid rgba(245,248,253,0.45)" }} />
        <span
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: 50,
            color: C.white,
            textShadow: "0 2px 12px rgba(0,0,0,0.8)",
          }}
        >
          {row.name}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-start" }}>
        <StarIcon size={24} />
        <span
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: 39,
            color: C.white,
            fontVariantNumeric: "tabular-nums",
            textShadow: "0 2px 12px rgba(0,0,0,0.8)",
          }}
        >
          {fmt(row.stars)}
        </span>
      </div>
      <div
        style={{
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.22,
          color: "#DCE7F7",
          paddingRight: 6,
          textShadow: "0 2px 12px rgba(0,0,0,0.8)",
        }}
      >
        {row.strength}
      </div>
    </div>
  );
};

const S9: React.FC = () => {
  const f = useCurrentFrame();
  const head = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SAFE.left, top: 500, width: CONTENT_W }}>
        <div
          style={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: 64,
            lineHeight: 1.05,
            color: C.white,
            opacity: head,
            transform: `translateY(${(1 - head) * 18}px)`,
            textShadow: "0 4px 24px rgba(0,0,0,0.75)",
          }}
        >
          Bức tranh toàn cảnh
        </div>
        <div
          style={{
            width: 150,
            height: 7,
            backgroundColor: C.red,
            marginTop: 16,
            transform: `scaleX(${head})`,
            transformOrigin: "0% 50%",
          }}
        />
      </div>
      <div style={{ position: "absolute", left: SAFE.left, top: 640, width: CONTENT_W }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "320px 190px 267px",
            paddingBottom: 12,
            borderBottom: "2px solid rgba(245,248,253,0.5)",
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 34,
            color: C.steel,
            opacity: head,
          }}
        >
          <span>Dự án</span>
          <span>Sao</span>
          <span>Thế mạnh</span>
        </div>
        {ROWS.map((row) => (
          <BoardRow key={row.name} row={row} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const ShotIced: React.FC = () => {
  const f = useCurrentFrame();
  const g = SHOT.iced.start + f;
  const sec = sectionAt(MAP, g);
  const pump = sec.energy > 0.5 ? 0.018 * hit(MAP.downbeats, g, 12) : 0;
  return (
    <AbsoluteFill>
      <Backdrop
        src="footage/laptop-computer-programming-desk-pixabay-3160.mp4"
        open={SHOT.iced.start}
        len={SHOT.iced.len}
        loopFrames={13 * 60}
        pump={pump}
      />
      <Sequence from={0} durationInFrames={LEN[7]} name="s8">
        <S8 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s8" />
      </Sequence>
      <Sequence from={LEN[7]} durationInFrames={LEN[8]} name="s9">
        <S9 />
        <Voice slug="gpui-linux-rust-slint-iced" id="s9" />
      </Sequence>
    </AbsoluteFill>
  );
};
