import { useCurrentFrame } from "remotion";
import { C } from "../palette";
import { AT } from "../timing";
import { Panel, Stage, Tile, p, usePump } from "../set";

// Shot 4 — scenes s5..s8 grouped: "the fair comparison". One panel on top and
// four stacked method cards that build up in place as the voice reaches each.
export const Method: React.FC<{ start: number }> = ({ start }) => {
  const frame = useCurrentFrame();
  const pump = usePump(start, 0.4);

  const t5 = AT.method.s5;
  const t6 = AT.method.s6;
  const t7 = AT.method.s7;
  const t8 = AT.method.s8;

  const panel = p(frame, 0, 12);
  const card5 = p(frame, t5 + 8, 14);
  const card6 = p(frame, t6 + 8, 14);
  const card7 = p(frame, t7 + 8, 14);
  const card8 = p(frame, t8 + 6, 12);

  return (
    <Stage pump={pump}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
        <div style={{ opacity: panel, transform: `translateY(${(1 - panel) * 20}px)` }}>
          <Panel text="So công bằng: cùng ảnh, cùng mức" size={50} />
        </div>

        <div style={{ opacity: card5, transform: `translateY(${(1 - card5) * 24}px)` }}>
          <Tile kicker="Bước 1: cùng bộ ảnh" text="Chạy trên đúng một bộ ảnh, không đổi file giữa chừng" />
        </div>
        <div style={{ opacity: card6, transform: `translateY(${(1 - card6) * 24}px)` }}>
          <Tile kicker="Bước 2: cùng mức chất lượng" text="Cài cùng một mức chất lượng cho cả hai bộ nén" />
        </div>
        <div style={{ opacity: card7, transform: `translateY(${(1 - card7) * 24}px)` }}>
          <Tile
            kicker="Bước 3: đo cả bộ, không đo một file"
            text="Cộng thời gian chạy và dung lượng của cả bộ ảnh"
            accent={C.correctHi}
          />
        </div>
        <div style={{ opacity: card8, transform: `translateY(${(1 - card8) * 24}px)` }}>
          <Tile kicker="Bước 4: chạy trên chính máy của bạn" text="Số lệch bao nhiêu tuỳ CPU và bộ ảnh của bạn" accent={C.amber} />
        </div>
      </div>
    </Stage>
  );
};
