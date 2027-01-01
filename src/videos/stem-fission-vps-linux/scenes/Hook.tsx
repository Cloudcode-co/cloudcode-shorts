import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { BRAND_SPACE, Brand, easeOut } from "../../../kit";
import {
  AV,
  C,
  FOOT,
  LEN,
  serif,
  serifItalic,
  sans,
} from "../theme";
import {
  BigValue,
  Black,
  ChapterCard,
  Film,
  LowerThird,
  RepoMark,
  Rule,
  Safe,
  Stamp,
  appear,
  slam,
} from "../components/Doc";

// ============================================================================
// s1 — HOOK CHAPTER (0.00s – 6.30s, 378f)
// Title card -> huge "7 GB" plate -> footage + lower-third.
// ============================================================================
const S1_CARD = 84;
const S1_PLATE = 232;

export const Scene1Hook: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S1_CARD}>
      <ChapterCard
        chapter="Chương 1"
        title="Một model tách nhạc mới"
        subtitle="Meta mở mã nguồn Stem Fission"
        accent={C.blue}
        topReserve={BRAND_SPACE}
      />
      <Brand />
    </Sequence>
    <Sequence from={S1_CARD} durationInFrames={S1_PLATE - S1_CARD}>
      <S1Number />
    </Sequence>
    <Sequence from={S1_PLATE} durationInFrames={LEN.s1 - S1_PLATE}>
      <S1Film len={LEN.s1 - S1_PLATE} />
    </Sequence>
  </AbsoluteFill>
);

const S1Number: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 2, 14, 14), display: "flex", alignItems: "center", gap: 20 }}>
        <RepoMark file={AV.meta} size={80} />
        <div>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 44, color: C.ink }}>
            facebookresearch/stem-fission
          </div>
          <Stamp>23/12/2026 · repo mới</Stamp>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={slam(frame, 4, 14)}>
          <BigValue value="7" unit="GB" size={340} color={C.ink} unitColor={C.blue} />
        </div>
        <Rule start={12} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 14, 16, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 68,
            lineHeight: 1.1,
            color: C.ink,
          }}
        >
          VRAM ở bf16
        </div>
      </div>

      <div style={{ ...appear(frame, 22, 16, 14), display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 46, color: C.inkSoft }}>
          v1-Large (mặc định)
        </div>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 38, color: C.inkMuted }}>
          1034M tham số · 4.1 GB lưu trữ
        </div>
      </div>
    </Black>
  );
};

const S1Film: React.FC<{ len: number }> = ({ len }) => (
  <Film clip={FOOT.devNight} len={len} objectPosition="52% 46%" dim={0.44}>
    <Safe style={{ justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <RepoMark file={AV.meta} size={72} />
        <div>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
            Stem Fission
          </div>
          <Stamp>facebookresearch · 23/12/2026</Stamp>
        </div>
      </div>
      <LowerThird
        headline="7 GB VRAM, thay Demucs?"
        subline="1034M tham số · 4.1 GB lưu trữ · 7 GB VRAM bf16"
        accent={C.blue}
        delay={6}
        size={78}
      />
    </Safe>
  </Film>
);

// ============================================================================
// s2 — 4 STEMS, MIT (6.30s – 17.73s, 686f)
// Footage (singer) + stem ledger -> black MIT plate.
// ============================================================================
const S2_CUT = 300;

export const Scene2Stems: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S2_CUT}>
      <S2StemsFilm len={S2_CUT} />
    </Sequence>
    <Sequence from={S2_CUT} durationInFrames={LEN.s2 - S2_CUT}>
      <S2Mit />
    </Sequence>
  </AbsoluteFill>
);

const STEM_ROWS = [
  { name: "vocals", note: "giọng hát", color: C.vocals, at: 100 },
  { name: "bass", note: "bass", color: C.bass, at: 142 },
  { name: "drums", note: "trống", color: C.drums, at: 182 },
  { name: "other", note: "nhạc cụ khác", color: C.other, at: 222 },
];

const S2StemsFilm: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.singer} len={len} objectPosition="50% 28%" dim={0.44}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, alignSelf: "flex-end" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink }}>
              Stem Fission
            </div>
            <Stamp>facebookresearch · 23/12/2026</Stamp>
          </div>
          <RepoMark file={AV.meta} size={72} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {STEM_ROWS.map((row) => (
            <div
              key={row.name}
              style={{
                ...appear(frame, row.at, 12, 22),
                display: "flex",
                alignItems: "center",
                gap: 22,
                height: 104,
              }}
            >
              <div style={{ width: 10, height: 74, backgroundColor: row.color, borderRadius: 4 }} />
              <span
                style={{
                  fontFamily: serif,
                  fontWeight: 800,
                  fontSize: 86,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  color: C.ink,
                }}
              >
                {row.name}
              </span>
              <span
                style={{
                  fontFamily: serifItalic,
                  fontSize: 40,
                  color: C.inkSoft,
                  marginLeft: 4,
                }}
              >
                {row.note}
              </span>
            </div>
          ))}
        </div>

        <LowerThird headline="Tách bài hát thành 4 stem" accent={C.blue} delay={4} />
      </Safe>
    </Film>
  );
};

const S2Mit: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
      <div style={{ ...appear(frame, 2, 14, 14), display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <RepoMark file={AV.meta} size={104} />
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 44, color: C.ink }}>
          facebookresearch/stem-fission
        </div>
        <Stamp>Meta mở mã nguồn</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ ...slam(frame, 22, 14), transformOrigin: "center" }}>
          <BigValue value="MIT" size={300} color={C.blue} />
        </div>
        <Rule start={26} color={C.rule} width="100%" />
        <div
          style={{
            ...appear(frame, 34, 16, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.12,
            color: C.ink,
          }}
        >
          Mã nguồn mở,
          <br />
          giấy phép MIT
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", alignSelf: "center", gap: 14 }}>
        <div
          style={{
            ...appear(frame, 150, 14, 18),
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: C.blue }} />
          <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 48, color: C.ink }}>
            Repo mới · 23/12/2026
          </span>
        </div>
        <div
          style={{
            ...appear(frame, 238, 14, 18),
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: C.amber }} />
          <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 48, color: C.ink }}>
            Chưa có release
          </span>
        </div>
        <div
          style={{
            ...appear(frame, 268, 14, 12),
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 38,
            color: C.inkMuted,
          }}
        >
          1.129 sao trên GitHub · Python
        </div>
      </div>
    </Black>
  );
};

// ============================================================================
// s3 — 8-SECOND CHUNKS (17.73s – 25.95s, 493f)
// Footage (waveform) + overlapping chunk diagram -> black "8 giây" plate.
// ============================================================================
const S3_CUT = 290;

export const Scene3Chunks: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S3_CUT}>
      <S3ChunksFilm len={S3_CUT} />
    </Sequence>
    <Sequence from={S3_CUT} durationInFrames={LEN.s3 - S3_CUT}>
      <S3Eight />
    </Sequence>
  </AbsoluteFill>
);

const S3ChunksFilm: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.waveform} len={len} objectPosition="50% 50%" dim={0.48}>
      <Safe style={{ justifyContent: "space-between" }}>
        <Stamp color={C.inkSoft} style={{ marginTop: 4 }}>
          Cách model đọc bài hát
        </Stamp>

        <div
          style={{
            ...appear(frame, 2, 14, 18),
            backgroundColor: "rgba(5,6,7,0.8)",
            border: `1px solid ${C.rule}`,
            borderRadius: 14,
            padding: "26px 26px 24px",
          }}
        >
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.inkMuted }}>
            Bài hát
          </div>
          <div style={{ position: "relative", height: 132, marginTop: 18 }}>
            {[0, 1, 2, 3].map((i) => {
              const p = interpolate(frame, [42 + i * 32, 56 + i * 32], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: easeOut,
              });
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: i * 146,
                    top: 6,
                    width: 272,
                    height: 76,
                    borderRadius: 10,
                    border: `2px solid ${C.blue}`,
                    backgroundColor: `rgba(62, 155, 255, ${0.1 + i * 0.07})`,
                    opacity: p,
                    transform: `translateX(${(1 - p) * 26}px)`,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 18,
                    boxSizing: "border-box",
                    fontFamily: serif,
                    fontWeight: 600,
                    fontSize: 40,
                    color: C.ink,
                  }}
                >
                  8 giây
                </div>
              );
            })}
          </div>
          <div
            style={{
              ...appear(frame, 150, 16, 14),
              marginTop: 14,
              fontFamily: serifItalic,
              fontSize: 42,
              color: C.ink,
            }}
          >
            Chồng lên nhau, vẫn giữ ngữ cảnh
          </div>
        </div>

        <LowerThird
          headline="Đoạn 8 giây, chồng lên nhau"
          subline="Mỗi đoạn vẫn giữ ngữ cảnh quanh nó"
          accent={C.blue}
          delay={4}
        />
      </Safe>
    </Film>
  );
};

const S3Eight: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 2, 14, 14) }}>
        <Stamp color={C.inkMuted} style={{ fontSize: 44 }}>
          v1-Large
        </Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={slam(frame, 4, 14)}>
          <BigValue value="8" unit="giây" size={360} color={C.ink} unitColor={C.blue} />
        </div>
        <Rule start={10} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 16, 16, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.12,
            color: C.ink,
          }}
        >
          Mỗi đoạn, chồng nhau để giữ ngữ cảnh
        </div>
      </div>

      <div style={{ ...appear(frame, 26, 16, 16), display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink, textWrap: "balance" }}>
          v1-Large tinh chỉnh qua nhiều lượt
        </div>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 38, color: C.inkMuted }}>
          Ước lượng lại qua từng lượt cho mỗi đoạn
        </div>
      </div>
    </Black>
  );
};
