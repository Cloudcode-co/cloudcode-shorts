import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import {
  CONTENT_W,
  easeOut,
  mono,
  Sfx,
  Terminal,
  TYPE_DELAY,
  typingFrames,
} from "../../../kit";
import { ChapterCard, KineticLine, LiveCounter, Subtitle } from "../Hud";
import { SimWorld, type WorldMedia } from "../SimWorld";
import { displayFont, MOOD_PALETTE, SCENE_START } from "../theme";

const S6_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/linux-terminal-server-screen-pixabay-171.mp4",
  objectPosition: "50% 50%",
  credit: "Republica · Pixabay",
};

const S7_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/cybersecurity-lock-network-pixabay-289060.mp4",
  loopFrames: 560,
  objectPosition: "50% 50%",
  credit: "seyhmuskino · Pixabay",
};

const S8_RACK_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/server-rack-lights-blinking-pixabay-377880.mp4",
  objectPosition: "50% 50%",
  credit: "mignic · Pixabay",
};

const S8_LAN_MEDIA: WorldMedia = {
  kind: "image",
  file: "images/data-center-corridor-servers-pixabay-197303.jpg",
  objectPosition: "50% 42%",
  credit: "LoboStudioHamburg · Pixabay",
};

// Vivid dark system/code footage tinted crimson for emergency 429 & privacy alert.
const S9_MEDIA: WorldMedia = {
  kind: "video",
  file: "footage/cybersecurity-lock-network-pixabay-289060.mp4",
  trimBefore: 180,
  loopFrames: 420,
  objectPosition: "50% 50%",
  credit: "seyhmuskino · Pixabay",
};

const STANDALONE_CMD = ["npm run start:standalone"];

// Scene 6: Chapter 3 title card → Node 22.19+/24 requirement → Kit <Terminal> typing standalone command.
export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.amber;

  const CH_END = 67; // Downbeat 2740
  const TERM_AT = 219; // Downbeat 2892

  const termEnter =
    f < TERM_AT
      ? 0
      : interpolate(f - TERM_AT, [0, 16], [0, 1], {
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S6_MEDIA}
        mood="amber"
        globalStart={SCENE_START.s6}
        shake={f < TERM_AT ? 2.4 : 1.4}
        zoomDrift={0.09}
        hideCredit={f < CH_END}
      >
        {f >= CH_END && f < TERM_AT && (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <KineticLine
              text="VPS Linux chưa có Docker"
              mood="amber"
              delay={CH_END}
              size={64}
            />

            <LiveCounter
              label="YÊU CẦU NODE.JS"
              value="22.19+"
              unit="/ 24"
              secondary="Chạy thẳng bản standalone từ mã nguồn"
              mood="amber"
              delay={CH_END + 10}
              valueSize={148}
              accentValue
            />

            <div
              style={{
                width: "100%",
                height: 3,
                backgroundColor: "rgba(251,191,36,0.35)",
              }}
            />
          </div>
        )}

        {f >= TERM_AT && (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <div>
              <KineticLine
                text="CHẠY TẠI THƯ MỤC MÃ NGUỒN"
                mood="amber"
                delay={TERM_AT}
                size={36}
                accent
                style={{ letterSpacing: "0.12em", marginBottom: 14 }}
              />
              <KineticLine
                text="Khởi chạy standalone"
                mood="amber"
                delay={TERM_AT + 6}
                size={64}
              />
            </div>

            <div
              style={{
                opacity: termEnter,
                transform: `translateY(${(1 - termEnter) * 20}px) scale(${0.96 + termEnter * 0.04})`,
              }}
            >
              <Sequence from={TERM_AT} layout="none">
                <Terminal
                  cmds={STANDALONE_CMD}
                  width={CONTENT_W}
                  fontSize={44}
                  minHeight={210}
                  bg="rgba(14, 12, 10, 0.90)"
                  fg="#FFFBEB"
                  accent={pal.accent}
                />
                <Sfx
                  id="typing"
                  at={TYPE_DELAY}
                  frames={typingFrames(STANDALONE_CMD)}
                  volume={0.32}
                />
              </Sequence>
            </div>

            <div
              style={{
                fontFamily: displayFont,
                fontSize: 38,
                fontWeight: 500,
                color: pal.muted,
                textShadow: "0 3px 18px rgba(0,0,0,0.9)",
              }}
            >
              Node.js ^22.19.0 hoặc &gt;=24.0.0
            </div>
          </div>
        )}
      </SimWorld>

      {f >= CH_END && f < TERM_AT && (
        <Subtitle
          text="Chỉ cần Node 22.19 trở lên hoặc Node 24."
          mood="amber"
          from={CH_END}
        />
      )}
      {f >= TERM_AT && (
        <Subtitle
          text="Chạy lệnh standalone tại thư mục mã nguồn."
          mood="amber"
          from={TERM_AT}
        />
      )}

      {f < CH_END && (
        <ChapterCard
          chapterNum="CHƯƠNG 03"
          title="Cài đặt VPS Linux"
          subtitle="Chạy standalone, khóa cổng nội bộ và mở LAN relay."
          mood="amber"
          duration={CH_END}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 7: Port 18900 (14-page Web UI, ~/.our-free-model) → Loopback lock 127.0.0.1:18899.
export const Scene7: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.amber;
  const SHOT2 = 303; // Downbeat 3498

  // Smooth port sweep into 18900
  const portWeb = Math.round(
    interpolate(f, [8, 72], [18800, 18900], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOut,
    }),
  );

  // Shackle lock progress in Shot 2
  const lockClose =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [14, 46], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        });

  const cutFlash =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [0, 12], [0.22, 0], {
          extrapolateRight: "clamp",
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S7_MEDIA}
        mood="amber"
        globalStart={SCENE_START.s7}
        shake={2.4}
        zoomDrift={0.1}
        flashOpacity={cutFlash}
        flashColor="#FBBF24"
      >
        {f < SHOT2 ? (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="WEB QUẢN TRỊ · 14 TRANG"
              value={`:${portWeb}`}
              mood="amber"
              delay={4}
              valueSize={174}
              accentValue
            />

            {/* 14 minimal indicator bars representing the 14 built-in admin pages */}
            <div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: 22,
                  marginBottom: 44,
                }}
              >
                {Array.from({ length: 14 }).map((_, i) => {
                  const p = interpolate(f, [32 + i * 7, 46 + i * 7], [0.2, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <div
                      key={i}
                      style={{
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: pal.accent,
                        opacity: p,
                      }}
                    />
                  );
                })}
              </div>

              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 36,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: pal.muted,
                  marginBottom: 10,
                }}
              >
                DỮ LIỆU LƯU TẠI
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 44,
                  fontWeight: 700,
                  color: pal.text,
                  textShadow: "0 4px 20px rgba(0,0,0,0.9)",
                }}
              >
                ~/.our-free-model
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <KineticLine
              text="CỔNG API KHÓA NỘI BỘ"
              mood="amber"
              delay={SHOT2}
              size={38}
              accent
              style={{ letterSpacing: "0.14em" }}
            />

            {/* Crisp vector padlock snapping shut */}
            <svg width={180} height={190} viewBox="0 0 180 190">
              <path
                d={`M 50 ${88 - (1 - lockClose) * 26} V 54 A 40 40 0 0 1 130 54 V 88`}
                fill="none"
                stroke={pal.accent}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <rect
                x={30}
                y={88}
                width={120}
                height={86}
                rx={18}
                fill="none"
                stroke={pal.text}
                strokeWidth={10}
              />
              <circle cx={90} cy={126} r={11} fill={pal.accent} />
              <line
                x1={90}
                y1={134}
                x2={90}
                y2={154}
                stroke={pal.accent}
                strokeWidth={8}
                strokeLinecap="round"
              />
            </svg>

            <div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 46,
                  fontWeight: 700,
                  color: pal.muted,
                  marginBottom: 8,
                }}
              >
                127.0.0.1
              </div>
              <LiveCounter
                label="LOOPBACK PORT"
                value=":18899"
                mood="amber"
                delay={SHOT2 + 6}
                align="center"
                valueSize={152}
                accentValue
              />
            </div>
          </div>
        )}
      </SimWorld>

      {f < SHOT2 ? (
        <Subtitle
          text="Giao diện 14 trang mở ở cổng 18900."
          mood="amber"
          from={8}
        />
      ) : (
        <Subtitle
          text="Cổng API khóa cứng nội bộ tại 18899."
          mood="amber"
          from={SHOT2}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 8: External IP rejected → Cut to real LAN patch panel photo, LAN relay opens 5 API routes with private key.
export const Scene8: React.FC = () => {
  const f = useCurrentFrame();
  const SHOT2 = 203; // Exact downbeat 3954

  const isLan = f >= SHOT2;
  const mood = isLan ? "amber" : "crimson";
  const pal = MOOD_PALETTE[mood];

  const routeCount = Math.min(
    5,
    Math.max(
      1,
      Math.round(
        interpolate(f, [SHOT2 + 16, SHOT2 + 140], [1, 5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: easeOut,
        }),
      ),
    ),
  );

  const cutFlash =
    f < SHOT2
      ? 0
      : interpolate(f - SHOT2, [0, 12], [0.24, 0], {
          extrapolateRight: "clamp",
        });

  return (
    <AbsoluteFill>
      <SimWorld
        media={isLan ? S8_LAN_MEDIA : S8_RACK_MEDIA}
        mood={mood}
        globalStart={SCENE_START.s8}
        shake={isLan ? 2.2 : 4.2}
        zoomDrift={isLan ? 0.14 : 0.08}
        flashOpacity={cutFlash}
        flashColor="#FBBF24"
      >
        {!isLan ? (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <div>
              <KineticLine
                text="GỌI TỪ NGOÀI VÀO VPS"
                mood="crimson"
                delay={6}
                size={38}
                accent
                style={{ letterSpacing: "0.14em", marginBottom: 16 }}
              />
              <KineticLine
                text="Từ chối mọi IP định tuyến trực tiếp"
                mood="crimson"
                delay={14}
                size={68}
              />
            </div>

            {/* Perimeter block line SVG — cleanly sized inside CONTENT_W with zero clipping */}
            <svg
              width={CONTENT_W}
              height={190}
              viewBox={`0 0 ${CONTENT_W} 190`}
            >
              {[38, 95, 152].map((y, idx) => {
                const probeX = interpolate(
                  (f + idx * 24) % 90,
                  [0, 60, 90],
                  [0, CONTENT_W * 0.41, CONTENT_W * 0.41],
                );
                return (
                  <g key={y}>
                    <line
                      x1={0}
                      y1={y}
                      x2={probeX}
                      y2={y}
                      stroke="#F87171"
                      strokeWidth={4}
                      strokeDasharray="12 10"
                    />
                    <circle cx={probeX} cy={y} r={8} fill="#FCA5A5" />
                  </g>
                );
              })}
              {/* Hard firewall vertical line */}
              <line
                x1={CONTENT_W * 0.46}
                y1={14}
                x2={CONTENT_W * 0.46}
                y2={176}
                stroke="#F87171"
                strokeWidth={8}
              />
              <text
                x={CONTENT_W * 0.52}
                y={82}
                fill="#FEF2F2"
                fontSize={44}
                fontFamily={displayFont}
                fontWeight={700}
              >
                CHẶN
              </text>
              <text
                x={CONTENT_W * 0.52}
                y={136}
                fill="#FCA5A5"
                fontSize={44}
                fontFamily={displayFont}
                fontWeight={700}
              >
                MẶC ĐỊNH
              </text>
            </svg>
          </div>
        ) : (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <LiveCounter
              label="LAN RELAY · KHÓA RIÊNG"
              value={`0${routeCount}`}
              unit="ROUTE API"
              secondary="Phải tự bật mới mở gọi từ xa"
              mood="amber"
              delay={SHOT2}
              valueSize={164}
              accentValue
            />

            {/* 5 clean LAN route beams */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {Array.from({ length: 5 }).map((_, i) => {
                const active = i + 1 <= routeCount;
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      opacity: active ? 1 : 0.25,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: 36,
                        fontWeight: 700,
                        color: pal.accent,
                        minWidth: 165,
                      }}
                    >
                      {`ROUTE 0${i + 1}`}
                    </span>
                    <div
                      style={{
                        flex: 1,
                        height: 4,
                        backgroundColor: active
                          ? pal.accent
                          : "rgba(255,255,255,0.2)",
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </SimWorld>

      {!isLan ? (
        <Subtitle
          text="Mọi IP ngoài mặc định đều bị chặn."
          mood="crimson"
          from={8}
        />
      ) : (
        <Subtitle
          text="Bật LAN relay khóa riêng để mở 5 route."
          mood="amber"
          from={SHOT2}
        />
      )}
    </AbsoluteFill>
  );
};

// Scene 9: Red emergency alert — HTTP 429 rate limits + Kilo & EAC prompt privacy warning.
export const Scene9: React.FC = () => {
  const f = useCurrentFrame();
  const pal = MOOD_PALETTE.crimson;
  const SHOT2 = 188; // Exact downbeat 4408

  // Rapid surge into 429
  const statusNum = Math.round(
    interpolate(f, [10, 48], [200, 429], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOut,
    }),
  );

  // Subtle crimson pulse on alert beats
  const alertPulse = 0.08 + Math.max(0, Math.sin(f * 0.25)) * 0.14;
  const scanY = interpolate((f - SHOT2) % 120, [0, 120], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <SimWorld
        media={S9_MEDIA}
        mood="crimson"
        globalStart={SCENE_START.s9}
        shake={6.2}
        zoomDrift={0.14}
        contrastBoost={0.2}
        flashOpacity={
          f >= 36 && f < 52 ? interpolate(f - 36, [0, 16], [0.35, 0]) : 0
        }
        flashColor="#EF4444"
      >
        {f < SHOT2 ? (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
            }}
          >
            <KineticLine
              text="CẢNH BÁO KÊNH MIỄN PHÍ"
              mood="crimson"
              delay={4}
              size={38}
              accent
              style={{ letterSpacing: "0.14em" }}
            />

            <LiveCounter
              label="MÃ LỖI GIỚI HẠN TỐC ĐỘ"
              value={String(statusNum)}
              unit="HTTP"
              secondary="Kênh miễn phí vẫn dính giới hạn"
              mood="crimson"
              delay={8}
              valueSize={216}
              accentValue
            />

            {/* Pulsing red alert baseline, safely above Subtitle */}
            <div
              style={{
                width: "100%",
                height: 6,
                backgroundColor: pal.accent,
                opacity: 0.45 + alertPulse * 2,
              }}
            />
          </div>
        ) : (
          <div
            style={{
              height: "100%",
              paddingTop: 64,
              paddingBottom: 150,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
              position: "relative",
            }}
          >
            <div>
              <KineticLine
                text="QUYỀN RIÊNG TƯ"
                mood="crimson"
                delay={SHOT2}
                size={38}
                accent
                style={{ letterSpacing: "0.16em", marginBottom: 18 }}
              />
              <KineticLine
                text="Kilo và EAC có thể ghi lại prompt"
                mood="crimson"
                delay={SHOT2 + 8}
                size={72}
              />
            </div>

            {/* Red horizontal scan line sweeping across */}
            <div
              style={{
                width: "100%",
                height: 3,
                backgroundColor: "rgba(248,113,113,0.75)",
                boxShadow: "0 0 24px rgba(248,113,113,0.9)",
                transform: `translateY(${(scanY - 50) * 1.1}px)`,
              }}
            />

            <div>
              <KineticLine
                text="Đừng gửi code mật"
                mood="crimson"
                delay={SHOT2 + 24}
                size={74}
                accent
              />
              <div
                style={{
                  marginTop: 14,
                  fontFamily: displayFont,
                  fontSize: 38,
                  fontWeight: 500,
                  color: pal.muted,
                }}
              >
                Tránh gửi mật khẩu, khóa và mã nguồn nhạy cảm
              </div>
            </div>
          </div>
        )}
      </SimWorld>

      {f < SHOT2 ? (
        <Subtitle
          text="Kênh miễn phí vẫn dính giới hạn tốc độ 429."
          mood="crimson"
          from={8}
        />
      ) : (
        <Subtitle
          text="Kilo và EAC có thể ghi prompt, tránh gửi code mật."
          mood="crimson"
          from={SHOT2}
        />
      )}
    </AbsoluteFill>
  );
};
