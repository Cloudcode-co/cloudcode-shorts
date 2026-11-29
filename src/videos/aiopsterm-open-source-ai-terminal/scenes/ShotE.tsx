import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Terminal } from "../../../kit";
import { C, a, quiz } from "../palette";
import { Chip, Confetti, Panel, RepoLogo, Set, useP } from "../parts";

// s10 + s11: the four commands, then the sign-off.
// s10 = 402, s11 = 529 (931 total).

const S11 = 402;
const CMDS = ["npm ci", "npm run dev", "npm run typecheck", "npm test"];

const Cmd: React.FC<{ text: string; at: number; icon: "save" | "bell"; t: number }> = ({
  text,
  at,
  icon,
  t,
}) => {
  const p = useP(at, 16);
  const live = t > at;
  return (
    <div
      style={{
        height: 138,
        borderRadius: 26,
        border: `3px solid ${live ? C.gold : "rgba(255,197,61,0.4)"}`,
        background: live ? "rgba(48,31,116,0.85)" : "rgba(27,16,73,0.8)",
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "0 26px",
        boxSizing: "border-box",
        opacity: p,
        transform: `translateY(${(1 - p) * 28}px)`,
      }}
    >
      <div
        style={{
          width: 70,
          height: 70,
          borderRadius: 20,
          background: live ? C.gold : "rgba(255,197,61,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon === "save" ? (
          <svg width="34" height="38" viewBox="0 0 24 26">
            <path
              d="M4 2h16v22l-8-6-8 6V2Z"
              fill={live ? C.ink : C.gold}
              stroke={live ? C.ink : C.gold}
              strokeWidth="2"
            />
          </svg>
        ) : (
          <svg width="38" height="38" viewBox="0 0 24 24">
            <path
              d="M12 2a7 7 0 0 0-7 7v4l-2 4h18l-2-4V9a7 7 0 0 0-7-7Z"
              fill="none"
              stroke={live ? C.ink : C.gold}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M9 21h6" stroke={live ? C.ink : C.gold} strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div style={{ fontSize: 46, fontWeight: 800, color: C.cream, lineHeight: 1.08 }}>{text}</div>
    </div>
  );
};

export const ShotE: React.FC = () => {
  const f = useCurrentFrame();
  const termIn = useP(8, 16);
  const out = interpolate(f, [S11, S11 + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.75, 0),
  });
  const head = useP(0, 12);
  const logo = interpolate(f, [S11 + 16, S11 + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const title = useP(S11 + 34, 18);
  const chip = useP(S11 + 300, 16);
  const beta = useP(S11 + 330, 16);

  return (
    <Set brandSpace>
      <AbsoluteFill style={{ fontFamily: quiz }}>
        {/* s10: the source build */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
            opacity: 1 - out,
            transform: `translateY(${-out * 90}px)`,
          }}
        >
          <Panel
            style={{
              height: 128,
              padding: "0 30px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: head,
              flexShrink: 0,
            }}
            glow={0.4}
          >
            <RepoLogo src={a("repos/TangGee.png")} size={62} radius={15} />
            <div style={{ fontSize: 56, fontWeight: 800, color: C.cream }}>Chạy thử từ mã nguồn</div>
          </Panel>

          <Panel
            style={{
              padding: 16,
              opacity: termIn,
              transform: `translateY(${(1 - termIn) * 26}px)`,
              flexShrink: 0,
            }}
            tone="lit"
          >
            <Terminal
              cmds={CMDS}
              width={719}
              fontSize={48}
              minHeight={370}
              bg="#100A2E"
              fg={C.cream}
              accent={C.greenHot}
            />
          </Panel>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Chip color={C.green} filled>
              Bản Public Beta miễn phí
            </Chip>
            <Chip color={C.gold}>macOS, Windows, Linux</Chip>
          </div>

          <div style={{ fontSize: 36, fontWeight: 700, color: C.mute, lineHeight: 1.25 }}>
            Chỉ cần bốn câu lệnh quen thuộc.
          </div>
        </div>

        {/* s11: the sign-off */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            opacity: interpolate(f, [S11 + 10, S11 + 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 10,
              transform: `translateX(-50%) scale(${0.9 + logo * 0.1}) rotate(${(1 - logo) * -8}deg)`,
              opacity: logo,
              width: 286,
              height: 286,
              borderRadius: 64,
              padding: 12,
              background: "rgba(255,197,61,0.14)",
              border: `4px solid ${C.gold}`,
              boxSizing: "border-box",
              boxShadow: "0 0 60px rgba(255,197,61,0.28)",
            }}
          >
            <RepoLogo src={a("repos/TangGee.png")} size={250} radius={50} />
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 330,
              textAlign: "center",
              opacity: title,
              transform: `translateY(${(1 - title) * 30}px)`,
            }}
          >
            <div style={{ fontSize: 40, fontWeight: 700, color: C.greenHot }}>aiopsterm</div>
            <div
              style={{
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 1.02,
                color: C.cream,
                textWrap: "balance",
              }}
            >
              Thử nghiệm ngay
            </div>
          </div>

          <div style={{ position: "absolute", left: 0, right: 0, top: 590 }}>
            <Cmd text="Lưu lại để dựng lab" at={S11 + 70} icon="save" t={f} />
            <div style={{ height: 16 }} />
            <Cmd text="Theo dõi để xem công cụ mới" at={S11 + 150} icon="bell" t={f} />
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 40,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
              opacity: chip,
            }}
          >
            <Chip color={C.green} filled>
              Public Beta miễn phí
            </Chip>
            <Chip color={C.gold} style={{ opacity: beta }}>
              macOS, Windows, Linux
            </Chip>
          </div>
        </div>

        <Confetti start={S11 + 26} cy={30} count={78} />
      </AbsoluteFill>
    </Set>
  );
};
