import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { siGoogle } from "simple-icons";
import { mono } from "../../../kit";
import { C, a } from "../palette";
import { Check, Footage, Out, Panel, Prompt, Shot, Steps, Term, appear, rise } from "../ui";

const CUT_A = 180;
const CUT_B = 380;

const Printed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term>
      <div style={{ padding: "28px 34px 16px" }}>
        <Prompt f={f} text="agy" size={42} />
      </div>
      <Panel style={{ justifyContent: "center", gap: 26 }}>
        <Out f={f} at={12} size={44}>
          Phát hiện phiên SSH
        </Out>
        <Out f={f} at={48} size={44}>
          Đã in URL xác thực
        </Out>
        <Out f={f} at={88} size={40} dot tone="muted">
          Mở URL đó trên máy cá nhân để đăng nhập Google.
        </Out>
        <div style={{ marginTop: "auto", opacity: appear(f, 118, 10) }}>
          <div style={{ fontSize: 34, color: C.dim, marginBottom: 14 }}>
            Keyring được dùng khi đã có phiên đăng nhập.
          </div>
          <Prompt f={f} cursor size={40} />
        </div>
      </Panel>
    </Term>
  );
};

const LoginCard: React.FC = () => {
  const f = useCurrentFrame();
  const p = appear(f, 0, 14);
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          ...rise(p, 18),
          width: 640,
          background: "rgba(13,18,26,0.96)",
          border: `1px solid ${C.line}`,
          borderRadius: 30,
          padding: "40px 38px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: 24,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg viewBox="0 0 24 24" width={52} height={52}>
              <path d={siGoogle.path} fill={`#${siGoogle.hex}`} />
            </svg>
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, color: C.white }}>Đăng nhập Google</div>
        </div>
        <div style={{ fontSize: 38, color: C.muted, lineHeight: 1.35 }}>
          trên trình duyệt của máy cá nhân
        </div>
        <div style={{ height: 1, background: C.line, margin: "4px 0" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: appear(f, 34, 12) }}>
          <Check size={42} />
          <div style={{ fontSize: 38, fontWeight: 600, color: C.text }}>Đã kết nối với VPS</div>
        </div>
        <div style={{ fontFamily: mono, fontSize: 34, color: C.dim, opacity: appear(f, 58, 10) }}>
          terminal vẫn chạy trên phiên SSH
        </div>
      </div>
    </div>
  );
};

const Confirmed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term rail={C.green}>
      <div style={{ padding: "28px 34px 16px" }}>
        <Prompt f={f} cursor size={40} />
      </div>
      <Panel style={{ justifyContent: "center", gap: 28 }}>
        <Out f={f} at={6} size={44}>
          Phiên SSH đã nhận diện
        </Out>
        <Out f={f} at={38} size={44}>
          URL xác thực đã in
        </Out>
        <Out f={f} at={72} size={44}>
          Đăng nhập Google hoàn tất
        </Out>
        <div
          style={{
            ...rise(appear(f, 116, 12), 10),
            fontSize: 36,
            color: C.muted,
            lineHeight: 1.4,
            paddingLeft: 50,
          }}
        >
          Keyring giữ phiên đăng nhập cho lần sau.
        </div>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: C.green }} />
            <div style={{ fontSize: 34, color: C.text }}>Sẵn sàng giao việc cho agent</div>
          </div>
          <Prompt f={f} cursor size={38} />
        </div>
      </Panel>
    </Term>
  );
};

export const Auth: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {f >= CUT_A && f < CUT_B && (
        <Footage
          src={a("footage/typing-keyboard-close-up-server-room-pixabay-3174.mp4")}
          dim={0.74}
        />
      )}
      <Shot
        headline={["Xác thực Google", "qua SSH"]}
        size={64}
        bg="transparent"
        kicker={<Steps n={2} label="Đăng nhập Google" />}
      >
        {f < CUT_A ? (
          <Printed />
        ) : f < CUT_B ? (
          <Sequence from={CUT_A} durationInFrames={CUT_B - CUT_A} layout="none">
            <LoginCard />
          </Sequence>
        ) : (
          <Sequence from={CUT_B} layout="none">
            <Confirmed />
          </Sequence>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
