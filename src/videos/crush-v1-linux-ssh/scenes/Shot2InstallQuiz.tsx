import { AbsoluteFill, useCurrentFrame } from "remotion";
import { siFedora, siGo, siLinux, siNpm, siUbuntu } from "simple-icons";
import { buildUp, CONTENT_W, Terminal } from "../../../kit";
import {
  ConfettiBurst,
  CountdownRing,
  QuestionPanel,
  QuizButton,
  QuizSafeArea,
  StageFlash,
  StudioBackdrop,
} from "../QuizStage";
import {
  EASE_IN_OUT,
  MAP,
  PALETTE,
  prog,
  quizDisplay,
  quizMono,
  quizSans,
  SCENES,
  SHOT_STARTS,
  snapLocal,
} from "../theme";

// Exact drop from beatmap.json (16.3s = global frame 978 -> local frame 154 inside Shot 2)
export const SHOT2_DROP_AT = MAP.drops[0] - SHOT_STARTS.shot2; // 154
export const SHOT2_S4_AT = SCENES.s4.start - SHOT_STARTS.shot2; // 349

// Countdown 3 -> 2 -> 1 during s4 guess phase, snapped to musical beats
export const SHOT2_TICK_3 = snapLocal(
  MAP.beats,
  SHOT_STARTS.shot2,
  SHOT2_S4_AT + 58,
  SHOT2_S4_AT + 40,
  SHOT2_S4_AT + 80,
);
export const SHOT2_TICK_2 = snapLocal(
  MAP.beats,
  SHOT_STARTS.shot2,
  SHOT2_TICK_3 + 60,
  SHOT2_TICK_3 + 45,
  SHOT2_TICK_3 + 75,
);
export const SHOT2_TICK_1 = snapLocal(
  MAP.beats,
  SHOT_STARTS.shot2,
  SHOT2_TICK_2 + 60,
  SHOT2_TICK_2 + 45,
  SHOT2_TICK_2 + 75,
);
export const SHOT2_REVEAL_AT = snapLocal(
  MAP.downbeats,
  SHOT_STARTS.shot2,
  SHOT2_TICK_1 + 60,
  SHOT2_S4_AT + 225,
  SHOT2_S4_AT + 275,
);

const INSTALL_CMD = ["npm install -g @charmland/crush"];

const LINUX_TOOLS = [
  { name: "npm", icon: siNpm, tint: "#FF6B6B" },
  { name: "apt", icon: siUbuntu, tint: "#FF9F43" },
  { name: "yum", icon: siFedora, tint: "#54A0FF" },
  { name: "Go", icon: siGo, tint: "#48DBFB" },
];

export const Shot2InstallQuiz: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = SHOT_STARTS.shot2 + frame;

  // Build-up riser into the 16.3s drop (local frame 154)
  const rise = frame < SHOT2_DROP_AT ? buildUp(MAP, globalFrame, 6) : 0;
  // Crisp 3-frame tension pause right before the drop
  const preDropDip = frame >= SHOT2_DROP_AT - 3 && frame < SHOT2_DROP_AT;

  // Open/close asymmetry: exit quicker (10 frames = 166ms) than enter (15 frames = 250ms)
  const s3Opacity = 1 - prog(frame, SHOT2_S4_AT - 2, 10);
  const s4Phase = prog(frame, SHOT2_S4_AT, 15, EASE_IN_OUT);
  const s4Visible = frame >= SHOT2_S4_AT - 2;

  // Countdown ring calculation during s4 guess phase
  const countDur = SHOT2_REVEAL_AT - SHOT2_TICK_3;
  const countProg =
    frame < SHOT2_TICK_3
      ? 1
      : frame >= SHOT2_REVEAL_AT
        ? 0
        : 1 - (frame - SHOT2_TICK_3) / Math.max(1, countDur);

  const countDigit =
    frame < SHOT2_TICK_2 ? "3" : frame < SHOT2_TICK_1 ? "2" : "1";

  const activeTickStart =
    frame >= SHOT2_TICK_1 ? SHOT2_TICK_1 : frame >= SHOT2_TICK_2 ? SHOT2_TICK_2 : SHOT2_TICK_3;
  const tickElapsed = frame - activeTickStart;
  const tickPulse =
    frame >= SHOT2_TICK_3 && frame < SHOT2_REVEAL_AT && tickElapsed >= 0 && tickElapsed < 14
      ? Math.pow(1 - tickElapsed / 14, 2)
      : 0;

  const revealed = frame >= SHOT2_REVEAL_AT;
  const revealP = prog(frame, SHOT2_REVEAL_AT, 15);

  // Drop slam progress for Linux package chips in s3 (tight 3-frame stagger = 50ms)
  const dropSlam = prog(frame, SHOT2_DROP_AT, 12);

  return (
    <AbsoluteFill>
      <StudioBackdrop
        shotStart={SHOT_STARTS.shot2}
        accentTint={revealed ? PALETTE.green : PALETTE.charmViolet}
        rise={rise}
      />

      {/* Confetti behind QuizSafeArea so celebratory pieces frame the board without covering text */}
      <ConfettiBurst triggerAt={SHOT2_REVEAL_AT} originX={540} originY={820} count={48} />

      {/* PHASE 1 (s3): Install Podium — Full-width 1-line Terminal + Drop Slam Linux Chips */}
      {s3Opacity > 0.01 && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 24,
            opacity: preDropDip ? 0.84 : s3Opacity,
            transform: `translateY(${-(1 - s3Opacity) * 20}px)`,
          }}
        >
          <QuestionPanel enterAt={0} accent={PALETTE.gold}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <svg width="56" height="56" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path d={siLinux.path} fill={PALETTE.gold} />
              </svg>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 50,
                  lineHeight: 1.14,
                  color: PALETTE.ink,
                  textWrap: "balance",
                }}
              >
                Cài Crush bằng một lệnh npm
              </div>
            </div>
          </QuestionPanel>

          {/* Quiz Podium Terminal: width=CONTENT_W & fontSize=34 fits entire command on ONE clean line */}
          <div
            style={{
              borderRadius: 30,
              border: `4px solid ${PALETTE.gold}`,
              boxShadow: "0 14px 0 rgba(8, 4, 24, 0.72)",
              overflow: "hidden",
              transform: `scale(${0.96 + prog(frame, 4, 14) * 0.04})`,
              opacity: prog(frame, 2, 12),
            }}
          >
            <Terminal
              cmds={INSTALL_CMD}
              width={CONTENT_W}
              fontSize={34}
              minHeight={230}
              bg="#100A26"
              fg={PALETTE.ink}
              accent={PALETTE.gold}
            />
          </div>

          {/* Lower Stage: Linux Package Manager Chips slam in together on the 16.3s DROP */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
              }}
            >
              {LINUX_TOOLS.map((tool, i) => {
                const p = prog(frame, SHOT2_DROP_AT + i * 2, 12);
                const scale = 0.94 + p * 0.06;
                return (
                  <div
                    key={tool.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      padding: "22px 24px",
                      borderRadius: 24,
                      background: `linear-gradient(180deg, ${PALETTE.panelHi} 0%, ${PALETTE.panelDark} 100%)`,
                      border: `3px solid ${tool.tint}`,
                      boxShadow: "0 8px 0 rgba(8, 4, 24, 0.68)",
                      opacity: p,
                      transform: `translateY(${(1 - p) * 16}px) scale(${scale})`,
                    }}
                  >
                    <svg width="46" height="46" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                      <path d={tool.icon.path} fill={tool.tint} />
                    </svg>
                    <span
                      style={{
                        fontFamily: quizDisplay,
                        fontWeight: 800,
                        fontSize: 44,
                        color: PALETTE.ink,
                      }}
                    >
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "20px 26px",
                borderRadius: 24,
                background: PALETTE.panelDark,
                border: `3px solid ${PALETTE.lime}`,
                textAlign: "center",
                opacity: dropSlam,
                transform: `translateY(${(1 - dropSlam) * 14}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 40,
                  color: PALETTE.lime,
                }}
              >
                Hỗ trợ Linux · Chạy mượt qua SSH
              </span>
            </div>
          </div>
        </QuizSafeArea>
      )}

      {/* PHASE 2 (s4): Full 4-Option TV Quiz Round with Huge 3-2-1 Ticking Ring */}
      {s4Visible && (
        <QuizSafeArea
          style={{
            justifyContent: "space-between",
            gap: 16,
            opacity: s4Phase,
            transform: `translateY(${(1 - s4Phase) * 20}px)`,
          }}
        >
          <QuestionPanel
            enterAt={SHOT2_S4_AT}
            accent={revealed ? PALETTE.green : PALETTE.gold}
            style={{ padding: "20px 26px" }}
          >
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 44,
                lineHeight: 1.15,
                color: PALETTE.ink,
                textWrap: "balance",
              }}
            >
              Đặt biến nào để bật tách nền?
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: quizMono,
                fontWeight: 700,
                fontSize: 36,
                lineHeight: 1.2,
                color: PALETTE.gold,
              }}
            >
              CRUSH_CLIENT_SERVER = ?
            </div>
          </QuestionPanel>

          {/* 4 Chunky Stacked Quiz Buttons (A / B / C / D), tight 4-frame stagger */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <QuizButton
              letter="A"
              label="1"
              monoLabel
              compact
              state={revealed ? "correct" : "idle"}
              enterAt={SHOT2_S4_AT + 8}
              revealAt={SHOT2_REVEAL_AT}
            />
            <QuizButton
              letter="B"
              label="true"
              monoLabel
              compact
              state={revealed ? "correct" : "idle"}
              enterAt={SHOT2_S4_AT + 12}
              revealAt={SHOT2_REVEAL_AT}
            />
            <QuizButton
              letter="C"
              label="yes"
              monoLabel
              compact
              state={revealed ? "wrong" : "idle"}
              enterAt={SHOT2_S4_AT + 16}
              revealAt={SHOT2_REVEAL_AT}
            />
            <QuizButton
              letter="D"
              label="on"
              monoLabel
              compact
              state={revealed ? "wrong" : "idle"}
              enterAt={SHOT2_S4_AT + 20}
              revealAt={SHOT2_REVEAL_AT}
            />
          </div>

          {/* Dedicated Lower Stage: Huge 3-2-1 Ticking Countdown Ring -> Emerald Verdict */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 330,
            }}
          >
            {!revealed ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  opacity: prog(frame, SHOT2_S4_AT + 24, 14),
                  transform: `scale(${0.95 + prog(frame, SHOT2_S4_AT + 24, 14) * 0.05})`,
                }}
              >
                <CountdownRing
                  size={256}
                  progress={countProg}
                  valueText={countDigit}
                  ringColor={frame >= SHOT2_TICK_1 ? PALETTE.wrongRed : PALETTE.gold}
                  tickPulse={tickPulse}
                />
                <div
                  style={{
                    fontFamily: quizSans,
                    fontWeight: 800,
                    fontSize: 36,
                    color: PALETTE.inkSoft,
                  }}
                >
                  Mặc định đang tắt
                </div>
              </div>
            ) : (
              <div
                style={{
                  width: "100%",
                  padding: "28px 28px",
                  borderRadius: 28,
                  background: `linear-gradient(135deg, ${PALETTE.greenBg} 0%, #104F35 100%)`,
                  border: `4px solid ${PALETTE.green}`,
                  boxShadow: `0 10px 0 ${PALETTE.greenEdge}`,
                  opacity: revealP,
                  transform: `scale(${0.96 + revealP * 0.04})`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: quizDisplay,
                    fontWeight: 800,
                    fontSize: 44,
                    lineHeight: 1.18,
                    color: PALETTE.lime,
                  }}
                >
                  Chỉ nhận 1 hoặc true
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: quizSans,
                    fontWeight: 800,
                    fontSize: 36,
                    lineHeight: 1.24,
                    color: PALETTE.ink,
                  }}
                >
                  yes và on không hoạt động
                </div>
              </div>
            )}
          </div>
        </QuizSafeArea>
      )}

      <StageFlash triggerAt={SHOT2_DROP_AT} color={PALETTE.gold} peak={0.32} dur={14} />
      <StageFlash triggerAt={SHOT2_REVEAL_AT} color={PALETTE.green} peak={0.26} dur={16} />
    </AbsoluteFill>
  );
};
