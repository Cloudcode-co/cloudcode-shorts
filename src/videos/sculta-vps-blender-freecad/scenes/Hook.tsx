import { Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { BRAND_SPACE, SAFE } from "../../../kit";
import { C, display, sans } from "../palette";
import { GlowScreen, RevealText, Safe, SetBackdrop, Sub } from "../parts";

export const EASE = Easing.bezier(0.23, 1, 0.32, 1);

export type BtnState = "idle" | "dim" | "wrong" | "right";

// A chunky A/B/C/D answer button. `state` drives the reveal colours; the
// "?" tile stays quiet until the reveal flips it.
export const Button: React.FC<{
  letter: string;
  label: string;
  delay?: number;
  state?: BtnState;
  at?: number;
}> = ({ letter, label, delay = 0, state = "idle", at = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const isIdle = state === "idle";
  const bg =
    state === "right"
      ? C.green
      : state === "wrong"
        ? "#5A2A2E"
        : state === "dim"
          ? "#3A2C72"
          : C.violet;
  const letterBg = state === "right" ? "#1E9C5B" : state === "wrong" ? "#8A2F35" : C.gold;
  const shake =
    state === "wrong"
      ? Math.max(0, interpolate(frame, [at, at + 30], [1, 0], { extrapolateRight: "clamp" }))
      : 0;
  const dx = shake * Math.sin((frame - at) * 1.6) * 22;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "26px 30px",
        borderRadius: 34,
        background: bg,
        border:
          state === "right"
            ? `4px solid ${C.green}`
            : state === "wrong"
              ? "4px solid rgba(255,93,93,0.5)"
              : "4px solid rgba(255,201,64,0.18)",
        boxShadow:
          state === "right" ? `0 0 60px rgba(61,220,132,0.55)` : "0 18px 40px rgba(0,0,0,0.35)",
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px) translateX(${dx}px)`,
      }}
    >
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 30,
          flexShrink: 0,
          background: letterBg,
          color: state === "wrong" ? "#FFE1E1" : C.ink,
          fontFamily: display,
          fontWeight: 800,
          fontSize: 62,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isIdle ? "?" : letter}
      </div>
      <div
        style={{
          flex: 1,
          fontFamily: display,
          fontWeight: 800,
          fontSize: 48,
          lineHeight: 1.12,
          color: C.white,
          textWrap: "balance",
        }}
      >
        {label}
      </div>
    </div>
  );
};

// The opening question, on the big glowing panel: two chunky answer buttons
// (A: the known 953 MB, B: the claim 1.3 MB) wait while the host asks.
export const Hook: React.FC<{ len: number }> = ({ len }) => {
  return (
    <SetBackdrop>
      <Safe style={{ paddingTop: SAFE.top + BRAND_SPACE }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            height: "100%",
            gap: 40,
          }}
        >
          <GlowScreen>
            <Sub delay={4} size={40} color="#8A6D1F" weight={700}>
              Cái engine Rust chỉ 1,3 MB
            </Sub>
            <RevealText delay={8} size={92} color={C.ink}>
              thay Blender 953 MB?
            </RevealText>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30 }}>
              <Img
                src={AVATAR}
                style={{ width: 64, height: 64, borderRadius: 18, background: "#fff" }}
              />
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#4A3A18" }}>
                Sculta · 19.839 sao GitHub
              </div>
            </div>
          </GlowScreen>
          <Button letter="A" label="Blender headless · 953 MB" delay={18} state="idle" />
          <Button letter="B" label="Static musl Linux · ~1,3 MB" delay={26} state="idle" />
        </div>
      </Safe>
    </SetBackdrop>
  );
};

const AVATAR = "repos/wrong-nebula.png";
