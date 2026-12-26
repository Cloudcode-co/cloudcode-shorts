import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Sfx, TYPE_DELAY, Terminal, hit, mono, sans, snap, typingFrames } from "../../kit";
import {
  Atmosphere,
  FootageCredit,
  ItalicSubtitle,
  SimStage,
  TelemetryCounter,
  WorldFootage,
} from "./SimFrame";
import {
  EASE_IN_OUT,
  EASE_OUT,
  MAP,
  PALETTE,
  SCENES,
  SHOTS,
  STAGE_W,
  fadeIn,
  geoFont,
  numFont,
} from "./styles";

const CMD_INSTALL = [
  "curl -fsSL https://raw.githubusercontent.com/V3sr/chonk.cpp/main/scripts/install.sh | sh",
];
const CMD_RUN = ["chonk run nemochonk"];

// Long Shot 5 (s8 + s9 + s10, frames 3591 -> 5203, 26.87s):
// Starts on timeline.json "Drop" section (s8)!
// s8: One-line Linux prebuilt binary install (Terminal + typing SFX + CUDA/Vulkan auto-detect + SHA-256).
// s9: `chonk run nemochonk` (Terminal + typing SFX + --preset auto + GET /health :8080 HTTP 200 + 220B/754B packs).
// s10 (Outro): Cross-dissolves smoothly back to the glowing RTX 3090 under warm amber haze -> save & follow.
export const Shot5Launch: React.FC = () => {
  const f = useCurrentFrame();
  const globalF = SHOTS.launch.start + f;
  const shotLen = SHOTS.launch.len; // 1612 (last shot, no trailing transition)

  const s9Local = SCENES.s9.start - SHOTS.launch.start; // 516
  const s10Local = SCENES.s10.start - SHOTS.launch.start; // 985

  // Smooth optical cross-dissolve back to RTX 3090 hardware on s10 Outro
  const outroMix = interpolate(f, [s10Local - 10, s10Local + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_IN_OUT,
  });

  // Live SHA-256 verification counter in s8 (0% -> 100%)
  const shaStart = TYPE_DELAY + typingFrames(CMD_INSTALL) + 12;
  const shaPct = interpolate(f, [shaStart, shaStart + 135], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Live server health status in s9 (port 8080 -> HTTP 200)
  const runDone = s9Local + TYPE_DELAY + typingFrames(CMD_RUN) + 18;
  const healthAt = snap(MAP.downbeats, SHOTS.launch.start + runDone + 75) - SHOTS.launch.start;
  const isHealthy = f >= healthAt;

  // Beat-synced subtle motion
  const beatKick = hit(MAP.downbeats, globalF, 12);
  const shakeIntensity =
    f < s10Local
      ? 0.24 + beatKick * 0.14
      : interpolate(f, [s10Local, shotLen - 90], [0.18, 0.08], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const s8Step1 = fadeIn(f, shaStart - 8, 14);
  const s8Step2 = fadeIn(f, shaStart + 65, 14);
  const s8Step3 = fadeIn(f, shaStart + 140, 14);

  const s9Step1 = fadeIn(f, runDone, 14);
  const s9Step2 = fadeIn(f, healthAt, 14);
  const s9Step3 = fadeIn(f, healthAt + 75, 14);

  const outroReveal = fadeIn(f, s10Local - 2, 16);
  const outroLine2 = fadeIn(f, s10Local + 48, 18);

  const counterLabel =
    f < s9Local
      ? "INSTALL · SHA-256 CHECK"
      : f < s10Local
        ? "CHONK SERVER · PORT"
        : "NEMOCHONK · ONLINE";
  const counterVal =
    f < s9Local ? `${Math.round(shaPct)}%` : f < s10Local ? ":8080" : "95.2";
  const counterUnit =
    f < s9Local ? (shaPct >= 99.5 ? "OK" : "VERIFY") : f < s10Local ? (isHealthy ? "HTTP 200" : "BOOT") : "B";
  const counterAccent =
    f < s9Local
      ? PALETTE.coldBlue
      : f < s10Local
        ? PALETTE.streamTeal
        : PALETTE.warmAmber;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.void }}>
      {/* World Plate A: Hands typing on Linux keyboard (s8 + s9) */}
      <WorldFootage
        file="footage/software-engineer-typing-on-keyboard-pixabay-232538.mp4"
        globalFrame={globalF}
        localFrame={f}
        shotLen={s10Local + 30}
        shakeIntensity={shakeIntensity}
        playbackRate={0.67}
        loopFrames={1015}
        opacity={1 - outroMix}
        zoomFrom={1.06}
        zoomTo={1.18}
        filter="brightness(0.58) contrast(1.18) saturate(0.92)"
      />

      {/* World Plate B: Full-circle warm-graded RTX 3090 GPU hardware (s10 Outro) */}
      {outroMix > 0.01 && (
        <WorldFootage
          file="footage/graphics-card-gpu-computer-hardware-pixabay-15793.mp4"
          globalFrame={globalF}
          localFrame={Math.max(0, f - s10Local)}
          shotLen={shotLen - s10Local}
          shakeIntensity={shakeIntensity}
          playbackRate={0.8}
          loopFrames={660}
          opacity={outroMix}
          zoomFrom={1.12}
          zoomTo={1.05}
          filter="brightness(0.65) contrast(1.14) saturate(1.08)"
        />
      )}

      {/* Atmospheric color arc: crisp teal during launch -> warm golden-amber haze on Outro */}
      <Atmosphere
        tint={f < s10Local ? PALETTE.deepTeal : PALETTE.deepAmber}
        tintOpacity={f < s10Local ? 0.42 : 0.48}
      />

      <FootageCredit author={outroMix < 0.5 ? "Darioguzben" : "macdanet"} />

      {/* Live Telemetry Counter */}
      <TelemetryCounter
        label={counterLabel}
        value={counterVal}
        unit={counterUnit}
        accent={counterAccent}
        secondaryLabel={f < s9Local ? "BACKEND" : f < s10Local ? "PRESET" : "GPU"}
        secondaryValue={f < s9Local ? "AUTO" : f < s10Local ? "AUTO" : "3090"}
        secondaryUnit={f < s10Local ? undefined : "24 GB"}
        secondaryAccent={f < s10Local ? PALETTE.streamTeal : PALETTE.warmAmber}
      />

      {/* Center Stage: Live Terminal Commands (s8, s9) -> Serene Warm Outro (s10) */}
      <SimStage style={{ justifyContent: "space-between", paddingTop: 18, paddingBottom: 18 }}>
        {/* s8: Step 1 Install */}
        {f < s9Local && (
          <div style={{ display: "flex", flexDirection: "column", gap: 30, width: STAGE_W }}>
            <div
              style={{
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 52,
                lineHeight: 1.12,
                color: PALETTE.ink,
                textWrap: "balance",
                textShadow: "0 4px 22px rgba(0,0,0,0.92)",
              }}
            >
              Bước 1: Cài binary dựng sẵn
            </div>

            {/* Required Kit Terminal for s8 install command + typing SFX */}
            <Sequence from={0} durationInFrames={s9Local} layout="none">
              <div
                style={{
                  border: `2px solid rgba(125, 211, 252, 0.35)`,
                  borderRadius: 28,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.65)",
                }}
              >
                <Terminal
                  cmds={CMD_INSTALL}
                  width={STAGE_W - 4}
                  fontSize={34}
                  minHeight={215}
                  bg="rgba(6, 11, 18, 0.88)"
                  fg={PALETTE.ink}
                  accent={PALETTE.streamTeal}
                />
              </div>
              <Sfx
                id="typing"
                at={TYPE_DELAY}
                frames={typingFrames(CMD_INSTALL)}
                volume={0.28}
              />
            </Sequence>

            {/* Open-air install telemetry readouts */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                { p: s8Step1, text: "Auto-detect CUDA / Vulkan", color: PALETTE.coldBlue },
                { p: s8Step2, text: "Kiểm tra SHA256SUMS.txt", color: PALETTE.streamTeal },
                { p: s8Step3, text: "Cài vào ~/.local/share/chonk", color: PALETTE.inkSoft },
              ].map((line) => (
                <div
                  key={line.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    opacity: line.p,
                    transform: `translateY(${((1 - line.p) * 12).toFixed(1)}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      background: line.color,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 34,
                      fontWeight: 500,
                      color: line.color,
                      textShadow: "0 2px 12px rgba(0,0,0,0.95)",
                    }}
                  >
                    {line.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* s9: Step 2 Run & Live Port 8080 */}
        {f >= s9Local && f < s10Local && (
          <div style={{ display: "flex", flexDirection: "column", gap: 30, width: STAGE_W }}>
            <div
              style={{
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 56,
                lineHeight: 1.12,
                color: PALETTE.ink,
                textWrap: "balance",
                textShadow: "0 4px 22px rgba(0,0,0,0.92)",
              }}
            >
              Bước 2: Tải và chạy model
            </div>

            {/* Required Kit Terminal for s9 run command + typing SFX */}
            <Sequence from={s9Local} durationInFrames={s10Local - s9Local} layout="none">
              <div
                style={{
                  border: `2px solid rgba(62, 232, 181, 0.42)`,
                  borderRadius: 28,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.65)",
                }}
              >
                <Terminal
                  cmds={CMD_RUN}
                  width={STAGE_W - 4}
                  fontSize={46}
                  minHeight={150}
                  bg="rgba(6, 12, 16, 0.88)"
                  fg={PALETTE.ink}
                  accent={PALETTE.streamTeal}
                />
              </div>
              <Sfx
                id="typing"
                at={TYPE_DELAY}
                frames={typingFrames(CMD_RUN)}
                volume={0.28}
              />
            </Sequence>

            {/* Open-air Server Health & Model Library Telemetry */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div
                style={{
                  borderLeft: `4px solid ${PALETTE.coldBlue}`,
                  paddingLeft: 22,
                  opacity: s9Step1,
                  transform: `translateY(${((1 - s9Step1) * 12).toFixed(1)}px)`,
                }}
              >
                <div style={{ fontFamily: mono, fontSize: 36, color: PALETTE.coldBlue }}>
                  --preset auto
                </div>
                <div style={{ fontFamily: sans, fontSize: 36, color: PALETTE.ink }}>
                  Tự chia VRAM và context cho GPU
                </div>
              </div>

              <div
                style={{
                  borderLeft: `4px solid ${PALETTE.streamTeal}`,
                  paddingLeft: 22,
                  opacity: s9Step2,
                  transform: `translateY(${((1 - s9Step2) * 12).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: mono,
                    fontSize: 36,
                    fontWeight: 700,
                    color: PALETTE.streamTeal,
                    textShadow: "0 0 22px rgba(62,232,181,0.5)",
                  }}
                >
                  HTTP 200 · GET /health :8080
                </div>
              </div>

              <div
                style={{
                  borderTop: `2px solid ${PALETTE.hairline}`,
                  paddingTop: 18,
                  display: "flex",
                  justifyContent: "space-between",
                  opacity: s9Step3,
                  transform: `translateY(${((1 - s9Step3) * 12).toFixed(1)}px)`,
                }}
              >
                <span style={{ fontFamily: geoFont, fontSize: 34, color: PALETTE.warmAmber }}>
                  Hy4.1-flash 220B
                </span>
                <span style={{ fontFamily: geoFont, fontSize: 34, color: PALETTE.warmAmber }}>
                  GLM-5.4 754B
                </span>
              </div>
            </div>
          </div>
        )}

        {/* s10: Warm Golden-Haze Outro Resolution */}
        {f >= s10Local && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 36,
              width: STAGE_W,
              height: "100%",
            }}
          >
            <div
              style={{
                opacity: outroReveal,
                transform: `translateY(${((1 - outroReveal) * 14).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 700,
                  fontSize: 66,
                  lineHeight: 1.14,
                  color: PALETTE.ink,
                  textWrap: "balance",
                  textShadow: "0 6px 28px rgba(0,0,0,0.92)",
                }}
              >
                Lưu video và follow kênh
              </div>
              <div
                style={{
                  marginTop: 22,
                  width: 140,
                  height: 4,
                  background: PALETTE.warmAmber,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 24,
                opacity: outroLine2,
                transform: `translateY(${((1 - outroLine2) * 14).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 40,
                  color: PALETTE.ink,
                  lineHeight: 1.3,
                  textWrap: "balance",
                  textShadow: "0 3px 16px rgba(0,0,0,0.92)",
                }}
              >
                Lưu lại để test trên server Linux
              </div>
              <div
                style={{
                  fontFamily: geoFont,
                  fontWeight: 500,
                  fontSize: 38,
                  color: PALETTE.warmAmber,
                  lineHeight: 1.3,
                  textShadow: "0 3px 16px rgba(0,0,0,0.92)",
                }}
              >
                Follow để xem thêm về AI self-host
              </div>
              <div
                style={{
                  marginTop: 12,
                  borderTop: `2px solid ${PALETTE.hairline}`,
                  paddingTop: 20,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: numFont,
                  fontSize: 42,
                  fontWeight: 600,
                  color: PALETTE.inkSoft,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <span>V3sr/chonk.cpp</span>
                <span style={{ color: PALETTE.streamTeal }}>MIT · Linux x86-64</span>
              </div>
            </div>
          </div>
        )}
      </SimStage>

      {/* Centred low serif italic subtitles */}
      <ItalicSubtitle
        text="Một dòng lệnh: tự nhận CUDA hoặc Vulkan, kiểm tra SHA-256."
        localFrame={f}
        appearAt={14}
        disappearAt={s9Local - 10}
      />
      <ItalicSubtitle
        text="Gõ chonk run nemochonk — tải GGUF, bật server cổng 8080."
        localFrame={f}
        appearAt={s9Local + 12}
        disappearAt={s10Local - 6}
      />
      <ItalicSubtitle
        text="95B chạy gọn trên một RTX 3090 — thử ngay trên Linux."
        localFrame={f}
        appearAt={s10Local}
      />
    </AbsoluteFill>
  );
};
