import { AbsoluteFill, Img, Loop, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CONTENT_W, easeOut, videoAsset } from "../../../kit";
import { QuizPanel, QuizStudioSet } from "../components/QuizStudio";
import { COLORS, SHOT_STARTS, SLUG, displayFont } from "../palette";

const enterAt = (frame: number, delay: number, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

const RECAP_TOOLS = [
  {
    name: "Endlessh",
    stars: "8.620 sao",
    role: "Ghìm SSH :22",
    avatar: "repos/skeeto.png",
    win: false,
  },
  {
    name: "Cowrie",
    stars: "7.019 sao",
    role: "Shell giả Debian",
    avatar: "repos/cowrie.png",
    win: false,
  },
  {
    name: "Trapman",
    stars: "834 sao",
    role: "Mê cung AI 0 LLM",
    avatar: "repos/colombo-77.png",
    win: true,
  },
];

export const Shot4Outro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <QuizStudioSet globalOffset={SHOT_STARTS.shot4} accent={COLORS.gold}>
      {/* Background Studio Monitor with looped engineer footage (darkened) */}
      <AbsoluteFill style={{ opacity: 0.16, pointerEvents: "none" }}>
        <Loop durationInFrames={300}>
          <OffthreadVideo
            src={staticFile("videos/trapman-vs-endlessh-cowrie/footage/software-engineer-smiling-at-desk-pixabay-136268.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "rgba(14, 7, 41, 0.55)" }} />
      </AbsoluteFill>

      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 22, flex: 1 }}>
        {/* Finale Headline Panel */}
        <div style={{ opacity: enterAt(frame, 0, 12) }}>
          <QuizPanel accent={COLORS.gold}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 58,
                lineHeight: 1.08,
                color: COLORS.gold,
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              Lưu video để bẫy bot sau
            </div>
          </QuizPanel>
        </div>

        {/* 3-Tool Quiz Scoreboard Recap */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, justifyContent: "center" }}>
          {RECAP_TOOLS.map((tool, i) => {
            const p = enterAt(frame, 14 + i * 10, 14);
            return (
              <div
                key={tool.name}
                style={{
                  width: CONTENT_W,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                  background: tool.win
                    ? "linear-gradient(180deg, #28D968 0%, #16A34A 100%)"
                    : "linear-gradient(180deg, #2B1C75 0%, #1C1154 100%)",
                  border: `4px solid ${tool.win ? "#86EFAC" : "rgba(255,208,40,0.45)"}`,
                  borderBottomWidth: 10,
                  borderBottomColor: tool.win ? COLORS.greenDark : "#110938",
                  borderRadius: 26,
                  padding: "16px 22px",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <Img
                  src={videoAsset(SLUG, tool.avatar)}
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 16,
                    background: COLORS.white,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 42, color: COLORS.white, lineHeight: 1.05 }}>
                    {tool.name}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: tool.win ? "#DCFCE7" : COLORS.goldSoft }}>
                    {tool.role}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontWeight: 800,
                    fontSize: 36,
                    color: tool.win ? COLORS.white : COLORS.gold,
                    textAlign: "right",
                  }}
                >
                  {tool.stars}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Follow CTA */}
        <div style={{ opacity: enterAt(frame, 48, 14) }}>
          <QuizPanel accent={COLORS.cyan} style={{ padding: "22px 26px" }}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 44,
                color: COLORS.white,
                textAlign: "center",
              }}
            >
              Follow xem thêm tool self-host
            </div>
          </QuizPanel>
        </div>
      </div>
    </QuizStudioSet>
  );
};
