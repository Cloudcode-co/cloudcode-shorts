import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { siKubernetes } from "simple-icons";
import { C, a, quiz } from "../palette";
import { Confetti, Flash, Glyph, Option, Panel, RepoLogo, Set, useP } from "../parts";

// s3: the correct answer lights up, then the app introduces itself.
// 661 frames.

const SHAKE = (f: number, at: number) => {
  const t = f - at;
  if (t < 0 || t > 30) return 0;
  return Math.sin(t * 1.9) * interpolate(t, [0, 30], [11, 0], { extrapolateRight: "clamp" });
};

const Cylinder: React.FC<{ color: string; size?: number }> = ({ color, size = 74 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <ellipse cx="32" cy="14" rx="22" ry="9" fill="none" stroke={color} strokeWidth="5" />
    <path d="M10 14v34c0 5 10 9 22 9s22-4 22-9V14" fill="none" stroke={color} strokeWidth="5" />
    <path d="M10 31c0 5 10 9 22 9s22-4 22-9" fill="none" stroke={color} strokeWidth="5" />
  </svg>
);

const Pane: React.FC<{
  icon: React.ReactNode;
  label: string;
  tint: string;
  at: number;
}> = ({ icon, label, tint, at }) => {
  const p = useP(at, 16);
  return (
    <div
      style={{
        flex: 1,
        borderRadius: 26,
        border: "3px solid rgba(255,197,61,0.35)",
        background: "linear-gradient(180deg, rgba(47,29,108,0.9), rgba(26,16,68,0.9))",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        opacity: p,
        transform: `translateY(${(1 - p) * 34}px)`,
      }}
    >
      <div
        style={{
          width: 118,
          height: 118,
          borderRadius: 34,
          background: "rgba(10,5,28,0.62)",
          border: `3px solid ${tint}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 26px ${tint}55`,
        }}
      >
        {icon}
      </div>
      <div style={{ fontFamily: quiz, fontSize: 42, fontWeight: 800, color: C.cream }}>{label}</div>
      <div style={{ width: 54, height: 6, borderRadius: 3, background: tint }} />
    </div>
  );
};

const TILE: React.FC<{ value: string; label: string; tint: string; p: number }> = ({
  value,
  label,
  tint,
  p,
}) => (
  <div
    style={{
      flex: 1,
      borderRadius: 24,
      border: `3px solid ${tint}`,
      background: "rgba(27,16,73,0.9)",
      padding: "16px 24px",
      opacity: p,
      transform: `translateY(${(1 - p) * 22}px)`,
      boxSizing: "border-box",
    }}
  >
    <div style={{ fontSize: 46, fontWeight: 800, color: C.cream, lineHeight: 1.05 }}>{value}</div>
    <div style={{ fontSize: 34, fontWeight: 700, color: C.mute, lineHeight: 1.15 }}>{label}</div>
  </div>
);

export const ShotB: React.FC = () => {
  const f = useCurrentFrame();
  const head = useP(2, 12);
  const headOut = interpolate(f, [60, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeA = SHAKE(f, 12);
  const shakeB = SHAKE(f, 16);
  const stackLeave = interpolate(f, [60, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.75, 0),
  });
  const cLift = interpolate(f, [70, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const glow = interpolate(f, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });
  const hero = useP(88, 20);
  const licence = useP(100, 16);
  const lang = useP(150, 16);
  const ws = useP(210, 18);

  return (
    <Set brandSpace>
      <AbsoluteFill style={{ fontFamily: quiz }}>
        <Flash at={0} len={14} />

        {/* the question stays above the answers until the hero takes over */}
        <Panel
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 24,
            padding: "22px 30px",
            display: "flex",
            alignItems: "center",
            gap: 18,
            opacity: head * (1 - headOut),
          }}
          glow={glow * 0.8}
        >
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 31,
              background: C.gold,
              color: C.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 42,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            ?
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: C.cream,
              lineHeight: 1.06,
              textWrap: "balance",
            }}
          >
            AI sửa lỗi VPS không cần agent?
          </div>
        </Panel>

        {/* the three answers */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 178,
            opacity: 1 - stackLeave,
            transform: `translateY(${stackLeave * 70}px)`,
          }}
        >
          <Option
            ch="A"
            label="Cài daemon riêng lên máy chủ"
            state="wrong"
            shake={shakeA}
            style={{ marginBottom: 18 }}
          />
          <Option
            ch="B"
            label="Dùng terminal đóng như Warp"
            state="wrong"
            shake={shakeB}
            style={{ marginBottom: 18 }}
          />
        </div>

        {/* the correct answer lifts out of the stack */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: interpolate(cLift, [0, 1], [446, 26]),
            opacity: f < 4 ? 0 : 1,
            transform: `scale(${interpolate(f, [4, 18], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(1.5)),
            })})`,
          }}
        >
          <Option ch="C" label="aiopsterm" state="right" scale={1 + glow * 0.012} />
        </div>

        <Confetti start={12} cy={37} count={70} />

        {/* the win: identity, licence, language, and one workspace */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 166,
            opacity: hero,
            transform: `translateY(${(1 - hero) * 30}px)`,
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "22px 28px",
            borderRadius: 34,
            border: "3px solid rgba(255,197,61,0.5)",
            background: "rgba(18,10,51,0.8)",
            boxSizing: "border-box",
          }}
        >
          <RepoLogo src={a("repos/TangGee.png")} size={150} radius={32} />
          <div>
            <div style={{ fontSize: 84, fontWeight: 800, color: C.cream, lineHeight: 0.94 }}>
              aiopsterm
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 40,
                fontWeight: 700,
                color: C.greenHot,
                lineHeight: 1.1,
              }}
            >
              Terminal AI mã nguồn mở
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", left: 0, right: 0, top: 378, display: "flex", gap: 18 }}>
          <TILE value="Apache-2.0" label="Giấy phép" tint="rgba(255,197,61,0.6)" p={licence} />
          <TILE value="TypeScript" label="Ngôn ngữ" tint="rgba(91,140,255,0.7)" p={lang} />
        </div>

        {/* three tools, one desktop workspace */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 512,
            bottom: 0,
            borderRadius: 34,
            border: `4px solid ${C.gold}`,
            background: "linear-gradient(180deg, rgba(34,20,84,0.96), rgba(16,9,44,0.96))",
            padding: 20,
            boxSizing: "border-box",
            opacity: ws,
            transform: `translateY(${(1 - ws) * 40}px) scale(${0.96 + ws * 0.04})`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            boxShadow: "inset 0 2px 0 rgba(255,231,155,0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingLeft: 6 }}>
            <RepoLogo src={a("repos/TangGee.png")} size={44} radius={11} />
            <div style={{ fontSize: 34, fontWeight: 700, color: C.mute }}>Một desktop workspace</div>
          </div>
          <div style={{ display: "flex", gap: 14, flex: 1 }}>
            <Pane
              at={224}
              icon={
                <div style={{ fontFamily: "monospace", fontSize: 56, fontWeight: 700, color: C.green }}>
                  &gt;_
                </div>
              }
              label="SSH"
              tint={C.green}
            />
            <Pane
              at={242}
              icon={<Glyph icon={siKubernetes} size={72} color={C.blue} />}
              label="Kubernetes"
              tint={C.blue}
            />
            <Pane at={260} icon={<Cylinder color={C.teal} />} label="Database" tint={C.teal} />
          </div>
        </div>
      </AbsoluteFill>
    </Set>
  );
};
