import { AbsoluteFill } from "remotion";
import { SAFE } from "../../../kit";
import { C, label } from "../palette";
import { Draw, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";

// s10: the caveats, in red ink. Tested only on two Protect versions, host
// networking required, and the face weights are non-commercial research.
const LEFT = SAFE.left;
const CW = 1080 - SAFE.left - SAFE.right;

type Row = { title: string; sub: string };

const ROWS: Row[] = [
  { title: "Protect 7.3.74 · 7.4.112", sub: "mới chỉ thử trên hai bản này" },
  { title: "Host networking", sub: "bắt buộc" },
  { title: "Trọng số mặt", sub: "chỉ nghiên cứu phi thương mại" },
];

export const Caveats: React.FC<{ len: number }> = ({ len }) => {
  const warns = [useIn(10, 16), useIn(26, 16), useIn(42, 16)];

  const top = SAFE.top + 300;

  return (
    <AbsoluteFill>
      <Sheet>
        <Headline color={C.warn}>Đọc kỹ trước khi cài</Headline>

        {ROWS.map((row, i) => (
          <div
            key={row.title}
            style={{
              position: "absolute",
              left: LEFT,
              top: top + i * 210,
              width: CW,
              ...enter(warns[i], 18),
              display: "flex",
              gap: 22,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                marginTop: 12,
                background: C.warn,
                flex: "0 0 auto",
              }}
            />
            <div>
              <div style={{ fontFamily: label, fontWeight: 700, fontSize: 46, lineHeight: 1.1, color: C.warn }}>
                {row.title}
              </div>
              <div style={{ fontFamily: label, fontWeight: 400, fontSize: 34, color: C.faint }}>{row.sub}</div>
            </div>
          </div>
        ))}

        <Draw from={{ x: LEFT, y: top + 3 * 210 }} to={{ x: LEFT + CW, y: top + 3 * 210 }} delay={56} color={C.warn} dashed="10 8" />

        <div
          style={{
            position: "absolute",
            left: LEFT,
            right: SAFE.right,
            bottom: SAFE.bottom + 60,
            ...enter(useIn(60, 14), 14),
            fontFamily: label,
            fontWeight: 600,
            fontSize: 40,
            lineHeight: 1.25,
            color: C.line,
            textWrap: "balance",
          }}
        >
          Thử trên homelab trước, đừng vội cài lên hệ thống đang chạy.
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
