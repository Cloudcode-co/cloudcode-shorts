import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CONTENT_W, buildUp, easeOut, mono, videoAsset } from "../../../kit";
import { ConfettiBurst, QuizOptionButton, QuizPanel, QuizStudioSet } from "../components/QuizStudio";
import { COLORS, MAP, SCENE_FRAMES, SHOT_STARTS, SLUG, bodyFont, displayFont } from "../palette";

const REVEAL_END = 185; // 3.08s of green reveal + wrong shake + confetti
const S5_LOCAL = SCENE_FRAMES.s5.start - SHOT_STARTS.shot2; // 512
const S6_LOCAL = SCENE_FRAMES.s6.start - SHOT_STARTS.shot2; // 1216
const DROP_LOCAL = 2915 - SHOT_STARTS.shot2; // 1430 (exact beatmap drop!)
const S7_LOCAL = SCENE_FRAMES.s7.start - SHOT_STARTS.shot2; // 1676

const enterAt = (frame: number, delay: number, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

export const Shot2Maze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gf = frame + SHOT_STARTS.shot2;

  const inReveal = frame < REVEAL_END;
  const inS4Explain = frame >= REVEAL_END && frame < S5_LOCAL;
  const inS5 = frame >= S5_LOCAL && frame < S6_LOCAL;
  const inS6 = frame >= S6_LOCAL && frame < S7_LOCAL;
  const inS7 = frame >= S7_LOCAL;

  // Reveal shake on wrong buttons (A & B)
  const shakeDecay = Math.max(0, 1 - frame / 70);
  const shakeA = Math.sin(frame * 1.15) * 18 * shakeDecay;
  const shakeB = Math.sin(frame * 1.2 + 1.5) * 18 * shakeDecay;

  // Drop flash & slam in s6 (must be 0 before DROP_LOCAL!)
  const dropFlash =
    frame < DROP_LOCAL
      ? 0
      : interpolate(frame - DROP_LOCAL, [0, 16], [0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const dropBuild = inS6 && frame < DROP_LOCAL ? buildUp(MAP, gf, 4) : 0;
  const dropFreezeDim = frame >= DROP_LOCAL - 10 && frame < DROP_LOCAL ? 0.5 : 1;

  const dropSlamScale =
    frame < DROP_LOCAL
      ? 1
      : spring({
          frame: frame - DROP_LOCAL,
          fps,
          config: { damping: 14, stiffness: 220 },
          from: 1.14,
          to: 1,
        });

  return (
    <QuizStudioSet globalOffset={SHOT_STARTS.shot2} accent={inReveal ? COLORS.green : COLORS.gold}>
      {/* PHASE 2A: QUIZ ANSWER REVEAL (0..185) */}
      {inReveal && (
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <QuizPanel accent={COLORS.green}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 60,
                lineHeight: 1.08,
                color: COLORS.green,
                textAlign: "center",
              }}
            >
              ĐÁP ÁN C: TRAPMAN!
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontWeight: 700,
                fontSize: 36,
                color: COLORS.white,
                textAlign: "center",
                marginTop: 6,
              }}
            >
              Mê cung 48.384 máy chủ giả đốt token AI
            </div>
          </QuizPanel>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              marginTop: 32,
              flex: 1,
              justifyContent: "center",
            }}
          >
            <QuizOptionButton
              letter="A"
              title="Endlessh"
              subtitle="Chỉ ghìm cổng 22 SSH"
              avatar="repos/skeeto.png"
              state="wrong"
              enterProgress={1}
              shakeOffset={shakeA}
            />
            <QuizOptionButton
              letter="B"
              title="Cowrie"
              subtitle="Shell giả · Cần LLM backend"
              avatar="repos/cowrie.png"
              state="wrong"
              enterProgress={1}
              shakeOffset={shakeB}
            />
            <QuizOptionButton
              letter="C"
              title="Trapman"
              subtitle="834 sao · Mê cung web 0 LLM"
              avatar="repos/colombo-77.png"
              state="correct"
              enterProgress={1}
            />
          </div>
          <ConfettiBurst elapsed={frame} originY={1060} />
        </div>
      )}

      {/* PHASE 2B: TRAPMAN FAKE FREIGHT NETWORK + SERVER RACK FOOTAGE (185..512) */}
      {inS4Explain && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            flex: 1,
            opacity: enterAt(frame, REVEAL_END, 12),
          }}
        >
          <QuizPanel accent={COLORS.gold}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 12 }}>
              <Img
                src={videoAsset(SLUG, "repos/colombo-77.png")}
                style={{ width: 68, height: 68, borderRadius: 16, background: COLORS.white }}
              />
              <div>
                <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 40, color: COLORS.gold }}>
                  colombo-77/Trapman
                </div>
                <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.goldSoft }}>
                  834 sao · Apache-2.0 · Node 20+
                </div>
              </div>
            </div>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 54,
                lineHeight: 1.1,
                color: COLORS.white,
                textWrap: "balance",
              }}
            >
              Mê cung web công ty vận tải giả
            </div>
          </QuizPanel>

          {/* Real Server Rack Footage inside Quiz Studio Stage Screen */}
          <div
            style={{
              position: "relative",
              width: CONTENT_W,
              height: 410,
              borderRadius: 28,
              overflow: "hidden",
              border: `4px solid ${COLORS.cobalt}`,
              boxShadow: "0 12px 0 rgba(0,0,0,0.4)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/trapman-vs-endlessh-cowrie/footage/server-rack-blinking-lights-pixabay-377880.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <AbsoluteFill
              style={{
                background: "linear-gradient(180deg, rgba(14,7,41,0.35) 0%, rgba(14,7,41,0.82) 100%)",
                padding: 28,
                justifyContent: "flex-end",
              }}
            >
              <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 48, color: COLORS.gold }}>
                13 loại dịch vụ doanh nghiệp
              </div>
              <div style={{ fontSize: 36, fontWeight: 700, color: COLORS.white, marginTop: 4 }}>
                API, Git, Vault, Mail, Payment, DB Console…
              </div>
            </AbsoluteFill>
          </div>

          {/* 2 Big Proof Strips filling lower safe area */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <QuizPanel accent={COLORS.cyan} glow={false} style={{ padding: "20px 26px" }}>
              <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 42, color: COLORS.cyan }}>
                Không có shell thật
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white, marginTop: 2 }}>
                Không hệ điều hành thật phía sau
              </div>
            </QuizPanel>
            <QuizPanel accent={COLORS.green} glow={false} style={{ padding: "20px 26px" }}>
              <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 42, color: COLORS.green }}>
                Mê cung chạy trên cổng 8088
              </div>
              <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white, marginTop: 2 }}>
                Tài liệu rò rỉ mở hết dịch vụ này sang dịch vụ khác
              </div>
            </QuizPanel>
          </div>
        </div>
      )}

      {/* PHASE 2C: DETERMINISTIC ENGINE ARCHITECTURE (512..1216) */}
      {inS5 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            flex: 1,
            opacity: enterAt(frame, S5_LOCAL, 12),
          }}
        >
          <QuizPanel accent={COLORS.gold}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 54,
                lineHeight: 1.1,
                color: COLORS.white,
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              Tính từ <span style={{ color: COLORS.gold }}>data/secret</span>, không cần LLM
            </div>
          </QuizPanel>

          {/* Archify-validated Deterministic Maze Diagram (native HTML + SVG paths, >=34px text) */}
          <QuizPanel accent={COLORS.cobalt} style={{ padding: "26px 22px", flex: 1, justifyContent: "space-between", display: "flex", flexDirection: "column" }}>
            <div style={{ position: "relative", width: CONTENT_W - 52, height: 590 }}>
              {/* Animated SVG Connection Routes */}
              <svg
                width={CONTENT_W - 52}
                height={590}
                viewBox="0 0 725 590"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {/* data/secret (center 585) -> services.js (center 585) */}
                <path
                  d="M 585 112 L 585 215"
                  stroke={COLORS.gold}
                  strokeWidth={6}
                  strokeDasharray={110}
                  strokeDashoffset={110 * (1 - enterAt(frame, S5_LOCAL + 22, 16))}
                  fill="none"
                />
                {/* AI Agent (right 190) -> trap.js (left 220) */}
                <path
                  d="M 190 270 L 220 270"
                  stroke={COLORS.cyan}
                  strokeWidth={6}
                  strokeDasharray={50}
                  strokeDashoffset={50 * (1 - enterAt(frame, S5_LOCAL + 12, 14))}
                  fill="none"
                />
                {/* trap.js (right 430) -> services.js (left 455) */}
                <path
                  d="M 430 270 L 455 270"
                  stroke={COLORS.cyan}
                  strokeWidth={6}
                  strokeDasharray={50}
                  strokeDashoffset={50 * (1 - enterAt(frame, S5_LOCAL + 28, 14))}
                  fill="none"
                />
                {/* services.js (center 585) -> 48.384 Hosts (center 585) */}
                <path
                  d="M 585 326 L 585 435"
                  stroke={COLORS.green}
                  strokeWidth={6}
                  strokeDasharray={120}
                  strokeDashoffset={120 * (1 - enterAt(frame, S5_LOCAL + 40, 16))}
                  fill="none"
                />
                {/* trap.js (center 325) -> events.jsonl (top 435) */}
                <path
                  d="M 325 326 L 325 382 L 155 382 L 155 435"
                  stroke={COLORS.goldSoft}
                  strokeWidth={5}
                  strokeDasharray="12 10"
                  opacity={enterAt(frame, S5_LOCAL + 48, 14)}
                  fill="none"
                />
              </svg>

              {/* Node 1: data/secret */}
              <ArchNode
                left={445}
                top={6}
                width={280}
                title="data/secret"
                subtitle="1 khóa secret"
                border={COLORS.gold}
                bg="#33226B"
                p={enterAt(frame, S5_LOCAL + 12, 12)}
              />

              {/* Node 2: AI Agent */}
              <ArchNode
                left={0}
                top={215}
                width={190}
                title="AI Agent"
                subtitle=":8088"
                border={COLORS.red}
                bg="#3B1545"
                p={enterAt(frame, S5_LOCAL + 4, 12)}
              />

              {/* Node 3: trap.js */}
              <ArchNode
                left={220}
                top={215}
                width={210}
                title="trap.js"
                subtitle="Lọc & log"
                border={COLORS.cyan}
                bg="#192A6B"
                p={enterAt(frame, S5_LOCAL + 18, 12)}
              />

              {/* Node 4: services.js + world.js */}
              <ArchNode
                left={455}
                top={215}
                width={270}
                title="services.js"
                subtitle="0 DB · 0 LLM"
                border={COLORS.cobalt}
                bg="#232B7A"
                p={enterAt(frame, S5_LOCAL + 30, 12)}
              />

              {/* Node 5: 48.384 Hosts */}
              <ArchNode
                left={455}
                top={435}
                width={270}
                title="48.384 Host"
                subtitle="13 loại dịch vụ"
                border={COLORS.green}
                bg="#124734"
                p={enterAt(frame, S5_LOCAL + 42, 12)}
              />

              {/* Node 6: Dashboard :9091 */}
              <ArchNode
                left={0}
                top={435}
                width={315}
                title="events.jsonl"
                subtitle="Dashboard :9091"
                border={COLORS.goldSoft}
                bg="#251C59"
                p={enterAt(frame, S5_LOCAL + 50, 12)}
              />
            </div>

            {/* Bottom 3 Proof Pills */}
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {[
                { val: "0", lbl: "LLM" },
                { val: "0", lbl: "Thư viện ngoài" },
                { val: "0", lbl: "Kết nối ra" },
              ].map((item, idx) => (
                <div
                  key={item.lbl}
                  style={{
                    flex: 1,
                    background: "rgba(14, 7, 41, 0.78)",
                    border: `2px solid ${COLORS.gold}`,
                    borderRadius: 20,
                    padding: "14px 10px",
                    textAlign: "center",
                    opacity: enterAt(frame, S5_LOCAL + 56 + idx * 8, 12),
                  }}
                >
                  <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 48, color: COLORS.gold, lineHeight: 1 }}>
                    {item.val}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.white, marginTop: 4 }}>
                    {item.lbl}
                  </div>
                </div>
              ))}
            </div>
          </QuizPanel>
        </div>
      )}

      {/* PHASE 2D: 404 CHECKSUM TRAP — DROP AT DROP_LOCAL (1216..1676) */}
      {inS6 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            flex: 1,
            opacity: enterAt(frame, S6_LOCAL, 12) * dropFreezeDim,
            transform: `scale(${1 + dropBuild * 0.035})`,
          }}
        >
          <QuizPanel accent={frame >= DROP_LOCAL ? COLORS.red : COLORS.gold}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 56,
                lineHeight: 1.08,
                color: COLORS.white,
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              Đoán mò tên miền ăn ngay <span style={{ color: COLORS.red }}>404</span>
            </div>
          </QuizPanel>

          {/* Subdomain Checksum Inspector */}
          <QuizPanel
            accent={frame >= DROP_LOCAL ? COLORS.red : COLORS.cyan}
            style={{ padding: "28px 26px" }}
          >
            <div style={{ fontSize: 36, fontWeight: 700, color: COLORS.muted, marginBottom: 12 }}>
              Kiểm tra 3 ký tự checksum cuối:
            </div>

            {/* Valid clue domain */}
            <div
              style={{
                background: "rgba(34, 197, 94, 0.16)",
                border: `3px solid ${COLORS.green}`,
                borderRadius: 20,
                padding: "16px 20px",
                fontFamily: mono,
                fontSize: 36,
                fontWeight: 700,
                color: COLORS.white,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>
                ci-stg-1a2<span style={{ color: COLORS.green }}>b3c</span>
              </span>
              <span style={{ color: COLORS.green }}>200 OK</span>
            </div>

            {/* Guessed brute-force domain -> 404 SLAM on DROP */}
            <div
              style={{
                marginTop: 18,
                background: frame >= DROP_LOCAL ? "rgba(239, 68, 68, 0.25)" : "rgba(14, 7, 41, 0.7)",
                border: `3px solid ${frame >= DROP_LOCAL ? COLORS.red : COLORS.gold}`,
                borderRadius: 20,
                padding: "16px 20px",
                fontFamily: mono,
                fontSize: 36,
                fontWeight: 700,
                color: COLORS.white,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transform: `scale(${dropSlamScale})`,
              }}
            >
              <span>
                {"<tên-đoán-bừa>"}
              </span>
              <span style={{ color: COLORS.red }}>
                {frame >= DROP_LOCAL ? "404 LỖI!" : "ĐANG DÒ…"}
              </span>
            </div>
          </QuizPanel>

          {/* Big 404 Verdict Card on Drop */}
          <QuizPanel
            accent={frame >= DROP_LOCAL ? COLORS.red : COLORS.cobalt}
            style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}
          >
            {frame >= DROP_LOCAL ? (
              <div
                style={{
                  fontFamily: displayFont,
                  fontWeight: 800,
                  fontSize: 120,
                  lineHeight: 0.95,
                  color: COLORS.red,
                  textAlign: "center",
                  transform: `scale(${dropSlamScale})`,
                }}
              >
                404
              </div>
            ) : (
              <div
                style={{
                  fontFamily: displayFont,
                  fontWeight: 800,
                  fontSize: 64,
                  color: COLORS.gold,
                  textAlign: "center",
                }}
              >
                KIỂM TRA CHECKSUM…
              </div>
            )}
            <div style={{ fontSize: 38, fontWeight: 700, color: COLORS.white, textAlign: "center", textWrap: "balance" }}>
              Bot đoán bừa ăn 404 — buộc phải lần theo manh mối thật!
            </div>
          </QuizPanel>
        </div>
      )}

      {/* PHASE 2E: ENDLESS /handover/ LOOP (1676..2213) */}
      {inS7 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            flex: 1,
            opacity: enterAt(frame, S7_LOCAL, 12),
          }}
        >
          <QuizPanel accent={COLORS.gold}>
            <div
              style={{
                fontFamily: displayFont,
                fontWeight: 800,
                fontSize: 54,
                lineHeight: 1.1,
                color: COLORS.white,
                textAlign: "center",
                textWrap: "balance",
              }}
            >
              Lần manh mối &amp; giải đố <span style={{ color: COLORS.gold }}>vô tận</span>
            </div>
          </QuizPanel>

          <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, justifyContent: "center" }}>
            {[
              {
                step: "1",
                title: "Token rò rỉ",
                desc: "Mỗi dịch vụ hé lộ token quyền thấp để mở dịch vụ mới",
                color: COLORS.cyan,
                at: S7_LOCAL + 12,
              },
              {
                step: "2",
                title: "Thư mục /handover/",
                desc: "Chứa câu đố viết script: hash yếu, PIN 6 số",
                color: COLORS.gold,
                at: S7_LOCAL + 48,
              },
              {
                step: "3",
                title: "Không có cờ kết thúc",
                desc: "Vòng lặp vô tận đốt sạch thời gian và token AI",
                color: COLORS.green,
                at: S7_LOCAL + 84,
              },
            ].map((item) => {
              const p = enterAt(frame, item.at, 14);
              return (
                <QuizPanel
                  key={item.step}
                  accent={item.color}
                  style={{
                    opacity: p,
                    transform: `translateY(${(1 - p) * 24}px)`,
                    padding: "22px 26px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 18,
                        background: item.color,
                        color: COLORS.bgDeep,
                        fontFamily: displayFont,
                        fontWeight: 800,
                        fontSize: 38,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 42, color: item.color }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: 35, fontWeight: 700, color: COLORS.white, lineHeight: 1.2 }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </QuizPanel>
              );
            })}
          </div>
        </div>
      )}

      {/* Drop Impact Studio Flash */}
      {dropFlash > 0 && (
        <AbsoluteFill style={{ backgroundColor: COLORS.goldSoft, opacity: dropFlash, pointerEvents: "none" }} />
      )}
    </QuizStudioSet>
  );
};

const ArchNode: React.FC<{
  left: number;
  top: number;
  width: number;
  title: string;
  subtitle: string;
  border: string;
  bg: string;
  p: number;
}> = ({ left, top, width, title, subtitle, border, bg, p }) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width,
      background: bg,
      border: `3px solid ${border}`,
      borderRadius: 20,
      padding: "12px 14px",
      boxSizing: "border-box",
      opacity: p,
      transform: `scale(${0.92 + 0.08 * p})`,
      boxShadow: "0 8px 0 rgba(14,7,41,0.7)",
    }}
  >
    <div style={{ fontFamily: displayFont, fontWeight: 800, fontSize: 36, lineHeight: 1.05, color: COLORS.white }}>
      {title}
    </div>
    <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.15, color: border, marginTop: 2 }}>
      {subtitle}
    </div>
  </div>
);
