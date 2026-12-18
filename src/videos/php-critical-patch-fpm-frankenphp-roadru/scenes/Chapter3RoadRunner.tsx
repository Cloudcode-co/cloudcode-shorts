import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { siGo } from "simple-icons";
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
  DateStamp,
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

const S9_CMDS = script.scenes[8].commands;

// Scene 8: RoadRunner intro + archify-validated Go Process Manager / Goridge RPC diagram (9.49s).
export const Scene8: React.FC<{ len: number }> = ({ len }) => {
  const cutAt = snap(MAP.beats, START.s8 + 132) - START.s8;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s8-rr-intro">
        <Scene8Intro len={cutAt} />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s8-rr-arch">
        <Scene8Arch len={len - cutAt} startOffset={cutAt} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene8Intro: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const pLogo = reveal(frame, 2, 16);
  const pTitle = reveal(frame, 10, 16);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/server-room-cables-lights-dark-pixabay-14900.mp4"
        len={len}
        globalStart={START.s8}
        clipDurationSec={24}
        trimBeforeSec={6}
        dim={0.52}
        scrimOpacity={0.74}
        pushEnd={1.07}
        tint={C.rrDeep}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <DateStamp text="v3.5.0 · 8,524 ★ · MIT" accent={C.rrTeal} delay={0} />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginTop: 28,
              ...docEnter(pLogo, 18),
            }}
          >
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: 24,
                backgroundColor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 12,
                boxSizing: "border-box",
                flexShrink: 0,
              }}
            >
              <Img
                src={videoAsset(SLUG, "repos/roadrunner-server.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <SimpleIconMark
              path={siGo.path}
              color={`#${siGo.hex}`}
              size={48}
              boxSize={84}
              bg="rgba(46, 211, 183, 0.14)"
            />
          </div>

          <div
            style={{
              fontFamily: serif,
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.06,
              color: C.ink,
              ...docEnter(pTitle, 20),
            }}
          >
            RoadRunner
          </div>

          <HairlineRule delay={16} color={C.rrTeal} width={220} thickness={3} />
        </div>

        <LowerThird
          title="Mỗi worker một tiến trình riêng"
          subtitle="Go làm process manager"
          accent={C.rrTeal}
          delay={20}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Archify-validated RoadRunner architecture adapted cleanly for 1080x1920 vertical canvas.
const Scene8Arch: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  const pTop = reveal(frame, 4, 16);
  const busP = interpolate(frame, [20, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const pWorkers = [
    reveal(frame, 52, 16),
    reveal(frame, 64, 16),
    reveal(frame, 76, 16),
  ];

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/server-room-cables-lights-dark-pixabay-14900.mp4"
        len={len}
        globalStart={START.s8 + startOffset}
        clipDurationSec={24}
        trimBeforeSec={10}
        dim={0.22}
        scrimOpacity={0.88}
        pushEnd={1.04}
        tint={C.rrDeep}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.14,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(reveal(frame, 0, 14), 14),
            }}
          >
            Quản lý tiến trình qua Goridge RPC
          </div>

          {/* Archify-checked topology: Go Manager -> Goridge RPC orthogonal bus -> 3 Isolated OS Workers */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 18 }}>
            {/* Root Node: RoadRunner (Go) */}
            <div
              style={{
                width: "100%",
                backgroundColor: "rgba(10, 26, 36, 0.94)",
                borderLeft: `6px solid ${C.rrTeal}`,
                borderTop: `1px solid rgba(46, 211, 183, 0.35)`,
                borderRight: `1px solid ${C.panelBorder}`,
                borderBottom: `1px solid ${C.panelBorder}`,
                padding: "24px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxSizing: "border-box",
                ...docEnter(pTop, 16),
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.ink }}>
                  RoadRunner
                </span>
                <span style={{ fontFamily: sans, fontSize: 34, color: C.rrTeal }}>
                  Go Process Manager
                </span>
              </div>
              <SimpleIconMark
                path={siGo.path}
                color={C.rrTeal}
                size={42}
                boxSize={68}
                bg="rgba(46, 211, 183, 0.14)"
              />
            </div>

            {/* Animated Orthogonal SVG Bus: zero crossings */}
            <div style={{ width: "100%", position: "relative", height: 186 }}>
              <svg width={CONTENT_W} height={186} viewBox={`0 0 ${CONTENT_W} 186`}>
                {/* Center trunk down */}
                <line
                  x1={CONTENT_W / 2}
                  y1={0}
                  x2={CONTENT_W / 2}
                  y2={90 * Math.min(1, busP * 1.6)}
                  stroke={C.rrTeal}
                  strokeWidth={4}
                />
                {/* Horizontal distribution bar */}
                {busP > 0.35 && (
                  <line
                    x1={CONTENT_W / 2 - (CONTENT_W * 0.335) * ((busP - 0.35) / 0.65)}
                    y1={90}
                    x2={CONTENT_W / 2 + (CONTENT_W * 0.335) * ((busP - 0.35) / 0.65)}
                    y2={90}
                    stroke={C.rrTeal}
                    strokeWidth={4}
                  />
                )}
                {/* 3 vertical drops into Worker 1, Worker 2, Worker 3 */}
                {busP > 0.65 &&
                  [0.165, 0.5, 0.835].map((ratio, idx) => {
                    const x = CONTENT_W * ratio;
                    const dropP = (busP - 0.65) / 0.35;
                    return (
                      <g key={idx}>
                        <line
                          x1={x}
                          y1={90}
                          x2={x}
                          y2={90 + 86 * dropP}
                          stroke={C.rrTeal}
                          strokeWidth={4}
                        />
                        {dropP > 0.7 && (
                          <polygon
                            points={`${x - 8},168 ${x + 8},168 ${x},182`}
                            fill={C.rrTeal}
                          />
                        )}
                      </g>
                    );
                  })}
              </svg>
              {/* Crisp RPC label (>=34px) anchored beside trunk, zero overlap */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: CONTENT_W / 2 + 20,
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.rrTeal,
                  opacity: Math.min(1, busP * 1.8),
                }}
              >
                Goridge RPC
              </div>
            </div>

            {/* Dashed OS isolation region boundary */}
            <div
              style={{
                width: "100%",
                border: `2px dashed rgba(46, 211, 183, 0.42)`,
                backgroundColor: "rgba(6, 12, 18, 0.82)",
                padding: "28px 20px 30px 20px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 34,
                  fontWeight: 500,
                  color: C.inkMuted,
                }}
              >
                Go net/rpc · Process tách biệt
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                {["Worker 1", "Worker 2", "Worker 3"].map((w, idx) => (
                  <div
                    key={w}
                    style={{
                      flex: 1,
                      backgroundColor: C.surface,
                      borderTop: `4px solid ${C.rrTeal}`,
                      borderLeft: `1px solid ${C.panelBorder}`,
                      borderRight: `1px solid ${C.panelBorder}`,
                      borderBottom: `1px solid ${C.panelBorder}`,
                      padding: "28px 14px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                      ...docEnter(pWorkers[idx], 16),
                    }}
                  >
                    <span style={{ fontFamily: serif, fontSize: 36, fontWeight: 700, color: C.ink }}>
                      {w}
                    </span>
                    <span style={{ fontFamily: mono, fontSize: 34, color: C.rrTeal }}>
                      PHP
                    </span>
                    <span style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
                      RAM
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <LowerThird
          title="Giữ worker trong RAM, bỏ bước boot"
          subtitle="Giao tiếp qua Goridge RPC (Go net/rpc)"
          accent={C.rrTeal}
          delay={88}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

// Scene 9: Fault tolerance (1 worker crashes, others keep running) + php-sockets & curl Terminal (9.05s).
export const Scene9: React.FC<{ len: number }> = ({ len }) => {
  // Voice reaches "Anh em cài extension php-sockets..." around 4.1s -> beat local ~247.
  const cutAt = snap(MAP.beats, START.s9 + 247) - START.s9;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Sequence from={0} durationInFrames={cutAt} name="s9-isolation">
        <Scene9Isolation />
      </Sequence>
      <Sequence from={cutAt} durationInFrames={len - cutAt} name="s9-install">
        <Scene9Install len={len - cutAt} startOffset={cutAt} />
        <Sfx
          id="typing"
          at={TYPE_DELAY}
          frames={typingFrames(S9_CMDS)}
          volume={0.22}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene9Isolation: React.FC = () => {
  const frame = useCurrentFrame();
  // Worker 2 crashes cleanly at frame 62 (guarded so 0 before 62!).
  const CRASH_AT = 62;
  const crashed = frame >= CRASH_AT;
  const crashFlash =
    frame < CRASH_AT
      ? 0
      : interpolate(frame - CRASH_AT, [0, 14], [0.45, 0], {
          extrapolateRight: "clamp",
        });

  const workers = [
    { id: 1, name: "Worker 1", fail: false },
    { id: 2, name: "Worker 2", fail: true },
    { id: 3, name: "Worker 3", fail: false },
    { id: 4, name: "Worker 4", fail: false },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.12,
              color: C.ink,
              textWrap: "balance",
              ...docEnter(reveal(frame, 0, 16), 18),
            }}
          >
            Một worker lỗi, hệ thống vẫn chạy
          </div>

          <HairlineRule delay={8} color={C.rrTeal} thickness={2} />

          {/* 2x2 isolated process grid filling the vertical frame cleanly */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 26,
              marginTop: 22,
            }}
          >
            {workers.map((w, idx) => {
              const p = reveal(frame, 10 + idx * 7, 14);
              const isDown = w.fail && crashed;
              const accent = isDown ? C.crimson : C.rrTeal;
              const statusText = isDown ? "Sập process" : "Đang chạy";

              return (
                <div
                  key={w.id}
                  style={{
                    backgroundColor: isDown
                      ? "rgba(217, 72, 72, 0.16)"
                      : "rgba(13, 22, 30, 0.92)",
                    borderTop: `5px solid ${accent}`,
                    borderLeft: `1px solid ${isDown ? C.crimson : C.panelBorder}`,
                    borderRight: `1px solid ${isDown ? C.crimson : C.panelBorder}`,
                    borderBottom: `1px solid ${isDown ? C.crimson : C.panelBorder}`,
                    padding: "42px 26px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    position: "relative",
                    ...docEnter(p, 16),
                  }}
                >
                  {w.fail && crashFlash > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: C.crimson,
                        opacity: crashFlash,
                        pointerEvents: "none",
                      }}
                    />
                  )}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.ink }}>
                      {w.name}
                    </span>
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 9,
                        backgroundColor: accent,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: mono,
                      fontSize: 34,
                      fontWeight: 700,
                      color: accent,
                    }}
                  >
                    {statusText}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              borderLeft: `4px solid ${C.rrTeal}`,
              paddingLeft: 20,
              paddingTop: 10,
              paddingBottom: 10,
              ...docEnter(reveal(frame, 70, 16), 14),
            }}
          >
            <span style={{ fontFamily: sans, fontSize: 36, fontWeight: 500, color: C.inkMuted }}>
              Mỗi worker chạy một tiến trình OS độc lập
            </span>
          </div>
        </div>

        <LowerThird
          title="Hỗ trợ HTTP/2/3, gRPC, Queue, KV"
          subtitle="Tách tiến trình giúp cô lập sự cố"
          accent={C.rrTeal}
          delay={28}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};

const Scene9Install: React.FC<{ len: number; startOffset: number }> = ({
  len,
  startOffset,
}) => {
  const frame = useCurrentFrame();
  const pReq = reveal(frame, 0, 14);
  const pTerm = reveal(frame, 8, 16);

  return (
    <AbsoluteFill>
      <DocFootage
        file="footage/server-room-cables-lights-dark-pixabay-14900.mp4"
        len={len}
        globalStart={START.s9 + startOffset}
        clipDurationSec={24}
        trimBeforeSec={14}
        dim={0.26}
        scrimOpacity={0.86}
        pushEnd={1.04}
        tint={C.rrDeep}
      />
      <SafeFrame>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              backgroundColor: C.panel,
              borderLeft: `6px solid ${C.rrTeal}`,
              borderTop: `1px solid ${C.panelBorder}`,
              borderRight: `1px solid ${C.panelBorder}`,
              borderBottom: `1px solid ${C.panelBorder}`,
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              ...docEnter(pReq, 14),
            }}
          >
            <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 500, color: C.inkMuted }}>
              Yêu cầu bắt buộc trước khi chạy
            </span>
            <span style={{ fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.rrTeal }}>
              php-sockets
            </span>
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
              cmds={S9_CMDS}
              width={CONTENT_W}
              fontSize={34}
              minHeight={410}
              bg="#0A1219"
              fg={C.ink}
              accent={C.rrTeal}
            />
          </div>

          <div
            style={{
              borderLeft: `4px solid ${C.rrTeal}`,
              paddingLeft: 20,
              paddingTop: 8,
              paddingBottom: 8,
              display: "flex",
              flexDirection: "column",
              gap: 6,
              ...docEnter(reveal(frame, 36, 16), 14),
            }}
          >
            <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.ink }}>
              .rr.yaml · php worker.php
            </span>
            <span style={{ fontFamily: sans, fontSize: 34, color: C.inkMuted }}>
              Hỗ trợ HTTP/2/3, gRPC, Queue, KV
            </span>
          </div>
        </div>

        <LowerThird
          title="Tải binary RoadRunner mới nhất"
          subtitle="Cài php-sockets rồi kéo binary về chạy"
          accent={C.rrTeal}
          delay={22}
        />
      </SafeFrame>
    </AbsoluteFill>
  );
};
