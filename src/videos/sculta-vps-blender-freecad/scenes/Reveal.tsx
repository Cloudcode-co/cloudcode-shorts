import { useCurrentFrame } from "remotion";
import { C, display } from "../palette";
import { Confetti, GlowScreen, RevealText, Safe, SetBackdrop, Sub } from "../parts";
import { Button } from "./Hook";

// The moment the answer lands: B lights green, A dims and shakes, confetti
// bursts from the panel. One orchestrated reveal, timed by the caller.
export const Reveal: React.FC<{ len: number; at: number }> = ({ len, at }) => {
  const frame = useCurrentFrame();
  const revealP = frame >= at ? 1 : 0;
  const ok = revealP > 0;
  const mark = ok ? "✔" : "?";

  return (
    <SetBackdrop>
      <Safe>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            height: "100%",
            gap: 36,
          }}
        >
          <GlowScreen pad={40}>
            <Sub delay={0} size={38} color="#8A6D1F" weight={700}>
              Đáp án đúng là…
            </Sub>
            <RevealText delay={2} size={88} color={C.ink}>
              1,3 MB thay 953 MB
            </RevealText>
            <div
              style={{
                marginTop: 26,
                fontFamily: display,
                fontWeight: 800,
                fontSize: 44,
                color: C.green,
                opacity: revealP,
              }}
            >
              {mark} Static musl Linux, ~1,3 MB
            </div>
          </GlowScreen>
          <Button letter="A" label="Blender headless · 953 MB" delay={6} state="wrong" at={at} />
          <Button letter="B" label="Static musl Linux · ~1,3 MB" delay={12} state="right" at={at} />
        </div>
      </Safe>
      <Confetti at={at} len={90} />
    </SetBackdrop>
  );
};
