import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { Brand, BRAND_SPACE, SAFE, mono, sans } from "../../../kit";
import { C, a } from "../palette";
import { Check, Out, Prompt, Term, appear, blinkOn, rise } from "../ui";

const CUT = 158;

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const logo = appear(f, 4, 14);
  const head = appear(f, 10, 14);
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <Brand />
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: SAFE.right,
          top: SAFE.top + BRAND_SPACE + 6,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
          fontFamily: sans,
        }}
      >
        <div style={{ ...rise(logo, 14), display: "flex", alignItems: "center", gap: 24 }}>
          <Img
            src={a("repos/google-antigravity.png")}
            style={{ width: 126, height: 126, borderRadius: 32 }}
          />
          <div>
            <div style={{ fontSize: 46, fontWeight: 700, color: C.white, lineHeight: 1.1 }}>
              Antigravity CLI
            </div>
            <div style={{ fontSize: 34, color: C.muted, marginTop: 8, fontFamily: mono }}>
              google-antigravity
            </div>
          </div>
        </div>

        <div
          style={{
            ...rise(head, 20),
            marginTop: 40,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: -2,
            color: C.white,
          }}
        >
          AI agent ngay
          <br />
          trong terminal VPS
        </div>

        <Term style={{ marginTop: 36 }}>
          <div style={{ padding: "30px 34px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
            <Prompt f={f} cursor />
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <Out f={f} at={14} size={42}>
                Chạy trực tiếp qua SSH
              </Out>
              <Out f={f} at={32} size={42}>
                Tối ưu cho dòng lệnh
              </Out>
              <Out f={f} at={50} size={42}>
                Hiểu codebase
              </Out>
              <Out f={f} at={68} size={42}>
                Sửa file khi được cho phép
              </Out>
              <Out f={f} at={86} size={42}>
                Chạy lệnh trong terminal
              </Out>
            </div>
            <div
              style={{
                borderTop: `1px solid ${C.line}`,
                paddingTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ fontSize: 34, color: C.muted }}>Antigravity CLI · bản 1.5.20</div>
              <div style={{ fontFamily: mono, fontSize: 34, color: C.dim }}>
                terminal · VPS Linux
                <span
                  style={{
                    display: "inline-block",
                    width: 14,
                    height: 30,
                    marginLeft: 12,
                    verticalAlign: "-4px",
                    background: blinkOn(f) ? C.accent : "transparent",
                  }}
                />
              </div>
            </div>
          </div>
        </Term>
      </div>
    </AbsoluteFill>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const head = appear(f, 0, 12);
  return (
    <AbsoluteFill style={{ background: C.bgUp, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: SAFE.right,
          top: SAFE.top,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
          fontFamily: sans,
        }}
      >
        <div
          style={{
            ...rise(head, 18),
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1.03,
            letterSpacing: -2.2,
            color: C.white,
          }}
        >
          SSH vào VPS
          <br />
          để AI tự sửa code
        </div>
        <Term style={{ marginTop: 34 }} rail={C.green}>
          <div style={{ padding: "32px 34px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
            <Prompt f={f} cursor />
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 26,
              }}
            >
              <Out f={f} at={18} size={46}>
                Hiểu codebase trong phiên SSH
              </Out>
              <Out f={f} at={64} size={46}>
                Sửa nhiều file khi được cho phép
              </Out>
              <Out f={f} at={110} size={46}>
                Chạy lệnh ngay trong terminal
              </Out>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Check size={32} />
              <div style={{ fontSize: 34, color: C.muted }}>
                Agent engine dùng chung với Antigravity 2.0
              </div>
            </div>
          </div>
        </Term>
      </div>
    </AbsoluteFill>
  );
};

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return f < CUT ? <Intro /> : <Ask />;
};
