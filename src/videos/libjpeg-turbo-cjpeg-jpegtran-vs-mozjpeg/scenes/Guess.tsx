import { useCurrentFrame } from "remotion";
import { C, sans } from "../palette";
import { CORRECT, OPTIONS } from "./Question";
import { Options } from "./Options";
import { Countdown, Flash, Panel, Stage, p, usePump } from "../set";

// The music's one drop lands inside this shot (global 7.06s = local 118).
// The countdown ticks 3-2-1 and the answer slams in exactly on the drop.
const DROP = 118;
const STEP = 34;
const MARKS = [
  { at: 16, n: "3" },
  { at: 16 + STEP, n: "2" },
  { at: 16 + STEP * 2, n: "1" },
];

// Shot 2 — the guess scene (scene s2). The question shrinks to a strip, a
// huge 3-2-1 countdown with a ticking ring fills the middle, then on the drop
// the right button lights green and the wrong ones dim and shake with a
// confetti burst. The apt takeaway then lands in the countdown's place.
export const Guess: React.FC<{ start: number }> = ({ start }) => {
  const frame = useCurrentFrame();
  const pump = usePump(start, 0.4);

  const strip = p(frame, 0, 12);
  const prompt = p(frame, 8, 12);
  const apt = p(frame, 128, 14);

  return (
    <Stage pump={pump}>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ opacity: strip, transform: `translateY(${(1 - strip) * 20}px)`, marginTop: 14 }}>
          <Panel text="Cùng một ảnh, hai bộ nén JPEG" size={42} glow={false} />
        </div>

        {/* Middle: the countdown, then the apt takeaway in the same place. */}
        <div style={{ position: "relative", flex: 1, minHeight: 380 }}>
          <Countdown marks={MARKS} step={STEP} revealAt={DROP} style={{ position: "absolute", inset: 0 }} />
          {frame < DROP && (
            <div
              style={{
                position: "absolute",
                top: 4,
                left: 0,
                right: 0,
                textAlign: "center",
                opacity: prompt,
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 40,
                color: C.amber,
              }}
            >
              Chọn đáp án nào?
            </div>
          )}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: apt,
              transform: `translateY(${(1 - apt) * 24}px)`,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: C.dim, textDecoration: "line-through" }}>
                build từ source
              </div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 64, lineHeight: 1.12, color: C.gold, marginTop: 6 }}>
                apt: cài thẳng
              </div>
            </div>
          </div>
        </div>

        {/* The four answer buttons, compact; D lights up on the drop. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Options options={OPTIONS} correct={CORRECT} revealAt={DROP} gap={0} firstDelay={0} compact />
        </div>
      </div>
      <Flash at={DROP} from={0.65} dur={14} />
    </Stage>
  );
};
