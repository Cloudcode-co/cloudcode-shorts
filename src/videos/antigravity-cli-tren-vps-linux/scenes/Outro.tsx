import { Sequence, useCurrentFrame } from "remotion";
import { Terminal, mono } from "../../../kit";
import { CONTENT_W, C } from "../palette";
import { Check, Panel, Prompt, Shot, Steps, Term, appear, rise } from "../ui";

const CUT_A = 170;
const CUT_B = 400;
const CMD = ["curl -fsSL https://antigravity.google/cli/install.sh | bash"];

const Save: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div
        style={{
          ...rise(appear(f, 0, 14), 18),
          fontSize: 104,
          fontWeight: 700,
          lineHeight: 1.02,
          letterSpacing: -3,
          color: C.white,
        }}
      >
        Lưu lại.
        <br />
        Thử trên VPS.
      </div>
      <div
        style={{
          height: 6,
          width: `${appear(f, 16, 14) * 56}%`,
          background: C.accent,
          borderRadius: 3,
          marginTop: 26,
        }}
      />
      <div
        style={{
          ...rise(appear(f, 4, 12), 10),
          marginTop: 24,
          fontFamily: mono,
          fontSize: 34,
          color: C.muted,
        }}
      >
        3 bước · cài, đăng nhập, tắt telemetry
      </div>
      <Term style={{ marginTop: 38, flex: "none", height: 240 }}>
        <div style={{ padding: "26px 32px" }}>
          <Prompt f={f} cursor size={42} />
          <div style={{ marginTop: 18, fontSize: 36, color: C.dim }}>
            Mở terminal trên VPS và làm theo 3 bước ở trên.
          </div>
        </div>
      </Term>
      <div
        style={{
          ...rise(appear(f, 40, 12), 10),
          marginTop: 24,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Check size={34} />
        <div style={{ fontSize: 36, color: C.text }}>Bấm theo dõi để xem thêm</div>
      </div>
    </div>
  );
};

const Ready: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term>
      <Terminal
        cmds={CMD}
        width={CONTENT_W - 2}
        fontSize={42}
        minHeight={300}
        bg="transparent"
        fg={C.text}
        accent={C.accent}
      />
      <Panel style={{ justifyContent: "center", alignItems: "center", gap: 16 }}>
        <div style={{ ...rise(appear(f, 62, 12), 12) }}>
          <Check size={96} />
        </div>
        <div style={{ fontSize: 50, fontWeight: 700, color: C.white, opacity: appear(f, 66, 12) }}>
          Sẵn sàng trên VPS
        </div>
        <div
          style={{
            ...rise(appear(f, 96, 12), 10),
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 40,
            color: C.text,
          }}
        >
          Gõ <span style={{ fontFamily: mono, color: C.accent }}>agy</span> để bắt đầu.
        </div>
        <div style={{ fontSize: 34, color: C.dim, opacity: appear(f, 124, 10) }}>
          Một lệnh cài, một lệnh chạy.
        </div>
      </Panel>
    </Term>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const p = appear(f, 0, 14);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div
        style={{
          ...rise(p, 18),
          fontSize: 74,
          fontWeight: 700,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: C.white,
        }}
      >
        SSH vào VPS Linux
        <br />
        đã thử chưa?
      </div>
      <div style={{ height: 1, background: C.line, margin: "34px 0 28px", opacity: p }} />
      <div
        style={{
          ...rise(appear(f, 22, 12), 10),
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Check size={36} />
          <div style={{ fontSize: 40, color: C.text }}>Lưu video này lại</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Check size={36} />
          <div style={{ fontSize: 40, color: C.text }}>Bấm theo dõi kênh</div>
        </div>
      </div>
      <div style={{ marginTop: 36, opacity: appear(f, 64, 12) }}>
        <Prompt f={f} text="agy" cursor size={38} />
      </div>
      <div style={{ fontSize: 34, color: C.dim, marginTop: 16, opacity: appear(f, 90, 10) }}>
        3 bước: cài, đăng nhập, tắt telemetry.
      </div>
    </div>
  );
};

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      headline={["Lưu lại và", "trải nghiệm ngay"]}
      size={62}
      kicker={<Steps n={3} label="Hoàn tất 3 bước" />}
    >
      {f < CUT_A ? (
        <Save />
      ) : f < CUT_B ? (
        <Sequence from={CUT_A} durationInFrames={CUT_B - CUT_A} layout="none">
          <Ready />
        </Sequence>
      ) : (
        <Sequence from={CUT_B} layout="none">
          <End />
        </Sequence>
      )}
    </Shot>
  );
};
