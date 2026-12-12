import { AbsoluteFill } from "remotion";
import { CONTENT_W, SAFE } from "../../../kit";
import { C, label } from "../palette";
import { Label, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";

// s5: the virtual AI Port runs YOLOX on ONVIF streams, pairs up to 10 HD
// cameras; Nest needs a Scrypted bridge. The full layout — YOLOX line, ten
// camera marks and the Nest–Scrypted row — is on screen from the start so the
// frame is never half empty.
const LEFT = SAFE.left;
const CW = CONTENT_W;

export const Yolox: React.FC<{ len: number }> = ({ len }) => {
  const yolox = useIn(6, 18);
  const cams = useIn(14, 20);
  const count = useIn(26, 18);
  const nest = useIn(40, 18);

  return (
    <AbsoluteFill>
      <Sheet>
        <Headline>Tối đa 10 camera HD</Headline>

        {/* YOLOX on the stream. */}
        <div style={{ position: "absolute", left: LEFT, top: 480, width: CW, ...enter(yolox, 20) }}>
          <div
            style={{
              border: `3px solid ${C.line}`,
              padding: "22px 30px",
              width: 560,
              boxSizing: "border-box",
              fontFamily: label,
              fontWeight: 700,
              fontSize: 56,
              color: C.line,
            }}
          >
            YOLOX
          </div>
          <Label at={{ x: LEFT, y: 614 }} delay={12} color={C.faint} size={34}>
            chạy trên luồng camera ONVIF
          </Label>
        </div>

        {/* Ten camera marks. */}
        <div style={{ position: "absolute", left: LEFT, top: 690, ...enter(cams, 22) }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 92px)", gap: 14 }}>
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                style={{
                  width: 92,
                  height: 92,
                  border: `3px solid ${C.faint}`,
                  background: C.deep,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: label,
                  fontWeight: 700,
                  fontSize: 42,
                  color: C.line,
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <Label at={{ x: LEFT, y: 900 }} delay={24} color={C.faint} size={34}>
            ghép tối đa 10 camera HD
          </Label>
        </div>

        {/* The number lands big and amber. */}
        <div
          style={{
            position: "absolute",
            right: SAFE.right,
            top: 480,
            ...enter(count, 20),
            textAlign: "right",
          }}
        >
          <div style={{ fontFamily: label, fontWeight: 700, fontSize: 210, lineHeight: 0.9, color: C.amber }}>
            10
          </div>
          <div style={{ fontFamily: label, fontWeight: 600, fontSize: 42, color: C.faint }}>camera HD</div>
        </div>

        {/* Nest -> Scrypted bridge, a bordered row in the lower third. */}
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 1010,
            width: CW,
            ...enter(nest, 18),
            border: `3px solid ${C.faint}`,
            padding: "24px 28px",
            boxSizing: "border-box",
            background: C.deep,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 52, color: C.line }}>Nest</div>
            <div style={{ flex: "0 0 auto", width: 180, borderTop: `3px solid ${C.accent}`, margin: "0 22px" }} />
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 52, color: C.line }}>Scrypted</div>
          </div>
          <div
            style={{
              fontFamily: label,
              fontWeight: 600,
              fontSize: 34,
              color: C.faint,
              marginTop: 12,
            }}
          >
            camera Nest cần Scrypted làm cầu nối
          </div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
