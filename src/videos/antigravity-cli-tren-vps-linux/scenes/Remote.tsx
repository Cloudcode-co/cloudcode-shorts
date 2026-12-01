import { useCurrentFrame } from "remotion";
import { mono, sans } from "../../../kit";
import { C } from "../palette";
import { Check, Label, Prompt, Shot, Term, appear, rise } from "../ui";

const CUT_A = 200;
const CUT_B = 400;

const Compare: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Term>
      <div style={{ padding: "30px 34px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
        <Prompt f={f} cursor />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 34 }}>
          <div style={{ opacity: appear(f, 8, 10) }}>
            <div style={{ fontSize: 34, color: C.dim, marginBottom: 14 }}>Cách thường</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                fontSize: 40,
                color: C.muted,
                lineHeight: 1.3,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 5, background: C.dim }} />
              Mở cổng · tải mã về máy
            </div>
          </div>
          <div style={{ height: 1, background: C.line, opacity: appear(f, 55, 8) }} />
          <div style={{ ...rise(appear(f, 100, 12), 12) }}>
            <div style={{ fontSize: 34, color: C.accent, marginBottom: 14 }}>Antigravity CLI</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                fontSize: 52,
                fontWeight: 700,
                color: C.white,
                lineHeight: 1.22,
              }}
            >
              <Check size={44} />
              Chạy thẳng trên phiên SSH
            </div>
          </div>
        </div>
        <div style={{ fontSize: 34, color: C.muted, opacity: appear(f, 150, 10) }}>
          Tối ưu cho thao tác phím và phiên từ xa.
        </div>
      </div>
    </Term>
  );
};

const Node: React.FC<{
  title: string;
  sub: string;
  hot?: boolean;
  p: number;
}> = ({ title, sub, hot = false, p }) => (
  <div
    style={{
      ...rise(p, 16),
      border: `1px solid ${hot ? C.accent : C.line}`,
      background: hot ? C.termUp : C.term,
      borderRadius: 24,
      padding: "30px 32px",
      display: "flex",
      flexDirection: "column",
      gap: 10,
    }}
  >
    <div style={{ fontSize: 50, fontWeight: 700, color: hot ? C.white : C.text }}>{title}</div>
    <div style={{ fontSize: 36, color: hot ? C.accent : C.muted, lineHeight: 1.3 }}>{sub}</div>
  </div>
);

const Diagram: React.FC = () => {
  const f = useCurrentFrame();
  const line = appear(f - CUT_A, 22, 14);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div
        style={{
          fontSize: 34,
          color: C.muted,
          marginBottom: 14,
          opacity: appear(f - CUT_A, 12, 10),
        }}
      >
        Cùng một phiên SSH
      </div>
      <Node p={appear(f - CUT_A, 0, 12)} title="Máy cá nhân" sub="mở cổng · tải mã về máy" />
      <div
        style={{
          height: 168,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            borderLeft: `2px dashed ${C.line}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            borderLeft: `3px solid ${C.accent}`,
            transform: `scaleY(${line})`,
            transformOrigin: "top",
          }}
        />
        <div
          style={{
            position: "relative",
            fontFamily: mono,
            fontSize: 34,
            fontWeight: 700,
            color: C.accent,
            background: C.bg,
            padding: "0 14px",
            opacity: line,
            zIndex: 1,
          }}
        >
          SSH
        </div>
        {f - CUT_A > 40 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: `${(((f - CUT_A - 40) % 72) / 72) * 100}%`,
              width: 12,
              height: 12,
              marginLeft: -5,
              borderRadius: 6,
              background: C.accent,
              opacity: 0.9,
              zIndex: 0,
            }}
          />
        )}
      </div>
      <Node
        p={appear(f - CUT_A, 54, 12)}
        hot
        title="VPS Linux"
        sub="Antigravity CLI chạy tại chỗ"
      />
      <div
        style={{
          fontSize: 36,
          color: C.muted,
          marginTop: 18,
          lineHeight: 1.35,
          opacity: appear(f - CUT_A, 74, 12),
        }}
      >
        Chạy ngay trong phiên SSH.
      </div>
    </div>
  );
};

const Statement: React.FC = () => {
  const f = useCurrentFrame();
  const fb = f - CUT_B;
  const p = appear(fb, 0, 14);
  const rule = appear(fb, 22, 14);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div
        style={{
          ...rise(p, 18),
          fontSize: 88,
          fontWeight: 700,
          lineHeight: 1.04,
          letterSpacing: -2,
          color: C.white,
        }}
      >
        Tài nguyên
        <br />
        tối thiểu.
      </div>
      <div
        style={{
          height: 6,
          width: `${rule * 62}%`,
          background: C.accent,
          borderRadius: 3,
          marginTop: 22,
        }}
      />
      <div
        style={{
          ...rise(appear(fb, 40, 12), 12),
          marginTop: 34,
          fontSize: 42,
          lineHeight: 1.4,
          color: C.muted,
        }}
      >
        Chạy thẳng trên phiên SSH với tài nguyên tối thiểu.
      </div>
      <Term style={{ marginTop: 36, flex: "none", height: 220 }}>
        <div style={{ padding: "26px 32px", fontFamily: sans }}>
          <Prompt f={f} cursor size={42} />
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 22 }}>
            <Check size={34} />
            <div style={{ fontSize: 36, color: C.text }}>Sẵn sàng trong terminal từ xa</div>
          </div>
        </div>
      </Term>
    </div>
  );
};

export const Remote: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot headline={["Tối ưu cho phiên", "làm việc từ xa"]} size={64} kicker={<Label>Chạy trong phiên SSH</Label>}>
      {f < CUT_A ? <Compare /> : f < CUT_B ? <Diagram /> : <Statement />}
    </Shot>
  );
};
