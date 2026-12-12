import { AbsoluteFill } from "remotion";
import { SAFE } from "../../../kit";
import { C, a, label } from "../palette";
import { Draw, Label, Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";
import { Footage } from "../footage";

// s3: Protect finds Keystone on the LAN and adopts it like a real device,
// over the security-camera footage. Not Ubiquiti's hardware: a community build.
// A vertical flow — Keystone, LAN, Protect, adopt — with each step clearly
// separated so no border, leader or label ever crosses another.
const CX = 540;
const BW = 360;
const BX = CX - BW / 2;

const Box: React.FC<{
  top: number;
  border: string;
  p: number;
  children: React.ReactNode;
}> = ({ top, border, p, children }) => (
  <div style={{ position: "absolute", left: BX, top, ...enter(p, 22) }}>
    <div
      style={{
        border: `4px solid ${border}`,
        padding: "24px 30px",
        width: BW,
        boxSizing: "border-box",
        textAlign: "center",
        fontFamily: label,
        background: C.deep,
      }}
    >
      {children}
    </div>
  </div>
);

export const Adopt: React.FC<{ len: number }> = ({ len }) => {
  const node = useIn(4, 16);
  const adopt = useIn(44, 16);
  const done = useIn(62, 16);
  const note = useIn(76, 14);

  const y1 = 460; // Keystone box top
  const y2 = 760; // Protect box top
  const y3 = 1060; // adopt box top

  return (
    <AbsoluteFill>
      <Footage src={a("footage/security-camera-on-house-wall-pixabay-241933.mp4")} duration={50} trim={8} />
      <Sheet grid={false}>
        <Headline>Protect adopt như đồ thật</Headline>

        <Box top={y1} border={C.line} p={node}>
          <div style={{ fontWeight: 700, fontSize: 46, color: C.line }}>Keystone</div>
        </Box>

        {/* LAN connector between Keystone and Protect. */}
        <Draw from={{ x: CX, y: y1 + 118 }} to={{ x: CX, y: y2 - 60 }} delay={20} color={C.accent} tick />
        <Label at={{ x: CX + 24, y: y1 + 150 }} delay={26} color={C.accent} size={36}>
          LAN
        </Label>
        <Label at={{ x: CX - 24, y: y1 + 210 }} delay={32} color={C.faint} size={34} anchor="right" align="right">
          tự thấy trong mạng LAN
        </Label>

        <Box top={y2} border={C.accent} p={adopt}>
          <div style={{ fontWeight: 700, fontSize: 46, color: C.line }}>Protect</div>
        </Box>

        {/* Adopt step. */}
        <Draw from={{ x: CX, y: y2 + 118 }} to={{ x: CX, y: y3 - 60 }} delay={40} color={C.line} tick />
        <Label at={{ x: CX + 24, y: y2 + 150 }} delay={48} color={C.line} size={36}>
          adopt
        </Label>

        <Box top={y3} border={C.faint} p={done}>
          <div style={{ fontWeight: 700, fontSize: 42, color: C.line }}>adopt</div>
          <div style={{ fontWeight: 400, fontSize: 32, color: C.faint, marginTop: 6 }}>như thiết bị thật</div>
        </Box>

        {/* The not-Ubiquiti note, its own stamped plate. */}
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            right: SAFE.right,
            top: y3 + 160,
            ...enter(note, 16),
            border: `3px solid ${C.warn}`,
            padding: "22px 28px",
            fontFamily: label,
            fontWeight: 600,
            fontSize: 40,
            lineHeight: 1.25,
            color: C.warn,
            textWrap: "balance",
          }}
        >
          Dự án cộng đồng — không phải hàng chính hãng của Ubiquiti.
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};
