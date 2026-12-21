import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BRAND_SPACE, SAFE } from "../../../kit";
import { C } from "../palette";
import { Footage } from "./Footage";
import { inFrames, Rise } from "./parts";

// s1 — the hook. A developer at a desk at night, and the two outcomes the
// whole video is about: the proof that passes, the proof that dies.
export const Hook: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const ok = inFrames(f, 40, 16);
  const flip = inFrames(f, 120, 14);
  const fail = inFrames(f, 150, 16);
  const exit = inFrames(f, 210, 16);
  return (
    <Footage
      file="footage/developer-at-desk-at-night-pixabay-61699.mp4"
      len={len}
      dark={0.6}
      position="62% 42%"
    >
      <AbsoluteFill
        style={{
          padding: `${SAFE.top + BRAND_SPACE}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* The two code states, side by side on the screen's own light */}
        <div style={{ display: "flex", gap: 18, marginTop: 40 }}>
          <StateCard p={ok} label="zero() → 0" tone="ok" mono="return 0;" />
          <StateCard p={fail} label="zero() → 1" tone="fail" mono="return 1;" />
        </div>
        <div style={{ flex: 1 }} />
        <Rise p={flip} dy={20}>
          <div style={{ fontFamily: C.serif, fontSize: 44, color: C.paperDim, lineHeight: 1.2 }}>
            Đổi 0 thành 1 — proof cũ
          </div>
          <div
            style={{
              fontFamily: C.serif,
              fontWeight: 700,
              fontSize: 92,
              lineHeight: 1.02,
              color: C.paper,
              textWrap: "balance",
              marginTop: 10,
            }}
          >
            chết ngay.
          </div>
        </Rise>
        <Rise p={exit} dy={16}>
          <div style={{ fontFamily: C.serif, fontSize: 54, color: C.red, marginTop: 26 }}>exit code 1</div>
        </Rise>
      </AbsoluteFill>
    </Footage>
  );
};

const StateCard: React.FC<{ p: number; label: string; tone: "ok" | "fail"; mono: string }> = ({
  p,
  label,
  tone,
  mono,
}) => (
  <div
    style={{
      opacity: p,
      transform: `translateY(${(1 - p) * 24}px)`,
      flex: 1,
      background: "rgba(10,13,17,0.8)",
      border: `1px solid ${tone === "ok" ? "rgba(107,179,126,0.55)" : "rgba(217,85,74,0.55)"}`,
      borderRadius: 22,
      padding: "22px 24px",
    }}
  >
    <div
      style={{
        fontFamily: "monospace",
        fontSize: 34,
        color: tone === "ok" ? C.green : C.red,
        lineHeight: 1.15,
        textWrap: "balance",
      }}
    >
      {label}
    </div>
    <div style={{ fontFamily: "monospace", fontSize: 34, color: C.paperDim, marginTop: 8 }}>{mono}</div>
    <div
      style={{
        marginTop: 12,
        fontFamily: "monospace",
        fontSize: 40,
        fontWeight: 700,
        color: tone === "ok" ? C.green : C.red,
      }}
    >
      [{tone === "ok" ? "OK" : "FAIL"}]
    </div>
  </div>
);
