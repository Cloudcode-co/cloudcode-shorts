import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../palette";
import { inFrames, Rise } from "./parts";

// s6 — the turning point. The whole video rests here: on the first frame of
// the Reveal section, the FAIL number slams in huge on black, then the reason
// (proof says 0, code says 1) drops in beneath it.
export const Turn: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const fail = inFrames(f, 2, 12);
  const reason = inFrames(f, 34, 16);
  const proof = inFrames(f, 60, 14);
  const code = inFrames(f, 88, 14);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Rise p={fail} dy={40}>
          <div
            style={{
              fontFamily: C.serif,
              fontWeight: 700,
              fontSize: 340,
              lineHeight: 0.9,
              color: C.red,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            FAIL
          </div>
        </Rise>
        <Rise p={reason} dy={20}>
          <div style={{ fontFamily: C.serif, fontSize: 56, color: C.paper, textAlign: "center", marginTop: 46 }}>
            Kernel Lean 4 không cho qua.
          </div>
        </Rise>
      </AbsoluteFill>
      {/* The two sides of the contradiction */}
      <AbsoluteFill style={{ padding: "0 96px 520px", justifyContent: "flex-end", gap: 20 }}>
        <div style={{ display: "flex", gap: 18 }}>
          <Side p={proof} label="proof nói" value="zero() = 0" color={C.cyan} />
          <Side p={code} label="code trả" value="return 1" color={C.gold} />
        </div>
        <Rise p={inFrames(f, 120, 14)} dy={12}>
          <div style={{ fontFamily: "monospace", fontSize: 40, color: C.red }}>→ [FAIL] · exit code 1</div>
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Side: React.FC<{ p: number; label: string; value: string; color: string }> = ({
  p,
  label,
  value,
  color,
}) => (
  <div
    style={{
      opacity: p,
      transform: `translateY(${(1 - p) * 22}px)`,
      flex: 1,
      background: "rgba(14,16,20,0.9)",
      border: `1px solid ${color}55`,
      borderRadius: 22,
      padding: "20px 24px",
    }}
  >
    <div style={{ fontFamily: C.serif, fontSize: 36, color: C.paperDim }}>{label}</div>
    <div style={{ fontFamily: "monospace", fontSize: 40, fontWeight: 700, color, marginTop: 8 }}>{value}</div>
  </div>
);
