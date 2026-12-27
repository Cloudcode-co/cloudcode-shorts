import { siDocker, siLinux } from "simple-icons";
import { AbsoluteFill, Loop, OffthreadVideo, interpolate, useCurrentFrame } from "remotion";
import { easeOut, videoAsset } from "../../../kit";
import {
  QuestionPanel,
  QuizButton,
  SafeStage,
  StudioBackdrop,
  usePop,
} from "../StudioKit";
import { C, MAP, quizDisplay, quizSans, SCENE_START, SLUG, snapLocal } from "../theme";

// s6: When Claude Code & OpenCode Still Win — 13.491s = 809f
// Voice: "Nhưng đừng vội bỏ hai tool kia. Claude Code mạnh về kết nối IDE, MCP và CLAUDE.md,
//         còn OpenCode có chế độ plan chỉ đọc. Với model yếu hơn, harness truyền thống vẫn thắng ngược."
// Distinct Layout: 3-Podium Lightning Quiz Board (A / B / C) + Real Lower-Tier Benchmark Twist
export const SceneTradeoffs: React.FC = () => {
  const f = useCurrentFrame();
  const aAt = snapLocal("s6", MAP.beats, 50, 35, 75);
  const bAt = snapLocal("s6", MAP.downbeats, 315, 285, 360);
  const cAt = snapLocal("s6", MAP.downbeats, 540, 505, 580);

  const proofPop = usePop(24, 16);
  const inC = f >= cAt;

  return (
    <AbsoluteFill>
      <StudioBackdrop globalStart={SCENE_START.s6} tint="royal" />

      <SafeStage style={{ justifyContent: "space-between", gap: 20 }}>
        <QuestionPanel
          title="Claude Code & OpenCode vẫn có chỗ đứng"
          subtitle="Đừng vội bỏ hai harness truyền thống"
          accent={C.gold}
          delay={0}
          fontSize={48}
        />

        {/* All 3 chunky A / B / C Quiz Podium Buttons enter up-front so lower half is NEVER empty,
            then illuminate brightly in sync with the voiceover! */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ opacity: f >= aAt && f < bAt ? 1 : f >= bAt ? 0.65 : 0.85 }}>
            <QuizButton
              letter="A"
              label="Claude Code"
              detail="IDE, MCP, CLAUDE.md"
              rightText="160.6K ★"
              avatar="repos/anthropics.png"
              state={f >= aAt && f < bAt ? "active" : "idle"}
              stateAt={aAt}
              delay={8}
              accent={C.coral}
            />
          </div>
          <div style={{ opacity: f >= bAt && f < cAt ? 1 : f >= cAt ? 0.65 : 0.45 }}>
            <QuizButton
              letter="B"
              label="OpenCode"
              detail="Chế độ plan chỉ đọc"
              rightText="236.6K ★"
              avatar="repos/anomalyco.png"
              state={f >= bAt && f < cAt ? "active" : "idle"}
              stateAt={bAt}
              delay={14}
              accent={C.cyan}
            />
          </div>
          <div style={{ opacity: inC ? 1 : 0.45 }}>
            <QuizButton
              letter="C"
              label="Model yếu hơn"
              detail="Harness cũ vẫn thắng ngược"
              state={inC ? "correct" : "idle"}
              stateAt={cAt}
              delay={20}
              accent={C.gold}
            />
          </div>
        </div>

        {/* Bottom Real Proof Card — visible cleanly in standby, lights up gold on C */}
        <div
          style={{
            opacity: proofPop.opacity * (inC ? 1 : 0.45),
            transform: `translateY(${proofPop.y}px) scale(${proofPop.scale})`,
            background: `linear-gradient(180deg, ${C.panelHi} 0%, ${C.panel} 100%)`,
            border: `4px solid ${inC ? C.gold : C.panelBorder}`,
            borderRadius: 30,
            padding: "20px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            boxShadow: "0 10px 0 rgba(5, 8, 30, 0.55)",
          }}
        >
          <div
            style={{
              fontFamily: quizDisplay,
              fontWeight: 800,
              fontSize: 36,
              color: C.goldBright,
              textAlign: "center",
            }}
          >
            Terminal-Bench 4 · Claude Sonnet 5.5
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 14px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 34, fontWeight: 800, color: C.inkSoft }}>
                Claude Code
              </div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 54,
                  lineHeight: 1.05,
                  color: C.greenBright,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                41.6%
              </div>
            </div>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 40,
                color: C.inkMuted,
              }}
            >
              vs
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 34, fontWeight: 800, color: C.inkSoft }}>
                Freehand
              </div>
              <div
                style={{
                  fontFamily: quizDisplay,
                  fontWeight: 800,
                  fontSize: 54,
                  lineHeight: 1.05,
                  color: C.ink,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                34.9%
              </div>
            </div>
          </div>
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};

// s7: VPS Linux Security Warning — 10.226s = 614f
// Voice: "Chạy trên VPS Linux thì anh em nhớ cẩn thận. Freehand chưa có sandbox,
//         tức là lệnh bash chạy thẳng quyền user không hỏi lại, nên hãy nhét vào container riêng."
// Distinct Layout: Full-bleed REAL Data Center Server footage + Red Quiz-Buzzer Warning -> Docker Shield
export const SceneVpsWarning: React.FC = () => {
  const f = useCurrentFrame();
  const dangerAt = snapLocal("s7", MAP.downbeats, 150, 120, 185);
  const shieldAt = snapLocal("s7", MAP.downbeats, 380, 345, 420);
  const hasShield = f >= shieldAt;

  // Damped warning buzzer shake strictly after dangerAt
  const warnShake =
    f >= dangerAt && f < dangerAt + 34
      ? Math.sin((f - dangerAt) * 1.25) * 12 * Math.exp(-(f - dangerAt) / 13)
      : 0;

  const shieldPop =
    f < shieldAt
      ? 0
      : interpolate(f - shieldAt, [0, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  const warnPop = usePop(12, 16);

  return (
    <AbsoluteFill>
      {/* Real vertical Data Center Server Rack footage (5s = 300f looped smoothly) */}
      <AbsoluteFill style={{ background: "#0B071C" }}>
        <Loop durationInFrames={300}>
          <OffthreadVideo
            src={videoAsset(SLUG, "footage/data-center-server-pixabay-391372.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 50%",
              opacity: 0.54,
            }}
          />
        </Loop>
      </AbsoluteFill>

      <StudioBackdrop
        globalStart={SCENE_START.s7}
        tint={hasShield ? "royal" : "alert"}
        dimForFootage
      />

      <SafeStage style={{ justifyContent: "space-between", gap: 22 }}>
        <QuestionPanel
          title="Không có sandbox, chạy thẳng quyền user"
          subtitle="Lưu ý quan trọng khi chạy VPS Linux"
          accent={hasShield ? C.cyan : C.redBright}
          delay={0}
          fontSize={48}
        />

        {/* Warning Buzzer Block */}
        <div
          style={{
            opacity: warnPop.opacity * (hasShield ? 0.58 : 1),
            transform: `translate3d(${warnShake}px, ${warnPop.y}px, 0) scale(${warnPop.scale})`,
            background: "linear-gradient(180deg, #6E1028 0%, #420A1B 100%)",
            border: `5px solid ${C.redBright}`,
            borderRadius: 34,
            padding: "28px 30px",
            display: "flex",
            alignItems: "center",
            gap: 24,
            boxShadow: "0 12px 0 rgba(25, 3, 12, 0.7)",
          }}
        >
          {/* Crisp SVG warning triangle */}
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 28,
              background: C.redBright,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg viewBox="0 0 24 24" width={68} height={68} fill="none">
              <path
                d="M12 3L22 20H2L12 3Z"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M12 9V14" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="12" cy="17.2" r="1.4" fill="#FFFFFF" />
            </svg>
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: quizDisplay,
                fontWeight: 800,
                fontSize: 42,
                lineHeight: 1.12,
                color: C.ink,
                textWrap: "balance",
              }}
            >
              Alpha: không hỏi xác nhận
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: quizSans,
                fontWeight: 700,
                fontSize: 36,
                lineHeight: 1.2,
                color: "#FFD2DA",
                textWrap: "balance",
              }}
            >
              Lệnh bash chạy thẳng quyền user
            </div>
          </div>
        </div>

        {/* Solution Shield Block: Docker Container or VM */}
        <div
          style={{
            flex: 1,
            opacity: hasShield ? shieldPop : 0.25,
            transform: `scale(${hasShield ? 0.93 + shieldPop * 0.07 : 0.96})`,
            background: hasShield
              ? `linear-gradient(180deg, #139659 0%, ${C.greenFill} 100%)`
              : C.dimBg,
            border: `5px solid ${hasShield ? C.greenBright : C.panelBorder}`,
            borderRadius: 36,
            padding: "30px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            gap: 20,
            boxShadow: "0 12px 0 rgba(4, 48, 28, 0.7)",
          }}
        >
          <div style={{ display: "flex", gap: 22 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 24,
                background: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 24 24" width={60} height={60}>
                <path d={siDocker.path} fill={`#${siDocker.hex}`} />
              </svg>
            </div>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 24,
                background: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 24 24" width={60} height={60}>
                <path d={siLinux.path} fill="#191919" />
              </svg>
            </div>
          </div>

          <div
            style={{
              fontFamily: quizDisplay,
              fontWeight: 800,
              fontSize: 50,
              lineHeight: 1.12,
              color: C.ink,
              textWrap: "balance",
            }}
          >
            Hãy chạy trong container hoặc VM
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: hasShield ? C.goldBright : C.inkMuted,
            }}
          >
            Cách ly môi trường trước khi chạy thật
          </div>
        </div>
      </SafeStage>
    </AbsoluteFill>
  );
};
