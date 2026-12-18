import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { siCaddy, siGo, siNginx, siUbuntu } from "simple-icons";
import {
  CONTENT_W,
  easeOut,
  mono,
  sans,
  Sfx,
  snap,
  Terminal,
  TYPE_DELAY,
  typingFrames,
  videoAsset,
} from "../../../kit";
import {
  ChapterCard,
  docEnter,
  DocFootage,
  HairlineRule,
  LowerThird,
  reveal,
  SafeFrame,
  SimpleIconMark,
} from "../components";
import { C, MAP, serif, SLUG, START } from "../palette";
import script from "../script.json";

const S3_CMDS = script.scenes[2].commands;

// Scene 3: Chapter II title card + Ubuntu build-from-source terminal (9.25s).
export const Scene3: React.FC<{ len: number }> = ({ len }) => {
  // Snap end of Chapter II title card to beat around 1.5s (local ~90).
  const cardLen = snap(MAP.beats, START.s3 + 88) - START.s3;
  const termLen = len - cardLen;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cardLen} name="s3-chapter-card">
        <ChapterCard
          chapter="Chương II"
          title="Biên dịch php-src trên Ubuntu"
          subtitle="Cài thư viện nền và build lại từ nguồn"
          accent={C.phpBright}
          stamp="Ubuntu Linux · php/php-src"
        />
      </Sequence>
      <Sequence from={cardLen} durationInFrames={termLen} name="s3-terminal">
        <Scene3Terminal len={termLen} startOffset={cardLen} />
        <Sfx
          id="typing"
          at={TYPE_DELAY}
          frames={typingFrames(S3_CMDS)}
          volume={0.22}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene3Terminal: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  const pHead = reveal(frame, 0, 8);
  const pTerm = reveal(frame, 0, 10);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/engineer-working-computer-server-pixabay-3188.mp4"
        len={len}
        globalStart={START.s3 + startOffset}
        clipDurationSec={14}
        dim={0.34}
        scrimOpacity={0.84}
        pushEnd={1.05}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              ...docEnter(pHead, 14),
            }}
          >
            <SimpleIconMark
              path={siUbuntu.path}
              color={`#${siUbuntu.hex}`}
              size={44}
              boxSize={74}
              bg="rgba(233, 84, 32, 0.14)"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div
                style={{
                  fontFamily: serif,
                  fontSize: 48,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: C.ink,
                }}
              >
                5 lệnh build trên Ubuntu
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 500,
                  color: C.phpBright,
                }}
              >
                php/php-src
              </div>
            </div>
          </div>

          <div
            style={{
              border: `1px solid ${C.panelBorder}`,
              borderRadius: 28,
              overflow: "hidden",
              ...docEnter(pTerm, 18),
            }}
          >
            <Terminal
              cmds={S3_CMDS}
              width={CONTENT_W}
              fontSize={34}
              minHeight={430}
              bg="#0C0F17"
              fg={C.ink}
              accent={C.phpBright}
            />
          </div>
        </div>

        <LowerThird
          title="Cập nhật lên 8.2.37 – 8.6.1"
          subtitle="Cài gói phụ thuộc rồi biên dịch bản vá mới"
          accent={C.phpBright}
          delay={6}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Scene 4: 3-way stack question + archify-validated Nginx -> FastCGI -> PHP-FPM diagram (10.70s).
export const Scene4: React.FC<{ len: number }> = ({ len }) => {
  // Voice reaches "Thường thì Nginx đứng trước chuyển FastCGI qua PHP-FPM" around 5.4s -> downbeat local ~315.
  const cutAt = snap(MAP.downbeats, START.s4 + 318) - START.s4;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s4-lineup">
        <Scene4Lineup len={cutAt} />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s4-fpm-arch">
        <Scene4FpmArch len={len - cutAt} startOffset={cutAt} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene4Lineup: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const pHead = reveal(frame, 4, 16);

  const items = [
    {
      name: "Nginx + PHP-FPM",
      note: "Cấu trúc truyền thống",
      accent: C.phpBright,
      delay: 14,
      icon: (
        <SimpleIconMark
          path={siNginx.path}
          color={`#${siNginx.hex}`}
          size={42}
          boxSize={74}
          bg="rgba(0, 150, 57, 0.14)"
        />
      ),
    },
    {
      name: "FrankenPHP",
      note: "Một binary · Caddy + Go",
      accent: C.caddy,
      delay: 96,
      icon: (
        <SimpleIconMark
          path={siCaddy.path}
          color={C.caddy}
          size={42}
          boxSize={74}
          bg="rgba(56, 189, 248, 0.14)"
        />
      ),
    },
    {
      name: "RoadRunner",
      note: "Go process manager",
      accent: C.rrTeal,
      delay: 164,
      icon: (
        <div
          style={{
            width: 74,
            height: 74,
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <Img
            src={videoAsset(SLUG, "repos/roadrunner-server.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      ),
    },
  ];

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/data-center-server-rack-pixabay-242599.mp4"
        len={len}
        globalStart={START.s4}
        clipDurationSec={5}
        playbackRate={0.85}
        dim={0.5}
        scrimOpacity={0.76}
        pushEnd={1.07}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.12,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(pHead, 20),
            }}
          >
            Giữ stack cũ hay đổi sang kiến trúc mới?
          </div>

          <HairlineRule delay={14} color={C.rule} />

          <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 10 }}>
            {items.map((item) => {
              const p = reveal(frame, item.delay, 16);
              return (
                <div
                  key={item.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    backgroundColor: C.panel,
                    borderLeft: `5px solid ${item.accent}`,
                    borderTop: `1px solid ${C.panelBorder}`,
                    borderRight: `1px solid ${C.panelBorder}`,
                    borderBottom: `1px solid ${C.panelBorder}`,
                    padding: "22px 26px",
                    ...docEnter(p, 18),
                  }}
                >
                  {item.icon}
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span
                      style={{
                        fontFamily: serif,
                        fontSize: 44,
                        fontWeight: 700,
                        color: C.ink,
                      }}
                    >
                      {item.name}
                    </span>
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: 34,
                        fontWeight: 500,
                        color: C.inkMuted,
                      }}
                    >
                      {item.note}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <LowerThird
          title="So sánh 3 kiến trúc máy chủ PHP"
          accent={C.phpBright}
          delay={10}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Archify-validated pipeline adapted for vertical 1080x1920 legibility (>=34px).
const Scene4FpmArch: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  const p1 = reveal(frame, 4, 16);
  const pLine1 = interpolate(frame, [20, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const p2 = reveal(frame, 36, 16);
  const pLine2 = interpolate(frame, [56, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const p3 = reveal(frame, 74, 16);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/data-center-server-rack-pixabay-242599.mp4"
        len={len}
        globalStart={START.s4 + startOffset}
        clipDurationSec={5}
        playbackRate={0.8}
        dim={0.28}
        scrimOpacity={0.86}
        pushEnd={1.05}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.15,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(reveal(frame, 0, 14), 14),
            }}
          >
            Kiến trúc Nginx + PHP-FPM
          </div>

          {/* Vertical archify-checked 3-node pipeline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 22,
            }}
          >
            {/* Node 1: HTTP Request */}
            <div
              style={{
                width: "100%",
                backgroundColor: C.panel,
                border: `1px solid ${C.panelBorder}`,
                padding: "30px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxSizing: "border-box",
                ...docEnter(p1, 14),
              }}
            >
              <span style={{ fontFamily: serif, fontSize: 42, fontWeight: 700, color: C.ink }}>
                Client Request
              </span>
              <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 500, color: C.inkMuted }}>
                HTTP / HTTPS
              </span>
            </div>

            {/* Route 1 */}
            <div style={{ display: "flex", alignItems: "center", gap: 20, height: 108 }}>
              <svg width={24} height={108} viewBox="0 0 24 108">
                <line
                  x1={12}
                  y1={0}
                  x2={12}
                  y2={94 * pLine1}
                  stroke={C.inkMuted}
                  strokeWidth={4}
                />
                {pLine1 > 0.7 && (
                  <polygon points="4,88 20,88 12,104" fill={C.inkMuted} />
                )}
              </svg>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 500,
                  color: C.inkMuted,
                  opacity: pLine1,
                }}
              >
                HTTP
              </span>
            </div>

            {/* Node 2: Nginx */}
            <div
              style={{
                width: "100%",
                backgroundColor: C.panel,
                borderLeft: `6px solid #009639`,
                borderTop: `1px solid ${C.panelBorder}`,
                borderRight: `1px solid ${C.panelBorder}`,
                borderBottom: `1px solid ${C.panelBorder}`,
                padding: "32px 28px",
                display: "flex",
                alignItems: "center",
                gap: 22,
                boxSizing: "border-box",
                ...docEnter(p2, 16),
              }}
            >
              <SimpleIconMark
                path={siNginx.path}
                color={`#${siNginx.hex}`}
                size={40}
                boxSize={72}
                bg="rgba(0, 150, 57, 0.14)"
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontFamily: serif, fontSize: 46, fontWeight: 700, color: C.ink }}>
                  Nginx
                </span>
                <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 500, color: C.inkMuted }}>
                  Web Server đứng trước
                </span>
              </div>
            </div>

            {/* Route 2: FastCGI */}
            <div style={{ display: "flex", alignItems: "center", gap: 20, height: 112 }}>
              <svg width={24} height={112} viewBox="0 0 24 112">
                <line
                  x1={12}
                  y1={0}
                  x2={12}
                  y2={98 * pLine2}
                  stroke={C.phpBright}
                  strokeWidth={5}
                  strokeDasharray="10 6"
                />
                {pLine2 > 0.7 && (
                  <polygon points="4,92 20,92 12,108" fill={C.phpBright} />
                )}
              </svg>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 38,
                  fontWeight: 700,
                  color: C.phpBright,
                  opacity: pLine2,
                }}
              >
                FastCGI
              </span>
            </div>

            {/* Node 3: PHP-FPM */}
            <div
              style={{
                width: "100%",
                backgroundColor: C.panel,
                borderLeft: `6px solid ${C.phpBright}`,
                borderTop: `1px solid ${C.panelBorder}`,
                borderRight: `1px solid ${C.panelBorder}`,
                borderBottom: `1px solid ${C.panelBorder}`,
                padding: "32px 28px",
                display: "flex",
                alignItems: "center",
                gap: 22,
                boxSizing: "border-box",
                ...docEnter(p3, 16),
              }}
            >
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 16,
                  backgroundColor: "rgba(119, 123, 180, 0.16)",
                  border: "1px solid rgba(157, 162, 220, 0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 8,
                  boxSizing: "border-box",
                  flexShrink: 0,
                }}
              >
                <Img
                  src={videoAsset(SLUG, "repos/php.png")}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.ink }}>
                  PHP-FPM
                </span>
                <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 500, color: C.inkMuted }}>
                  Dịch vụ xử lý PHP riêng
                </span>
              </div>
            </div>
          </div>
        </div>

        <LowerThird
          title="Hai dịch vụ riêng cần cấu hình song song"
          accent={C.phpBright}
          delay={96}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Unused import guard: siGo kept clean if needed elsewhere
void siGo;
