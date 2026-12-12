import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SAFE } from "../../../kit";
import { C, label } from "../palette";
import { Draw, Label, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";

// s4 — the drop: search by typing. A query box "types" itself in, then the
// CLIP indexer is called out with its model name, and 3 frames per event feed
// the vision model's description.
const LEFT = SAFE.left;
const CW = 1080 - SAFE.left - SAFE.right;
const Q = "người mặc áo đỏ";

export const Search: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const query = useIn(10, 16);
  const typed = Math.floor(useIn(24, 52) * Q.length);
  const qText = Q.slice(0, typed);
  const clip = useIn(64, 18);
  const frames = useIn(80, 18);
  const desc = useIn(100, 16);

  return (
    <AbsoluteFill>
      <Sheet>
        <Headline>Gõ câu là tìm ra</Headline>

        {/* Query box. */}
        <div style={{ position: "absolute", left: LEFT, top: 480, width: CW, ...enter(query, 20) }}>
          <div
            style={{
              border: `3px solid ${C.accent}`,
              padding: "30px 36px",
              width: 720,
              boxSizing: "border-box",
              fontFamily: label,
              fontWeight: 700,
              fontSize: 64,
              color: C.line,
              minHeight: 132,
            }}
          >
            {qText}
            <span
              style={{
                display: "inline-block",
                width: "0.5em",
                height: "1.05em",
                marginLeft: 6,
                verticalAlign: "-0.12em",
                background: f % 16 < 8 ? C.accent : "transparent",
              }}
            />
          </div>
          <Label at={{ x: LEFT, y: 620 }} delay={18} color={C.faint} size={34}>
            gõ câu hỏi bằng tiếng thường
          </Label>
        </div>

        {/* CLIP indexer. */}
        <Draw from={{ x: LEFT + 360, y: 700 }} to={{ x: LEFT + 360, y: 800 }} delay={60} color={C.line} tick />
        <div style={{ position: "absolute", left: LEFT, top: 810, width: CW, ...enter(clip, 20) }}>
          <div
            style={{
              border: `3px solid ${C.line}`,
              padding: "24px 30px",
              width: 720,
              boxSizing: "border-box",
              fontFamily: label,
              fontWeight: 700,
              fontSize: 54,
              color: C.line,
            }}
          >
            CLIP <span style={{ color: C.accent }}>ViT-L/14</span>
          </div>
          <Label at={{ x: LEFT, y: 926 }} delay={72} color={C.faint} size={34}>
            đánh chỉ mục người · xe · thú cưng
          </Label>
        </div>

        {/* 3 frames per event -> description. */}
        <Draw from={{ x: LEFT + 360, y: 990 }} to={{ x: LEFT + 360, y: 1080 }} delay={78} color={C.line} tick />
        <div style={{ position: "absolute", left: LEFT, top: 1090, width: CW, ...enter(frames, 18) }}>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 158,
                  height: 158,
                  border: `3px solid ${C.faint}`,
                  background: C.deep,
                  fontFamily: label,
                  fontWeight: 700,
                  fontSize: 64,
                  color: C.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i + 1}
              </div>
            ))}
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 52, color: C.line, maxWidth: 240 }}>
              khung hình
            </div>
          </div>
          <Label at={{ x: LEFT, y: 1264 }} delay={88} color={C.faint} size={34}>
            3 khung hình mỗi sự kiện
          </Label>
        </div>

        {/* Result line. */}
        <div
          style={{
            position: "absolute",
            left: LEFT,
            right: SAFE.right,
            bottom: SAFE.bottom + 60,
            ...enter(desc, 16),
            borderTop: `3px solid ${C.accent}`,
            paddingTop: 16,
            fontFamily: label,
            fontWeight: 600,
            fontSize: 44,
            lineHeight: 1.2,
            color: C.line,
            textWrap: "balance",
          }}
        >
          model vision đọc 3 khung hình, viết mô tả cho từng sự kiện
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
