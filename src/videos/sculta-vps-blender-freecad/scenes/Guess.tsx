import { Easing, interpolate, useCurrentFrame } from "remotion";
import { C, display } from "../palette";
import { Safe, SetBackdrop, Sub } from "../parts";
import { Button } from "./Hook";

const EASE = Easing.bezier(0.23, 1, 0.32, 1);

const COUNT_START = 22; // frames into the scene
const COUNT_LEN = 60; // one second per number
const R = 240; // ring radius
const CIR = 2 * Math.PI * R;

// The guess scene: the two answer buttons hold under a huge 3-2-1 countdown
// with a ticking ring that depletes each second and snaps back.
export const Guess: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const t = frame - COUNT_START;
  const active = t >= 0 && t < COUNT_LEN * 3;

  // Which number is showing: 3, 2, 1, then the ring snaps to nothing.
  const number = active ? Math.max(1, 3 - Math.floor(t / COUNT_LEN)) : 1;
  const phase = active ? (t % COUNT_LEN) / COUNT_LEN : 0;
  const progress = 1 - phase; // arc depletes from full to empty each second

  // Snap the number in each second: a short overshoot from 1.18 down to 1.
  const numIn = active
    ? interpolate(phase, [0, 0.12], [1.18, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE,
      })
    : 1;
  const numOp = active ? 1 : 0.35;

  // The final "go" flash when the countdown ends.
  const done = !active && frame >= COUNT_START + COUNT_LEN * 3;
  const flash = done
    ? interpolate(frame, [COUNT_START + COUNT_LEN * 3, COUNT_START + COUNT_LEN * 3 + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const label = done ? "Chốt đáp án!" : "Đang chốt đáp án…";

  return (
    <SetBackdrop>
      <Safe>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            gap: 30,
          }}
        >
          <Sub delay={0} size={44} color={C.mist} weight={700} align="center">
            {label}
          </Sub>

          <div style={{ position: "relative", width: 560, height: 560 }}>
            <svg width={560} height={560} viewBox="0 0 560 560">
              <circle
                cx={280}
                cy={280}
                r={R}
                fill="rgba(21,10,60,0.55)"
                stroke="rgba(110,91,217,0.30)"
                strokeWidth={22}
              />
              <circle
                cx={280}
                cy={280}
                r={R}
                fill="none"
                stroke={done ? C.green : C.gold}
                strokeWidth={22}
                strokeLinecap="round"
                strokeDasharray={CIR}
                strokeDashoffset={done ? 0 : CIR * (1 - progress)}
                transform="rotate(-90 280 280)"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: display,
                fontWeight: 800,
                fontSize: 300,
                lineHeight: 1,
                color: done ? C.green : C.white,
                opacity: numOp,
                transform: `scale(${numIn})`,
                textShadow: done ? "0 0 60px rgba(61,220,132,0.6)" : "0 0 50px rgba(255,201,64,0.35)",
              }}
            >
              {done ? "✓" : number}
            </div>
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              opacity: interpolate(frame, [0, 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <Button letter="A" label="Blender headless · 953 MB" delay={4} state="idle" />
            <Button letter="B" label="Static musl Linux · ~1,3 MB" delay={10} state="idle" />
          </div>
        </div>
      </Safe>
      {flash > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: C.green,
            opacity: flash * 0.35,
          }}
        />
      )}
    </SetBackdrop>
  );
};
