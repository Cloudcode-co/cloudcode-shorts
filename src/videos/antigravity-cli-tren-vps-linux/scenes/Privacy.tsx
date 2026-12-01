import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Terminal, mono } from "../../../kit";
import { CONTENT_W, C, a } from "../palette";
import { Check, Footage, Out, Shot, Steps, Term, appear, rise } from "../ui";

const CUT_A = 170;
const CUT_B = 390;
const CUT_C = 520;

const Collect: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ ...rise(appear(f, 0, 14), 16), fontSize: 64, fontWeight: 700, color: C.white }}>
        Dữ liệu tương tác
      </div>
      <div style={{ fontSize: 48, color: C.muted, marginTop: 12, opacity: appear(f, 18, 12) }}>
        mặc định được thu thập
      </div>
      <div
        style={{
          height: 6,
          width: `${appear(f, 36, 12) * 58}%`,
          background: C.accent,
          borderRadius: 3,
          marginTop: 24,
        }}
      />
      <div
        style={{
          ...rise(appear(f, 44, 12), 12),
          marginTop: 30,
          fontSize: 40,
          lineHeight: 1.4,
          color: C.text,
        }}
      >
        Dùng để cải thiện sản phẩm và huấn luyện mô hình.
      </div>
      <div
        style={{
          marginTop: 46,
          fontFamily: mono,
          fontSize: 34,
          color: C.dim,
          opacity: appear(f, 90, 10),
        }}
      >
        antigravity.google/terms
      </div>
    </div>
  );
};

const Config: React.FC = () => {
  const f = useCurrentFrame();
  const on = f < 104;
  const p = appear(f, 34, 12);
  return (
    <Term>
      <Terminal
        cmds={["/config"]}
        width={CONTENT_W - 2}
        fontSize={48}
        minHeight={210}
        bg="transparent"
        fg={C.text}
        accent={C.accent}
      />
      <div style={{ padding: "8px 34px 30px", display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            ...rise(p, 12),
            display: "flex",
            alignItems: "center",
            gap: 20,
            border: `1px solid ${C.line}`,
            borderRadius: 20,
            padding: "24px 26px",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 46, fontWeight: 700, color: C.white }}>Telemetry</div>
            <div style={{ fontSize: 34, color: C.muted, marginTop: 6 }}>
              Gửi dữ liệu tương tác
            </div>
          </div>
          <div style={{ fontSize: 38, fontWeight: 700, color: on ? C.muted : C.green }}>
            {on ? "Bật" : "Tắt"}
          </div>
          <div
            style={{
              width: 116,
              height: 62,
              borderRadius: 31,
              background: on ? C.line : C.green,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 7,
                left: on ? 7 : 61,
                width: 48,
                height: 48,
                borderRadius: 24,
                background: on ? C.muted : C.bg,
              }}
            />
          </div>
        </div>
        <Out f={f} at={116} size={40}>
          Telemetry đã tắt trong /config
        </Out>
        <div style={{ fontSize: 34, color: C.dim, opacity: appear(f, 140, 10) }}>
          Không cần chờ đến khi bắt đầu làm việc.
        </div>
      </div>
    </Term>
  );
};

const Review: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ fontSize: 34, color: C.accent, opacity: appear(f, 0, 10) }}>
        Điều khoản Antigravity
      </div>
      <div
        style={{
          ...rise(appear(f, 10, 14), 14),
          borderLeft: `4px solid ${C.accent}`,
          paddingLeft: 26,
          marginTop: 22,
          fontSize: 44,
          lineHeight: 1.38,
          color: C.white,
          fontWeight: 600,
        }}
      >
        Nhân viên và đối tác Google có thể xem xét dữ liệu tương tác.
      </div>
      <div
        style={{
          fontSize: 36,
          color: C.muted,
          marginTop: 26,
          paddingLeft: 30,
          opacity: appear(f, 42, 12),
        }}
      >
        Đừng gửi thông tin bí mật vào phiên làm việc.
      </div>
    </div>
  );
};

const Done: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28 }}>
      <Out f={f} at={0} size={44}>
        Telemetry đã tắt
      </Out>
      <Out f={f} at={24} size={42} dot tone="muted">
        Client bên thứ ba qua OAuth: vi phạm điều khoản
      </Out>
      <div style={{ height: 1, background: C.line, opacity: appear(f, 50, 10) }} />
      <div
        style={{
          ...rise(appear(f, 56, 12), 10),
          display: "flex",
          alignItems: "flex-start",
          gap: 16,
          fontSize: 40,
          lineHeight: 1.35,
          color: C.text,
        }}
      >
        <Check size={34} />
        Giám sát mọi lệnh agent được phép chạy
      </div>
      <div style={{ fontSize: 34, color: C.dim, opacity: appear(f, 82, 10) }}>
        Rủi ro: tự chạy mã, rò rỉ dữ liệu, prompt injection.
      </div>
    </div>
  );
};

export const Privacy: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {f < CUT_A && (
        <Footage
          src={a("footage/datacenter-server-racks-flashing-blue-li-pixabay-14900.mp4")}
          dim={0.72}
        />
      )}
      <Shot
        headline={["Chính sách dữ liệu", "và bảo mật"]}
        size={60}
        bg="transparent"
        kicker={<Steps n={3} label="Tắt Telemetry" />}
      >
        {f < CUT_A ? (
          <Collect />
        ) : f < CUT_B ? (
          <Sequence from={CUT_A} durationInFrames={CUT_B - CUT_A} layout="none">
            <Config />
          </Sequence>
        ) : f < CUT_C ? (
          <Sequence from={CUT_B} durationInFrames={CUT_C - CUT_B} layout="none">
            <Review />
          </Sequence>
        ) : (
          <Sequence from={CUT_C} layout="none">
            <Done />
          </Sequence>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
