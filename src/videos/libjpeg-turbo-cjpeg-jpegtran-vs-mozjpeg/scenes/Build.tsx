import { useCurrentFrame } from "remotion";
import { C, display, sans } from "../palette";
import { AT } from "../timing";
import { FootageScreen } from "../footage";
import { Panel, Stage, Tile, p, usePump } from "../set";

// Shot 3 — scenes s3..s4 grouped: "apt cài thẳng". The developer-desk clip
// sets the scene, then the two tools split into columns, then a strip
// explains where each is used on the web.
export const Build: React.FC<{ start: number }> = ({ start }) => {
  const frame = useCurrentFrame();
  const pump = usePump(start, 0.4);

  const t3 = AT.tools.s3;
  const t4 = AT.tools.s4;

  const panel = p(frame, 0, 12);
  const desk = p(frame, 10, 14);
  const col = p(frame, t3 + 6, 14);
  const web = p(frame, t4 + 8, 14);

  return (
    <Stage pump={pump}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
        <div style={{ opacity: panel, transform: `translateY(${(1 - panel) * 20}px)` }}>
          <Panel text="apt cài thẳng, khỏi build từ source" size={50} />
        </div>
        <div style={{ opacity: desk, transform: `translateY(${(1 - desk) * 22}px)` }}>
          <FootageScreen
            file="footage/developer-desk-at-night-pixabay-3145.mp4"
            height={330}
            trimBefore={2}
            dim={0.2}
          />
        </div>
        <div
          style={{
            display: "flex",
            gap: 18,
            opacity: col,
            transform: `translateY(${(1 - col) * 24}px)`,
          }}
        >
          {[
            { name: "cjpeg", sub: "tạo file JPEG mới" },
            { name: "jpegtran", sub: "cắt, xoay ảnh đã có" },
          ].map((t) => (
            <div
              key={t.name}
              style={{
                flex: 1,
                borderRadius: 24,
                padding: "18px 22px",
                background: `linear-gradient(180deg, ${C.wrong} 0%, #241447 100%)`,
                border: `3px solid ${C.violet}`,
                boxShadow: "0 6px 0 rgba(10,5,30,0.45)",
              }}
            >
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 52, color: C.gold, lineHeight: 1 }}>
                {t.name}
              </div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.cream, lineHeight: 1.2, marginTop: 8 }}>
                {t.sub}
              </div>
            </div>
          ))}
        </div>
        <div style={{ opacity: web, transform: `translateY(${(1 - web) * 24}px)` }}>
          <Tile kicker="Ảnh trên web" text="cjpeg nén lúc build, jpegtran cắt xoay khỏi nén lại" accent={C.correctHi} />
        </div>
      </div>
    </Stage>
  );
};
