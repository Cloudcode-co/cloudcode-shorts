import { Img, Sequence, useCurrentFrame } from "remotion";
import { C, a } from "../palette";
import { Label, Shot, Term, appear, rise } from "../ui";

const CUT_A = 330;
const CUT_B = 560;

type Row = { text: string; at: number };

const Pane: React.FC<{
  logo: string;
  name: string;
  tagline: string;
  rows: Row[];
  rail: string;
  footer: string;
}> = ({ logo, name, tagline, rows, rail, footer }) => {
  const f = useCurrentFrame();
  return (
    <Term rail={rail} style={{ justifyContent: "flex-start" }}>
      <div style={{ padding: "34px 36px 30px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Img src={logo} style={{ width: 112, height: 112, borderRadius: 26 }} />
          <div>
            <div style={{ fontSize: 52, fontWeight: 700, color: C.white, lineHeight: 1.1 }}>{name}</div>
            <div style={{ fontSize: 34, color: C.muted, marginTop: 8, lineHeight: 1.25 }}>{tagline}</div>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 20,
          }}
        >
          {rows.map((r) => {
            const p = appear(f, r.at, 12);
            return (
              <div
                key={r.text}
                style={{
                  ...rise(p, 12),
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  fontSize: 44,
                  fontWeight: 600,
                  lineHeight: 1.25,
                  color: C.text,
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    background: rail,
                    flexShrink: 0,
                  }}
                />
                {r.text}
              </div>
            );
          })}
        </div>
        <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 20, fontSize: 34, color: C.muted }}>
          {footer}
        </div>
      </div>
    </Term>
  );
};

const AiderPane: React.FC = () => (
  <Pane
    logo={a("repos/Aider-AI.png")}
    name="Aider"
    tagline="AI pair programming trong terminal"
    rail={C.aider}
    rows={[
      { text: "Repo map toàn dự án", at: 70 },
      { text: "Tự động commit Git", at: 132 },
      { text: "Tự chạy linter và test", at: 194 },
      { text: "Kết nối nhiều LLM", at: 238 },
    ]}
    footer="50.327 sao · Python · Apache-2.0"
  />
);

const AntigravityPane: React.FC = () => (
  <Pane
    logo={a("repos/google-antigravity.png")}
    name="Antigravity CLI"
    tagline="Agent harness trong terminal"
    rail={C.accent}
    rows={[
      { text: "Subagent chạy nền", at: 30 },
      { text: "Git worktree riêng", at: 90 },
      { text: "Xuất phiên sang GUI", at: 150 },
    ]}
    footer="3.344 sao · chung engine với Antigravity 2.0"
  />
);

const Summary: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 40 }}>
      <div style={{ ...rise(appear(f, 0, 14), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Img src={a("repos/Aider-AI.png")} style={{ width: 78, height: 78, borderRadius: 20 }} />
          <div style={{ fontSize: 48, fontWeight: 700, color: C.white }}>Aider</div>
        </div>
        <div style={{ fontSize: 42, color: C.muted, marginTop: 16, lineHeight: 1.35 }}>
          Quét repo map, tự commit, chạy linter.
        </div>
      </div>
      <div style={{ height: 1, background: C.line }} />
      <div style={{ ...rise(appear(f, 30, 14), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Img
            src={a("repos/google-antigravity.png")}
            style={{ width: 78, height: 78, borderRadius: 20 }}
          />
          <div style={{ fontSize: 48, fontWeight: 700, color: C.white }}>Antigravity CLI</div>
        </div>
        <div style={{ fontSize: 42, color: C.text, marginTop: 16, lineHeight: 1.35 }}>
          Subagent chạy nền, đồng bộ giao diện GUI.
        </div>
      </div>
      <div
        style={{
          marginTop: 10,
          height: 6,
          width: `${appear(f, 78, 12) * 44}%`,
          borderRadius: 3,
          background: C.accent,
        }}
      />
    </div>
  );
};

export const Compare: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      headline={["So sánh Antigravity", "CLI và Aider"]}
      size={58}
      kicker={<Label>Hai cách làm việc</Label>}
    >
      {f < CUT_A ? (
        <AiderPane />
      ) : f < CUT_B ? (
        <Sequence from={CUT_A} durationInFrames={CUT_B - CUT_A} layout="none">
          <AntigravityPane />
        </Sequence>
      ) : (
        <Sequence from={CUT_B} layout="none">
          <Summary />
        </Sequence>
      )}
    </Shot>
  );
};
