import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Terminal } from "../components/Terminal";
import { C, FOOT, LEN, sans, serif, serifItalic } from "../theme";
import {
  BigValue,
  Black,
  ChapterCard,
  Film,
  Rule,
  Safe,
  Stamp,
  appear,
  slam,
} from "../components/Doc";

// ============================================================================
// s8 — TURNING POINT / DROP (75.94s – 85.83s, 594f)
// Short chapter card, then quick cuts on beats: networks -> 1/3 -> command ->
// 6x -> command.
// ============================================================================
export const S8_CUTS = [67, 187, 277, 397, 487, LEN.s8];
const CMD_STEMS = "stem-fission one.flac two.mp3 --stems vocals --quality medium";
const CMD_SMALL = "stem-fission song.wav --model v1-Small --output-dir stems";

export const Scene8Turn: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S8_CUTS[0]}>
      <ChapterCard
        chapter="Chương 3"
        title="Tốc độ"
        subtitle="Điểm ngoặt: một mạng cho mỗi stem"
        accent={C.amber}
      />
    </Sequence>
    <Sequence from={S8_CUTS[0]} durationInFrames={S8_CUTS[1] - S8_CUTS[0]}>
      <S8Networks />
    </Sequence>
    <Sequence from={S8_CUTS[1]} durationInFrames={S8_CUTS[2] - S8_CUTS[1]}>
      <S8OneThird />
    </Sequence>
    <Sequence from={S8_CUTS[2]} durationInFrames={S8_CUTS[3] - S8_CUTS[2]}>
      <S8Cmd1 len={S8_CUTS[3] - S8_CUTS[2]} />
    </Sequence>
    <Sequence from={S8_CUTS[3]} durationInFrames={S8_CUTS[4] - S8_CUTS[3]}>
      <S8Six />
    </Sequence>
    <Sequence from={S8_CUTS[4]} durationInFrames={S8_CUTS[5] - S8_CUTS[4]}>
      <S8Cmd2 len={S8_CUTS[5] - S8_CUTS[4]} />
    </Sequence>
  </AbsoluteFill>
);

const S8_STEMS = [
  { name: "vocals", color: C.vocals, at: 6 },
  { name: "bass", color: C.bass, at: 24 },
  { name: "drums", color: C.drums, at: 42 },
  { name: "other", color: C.other, at: 60 },
];

// Tiny network glyph: one input, one output, one hidden node per stem.
const NetGlyph: React.FC<{ color: string; size?: number }> = ({ color, size = 96 }) => (
  <svg width={size} height={56} viewBox="0 0 96 56" style={{ flexShrink: 0 }}>
    {[10, 28, 46].map((y) => (
      <line key={y} x1={10} y1={y} x2={48} y2={28} stroke={color} strokeWidth={2} opacity={0.65} />
    ))}
    {[10, 28, 46].map((y) => (
      <line key={`o${y}`} x1={48} y1={28} x2={86} y2={y} stroke={color} strokeWidth={2} opacity={0.65} />
    ))}
    {[10, 28, 46].map((y) => (
      <circle key={`i${y}`} cx={10} cy={y} r={4.5} fill={color} />
    ))}
    {[10, 28, 46].map((y) => (
      <circle key={`oo${y}`} cx={86} cy={y} r={4.5} fill={color} />
    ))}
    <circle cx={48} cy={28} r={8} fill={color} />
  </svg>
);

const S8Networks: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 10, 10) }}>
        <Stamp color={C.inkSoft}>v1-Large · kiến trúc</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          style={{
            ...appear(frame, 2, 12, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.06,
            color: C.ink,
            textWrap: "balance",
            marginBottom: 16,
          }}
        >
          Mỗi stem một mạng riêng
        </div>
        {S8_STEMS.map((s) => (
          <div
            key={s.name}
            style={{
              ...appear(frame, s.at, 10, 16),
              display: "flex",
              alignItems: "center",
              gap: 20,
              height: 78,
            }}
          >
            <div style={{ width: 9, height: 54, backgroundColor: s.color, borderRadius: 4 }} />
            <span
              style={{
                fontFamily: serif,
                fontWeight: 700,
                fontSize: 58,
                color: C.ink,
                width: 200,
              }}
            >
              {s.name}
            </span>
            <NetGlyph color={s.color} size={100} />
            <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.inkMuted }}>
              mạng riêng
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          ...appear(frame, 84, 12, 12),
          fontFamily: serifItalic,
          fontSize: 42,
          color: C.inkSoft,
          textWrap: "pretty",
        }}
      >
        v1-Small tách cả 4 stem cùng lúc
      </div>
    </Black>
  );
};

const S8OneThird: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "center", gap: 22 }}>
      <Stamp color={C.inkMuted}>v1-Large · chọn stem</Stamp>
      <div style={slam(frame, 2, 12)}>
        <BigValue value="1/3" size={330} color={C.blue} />
      </div>
      <Rule start={8} color={C.blue} thickness={3} width={140} />
      <div
        style={{
          ...appear(frame, 8, 12, 14),
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 66,
          lineHeight: 1.1,
          color: C.ink,
          textWrap: "balance",
        }}
      >
        thời gian khi chỉ tách vocals
      </div>
      <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 38, color: C.inkMuted }}>
        Một mạng cho mỗi stem
      </div>
    </Black>
  );
};

const S8Cmd1: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.mixer} len={len} objectPosition="50% 42%" dim={0.58}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 10, 12), display: "flex", flexDirection: "column", gap: 10 }}>
          <Stamp color={C.inkSoft}>Chọn stem · nhanh hơn</Stamp>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 64, color: C.ink }}>
            Chỉ tách vocals
          </div>
        </div>
        <div style={appear(frame, 0, 6, 8)}>
          <Terminal
            cmds={[CMD_STEMS]}
            width={767}
            fontSize={40}
            minHeight={270}
            bg="rgba(8,10,13,0.92)"
            fg={C.ink}
            accent={C.amber}
          />
        </div>
      </Safe>
    </Film>
  );
};

const S8Six: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "center", gap: 20 }}>
      <Stamp color={C.inkMuted}>Chất lượng xuất · v1-Large</Stamp>
      <div style={slam(frame, 4, 12)}>
        <BigValue value="6×" size={310} color={C.amber} />
      </div>
      <Rule start={8} color={C.amber} thickness={3} width={140} />
      <div
        style={{
          ...appear(frame, 8, 12, 14),
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 64,
          lineHeight: 1.1,
          color: C.ink,
          textWrap: "balance",
        }}
      >
        highest chậm hơn medium
      </div>
      <div
        style={{
          ...appear(frame, 26, 12, 12),
          fontFamily: serifItalic,
          fontSize: 42,
          lineHeight: 1.3,
          color: C.inkSoft,
        }}
      >
        medium 1× · high 3× · highest 6×
      </div>
      <div
        style={{
          ...appear(frame, 34, 12, 12),
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 36,
          color: C.inkMuted,
        }}
      >
        highest: 3 lượt · 4 chunk mỗi mẫu
      </div>
    </Black>
  );
};

const S8Cmd2: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.typing} len={len} trimBeforeSec={7} objectPosition="50% 50%" dim={0.56}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 10, 12), display: "flex", flexDirection: "column", gap: 10 }}>
          <Stamp color={C.inkSoft}>v1-Small · tách chung 4 stem</Stamp>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 56,
              lineHeight: 1.06,
              color: C.ink,
              textWrap: "balance",
            }}
          >
            v1-Small mặc định medium
          </div>
        </div>
        <div style={appear(frame, 0, 6, 8)}>
          <Terminal
            cmds={[CMD_SMALL]}
            width={767}
            fontSize={40}
            minHeight={270}
            bg="rgba(8,10,13,0.92)"
            fg={C.ink}
            accent={C.amber}
          />
        </div>
      </Safe>
    </Film>
  );
};
