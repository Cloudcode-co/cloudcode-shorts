import { Sequence, useCurrentFrame } from "remotion";
import { Terminal, mono } from "../../../kit";
import { CONTENT_W, C } from "../palette";
import { Check, Out, Panel, Shot, Steps, Term, appear, blinkOn, rise } from "../ui";

const CMD = ["curl -fsSL https://antigravity.google/cli/install.sh | bash"];
const CUT = 152;

const InstallShot: React.FC = () => {
  const f = useCurrentFrame();
  const p = appear(f, 64, 12);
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
      <Panel style={{ justifyContent: "center", gap: 12 }}>
        <div style={{ ...rise(p, 12), display: "flex", alignItems: "center", gap: 18 }}>
          <Check size={62} />
          <div style={{ fontSize: 46, fontWeight: 700, color: C.white }}>Cài đặt hoàn tất</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 18,
            marginTop: 10,
            marginLeft: 2,
            opacity: appear(f, 84, 12),
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 84, fontWeight: 700, color: C.accent, lineHeight: 1 }}>
            1.5.20
          </div>
          <div style={{ fontSize: 34, color: C.muted }}>bản mới nhất</div>
        </div>
        <div style={{ fontSize: 36, color: C.dim, marginTop: "auto", opacity: appear(f, 80, 10) }}>
          macOS / Linux · một lệnh duy nhất trên VPS.
        </div>
      </Panel>
    </Term>
  );
};

const LaunchShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term rail={C.green}>
      <Terminal
        cmds={["agy"]}
        width={CONTENT_W - 2}
        fontSize={48}
        minHeight={230}
        bg="transparent"
        fg={C.text}
        accent={C.accent}
      />
      <Panel style={{ justifyContent: "center", gap: 24 }}>
        <div
          style={{
            ...rise(appear(f, 30, 12), 12),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <Check size={104} />
          <div style={{ fontSize: 50, fontWeight: 700, color: C.white }}>Antigravity CLI đã chạy</div>
        </div>
        <Out f={f} at={64} size={38} dot tone="muted">
          Tự nhận diện phiên SSH khi chạy từ xa.
        </Out>
        <div
          style={{
            marginTop: "auto",
            borderTop: `1px solid ${C.line}`,
            paddingTop: 20,
            opacity: appear(f, 68, 12),
          }}
        >
          <div style={{ fontSize: 34, color: C.dim }}>Tiếp theo</div>
          <div style={{ fontSize: 40, color: C.text, marginTop: 6, fontWeight: 600 }}>
            Đăng nhập trên máy cá nhân
          </div>
        </div>
      </Panel>
    </Term>
  );
};

const Print: React.FC = () => {
  const f = useCurrentFrame();
  const p = appear(f, 0, 14);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ ...rise(p, 16), fontFamily: mono, fontSize: 190, lineHeight: 1, color: C.accent }}>
        agy
        <span
          style={{
            display: "inline-block",
            width: "0.5em",
            height: "0.9em",
            marginLeft: 14,
            verticalAlign: "-0.06em",
            background: blinkOn(f) ? C.white : "transparent",
          }}
        />
      </div>
      <div
        style={{
          ...rise(appear(f, 26, 12), 12),
          marginTop: 26,
          fontSize: 46,
          color: C.text,
          fontWeight: 600,
        }}
      >
        Gõ <span style={{ fontFamily: mono, color: C.accent }}>agy</span> để bắt đầu.
      </div>
      <div style={{ fontSize: 36, color: C.muted, marginTop: 14, opacity: appear(f, 54, 10) }}>
        Lệnh khởi chạy duy nhất sau khi cài.
      </div>
    </div>
  );
};

export const Install: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      headline={["Cài đặt và khởi chạy"]}
      size={62}
      kicker={
        <Steps n={f < CUT ? 1 : 2} label={f < CUT ? "Một lệnh duy nhất" : "Khởi chạy bằng agy"} />
      }
    >
      {f < CUT ? (
        <InstallShot />
      ) : (
        <>
          <Sequence from={CUT} durationInFrames={148} layout="none">
            <LaunchShot />
          </Sequence>
          {f >= 300 && (
            <Sequence from={300} layout="none">
              <Print />
            </Sequence>
          )}
        </>
      )}
    </Shot>
  );
};
