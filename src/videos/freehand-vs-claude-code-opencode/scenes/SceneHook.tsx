import { AbsoluteFill, Loop, OffthreadVideo, useCurrentFrame } from "remotion";
import { BRAND_SPACE, videoAsset } from "../../../kit";
import {
  CountdownRing,
  QuestionPanel,
  QuizButton,
  SafeStage,
  StudioBackdrop,
} from "../StudioKit";
import { C, MAP, SCENE_START, SLUG, snapLocal } from "../theme";

// s1: Hook (4.061s = 244f)
// Voice: "Sao AI chỉ dùng một tool bash lại thắng Claude Code?"
// Quiz Show Opening: Big glowing question panel + 2 chunky A/B buttons + 3-2-1 ticking ring!
export const SceneHook: React.FC = () => {
  const f = useCurrentFrame();
  const countdownStart = snapLocal("s1", MAP.beats, 34, 24, 48); // starts ticking on beat 1!
  const stepFrames = 56; // 3 -> 2 -> 1 cleanly across the full hook

  return (
    <AbsoluteFill>
      {/* Full-bleed coding at night footage darkened into the royal studio set */}
      <AbsoluteFill style={{ background: C.bgDeep }}>
        <Loop durationInFrames={15 * 60}>
          <OffthreadVideo
            src={videoAsset(SLUG, "footage/developer-coding-at-night-pixabay-4733.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              opacity: 0.48,
            }}
          />
        </Loop>
      </AbsoluteFill>

      <StudioBackdrop globalStart={SCENE_START.s1} tint="royal" dimForFootage />

      {/* Content starts BRAND_SPACE below SAFE.top so <Brand /> is completely clear */}
      <SafeStage
        topOffset={BRAND_SPACE + 14}
        style={{ justifyContent: "space-between", gap: 22 }}
      >
        <QuestionPanel
          title="1 tool bash thắng Claude Code?"
          subtitle="Chọn đáp án trước khi hết giờ!"
          accent={C.gold}
          delay={0}
          fontSize={56}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <QuizButton
            letter="A"
            label="Freehand"
            detail="Microsoft · 1 tool bash"
            avatar="repos/microsoft.png"
            state={f >= countdownStart + stepFrames * 2 ? "active" : "idle"}
            stateAt={countdownStart + stepFrames * 2}
            delay={10}
            accent={C.gold}
          />
          <QuizButton
            letter="B"
            label="Claude Code"
            detail="Anthropic · Cả bộ tool"
            avatar="repos/anthropics.png"
            state="idle"
            delay={18}
            accent={C.cyan}
          />
        </div>

        {/* Bottom Quiz Show 3-2-1 ticking countdown ring — poised immediately so bottom is never empty */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 245,
          }}
        >
          <CountdownRing
            startFrame={countdownStart}
            stepFrames={stepFrames}
            size={240}
            poisedBefore
          />
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};
