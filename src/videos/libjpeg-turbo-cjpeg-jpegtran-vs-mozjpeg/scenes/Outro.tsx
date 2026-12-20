import { useCurrentFrame } from "remotion";
import { C, display } from "../palette";
import { AT } from "../timing";
import { FootageScreen } from "../footage";
import { Panel, Stage, Tile, p, usePump } from "../set";

// Shot 5 — scenes 9..10 grouped: the takeaway and sign-off. The sysadmin
// laptop clip returns for "measure it on your own images", then the three
// apt steps tile in, then the save-and-follow line closes the video.
export const Outro: React.FC<{ start: number }> = ({ start }) => {
  const frame = useCurrentFrame();
  const pump = usePump(start, 0.35);

  const t9 = AT.out.s9;
  const t10 = AT.out.s10;

  const panel = p(frame, 0, 12);
  const clip = p(frame, 10, 14);
  const steps = p(frame, t9 + 8, 14);
  const cta = p(frame, t10 + 6, 16);

  return (
    <Stage pump={pump}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
        <div style={{ opacity: panel, transform: `translateY(${(1 - panel) * 20}px)` }}>
          <Panel text="apt có sẵn, tự đo trên ảnh mình" size={50} />
        </div>
        <div style={{ opacity: clip, transform: `translateY(${(1 - clip) * 22}px)` }}>
          <FootageScreen
            file="footage/sysadmin-laptop-terminal-pixabay-10822.mp4"
            height={300}
            dim={0.2}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: steps,
            transform: `translateY(${(1 - steps) * 24}px)`,
          }}
        >
          <Tile text="apt: cjpeg + jpegtran" accent={C.gold} />
          <Tile text="Đối chiếu với mozjpeg trên đúng ảnh của mình" accent={C.correctHi} />
        </div>
        <div style={{ opacity: cta, transform: `translateY(${(1 - cta) * 20}px)` }}>
          <div
            style={{
              textAlign: "center",
              fontFamily: display,
              fontWeight: 800,
              fontSize: 58,
              lineHeight: 1.12,
              color: C.cream,
              textWrap: "balance",
            }}
          >
            Lưu video lại, rồi tự đo
          </div>
        </div>
      </div>
    </Stage>
  );
};
