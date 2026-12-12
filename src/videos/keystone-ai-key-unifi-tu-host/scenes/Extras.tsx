import { AbsoluteFill } from "remotion";
import { SAFE } from "../../../kit";
import { C, label } from "../palette";
import { Draw, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";

// s6: the extra detectors — licence plate, package, audio — and Whisper
// transcribing speech, all running on the machine. Four callouts around one
// hub, like a spec sheet.
const LEFT = SAFE.left;

const HUB = { x: 500, y: 940 };

export const Extras: React.FC<{ len: number }> = ({ len }) => {
  const hub = useIn(8, 16);
  const labels = [useIn(22, 14), useIn(32, 14), useIn(42, 14), useIn(54, 14)];

  const targets = [
    { x: 190, y: 700, text: "Biển số", sub: "đọc trên CPU" },
    { x: 810, y: 700, text: "Gói hàng", sub: "nhận diện" },
    { x: 190, y: 1220, text: "Âm thanh", sub: "phát hiện" },
    { x: 810, y: 1220, text: "Whisper", sub: "giọng nói → chữ" },
  ];

  return (
    <AbsoluteFill>
      <Sheet>
        <Headline>Biển số, gói hàng, âm thanh</Headline>

        {/* Hub. */}
        <div style={{ position: "absolute", left: HUB.x - 150, top: HUB.y - 110, ...enter(hub, 18) }}>
          <div
            style={{
              width: 300,
              height: 220,
              border: `4px solid ${C.accent}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: label,
              fontWeight: 700,
              fontSize: 52,
              color: C.line,
              background: C.deep,
            }}
          >
            Keystone
          </div>
        </div>

        {/* Arms to each callout. */}
        {targets.map((t, i) => (
          <Draw
            key={t.text}
            from={HUB}
            to={{ x: t.x + (t.x > HUB.x ? -40 : 40), y: t.y + (t.y > HUB.y ? -40 : 40) }}
            delay={16 + i * 10}
            color={C.line}
            tick
          />
        ))}

        {/* Callouts. */}
        {targets.map((t, i) => (
          <div
            key={t.text}
            style={{
              position: "absolute",
              left: t.x,
              top: t.y,
              ...enter(labels[i], 16),
              transform: `translateX(${t.x < HUB.x ? 0 : -100}%) translateY(${(1 - labels[i]) * 14}px)`,
              textAlign: t.x < HUB.x ? "left" : "right",
            }}
          >
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 52, color: C.line }}>{t.text}</div>
            <div style={{ fontFamily: label, fontWeight: 400, fontSize: 34, color: C.faint }}>{t.sub}</div>
          </div>
        ))}

        <div
          style={{
            position: "absolute",
            left: LEFT,
            right: SAFE.right,
            bottom: SAFE.bottom + 60,
            ...enter(useIn(58, 14), 14),
            borderTop: `3px solid ${C.accent}`,
            paddingTop: 16,
            fontFamily: label,
            fontWeight: 600,
            fontSize: 42,
            lineHeight: 1.2,
            color: C.line,
            textWrap: "balance",
          }}
        >
          tất cả đều chạy trên máy của bạn
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
