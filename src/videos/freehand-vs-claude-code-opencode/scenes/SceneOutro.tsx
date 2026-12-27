import { AbsoluteFill, Loop, OffthreadVideo, Sequence, useCurrentFrame } from "remotion";
import { CONTENT_W, Terminal, TYPE_DELAY, videoAsset } from "../../../kit";
import {
  CHAPTER_CARD_DUR,
  ChapterTitleCard,
  QuestionPanel,
  QuizButton,
  SafeStage,
  StudioBackdrop,
  usePop,
} from "../StudioKit";
import { C, MAP, quizDisplay, quizSans, SCENE_START, SLUG, snapLocal } from "../theme";

export const INSTALL_COMMANDS = [
  "curl -LsSf https://raw.githubusercontent.com/microsoft/FreeHand/main/install.sh | sh",
  "freehand login",
  "freehand",
];

// s8: Chapter 3 (Outro) — Install on Linux in 3 Commands (8.293s = 498f)
// Voice: "Cài trên Linux chỉ cần ba lệnh này. Kéo script cài đặt chính thức,
//         gõ freehand login để đăng nhập, rồi chạy freehand là xong."
export const SceneInstall: React.FC = () => {
  const f = useCurrentFrame();

  // Compute exact frame when each command begins typing inside the post-chapter Terminal
  const step1At = CHAPTER_CARD_DUR + TYPE_DELAY;
  const step2At = step1At + Math.ceil((INSTALL_COMMANDS[0].length + 14) / 1.5);
  const step3At = step2At + Math.ceil((INSTALL_COMMANDS[1].length + 14) / 1.5);

  const steps = [
    { num: "1", text: "Bước 1: Cài uv + Python 3.12", at: step1At },
    { num: "2", text: "Bước 2: Đăng nhập ChatGPT / API key", at: step2At },
    { num: "3", text: "Bước 3: Mở phiên làm việc", at: step3At },
  ];

  const termPop = usePop(CHAPTER_CARD_DUR, 14);

  return (
    <AbsoluteFill>
      <StudioBackdrop globalStart={SCENE_START.s8} tint="royal" />

      {/* Chapter 3 Title Card (0..42f) */}
      <ChapterTitleCard
        roundLabel="Vòng cuối"
        title="Cài trên Linux"
        accent={C.cyan}
      />

      {f >= CHAPTER_CARD_DUR - 6 && (
        <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
          <QuestionPanel
            title="Cài và chạy trên Linux bằng 3 lệnh"
            accent={C.cyan}
            delay={CHAPTER_CARD_DUR}
            fontSize={48}
          />

          {/* Studio Console Frame wrapping the kit <Terminal> */}
          <div
            style={{
              opacity: termPop.opacity,
              transform: `translateY(${termPop.y}px) scale(${termPop.scale})`,
              border: `5px solid ${C.gold}`,
              borderRadius: 34,
              background: "#0D1336",
              padding: 8,
              boxShadow: "0 14px 0 rgba(5, 8, 30, 0.7)",
            }}
          >
            <Sequence from={CHAPTER_CARD_DUR} layout="none">
              <Terminal
                cmds={INSTALL_COMMANDS}
                width={CONTENT_W - 26}
                fontSize={34}
                minHeight={330}
                bg="#090E29"
                fg="#FFFFFF"
                accent={C.gold}
              />
            </Sequence>
          </div>

          {/* 3 Progressive Step Indicators lighting up as each command types */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {steps.map((s) => {
              const active = f >= s.at;
              return (
                <div
                  key={s.num}
                  style={{
                    opacity: active ? 1 : 0.42,
                    background: active
                      ? `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`
                      : C.dimBg,
                    border: `4px solid ${active ? C.greenBright : "rgba(255,255,255,0.14)"}`,
                    borderRadius: 24,
                    padding: "16px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      background: active ? C.greenBright : "#252E69",
                      color: active ? C.greenDark : C.inkSoft,
                      fontFamily: quizDisplay,
                      fontWeight: 800,
                      fontSize: 36,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontFamily: quizSans,
                      fontWeight: 800,
                      fontSize: 36,
                      color: C.ink,
                      lineHeight: 1.15,
                    }}
                  >
                    {s.text}
                  </div>
                </div>
              );
            })}
          </div>
        </SafeStage>
      )}
    </AbsoluteFill>
  );
};

// s9: Audience Poll Finale — 10.916s = 655f
// Voice: "Anh em lưu video lại để test thử sau, và follow kênh xem thêm tool mới nhé.
//         Chứ một tool bash đã đủ, hay vẫn cần cả bộ tool như Claude Code?"
// Full-circle Quiz Show Finale over real developer monitor footage (calm breakdown hold at end!)
export const SceneFinale: React.FC = () => {
  const f = useCurrentFrame();
  const pollAt = snapLocal("s9", MAP.downbeats, 250, 215, 290);
  const ctaPop = usePop(pollAt + 20, 16);

  return (
    <AbsoluteFill>
      {/* Real coding/terminal monitor footage darkened into the finale studio */}
      <AbsoluteFill style={{ background: C.bgDeep }}>
        <Loop durationInFrames={40 * 60}>
          <OffthreadVideo
            src={videoAsset(SLUG, "footage/developer-looking-at-monitor-pixabay-14214.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 50%",
              opacity: 0.44,
            }}
          />
        </Loop>
      </AbsoluteFill>

      <StudioBackdrop globalStart={SCENE_START.s9} tint="finale" dimForFootage />

      <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
        <QuestionPanel
          title="Lưu video để thử trên VPS sau"
          subtitle="Follow kênh xem thêm tool AI mới"
          accent={C.gold}
          delay={0}
          fontSize={52}
        />

        {/* Final Quiz Poll Question */}
        <div
          style={{
            textAlign: "center",
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 54,
            lineHeight: 1.12,
            color: C.goldBright,
            textWrap: "balance",
          }}
        >
          1 tool bash hay cả bộ tool?
        </div>

        {/* Full-circle chunky A / B Quiz Show Audience Poll Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <QuizButton
            letter="A"
            label="Freehand"
            detail="Gọn nhẹ · 1 tool bash"
            avatar="repos/microsoft.png"
            state={f >= pollAt ? "active" : "idle"}
            stateAt={pollAt}
            delay={16}
            accent={C.greenBright}
          />
          <QuizButton
            letter="B"
            label="Claude Code"
            detail="Đủ IDE, MCP & CLAUDE.md"
            avatar="repos/anthropics.png"
            state={f >= pollAt + 30 ? "active" : "idle"}
            stateAt={pollAt + 30}
            delay={28}
            accent={C.cyan}
          />
        </div>

        {/* Audience comment CTA banner */}
        <div
          style={{
            opacity: ctaPop.opacity,
            transform: `translateY(${ctaPop.y}px) scale(${ctaPop.scale})`,
            background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
            border: `4px solid ${C.gold}`,
            borderRadius: 30,
            padding: "22px 26px",
            textAlign: "center",
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 42,
            color: C.ink,
            boxShadow: "0 10px 0 rgba(5, 8, 30, 0.6)",
          }}
        >
          Chọn A hay B? Bình luận bên dưới!
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};
