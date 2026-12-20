import { useCurrentFrame } from "remotion";
import { BRAND_SPACE } from "../../../kit";
import { C, sans } from "../palette";
import { Options } from "./Options";
import { Panel, Stage, p, usePump } from "../set";

export const OPTIONS = ["cjpeg / jpegtran", "mozjpeg", "Cả hai đều nhanh", "Tuỳ máy, phải đo"];
export const CORRECT = 3; // D — the honest answer is "it depends".

// Shot 1 — the question on a glowing panel with four answer buttons stacked
// beneath. The buttons enter one by one and hold; no reveal here (the question
// hangs until the guess shot).
export const Question: React.FC<{ start: number }> = ({ start }) => {
  const frame = useCurrentFrame();
  const pump = usePump(start, 0.5);
  const label = p(frame, 2, 12);

  return (
    <Stage pump={pump}>
      <div style={{ display: "flex", flexDirection: "column", gap: 30, flex: 1 }}>
        <div style={{ paddingTop: BRAND_SPACE }}>
          <div
            style={{
              opacity: label,
              transform: `translateY(${(1 - label) * 14}px)`,
              textAlign: "center",
              marginBottom: 24,
            }}
          >
            <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.gold }}>
              Câu hỏi nhanh
            </span>
          </div>
          <Panel text="Cùng một ảnh, hai bộ nén JPEG — ai nhanh hơn?" size={62} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
          <Options options={OPTIONS} correct={CORRECT} revealAt={1e9} gap={9} firstDelay={14} />
        </div>
      </div>
    </Stage>
  );
};
