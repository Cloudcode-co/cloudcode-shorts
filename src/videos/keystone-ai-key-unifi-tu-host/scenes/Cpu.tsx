import { AbsoluteFill } from "remotion";
import { SAFE } from "../../../kit";
import { C, a, label } from "../palette";
import { Draw, Label, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";
import { Footage } from "../footage";

// s8: CPU is enough — 7 cameras ≈ 3.5–4.5 GiB RAM, ~1.6 GB models on first
// run. Two dimension lines read the RAM range off a bar over the server-room
// footage, and a second callout sizes the download.
const LEFT = SAFE.left;

export const Cpu: React.FC<{ len: number }> = ({ len }) => {
  const bar = useIn(8, 18);
  const lo = useIn(30, 18);
  const hi = useIn(42, 18);
  const gb = useIn(58, 16);

  const barX = LEFT + 60;
  const barW = 1080 - SAFE.left - SAFE.right - 120;
  const barY = SAFE.top + 330;

  return (
    <AbsoluteFill>
      <Footage src={a("footage/server-room-blinking-lights-pixabay-14900.mp4")} duration={24} trim={2} />
      <Sheet grid={false}>
        <Headline>CPU chạy được</Headline>

        {/* RAM range bar. */}
        <div style={{ position: "absolute", left: barX, top: barY + 60, ...enter(bar, 20) }}>
          <div
            style={{
              width: barW,
              height: 34,
              background: C.deep,
              border: `3px solid ${C.line}`,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                height: "100%",
                width: `${(4.5 / 8) * 100}%`,
                background: C.accent,
              }}
            />
          </div>
          {/* 0 and 8 GiB ticks */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
            <span style={{ fontFamily: label, fontWeight: 600, fontSize: 32, color: C.faint }}>0</span>
            <span style={{ fontFamily: label, fontWeight: 600, fontSize: 32, color: C.faint }}>8 GiB</span>
          </div>
        </div>

        {/* Low and high dimension. */}
        <Draw from={{ x: barX + (3.5 / 8) * barW, y: barY }} to={{ x: barX + (3.5 / 8) * barW, y: barY + 40 }} delay={30} color={C.amber} tick />
        <Draw from={{ x: barX + (4.5 / 8) * barW, y: barY }} to={{ x: barX + (4.5 / 8) * barW, y: barY + 40 }} delay={42} color={C.amber} tick />

        <div style={{ position: "absolute", left: barX + (3.5 / 8) * barW - 150, top: barY - 90, ...enter(lo, 18) }}>
          <div style={{ fontFamily: label, fontWeight: 700, fontSize: 48, color: C.amber }}>3,5 GiB</div>
        </div>
        <div style={{ position: "absolute", left: barX + (4.5 / 8) * barW + 20, top: barY - 90, ...enter(hi, 18) }}>
          <div style={{ fontFamily: label, fontWeight: 700, fontSize: 48, color: C.amber }}>4,5 GiB</div>
        </div>

        <Label at={{ x: barX, y: barY + 150 }} delay={48} color={C.faint} size={38}>
          RAM cho 7 camera
        </Label>

        {/* Model download. */}
        <div
          style={{
            position: "absolute",
            left: LEFT,
            right: SAFE.right,
            bottom: SAFE.bottom + 60,
            ...enter(gb, 18),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ fontFamily: label, fontWeight: 700, fontSize: 96, color: C.line }}>1,6 GB</div>
            <div style={{ fontFamily: label, fontWeight: 600, fontSize: 44, color: C.faint, maxWidth: 360 }}>
              model tải lần đầu
            </div>
          </div>
          <div
            style={{
              ...enter(useIn(66, 14), 12),
              fontFamily: label,
              fontWeight: 600,
              fontSize: 34,
              color: C.accent,
              marginTop: 12,
            }}
          >
            chạy CPU vẫn được, không cần GPU
          </div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
