import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, quiz } from "../palette";
import { Option, Panel, Set, useP } from "../parts";

// s1 + s2: the question, its clues, the two usual answers, then 3-2-1.
// s1 = 349 frames, s2 = 450 (799 total).

const S2 = 349;

const Clue: React.FC<{ text: string; at: number; out: number; top: number }> = ({
  text,
  at,
  out,
  top,
}) => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [at, at + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const leave = interpolate(f, [out, out + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.75, 0),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        alignItems: "center",
        gap: 20,
        height: 200,
        padding: "0 26px",
        borderRadius: 32,
        border: "3px solid rgba(255,197,61,0.55)",
        background: "linear-gradient(100deg, rgba(55,35,120,0.95), rgba(31,19,74,0.95))",
        boxSizing: "border-box",
        opacity: enter * (1 - leave),
        transform: `translateY(${(1 - enter) * 26}px) translateX(${-leave * 60}px)`,
      }}
    >
      <div
        style={{
          width: 74,
          height: 74,
          borderRadius: 37,
          background: `radial-gradient(circle at 35% 30%, ${C.greenHot}, ${C.green})`,
          color: "#0D2B08",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 46,
          fontWeight: 800,
          flexShrink: 0,
          boxShadow: "0 0 24px rgba(120,240,90,0.45)",
        }}
      >
        ✓
      </div>
      <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.12, color: C.cream, textWrap: "balance" }}>{text}</div>
    </div>
  );
};

// Huge 3-2-1 ring; each number drains its ring over 80 frames.
const Countdown: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0) return null;
  const size = 380;
  const stroke = 18;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const nums = ["3", "2", "1"];
  const idx = t < 80 ? 0 : t < 160 ? 1 : 2;
  const local = t - idx * 80;
  // the last number drains all the way to the cut at frame 799
  const drain = idx === 2 ? Math.min(1, local / 150) : Math.min(1, local / 80);
  const pop = interpolate(local, [0, 10], [1.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });
  const rise = Math.min(1, t / 14);
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 438,
        width: size,
        height: size,
        transform: `translateX(-50%) scale(${0.94 + rise * 0.06})`,
        opacity: rise,
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="rgba(12,6,34,0.72)"
          stroke="rgba(255,197,61,0.18)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={idx === 2 ? C.goldHot : C.gold}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * drain}
          style={{ filter: `drop-shadow(0 0 14px rgba(255,205,90,${0.5 + drain * 0.5}))` }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 250,
          fontWeight: 800,
          lineHeight: 0.9,
          color: C.cream,
          transform: `scale(${pop})`,
          textShadow: "0 8px 0 rgba(0,0,0,0.32)",
        }}
      >
        {nums[idx]}
      </div>
    </div>
  );
};

export const ShotA: React.FC = () => {
  const f = useCurrentFrame();
  const panelIn = useP(4, 18);
  const questionIn = useP(12, 16);
  const markIn = useP(26, 18);
  const optA = interpolate(f, [S2 + 38, S2 + 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const optB = interpolate(f, [S2 + 70, S2 + 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const bigQ = interpolate(f, [S2, S2 + 20], [0.20, 0.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tight = interpolate(f, [S2 + 140, S2 + 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Set brandSpace>
      <AbsoluteFill style={{ fontFamily: quiz }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 900,
            textAlign: "center",
            fontSize: 520,
            fontWeight: 800,
            lineHeight: 1,
            color: C.gold,
            opacity: bigQ,
            transform: "translateY(40px)",
          }}
        >
          ?
        </div>

        <Panel
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 84,
            padding: "34px 34px 36px",
            display: "flex",
            gap: 24,
            alignItems: "flex-start",
            opacity: panelIn,
            transform: `translateY(${(1 - panelIn) * -40}px) scale(${0.92 + panelIn * 0.08})`,
          }}
          glow={markIn * 0.7 + tight * 0.6}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              background: `radial-gradient(circle at 36% 28%, ${C.goldHot}, ${C.gold} 62%, ${C.goldDeep})`,
              color: C.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 70,
              fontWeight: 800,
              flexShrink: 0,
              boxShadow: "inset 0 -7px 0 rgba(0,0,0,0.18)",
            }}
          >
            ?
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.02,
              color: C.cream,
              textWrap: "balance",
              opacity: questionIn,
              transform: `translateY(${(1 - questionIn) * 18}px)`,
            }}
          >
            AI sửa lỗi VPS không cần agent?
          </div>
        </Panel>

        <Clue text="Quản trị từ xa qua SSH" at={45} out={S2 + 4} top={500} />
        <Clue text="Không cần daemon giám sát" at={110} out={S2 + 4} top={720} />

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 838,
            opacity: optA,
            transform: `translateY(${(1 - optA) * 50}px)`,
          }}
        >
          <Option ch="A" label="Cài daemon riêng lên máy chủ" state="idle" />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 972,
            opacity: optB,
            transform: `translateY(${(1 - optB) * 50}px)`,
          }}
        >
          <Option ch="B" label="Dùng terminal đóng như Warp" state="idle" />
        </div>

        <Countdown at={S2 + 140} />

        <AbsoluteFill
          style={{
            background: `radial-gradient(60% 45% at 50% 46%, rgba(255,224,150,${0.34 * tight}), rgba(255,224,150,0) 72%)`,
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>
    </Set>
  );
};
