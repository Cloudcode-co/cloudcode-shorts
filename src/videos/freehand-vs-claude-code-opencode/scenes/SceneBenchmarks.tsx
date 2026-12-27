import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { buildUp, easeOut, videoAsset } from "../../../kit";
import {
  CHAPTER_CARD_DUR,
  ChapterTitleCard,
  ConfettiBurst,
  CountdownRing,
  QuestionPanel,
  QuizButton,
  SafeStage,
  StudioBackdrop,
  usePop,
} from "../StudioKit";
import { C, MAP, quizDisplay, quizSans, SCENE_START, SLUG, snapLocal } from "../theme";

// s4: Chapter 2 (Reveal) — 12.629s = 758f
// Contains THE MUSIC DROP at global frame 1924 (32.067s) = local frame 527!
// Voice: "Nhờ vậy trên mười một bài đo model đầu bảng, Freehand rẻ hơn 45 phần trăm.
//         Trên Terminal-Bench 4 với Claude Opus 5.5, nó đạt 61,9 phần trăm, hơn Claude Code bảy điểm."
export const S4_DROP_LOCAL = MAP.drops[0] - SCENE_START.s4; // 1924 - 1397 = 527

export const SceneBenchmarkDrop: React.FC = () => {
  const f = useCurrentFrame();
  const globalF = SCENE_START.s4 + f;

  // Quick Shot 1: -45% big stat (42..quizStart)
  // Quick Shot 2: Quiz guess + 3-2-1 countdown (quizStart..dropLocal)
  // Quick Shot 3: DROP JACKPOT REVEAL (dropLocal..end)
  const quizStart = snapLocal("s4", MAP.downbeats, 340, 310, 365);
  const dropLocal = S4_DROP_LOCAL; // exact drop frame 527!
  const countdownStep = 47;
  const countdownStart = dropLocal - countdownStep * 3 - 14; // leaves 14f tension pause right before drop!
  const inQuiz = f >= quizStart;
  const isRevealed = f >= dropLocal;

  // Riser during the 8 beats before drop
  const rise = buildUp(MAP, globalF, 8);
  const preDropPause = f >= dropLocal - 14 && f < dropLocal;

  // Drop flash: strictly 0 before dropLocal!
  const dropFlash =
    f < dropLocal
      ? 0
      : interpolate(f - dropLocal, [0, 14], [0.5, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Animated -45% number in Shot 1
  const costNum = Math.round(
    interpolate(f, [CHAPTER_CARD_DUR + 10, CHAPTER_CARD_DUR + 58], [0, 45], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOut,
    }),
  );
  const statPop = usePop(CHAPTER_CARD_DUR + 4, 16);
  const winBannerPop = usePop(dropLocal + 8, 14);

  return (
    <AbsoluteFill>
      <StudioBackdrop globalStart={SCENE_START.s4} tint="royal" />

      {/* Chapter 2 Title Card (0..42f) */}
      <ChapterTitleCard
        roundLabel="Vòng 2"
        title="So điểm thực chiến"
        accent={C.gold}
      />

      {/* Quick Shot 1: Giant -45% Cost Reduction on 11 Benchmarks */}
      {!inQuiz && f >= CHAPTER_CARD_DUR - 6 && (
        <SafeStage style={{ justifyContent: "space-between", gap: 24 }}>
          <QuestionPanel
            title="Rẻ hơn 45% trên 11 bài đo"
            subtitle="3 họ model đầu bảng · 5 bộ benchmark"
            accent={C.gold}
            delay={CHAPTER_CARD_DUR}
            fontSize={52}
          />

          {/* Giant Gold Stage Counter */}
          <div
            style={{
              flex: 1,
              opacity: statPop.opacity,
              transform: `translateY(${statPop.y}px) scale(${statPop.scale})`,
              background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
              border: `5px solid ${C.gold}`,
              borderRadius: 42,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "32px 28px",
              boxShadow: "0 14px 0 rgba(5, 8, 30, 0.65)",
            }}
          >
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 188,
                lineHeight: 0.9,
                color: C.gold,
                fontVariantNumeric: "tabular-nums",
                textShadow: "0 10px 0 rgba(80, 46, 0, 0.7)",
              }}
            >
              -{costNum}%
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 48,
                color: C.ink,
                textAlign: "center",
              }}
            >
              chi phí mỗi tác vụ
            </div>
          </div>

          {/* Supporting real facts.json proof row */}
          <div
            style={{
              display: "flex",
              gap: 18,
            }}
          >
            <div
              style={{
                flex: 1,
                background: C.greenFill,
                border: `4px solid ${C.greenBright}`,
                borderRadius: 28,
                padding: "22px 20px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 56,
                  lineHeight: 1,
                  color: C.goldBright,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                +5.1
              </div>
              <div style={{ marginTop: 6, fontSize: 34, fontWeight: 800 }}>
                điểm trung bình
              </div>
            </div>
            <div
              style={{
                flex: 1,
                background: C.panel,
                border: `4px solid ${C.cyan}`,
                borderRadius: 28,
                padding: "22px 20px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 56,
                  lineHeight: 1,
                  color: C.cyan,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                11/11
              </div>
              <div style={{ marginTop: 6, fontSize: 34, fontWeight: 800 }}>
                dẫn đầu bảng
              </div>
            </div>
          </div>
        </SafeStage>
      )}

      {/* Quick Shot 2 & 3: Quiz Guess Countdown -> Exact Drop Jackpot Reveal */}
      {inQuiz && (
        <SafeStage
          style={{
            justifyContent: "space-between",
            gap: 22,
            // Subtle tension tightening during pre-drop build-up, snapping back cleanly on drop
            transform: !isRevealed
              ? `scale(${1 + rise * 0.025})`
              : "scale(1)",
          }}
        >
          <QuestionPanel
            title="Terminal-Bench 4"
            subtitle="Claude Opus 5.5 · Ai ghi điểm cao hơn?"
            accent={isRevealed ? C.greenBright : C.gold}
            delay={quizStart}
            fontSize={56}
          />

          {/* Stacked Chunky A / B Quiz Show Buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <QuizButton
              letter="A"
              label="Freehand"
              detail={isRevealed ? "$3.38 / task" : "1 tool bash · ~200 chữ"}
              rightText={isRevealed ? "61.9%" : "??.?%"}
              avatar="repos/microsoft.png"
              state={isRevealed ? "correct" : "idle"}
              stateAt={dropLocal}
              delay={quizStart + 8}
              accent={C.gold}
            />
            <QuizButton
              letter="B"
              label="Claude Code"
              detail={isRevealed ? "$4.91 / task" : "Harness chính chủ"}
              rightText={isRevealed ? "54.9%" : "??.?%"}
              avatar="repos/anthropics.png"
              state={isRevealed ? "wrong" : "idle"}
              stateAt={dropLocal}
              delay={quizStart + 18}
              accent={C.cyan}
            />
          </div>

          {/* Bottom Slot: 3-2-1 Ticking Countdown Ring before Drop -> Big Jackpot Margin Banner on Drop! */}
          <div
            style={{
              height: 290,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {!isRevealed && !preDropPause && (
              <CountdownRing
                startFrame={countdownStart}
                stepFrames={countdownStep}
                size={268}
              />
            )}

            {preDropPause && (
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 64,
                  color: C.goldBright,
                  textAlign: "center",
                }}
              >
                Kết quả...
              </div>
            )}

            {isRevealed && (
              <div
                style={{
                  width: "100%",
                  opacity: winBannerPop.opacity,
                  transform: `translateY(${winBannerPop.y}px) scale(${winBannerPop.scale})`,
                  background: `linear-gradient(180deg, #15A05E 0%, ${C.greenFill} 100%)`,
                  border: `5px solid ${C.gold}`,
                  borderRadius: 34,
                  padding: "28px 30px",
                  textAlign: "center",
                  boxShadow: "0 12px 0 rgba(4, 48, 28, 0.75)",
                }}
              >
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 72,
                    lineHeight: 1,
                    color: C.goldBright,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  Hơn +7.0 điểm
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: quizSans,
                    fontWeight: 800,
                    fontSize: 38,
                    color: C.ink,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  Rẻ hơn $1.53 mỗi tác vụ
                </div>
              </div>
            )}
          </div>
        </SafeStage>
      )}

      {/* Confetti Burst + Gold Flash right on the DROP! */}
      <ConfettiBurst startFrame={dropLocal} originX={500} originY={720} count={40} />
      {dropFlash > 0 && (
        <AbsoluteFill
          style={{ background: C.goldBright, opacity: dropFlash, pointerEvents: "none" }}
        />
      )}
    </AbsoluteFill>
  );
};

// s5: OpenCode vs Freehand PDF 78 pages — 14.066s = 844f (high-energy section)
// Voice: "So với OpenCode thì sao? Đọc một file PDF bảy mươi tám trang, OpenCode nhồi hết vào context
//         tốn 13,09 đô. Còn Freehand xuất ra text rồi grep đúng dòng cần, chỉ tốn 2,66 đô."
// Distinct Layout: Side-by-Side Quiz Cost Bar Race with animated token & dollar counters
export const SceneOpenCodeRace: React.FC = () => {
  const f = useCurrentFrame();
  const openCodeAt = snapLocal("s5", MAP.downbeats, 130, 100, 160);
  const freehandAt = snapLocal("s5", MAP.downbeats, 470, 435, 515);

  // OpenCode bar & counters animate up to $13.09 / 9.09M tokens
  const ocP =
    f < openCodeAt
      ? 0
      : interpolate(f - openCodeAt, [0, 95], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });
  const ocCost = (ocP * 13.09).toFixed(2);
  const ocTokens = (ocP * 9.09).toFixed(2);

  // OpenCode slight shock shake when it peaks at $13.09
  const ocPeakFrame = openCodeAt + 95;
  const ocShake =
    f >= ocPeakFrame && f < ocPeakFrame + 36
      ? Math.sin((f - ocPeakFrame) * 1.1) * 10 * Math.exp(-(f - ocPeakFrame) / 14)
      : 0;

  // Freehand bar & counters animate smoothly to $2.66 / 1.16M tokens
  const fhP =
    f < freehandAt
      ? 0
      : interpolate(f - freehandAt, [0, 70], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });
  const fhCost = (fhP * 2.66).toFixed(2);
  const fhTokens = (fhP * 1.16).toFixed(2);

  const fhLocked = f >= freehandAt + 70;
  const fhStarted = f >= freehandAt;
  const ocBarW = ocP * 100; // $13.09 = 100% width
  const fhBarW = fhP * ((2.66 / 13.09) * 100); // ~20.3% width — true to scale!

  const introPop = usePop(0, 14);
  const ocCardPop = usePop(12, 16);
  const fhCardPop = usePop(22, 16);

  return (
    <AbsoluteFill>
      <StudioBackdrop globalStart={SCENE_START.s5} tint="royal" />

      <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
        <QuestionPanel
          title="Grep đĩa rẻ hơn nhồi nguyên PDF"
          subtitle="PDF 78 trang · Agents' Last Exam"
          accent={C.cyan}
          delay={0}
          fontSize={48}
        />

        {/* OpenCode Card — High Cost / Bloated Context */}
        <div
          style={{
            opacity: ocCardPop.opacity * (fhLocked ? 0.65 : 1),
            transform: `translate3d(${ocShake}px, ${ocCardPop.y}px, 0) scale(${ocCardPop.scale})`,
            background: `linear-gradient(180deg, #3A143A 0%, #240D2B 100%)`,
            border: `4px solid ${C.redBright}`,
            borderRadius: 34,
            padding: "26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            boxShadow: "0 10px 0 rgba(5, 8, 30, 0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Img
              src={videoAsset(SLUG, "repos/anomalyco.png")}
              style={{
                width: 74,
                height: 74,
                borderRadius: 18,
                border: "2px solid rgba(255,255,255,0.22)",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: quizDisplay, fontWeight: 800, fontSize: 44, lineHeight: 1.05 }}>
                OpenCode
              </div>
              <div style={{ fontSize: 34, fontWeight: 700, color: "#FFB8C5" }}>
                Nhồi 78 trang · 44 lượt
              </div>
            </div>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 54,
                color: C.redBright,
                fontVariantNumeric: "tabular-nums",
                flexShrink: 0,
              }}
            >
              ${ocCost}
            </div>
          </div>

          {/* True-to-scale red cost bar */}
          <div
            style={{
              height: 46,
              borderRadius: 23,
              background: "rgba(255,255,255,0.1)",
              padding: 5,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: `${Math.max(4, ocBarW)}%`,
                height: "100%",
                borderRadius: 18,
                background: `linear-gradient(90deg, ${C.coral}, ${C.redBright})`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 36,
              fontWeight: 800,
              color: "#FFD4DC",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span>{ocTokens}M tokens</span>
            <span>236.6K ★</span>
          </div>
        </div>

        {/* Freehand Card — Always visible in standby before its turn so lower half is never empty */}
        <div
          style={{
            opacity: fhCardPop.opacity * (fhStarted ? 1 : 0.48),
            transform: `translateY(${fhCardPop.y}px) scale(${fhCardPop.scale})`,
            background: fhLocked
              ? `linear-gradient(180deg, #139659 0%, ${C.greenFill} 100%)`
              : `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
            border: `5px solid ${fhLocked ? C.greenBright : fhStarted ? C.gold : C.panelBorder}`,
            borderRadius: 34,
            padding: "26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            boxShadow: "0 12px 0 rgba(4, 48, 28, 0.7)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Img
              src={videoAsset(SLUG, "repos/microsoft.png")}
              style={{
                width: 74,
                height: 74,
                borderRadius: 18,
                border: "2px solid rgba(255,255,255,0.22)",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: quizDisplay, fontWeight: 800, fontSize: 44, lineHeight: 1.05 }}>
                Freehand
              </div>
              <div style={{ fontSize: 34, fontWeight: 700, color: fhStarted ? "#D6FFE9" : C.inkSoft }}>
                {fhStarted ? "Grep trên đĩa · 27 lượt" : "Xuất text rồi grep dòng cần"}
              </div>
            </div>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 54,
                color: fhStarted ? C.goldBright : C.inkMuted,
                fontVariantNumeric: "tabular-nums",
                flexShrink: 0,
              }}
            >
              {fhStarted ? `$${fhCost}` : "$?.??"}
            </div>
          </div>

          {/* True-to-scale lean emerald cost bar */}
          <div
            style={{
              height: 46,
              borderRadius: 23,
              background: "rgba(255,255,255,0.12)",
              padding: 5,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: `${fhStarted ? Math.max(4, fhBarW) : 4}%`,
                height: "100%",
                borderRadius: 18,
                background: `linear-gradient(90deg, ${C.cyan}, ${C.greenBright})`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 36,
              fontWeight: 800,
              color: C.ink,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span>{fhStarted ? `${fhTokens}M tokens` : "Chờ đo lượt..."}</span>
            <span style={{ color: C.goldBright }}>Cùng điểm cuối</span>
          </div>
        </div>

        {/* Bottom Quiz Show Summary Banner (appears softly before Freehand locks, glows after) */}
        <div
          style={{
            opacity: introPop.opacity,
            background: fhLocked ? C.panelHi : C.dimBg,
            border: `4px solid ${fhLocked ? C.gold : C.panelBorder}`,
            borderRadius: 28,
            padding: "20px 26px",
            textAlign: "center",
            fontFamily: quizDisplay,
            fontWeight: 800,
            fontSize: 42,
            color: fhLocked ? C.goldBright : C.inkSoft,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {fhLocked ? "Tiết kiệm $10.43 cho cùng 1 file PDF!" : "So sánh chi phí đọc PDF 78 trang"}
        </div>
      </SafeStage>

      <ConfettiBurst startFrame={freehandAt + 70} originX={500} originY={920} count={30} />
    </AbsoluteFill>
  );
};
