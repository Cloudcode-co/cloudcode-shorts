import { siGnubash } from "simple-icons";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { easeOut, videoAsset } from "../../../kit";
import {
  CHAPTER_CARD_DUR,
  ChapterTitleCard,
  ConfettiBurst,
  QuestionPanel,
  SafeStage,
  StudioBackdrop,
  usePop,
} from "../StudioKit";
import { C, MAP, quizDisplay, quizMono, quizSans, SCENE_START, SLUG, snapLocal } from "../theme";

// s2: Chapter 1 (Build) — 9.808s = 588f
// Voice: "Đó là Freehand của Microsoft. Thường thì agent nhồi hàng chục tool và quy tắc sẵn,
//         còn Freehand chỉ đưa đúng một tool bash với prompt hai trăm chữ."
export const SceneFreehandDesign: React.FC = () => {
  const f = useCurrentFrame();
  // Snap the big minimalist reveal to the downbeat around ~4.9s (local 294f)
  const revealAt = snapLocal("s2", MAP.downbeats, 294, 260, 330);
  const inReveal = f >= revealAt;

  // Quick flash on reveal (strictly 0 before revealAt!)
  const flashOp =
    f < revealAt
      ? 0
      : interpolate(f - revealAt, [0, 12], [0.35, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const clutterPop = usePop(CHAPTER_CARD_DUR + 10, 16);
  const clutterShake =
    f >= CHAPTER_CARD_DUR + 70 && f < revealAt
      ? Math.sin((f - (CHAPTER_CARD_DUR + 70)) * 0.45) * 4
      : 0;

  const revealP =
    f < revealAt
      ? 0
      : interpolate(f - revealAt, [0, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  const revealP2 =
    f < revealAt + 24
      ? 0
      : interpolate(f - (revealAt + 24), [0, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  const clutteredTools = [
    "File Read",
    "File Edit",
    "Grep Tool",
    "Glob Tool",
    "Workflow Rules",
    "Fixed Compaction",
  ];

  return (
    <AbsoluteFill>
      <StudioBackdrop globalStart={SCENE_START.s2} tint="royal" />

      {/* Chapter 1 Title Card (0..42f) */}
      <ChapterTitleCard
        roundLabel="Vòng 1"
        title="Bí mật của Freehand"
        accent={C.gold}
      />

      {/* Quick Shot 1: Freehand podium + overloaded traditional harness (42..revealAt) */}
      {!inReveal && f >= CHAPTER_CARD_DUR - 6 && (
        <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
          {/* Microsoft Freehand Intro Podium */}
          <div
            style={{
              opacity: clutterPop.opacity,
              transform: `translateY(${clutterPop.y}px) scale(${clutterPop.scale})`,
              background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
              border: `4px solid ${C.gold}`,
              borderRadius: 34,
              padding: "26px 28px",
              display: "flex",
              alignItems: "center",
              gap: 22,
              boxShadow: "0 12px 0 rgba(5, 8, 30, 0.55)",
            }}
          >
            <Img
              src={videoAsset(SLUG, "repos/microsoft.png")}
              style={{
                width: 96,
                height: 96,
                borderRadius: 22,
                border: "2px solid rgba(255,255,255,0.22)",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 54,
                  lineHeight: 1.05,
                }}
              >
                Freehand
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 36,
                  fontWeight: 800,
                  color: C.goldBright,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                Microsoft · 14.8K ★ · MIT
              </div>
            </div>
          </div>

          {/* Traditional cluttered harness block */}
          <div
            style={{
              flex: 1,
              background: "rgba(18, 12, 46, 0.85)",
              border: `4px solid rgba(255, 77, 106, 0.65)`,
              borderRadius: 36,
              padding: "30px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `translateX(${clutterShake}px)`,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 48,
                  color: C.redBright,
                  textWrap: "balance",
                }}
              >
                Thường: hàng chục tool & quy tắc
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 36,
                  fontWeight: 700,
                  color: C.inkSoft,
                }}
              >
                Nhồi sẵn quy trình trước khi xem bài toán
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginTop: 18,
              }}
            >
              {clutteredTools.map((tool, i) => {
                const tp = interpolate(
                  f,
                  [CHAPTER_CARD_DUR + 36 + i * 10, CHAPTER_CARD_DUR + 50 + i * 10],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut },
                );
                return (
                  <div
                    key={tool}
                    style={{
                      opacity: tp,
                      transform: `scale(${0.92 + tp * 0.08})`,
                      background: C.redFill,
                      border: `3px solid rgba(255, 77, 106, 0.7)`,
                      borderRadius: 22,
                      padding: "20px 18px",
                      textAlign: "center",
                      fontFamily: quizSans,
                      fontWeight: 800,
                      fontSize: 36,
                      color: "#FFD8DF",
                    }}
                  >
                    {tool}
                  </div>
                );
              })}
            </div>
          </div>
        </SafeStage>
      )}

      {/* Quick Shot 2: Freehand Minimalist Winner Reveal (revealAt..end) */}
      {inReveal && (
        <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
          <QuestionPanel
            title="Chỉ 1 tool bash và 200 chữ"
            subtitle="Freehand trả toàn quyền cho model"
            accent={C.greenBright}
            delay={revealAt}
            fontSize={52}
          />

          {/* Giant Winner Tile 1: 1 tool bash */}
          <div
            style={{
              flex: 1,
              opacity: revealP,
              transform: `scale(${0.92 + revealP * 0.08})`,
              background: `linear-gradient(180deg, #139659 0%, ${C.greenFill} 100%)`,
              border: `5px solid ${C.greenBright}`,
              borderRadius: 36,
              padding: "28px 30px",
              display: "flex",
              alignItems: "center",
              gap: 26,
              boxShadow: "0 12px 0 rgba(4, 48, 28, 0.7)",
            }}
          >
            <div
              style={{
                width: 148,
                height: 148,
                borderRadius: 32,
                background: C.greenDark,
                border: `4px solid ${C.greenBright}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg viewBox="0 0 24 24" width={88} height={88}>
                <path d={siGnubash.path} fill={C.greenBright} />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 108,
                  lineHeight: 0.9,
                  color: C.goldBright,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                1
              </div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 46,
                  lineHeight: 1.1,
                }}
              >
                tool bash duy nhất
              </div>
            </div>
          </div>

          {/* Giant Winner Tile 2: ~200 words prompt */}
          <div
            style={{
              flex: 1,
              opacity: revealP2,
              transform: `scale(${0.92 + revealP2 * 0.08})`,
              background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
              border: `5px solid ${C.gold}`,
              borderRadius: 36,
              padding: "28px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              boxShadow: "0 12px 0 rgba(5, 8, 30, 0.65)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 96,
                  lineHeight: 0.95,
                  color: C.gold,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ~200
              </div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 44,
                  lineHeight: 1.1,
                }}
              >
                chữ prompt mô tả
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 36,
                  fontWeight: 700,
                  color: C.inkSoft,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                0.35K tokens · Không quy tắc cứng
              </div>
            </div>
          </div>
        </SafeStage>
      )}

      {/* Confetti burst + crisp flash at reveal */}
      <ConfettiBurst startFrame={revealAt} originX={500} originY={720} count={28} />
      {flashOp > 0 && (
        <AbsoluteFill style={{ background: C.goldBright, opacity: flashOp, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

// s3: How it works (Build) — 9.416s = 565f
// Voice: "Tức là model tự viết script, tự đặt timeout cho từng lệnh,
//         và tự cắt gọn file lịch sử. Vì vậy nó không bị cắt ngang hay nhồi lại dữ liệu thừa."
// Distinct Layout: 3-stage interactive Quiz Control Board (Script -> Timeout Dial -> Context Pruner)
export const SceneSelfControl: React.FC = () => {
  const f = useCurrentFrame();
  const stage2At = snapLocal("s3", MAP.downbeats, 175, 145, 210);
  const stage3At = snapLocal("s3", MAP.downbeats, 345, 310, 390);

  const activeStage = f >= stage3At ? 3 : f >= stage2At ? 2 : 1;

  // Stage 2 timeout sweep (0 -> 24 phút)
  const timeoutVal =
    f < stage2At
      ? 0
      : Math.round(
          interpolate(f - stage2At, [0, 55], [1, 24], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOut,
          }),
        );

  // Stage 3 context pruning visual width (shrinking bloated log blocks to lean memory)
  const ctxWidth =
    f < stage3At
      ? 92
      : interpolate(f - stage3At, [10, 65], [92, 28], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  const stageCards = [
    {
      num: "1",
      title: "Tự viết script",
      desc: "Tạo công cụ riêng ngay trong bash",
      at: 0,
      accent: C.cyan,
    },
    {
      num: "2",
      title: "Tự đặt timeout từng lệnh",
      desc: "Chờ tối đa 24 phút, không bị ngắt 30s",
      at: stage2At,
      accent: C.gold,
    },
    {
      num: "3",
      title: "Tự cắt gọn file lịch sử",
      desc: "Xóa output cũ, không nhồi dữ liệu thừa",
      at: stage3At,
      accent: C.greenBright,
    },
  ];

  return (
    <AbsoluteFill>
      <StudioBackdrop globalStart={SCENE_START.s3} tint="royal" />

      <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
        <QuestionPanel
          title="Model tự viết script, tự dọn context"
          accent={C.cyan}
          delay={0}
          fontSize={50}
        />

        {/* Dynamic Live Studio Visualizer Panel matching the current spoken mechanism */}
        <div
          style={{
            height: 330,
            background: "#0B123A",
            border: `4px solid ${activeStage === 3 ? C.greenBright : activeStage === 2 ? C.gold : C.cyan}`,
            borderRadius: 34,
            padding: "26px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            boxShadow: "0 12px 0 rgba(5, 8, 30, 0.6)",
          }}
        >
          {activeStage === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 40,
                  color: C.cyan,
                }}
              >
                Chạy thẳng qua 1 công cụ bash
              </div>
              <div
                style={{
                  fontFamily: quizMono,
                  fontSize: 34,
                  lineHeight: 1.4,
                  color: C.ink,
                  background: "#131D54",
                  borderRadius: 20,
                  padding: "18px 22px",
                  border: "2px solid rgba(41, 211, 255, 0.35)",
                }}
              >
                <span style={{ color: C.gold }}>$ </span>
                bash: tự tạo script theo từng tác vụ
              </div>
            </div>
          )}

          {activeStage === 2 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 42,
                    color: C.gold,
                  }}
                >
                  Timeout linh hoạt
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontSize: 36,
                    fontWeight: 800,
                    color: C.redBright,
                    textDecoration: "line-through",
                    opacity: 0.78,
                  }}
                >
                  Cố định 30 giây
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 38,
                    fontWeight: 800,
                    color: C.greenBright,
                  }}
                >
                  Không bị cắt ngang
                </div>
              </div>
              <div
                style={{
                  width: 210,
                  height: 210,
                  borderRadius: 105,
                  background: C.panel,
                  border: `10px solid ${C.gold}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 72,
                    lineHeight: 1,
                    color: C.ink,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {timeoutVal}
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: C.goldBright,
                    lineHeight: 1.1,
                  }}
                >
                  phút
                </div>
              </div>
            </div>
          )}

          {activeStage === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 44,
                    color: C.greenBright,
                  }}
                >
                  File lịch sử hội thoại
                </div>
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 38,
                    color: C.goldBright,
                  }}
                >
                  {ctxWidth > 55 ? "Đang dọn..." : "Gọn sạch"}
                </div>
              </div>
              {/* Animated pruning bar */}
              <div
                style={{
                  height: 54,
                  width: "100%",
                  borderRadius: 27,
                  background: "rgba(255,255,255,0.12)",
                  overflow: "hidden",
                  padding: 6,
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    width: `${ctxWidth}%`,
                    height: "100%",
                    borderRadius: 21,
                    background:
                      ctxWidth > 55
                        ? `linear-gradient(90deg, ${C.redBright}, ${C.gold})`
                        : `linear-gradient(90deg, ${C.cyan}, ${C.greenBright})`,
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: C.inkSoft,
                }}
              >
                Tự sửa file, bỏ log cũ thừa thãi
              </div>
            </div>
          )}
        </div>

        {/* 3 Step Status Cards filling the lower half */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {stageCards.map((c, idx) => {
            const isCurrent = activeStage === idx + 1;
            const isDone = activeStage > idx + 1;
            const isLocked = f < c.at;
            return (
              <div
                key={c.num}
                style={{
                  opacity: isLocked ? 0.38 : 1,
                  background: isCurrent
                    ? `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`
                    : C.dimBg,
                  border: `4px solid ${isCurrent ? c.accent : isDone ? C.greenFill : "rgba(255,255,255,0.12)"}`,
                  borderRadius: 28,
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 20,
                    background: isCurrent ? c.accent : isDone ? C.greenBright : "#252E69",
                    color: isCurrent || isDone ? "#091224" : C.inkSoft,
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {isDone ? "✓" : c.num}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: quizDisplay,
                      fontWeight: 800,
                      fontSize: 40,
                      lineHeight: 1.1,
                      color: C.ink,
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: 34,
                      fontWeight: 700,
                      color: C.inkSoft,
                      lineHeight: 1.2,
                    }}
                  >
                    {c.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};
