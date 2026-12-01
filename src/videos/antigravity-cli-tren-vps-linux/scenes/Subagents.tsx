import { Sequence, useCurrentFrame } from "remotion";
import { Terminal, mono } from "../../../kit";
import { CONTENT_W, C } from "../palette";
import { Check, Label, Out, Prompt, Shot, Term, appear, blinkOn, rise } from "../ui";

const CUT_A = 190;
const CUT_B = 390;
const CUT_C = 480;

const dots = (f: number) => {
  const n = Math.floor(f / 14) % 4;
  return Array.from({ length: 3 }, (_, i) => (i < n ? 1 : 0.24));
};

const Open: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term>
      <Terminal
        cmds={["/agents"]}
        width={CONTENT_W - 2}
        fontSize={48}
        minHeight={230}
        bg="transparent"
        fg={C.text}
        accent={C.accent}
      />
      <div style={{ padding: "4px 34px 30px", display: "flex", flexDirection: "column", gap: 22 }}>
        <Out f={f} at={44} size={44}>
          Mở bảng quản lý subagents
        </Out>
        <Out f={f} at={82} size={36} dot tone="muted">
          Mỗi việc chạy trong một Git worktree riêng.
        </Out>
        <div
          style={{
            ...rise(appear(f, 120, 12), 10),
            fontSize: 34,
            color: C.dim,
            lineHeight: 1.35,
          }}
        >
          Các việc chạy song song, không chặn terminal.
        </div>
      </div>
    </Term>
  );
};

const Panel: React.FC = () => {
  const f = useCurrentFrame();
  const lp = appear(f, 4, 14);
  return (
    <Term>
      <div style={{ padding: "30px 34px 28px", display: "flex", flexDirection: "column", flex: 1, gap: 28 }}>
        <Prompt f={f} cursor size={36} />
        <div
          style={{
            ...rise(lp, 14),
            border: `1px solid ${C.accentDim}`,
            background: C.termUp,
            borderRadius: 22,
            padding: "28px 30px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                background: C.green,
                boxShadow: "none",
                opacity: blinkOn(f + 8) ? 1 : 0.35,
              }}
            />
            <div style={{ fontSize: 46, fontWeight: 700, color: C.white, flex: 1 }}>
              Subagent chạy nền
            </div>
            <div style={{ display: "flex", gap: 7, paddingBottom: 8 }}>
              {dots(f).map((v, i) => (
                <div
                  key={i}
                  style={{ width: 11, height: 11, borderRadius: 6, background: C.accent, opacity: v }}
                />
              ))}
            </div>
          </div>
          <div style={{ fontSize: 36, color: C.muted, marginTop: 14 }}>
            Git worktree riêng · không chặn phiên hiện tại
          </div>
        </div>
        <div
          style={{
            ...rise(appear(f, 54, 12), 12),
            borderTop: `1px solid ${C.line}`,
            paddingTop: 26,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 34, color: C.dim }}>Terminal chính</div>
          <Prompt f={f} cursor size={40} />
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: appear(f, 58, 12),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Check size={36} />
            <div style={{ fontSize: 36, fontWeight: 600, color: C.text, lineHeight: 1.3 }}>
              Terminal chính không bị khóa
            </div>
          </div>
          <div style={{ fontSize: 34, color: C.dim }}>Xem trạng thái bằng /agents</div>
          <Prompt f={f} cursor size={38} />
        </div>
      </div>
    </Term>
  );
};

const Keys: React.FC = () => {
  const f = useCurrentFrame();
  const p = appear(f, 0, 12);
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div style={{ ...rise(p, 18), display: "flex", alignItems: "center", gap: 26 }}>
        <div
          style={{
            width: 190,
            height: 190,
            borderRadius: 28,
            background: C.termUp,
            border: `1px solid ${C.line}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: mono,
            fontSize: 54,
            fontWeight: 700,
            color: C.text,
          }}
        >
          Ctrl
        </div>
        <div style={{ fontSize: 56, color: C.muted }}>+</div>
        <div
          style={{
            width: 190,
            height: 190,
            borderRadius: 28,
            background: C.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: mono,
            fontSize: 84,
            fontWeight: 700,
            color: C.bg,
          }}
        >
          K
        </div>
      </div>
      <div
        style={{
          ...rise(appear(f, 26, 12), 12),
          marginTop: 38,
          fontSize: 50,
          fontWeight: 700,
          color: C.white,
        }}
      >
        Duyệt tool tức thì
      </div>
      <div style={{ fontSize: 38, color: C.muted, marginTop: 14, opacity: appear(f, 52, 10) }}>
        Không rời khỏi phiên terminal.
      </div>
    </div>
  );
};

const Still: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term rail={C.green}>
      <div style={{ padding: "32px 34px 30px", display: "flex", flexDirection: "column", flex: 1 }}>
        <Prompt f={f} cursor size={40} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 26,
          }}
        >
          <Out f={f} at={4} size={44}>
            Terminal chính không bị khóa
          </Out>
          <Out f={f} at={30} size={44}>
            Quản lý subagent bằng /agents
          </Out>
          <Out f={f} at={54} size={44}>
            Duyệt tool bằng ctrl+k
          </Out>
        </div>
        <div style={{ fontSize: 34, color: C.dim }}>Nhiều việc chạy song song.</div>
      </div>
    </Term>
  );
};

export const Subagents: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      headline={["Đa luồng với", "Subagents"]}
      size={64}
      kicker={<Label>Phân việc chạy nền</Label>}
    >
      {f < CUT_A ? (
        <Open />
      ) : f < CUT_B ? (
        <Sequence from={CUT_A} durationInFrames={CUT_B - CUT_A} layout="none">
          <Panel />
        </Sequence>
      ) : f < CUT_C ? (
        <Sequence from={CUT_B} durationInFrames={CUT_C - CUT_B} layout="none">
          <Keys />
        </Sequence>
      ) : (
        <Sequence from={CUT_C} layout="none">
          <Still />
        </Sequence>
      )}
    </Shot>
  );
};
