import { Sequence, useCurrentFrame } from "remotion";
import { mono } from "../../../kit";
import { C } from "../palette";
import { Label, Prompt, Shot, Term, appear, rise } from "../ui";

const CUT = 320;

const MODELS: { name: string; vendor: string; at: number }[] = [
  { name: "Gemini 4 Neon", vendor: "Gemini", at: 26 },
  { name: "Gemini 4 Carbon", vendor: "Gemini", at: 78 },
  { name: "Gemini 4 Hydrogen", vendor: "Gemini", at: 130 },
  { name: "Claude Sonnet 5.5 (Thinking)", vendor: "Claude", at: 188 },
  { name: "Claude Opus 5.5 (Thinking)", vendor: "Claude", at: 238 },
];

const Picker: React.FC = () => {
  const f = useCurrentFrame();
  const sel = f < 78 ? 0 : f < 130 ? 1 : f < 188 ? 2 : 3;
  return (
    <Term>
      <div style={{ padding: "28px 34px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
        <Prompt f={f} cursor size={38} />
        <div style={{ fontSize: 34, color: C.muted, marginTop: 18, marginBottom: 10 }}>
          Chọn model cho phiên
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {MODELS.map((m, i) => {
            const p = appear(f, m.at, 12);
            const active = sel === i && f >= m.at;
            return (
              <div
                key={m.name}
                style={{
                  ...rise(p, 10),
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "24px 8px 24px 22px",
                  borderBottom: `1px solid ${C.lineSoft}`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 12,
                    bottom: 12,
                    width: 5,
                    borderRadius: 3,
                    background: active ? C.accent : "transparent",
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    fontSize: 40,
                    fontWeight: 700,
                    color: active ? C.white : C.text,
                  }}
                >
                  {m.name}
                </div>
                <div
                  style={{
                    fontSize: 34,
                    color: active ? C.accent : C.dim,
                    fontFamily: mono,
                  }}
                >
                  {m.vendor}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: "auto", opacity: appear(f, 252, 12) }}>
          <div
            style={{
              borderTop: `1px solid ${C.line}`,
              paddingTop: 20,
              display: "flex",
              alignItems: "baseline",
              gap: 14,
            }}
          >
            <div
              style={{
                fontSize: 52,
                fontWeight: 800,
                color: C.accent,
                fontVariantNumeric: "tabular-nums",
                lineHeight: 1,
              }}
            >
              $0
            </div>
            <div style={{ fontSize: 36, color: C.text }}>/tháng · gói Free</div>
          </div>
          <div style={{ fontSize: 34, color: C.dim, marginTop: 12 }}>
            Còn có Gemini 3.8 Flash và Gemini 3.1 Pro.
          </div>
        </div>
      </div>
    </Term>
  );
};

const Price: React.FC = () => {
  const f = useCurrentFrame();
  const num = appear(f, 0, 14);
  const line = appear(f, 30, 14);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ fontSize: 38, fontWeight: 700, color: C.accent, opacity: appear(f, 0, 10) }}>
        Gói Free
      </div>
      <div
        style={{
          ...rise(num, 22),
          display: "flex",
          alignItems: "baseline",
          gap: 18,
          marginTop: 6,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <div style={{ fontSize: 300, fontWeight: 800, lineHeight: 0.98, color: C.white, letterSpacing: -10 }}>
          $0
        </div>
        <div style={{ fontSize: 62, fontWeight: 700, color: C.muted }}>/tháng</div>
      </div>
      <div
        style={{
          height: 6,
          width: `${line * 66}%`,
          background: C.accent,
          borderRadius: 3,
          marginTop: 18,
        }}
      />
      <div
        style={{
          ...rise(appear(f, 40, 12), 12),
          marginTop: 30,
          fontSize: 46,
          lineHeight: 1.3,
          color: C.text,
        }}
      >
        Khởi điểm miễn phí.
      </div>
      <div style={{ fontSize: 36, color: C.muted, marginTop: 14, opacity: appear(f, 70, 10) }}>
        AI Plus · Pro · Ultra cho hạn mức cao hơn.
      </div>
      <div
        style={{
          marginTop: 40,
          paddingTop: 22,
          borderTop: `1px solid ${C.line}`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          opacity: appear(f, 45, 12),
        }}
      >
        <div style={{ fontSize: 34, color: C.muted }}>Gemini 4 Neon · Carbon · Hydrogen</div>
        <div style={{ fontSize: 34, color: C.muted, opacity: appear(f, 75, 12) }}>
          Claude Sonnet 5.5 · Opus 5.5
        </div>
        <div style={{ fontSize: 34, color: C.dim, opacity: appear(f, 170, 12) }}>
          Gemini 3.8 Flash · Gemini 3.1 Pro
        </div>
      </div>
    </div>
  );
};

export const Models: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      headline={["Hệ thống model hỗ trợ"]}
      size={56}
      kicker={<Label>Model có sẵn trong CLI</Label>}
    >
      {f < CUT ? (
        <Picker />
      ) : (
        <Sequence from={CUT} layout="none">
          <Price />
        </Sequence>
      )}
    </Shot>
  );
};
