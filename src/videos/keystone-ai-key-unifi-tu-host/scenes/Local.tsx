import { AbsoluteFill } from "remotion";
import { siOllama } from "simple-icons";
import { CONTENT_W, SAFE } from "../../../kit";
import { C, label } from "../palette";
import { Draw, Label, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";

// s7: default everything stays in the LAN with Ollama; sending frames to an
// outside API is opt-in. A closed boundary around the LAN, an exit drawn but
// marked "tự bật".
const LEFT = SAFE.left;
const CW = CONTENT_W;
const cx = 540;
const BOX_TOP = 380; // clear of the headline's bottom edge
const BOX_H = 600;
const BOX_BOTTOM = BOX_TOP + BOX_H;

export const Local: React.FC<{ len: number }> = ({ len }) => {
  const box = useIn(8, 18);
  const ollama = useIn(18, 16);
  const clip = useIn(30, 16);
  const yolo = useIn(42, 16);
  const gate = useIn(62, 16);

  return (
    <AbsoluteFill>
      <Sheet>
        <Headline>Mặc định ở lại trong LAN</Headline>

        {/* LAN boundary. */}
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: BOX_TOP,
            width: CW,
            height: BOX_H,
            border: `3px dashed ${C.accent}`,
            opacity: box,
          }}
        />

        {/* Ollama hub. */}
        <div style={{ position: "absolute", left: cx - 170, top: BOX_TOP + 30, ...enter(ollama, 20) }}>
          <div
            style={{
              width: 340,
              height: 230,
              border: `3px solid ${C.line}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              background: C.deep,
              fontFamily: label,
            }}
          >
            <svg viewBox="0 0 24 24" width={96} height={96}>
              <path d={siOllama.path} fill="#FFFFFF" />
            </svg>
            <div style={{ fontWeight: 700, fontSize: 50, color: C.line }}>Ollama</div>
          </div>
        </div>

        {/* CLIP and YOLOX inside the boundary. */}
        <div style={{ position: "absolute", left: LEFT + 8, top: BOX_TOP + 90, ...enter(clip, 20) }}>
          <div
            style={{
              border: `3px solid ${C.faint}`,
              padding: "18px 26px",
              fontFamily: label,
              fontWeight: 700,
              fontSize: 42,
              color: C.line,
              background: C.deep,
            }}
          >
            CLIP
          </div>
        </div>
        <div style={{ position: "absolute", right: SAFE.right - 4, top: BOX_TOP + 90, ...enter(yolo, 20) }}>
          <div
            style={{
              border: `3px solid ${C.faint}`,
              padding: "18px 26px",
              fontFamily: label,
              fontWeight: 700,
              fontSize: 42,
              color: C.line,
              background: C.deep,
            }}
          >
            YOLOX
          </div>
        </div>

        <Label at={{ x: cx, y: BOX_TOP + 300 }} delay={28} color={C.faint} size={36} anchor="center">
          mọi thứ nằm trong mạng LAN
        </Label>

        {/* The opt-in exit, drawn but gated below the boundary. */}
        <Draw
          from={{ x: cx, y: BOX_BOTTOM + 30 }}
          to={{ x: cx, y: BOX_BOTTOM + 170 }}
          delay={56}
          color={C.warn}
          tick
        />
        <div
          style={{
            position: "absolute",
            left: cx - 240,
            top: BOX_BOTTOM + 190,
            width: 480,
            ...enter(gate, 16),
            border: `3px solid ${C.warn}`,
            padding: "20px 28px",
            textAlign: "center",
            fontFamily: label,
            fontWeight: 700,
            fontSize: 42,
            color: C.warn,
          }}
        >
          API ngoài
          <div style={{ fontWeight: 400, fontSize: 30, color: C.faint }}>phải tự cấu hình mới gửi</div>
        </div>

        <div
          style={{
            position: "absolute",
            left: LEFT,
            right: SAFE.right,
            bottom: SAFE.bottom + 60,
            ...enter(useIn(70, 14), 12),
            fontFamily: label,
            fontWeight: 600,
            fontSize: 34,
            color: C.faint,
            textAlign: "center",
          }}
        >
          gửi khung hình ra ngoài là lựa chọn, không phải mặc định
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
