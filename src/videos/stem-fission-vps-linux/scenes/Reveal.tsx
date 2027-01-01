import { siHuggingface } from "simple-icons";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { easeOut } from "../../../kit";
import { AV, C, FOOT, LEN, sans, serif, serifItalic } from "../theme";
import {
  BigValue,
  Black,
  ChapterCard,
  Film,
  GlyphChip,
  LowerThird,
  RepoMark,
  Rule,
  Safe,
  Stamp,
  appear,
  slam,
} from "../components/Doc";

// ============================================================================
// s9 — EVIDENCE (85.83s – 102.37s, 992f) — Reveal chapter opens
// Title card -> supervised learning footage -> PupuM2D plate -> 14.97 dB plate.
// ============================================================================
const S9_CUTS = [72, 284, 644, LEN.s9];

export const Scene9Evidence: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S9_CUTS[0]}>
      <ChapterCard
        chapter="Chương 4"
        title="Bằng chứng"
        subtitle="Cách model học và con số trên MUSDB18-HQ"
        accent={C.blue}
      />
    </Sequence>
    <Sequence from={S9_CUTS[0]} durationInFrames={S9_CUTS[1] - S9_CUTS[0]}>
      <S9Supervised len={S9_CUTS[1] - S9_CUTS[0]} />
    </Sequence>
    <Sequence from={S9_CUTS[1]} durationInFrames={S9_CUTS[2] - S9_CUTS[1]}>
      <S9Pupu />
    </Sequence>
    <Sequence from={S9_CUTS[2]} durationInFrames={S9_CUTS[3] - S9_CUTS[2]}>
      <S9Score />
    </Sequence>
  </AbsoluteFill>
);

const MergeLines: React.FC<{ p: number }> = ({ p }) => (
  <svg width={84} height={120} viewBox="0 0 84 120" style={{ flexShrink: 0 }}>
    {[30, 90].map((y) => (
      <line
        key={y}
        x1={0}
        y1={y}
        x2={84}
        y2={60}
        stroke={C.blue}
        strokeWidth={3}
        strokeDasharray={220}
        strokeDashoffset={220 * (1 - p)}
        opacity={0.85}
      />
    ))}
  </svg>
);

const S9Supervised: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const lineP = interpolate(frame, [40, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <Film clip={FOOT.band} len={len} objectPosition="50% 45%" dim={0.5}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 12, 12) }}>
          <Stamp color={C.inkSoft}>Cách học thông thường</Stamp>
        </div>

        <div
          style={{
            ...appear(frame, 2, 14, 18),
            display: "flex",
            alignItems: "center",
            gap: 14,
            alignSelf: "flex-start",
            backgroundColor: "rgba(5,6,7,0.82)",
            border: `1px solid ${C.rule}`,
            borderRadius: 14,
            padding: "28px 22px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ ...appear(frame, 4, 12, 12), fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink, whiteSpace: "nowrap" }}>
              Bài hát
            </div>
            <div style={{ ...appear(frame, 46, 12, 12), fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.blue, whiteSpace: "nowrap" }}>
              Stem tách sẵn
            </div>
          </div>
          <MergeLines p={lineP} />
          <div style={{ ...appear(frame, 82, 12, 12), display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 44, color: C.ink, whiteSpace: "nowrap" }}>
              Model
            </span>
            <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 34, color: C.inkMuted, whiteSpace: "nowrap" }}>
              học có giám sát
            </span>
          </div>
        </div>

        <LowerThird
          headline="Học có giám sát cần stem tách sẵn"
          accent={C.blue}
          delay={4}
          size={66}
        />
      </Safe>
    </Film>
  );
};

const S9Pupu: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 12, 12) }}>
        <Stamp color={C.inkSoft}>Mô hình nền tự giám sát</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={slam(frame, 8, 14)}>
          <BigValue value="PupuM2D" size={152} color={C.blue} />
        </div>
        <Rule start={14} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 148, 16, 18),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 70,
            lineHeight: 1.08,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Học trên hàng triệu bài hát
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Rule start={238} color={C.rule} width="100%" />
        <div
          style={{
            ...appear(frame, 240, 16, 18),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 62,
            lineHeight: 1.1,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Không cần stem tách sẵn
        </div>
        <div
          style={{
            ...appear(frame, 252, 16, 12),
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 38,
            lineHeight: 1.35,
            color: C.inkMuted,
          }}
        >
          Khác với học có giám sát
        </div>
      </div>
    </Black>
  );
};

const SCORE_ROWS = [
  { name: "vocals", value: 15.3, color: C.vocals, at: 92 },
  { name: "drums", value: 16.84, color: C.drums, at: 108 },
  { name: "bass", value: 15.68, color: C.bass, at: 124 },
  { name: "other", value: 12.05, color: C.other, at: 140 },
];

const ScoreRow: React.FC<{
  name: string;
  value: number;
  color: string;
  at: number;
}> = ({ name, value, color, at }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        height: 62,
        opacity: interpolate(frame, [at, at + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <span style={{ width: 132, fontFamily: sans, fontWeight: 500, fontSize: 38, color: C.inkSoft }}>
        {name}
      </span>
      <div
        style={{
          flex: 1,
          height: 16,
          borderRadius: 8,
          backgroundColor: "rgba(255,255,255,0.1)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(value / 18) * p * 100}%`,
            height: "100%",
            borderRadius: 8,
            backgroundColor: color,
          }}
        />
      </div>
      <span
        style={{
          width: 122,
          textAlign: "right",
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 46,
          color: C.ink,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value.toFixed(2)}
      </span>
    </div>
  );
};

const S9Score: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 10, 10) }}>
        <Stamp color={C.inkSoft}>17/12/2026 · arXiv 2612.27694</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={slam(frame, 40, 14)}>
          <BigValue value="14.97" unit="dB" size={212} color={C.ink} unitColor={C.blue} />
        </div>
        <Rule start={46} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 52, 14, 14),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 56,
            lineHeight: 1.1,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          cSDR trung bình trên MUSDB18-HQ
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {SCORE_ROWS.map((r) => (
          <ScoreRow key={r.name} {...r} />
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Rule start={176} color={C.rule} width="100%" />
        <div
          style={{
            ...appear(frame, 178, 14, 12),
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <span style={{ fontFamily: serifItalic, fontSize: 42, color: C.inkSoft }}>
            museval chung: 14.48 dB
          </span>
          <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.inkMuted }}>
            4 stem
          </span>
        </div>
      </div>
    </Black>
  );
};

// ============================================================================
// s10 — NO HEAD-TO-HEAD (102.37s – 119.78s, 1045f)
// Footage (producer) with question -> caution plate -> alternatives board.
// ============================================================================
const S10_CUTS = [270, 570, LEN.s10];

export const Scene10Compare: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S10_CUTS[0]}>
      <S10Question len={S10_CUTS[0]} />
    </Sequence>
    <Sequence from={S10_CUTS[0]} durationInFrames={S10_CUTS[1] - S10_CUTS[0]}>
      <S10Caution />
    </Sequence>
    <Sequence from={S10_CUTS[1]} durationInFrames={S10_CUTS[2] - S10_CUTS[1]}>
      <S10Board />
    </Sequence>
  </AbsoluteFill>
);

const S10_MARKS = [
  { file: AV.meta, name: "Stem Fission", color: C.blue, at: 4 },
  { file: AV.meta, name: "Demucs", color: C.ink, at: 16 },
  { file: AV.spleeter, name: "Spleeter", color: C.violet, at: 28 },
];

const S10Question: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.producer} len={len} objectPosition="50% 32%" dim={0.46}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Stamp color={C.inkSoft}>Câu hỏi</Stamp>
          <div style={{ display: "flex", gap: 14 }}>
            {S10_MARKS.map((m) => (
              <div
                key={m.name}
                style={{
                  ...appear(frame, m.at, 12, 14),
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <RepoMark file={m.file} size={70} />
                <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 40, color: m.color }}>
                  {m.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <LowerThird
          headline="Chưa có bảng đấu trực tiếp"
          subline="Chưa so trực tiếp Stem Fission với Demucs hay Spleeter"
          accent={C.blue}
          delay={4}
          size={72}
        />
      </Safe>
    </Film>
  );
};

const S10Caution: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 12, 12) }}>
        <Stamp color={C.inkSoft}>Stem Fission · MUSDB18-HQ</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={slam(frame, 78, 14)}>
          <BigValue value="14.97" unit="dB" size={196} color={C.ink} unitColor={C.blue} />
        </div>
        <Rule start={84} color={C.amber} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 148, 16, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 70,
            lineHeight: 1.08,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Đừng coi là thắng tuyệt đối
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Rule start={2} color={C.rule} width="100%" />
        <div
          style={{
            ...appear(frame, 4, 14, 14),
            fontFamily: serifItalic,
            fontSize: 46,
            lineHeight: 1.25,
            color: C.amber,
            textWrap: "balance",
          }}
        >
          Nguồn không có bảng so sánh trực tiếp
        </div>
        <div
          style={{
            ...appear(frame, 12, 14, 12),
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 38,
            color: C.inkMuted,
          }}
        >
          Không có điểm Demucs hay Spleeter trên cùng bộ test
        </div>
      </div>
    </Black>
  );
};

const S10Board: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ ...appear(frame, 0, 10, 10) }}>
          <Stamp color={C.inkSoft}>01/01/2027 · GitHub</Stamp>
        </div>
        <div
          style={{
            ...appear(frame, 2, 12, 14),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 68,
            lineHeight: 1.04,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Các lựa chọn đang có
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {/* Spleeter */}
        <div
          style={{
            ...appear(frame, 10, 12, 14),
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "20px 0",
            borderTop: `1px solid ${C.rule}`,
          }}
        >
          <RepoMark file={AV.spleeter} size={84} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink }}>
              Spleeter
            </span>
            <span style={{ fontFamily: serifItalic, fontSize: 42, color: C.violet }}>
              v2.3.0 · 2021
            </span>
          </div>
          <span
            style={{
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 38,
              color: C.inkMuted,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            28.594 sao
          </span>
        </div>

        {/* Demucs + who uses it */}
        <div
          style={{
            ...appear(frame, 150, 12, 14),
            display: "flex",
            flexDirection: "column",
            padding: "20px 0 14px",
            borderTop: `1px solid ${C.rule}`,
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <RepoMark file={AV.meta} size={84} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.ink }}>
                Demucs
              </span>
              <span style={{ fontFamily: serifItalic, fontSize: 40, color: C.inkSoft }}>
                dùng trong công cụ khác
              </span>
            </div>
            <span
              style={{
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 38,
                color: C.inkMuted,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              10.468 sao
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingLeft: 8 }}>
            <div
              style={{
                ...appear(frame, 184, 12, 12),
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <RepoMark file={AV.moseca} size={54} />
              <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 40, color: C.ink }}>
                Moseca dùng Demucs
              </span>
            </div>
            <div
              style={{
                ...appear(frame, 232, 12, 12),
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <RepoMark file={AV.separator} size={54} />
              <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 38, color: C.ink }}>
                python-audio-separator gói Demucs
              </span>
            </div>
          </div>
        </div>

        {/* UVR6 */}
        <div
          style={{
            ...appear(frame, 322, 12, 14),
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "20px 0",
            borderTop: `1px solid ${C.rule}`,
          }}
        >
          <RepoMark file={AV.uvr} size={84} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 50, color: C.ink }}>
              UVR6
            </span>
            <span style={{ fontFamily: serifItalic, fontSize: 36, color: C.inkSoft, whiteSpace: "nowrap" }}>
              Ultimate Vocal Remover
            </span>
          </div>
          <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 38, color: C.amber, whiteSpace: "nowrap" }}>
            Linux: chưa có
          </span>
        </div>
      </div>

      <div style={{ height: 1 }} />
    </Black>
  );
};

// ============================================================================
// s11 — AUTHOR CLAIMS (119.78s – 130.87s, 665f)
// Footage (listening desk) + claim -> "chưa tối ưu tốc độ" plate -> UVR6 Linux.
// ============================================================================
const S11_CUTS = [360, 520, LEN.s11];

export const Scene11Claims: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S11_CUTS[0]}>
      <S11Quote len={S11_CUTS[0]} />
    </Sequence>
    <Sequence from={S11_CUTS[0]} durationInFrames={S11_CUTS[1] - S11_CUTS[0]}>
      <S11Code />
    </Sequence>
    <Sequence from={S11_CUTS[1]} durationInFrames={S11_CUTS[2] - S11_CUTS[1]}>
      <S11Uvr />
    </Sequence>
  </AbsoluteFill>
);

const S11Quote: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const noteP = interpolate(frame, [242, 258], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <Film clip={FOOT.headphones} len={len} objectPosition="50% 50%" dim={0.44}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 12, 12), display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 44, color: C.ink }}>
            Stem Fission
          </div>
          <Stamp>Meta · facebookresearch</Stamp>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <LowerThird
            headline="Tuyên bố của tác giả"
            subline="Người nghe: ngang stem gốc (tác giả)"
            accent={C.blue}
            delay={4}
            size={82}
          />
          <div
            style={{
              opacity: noteP,
              transform: `translateY(${(1 - noteP) * 18}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              borderLeft: `4px solid ${C.amber}`,
              paddingLeft: 20,
            }}
          >
            <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 37, color: C.amber, textWrap: "balance" }}>
              Chưa kiểm chứng độc lập trong nguồn
            </span>
          </div>
        </div>
      </Safe>
    </Film>
  );
};

const S11Code: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 10, 10) }}>
        <Stamp color={C.inkSoft}>Code tham chiếu · v1-Large</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            ...slam(frame, 8, 12),
            fontFamily: serif,
            fontWeight: 800,
            fontSize: 84,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Code tham chiếu chưa tối ưu tốc độ
        </div>
        <Rule start={14} color={C.amber} thickness={3} width={140} />
      </div>

      <div style={{ ...appear(frame, 80, 14, 14), display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 56, color: C.ink }}>
          Chưa có tuned kernels
        </div>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 38, color: C.inkMuted, lineHeight: 1.35, textWrap: "balance" }}>
          Kernel tối ưu chưa có trong code
        </div>
      </div>
    </Black>
  );
};

const S11Uvr: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 10, 10), display: "flex", alignItems: "center", gap: 18 }}>
        <RepoMark file={AV.uvr} size={76} />
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 44, color: C.ink }}>
          Ultimate Vocal Remover 6
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={slam(frame, 4, 12)}>
          <span
            style={{
              fontFamily: serif,
              fontWeight: 800,
              fontSize: 148,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: C.amber,
            }}
          >
            UVR6
          </span>
        </div>
        <Rule start={10} color={C.amber} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 14, 14, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 78,
            lineHeight: 1.06,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Bản Linux: chưa có
        </div>
      </div>

      <div style={{ ...appear(frame, 24, 14, 12), fontFamily: serifItalic, fontSize: 42, color: C.inkSoft }}>
        Bản Linux ra sau bản Mac
      </div>
    </Black>
  );
};

// ============================================================================
// s12 — VPS CHECKLIST (130.87s – 141.80s, 656f)
// Footage (server room) + VPS/weights diagram -> copyright plate.
// ============================================================================
const S12_CUT = 420;

export const Scene12Vps: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S12_CUT}>
      <S12VpsFilm len={S12_CUT} />
    </Sequence>
    <Sequence from={S12_CUT} durationInFrames={LEN.s12 - S12_CUT}>
      <S12Copyright />
    </Sequence>
  </AbsoluteFill>
);

const S12VpsFilm: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const linkP = interpolate(frame, [60, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <Film clip={FOOT.tech} len={len} objectPosition="50% 50%" dim={0.44}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 12, 12) }}>
          <Stamp color={C.inkSoft}>Stem Fission trên VPS Linux</Stamp>
        </div>

        <div
          style={{
            ...appear(frame, 2, 14, 18),
            display: "flex",
            flexDirection: "column",
            gap: 20,
            backgroundColor: "rgba(5,6,7,0.82)",
            border: `1px solid ${C.rule}`,
            borderRadius: 14,
            padding: "28px 28px 26px",
          }}
        >
          <div style={{ fontFamily: serifItalic, fontSize: 42, color: C.inkSoft }}>
            Lần đầu chạy trên VPS
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                fontFamily: serif,
                fontWeight: 700,
                fontSize: 58,
                color: C.ink,
                padding: "8px 20px",
                border: `2px solid ${C.rule}`,
                borderRadius: 10,
              }}
            >
              VPS
            </span>
            <svg width={96} height={40} viewBox="0 0 96 40" style={{ flexShrink: 0 }}>
              <line
                x1={2}
                y1={20}
                x2={92}
                y2={20}
                stroke={C.blue}
                strokeWidth={3}
                strokeDasharray={100}
                strokeDashoffset={100 * (1 - linkP)}
              />
            </svg>
            <GlyphChip path={siHuggingface.path} hex={siHuggingface.hex} size={70} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontFamily: serif, fontWeight: 700, fontSize: 48, color: C.ink }}>
                Hugging Face
              </span>
              <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.inkMuted }}>
                tải weight lần đầu
              </span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
            <div
              style={{
                ...appear(frame, 282, 12, 12),
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: C.blue }} />
              <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 48, color: C.ink }}>
                Cần mạng ra ngoài
              </span>
            </div>
            <div
              style={{
                ...appear(frame, 352, 12, 12),
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: C.teal }} />
              <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 48, color: C.ink }}>
                Cần đủ đĩa
              </span>
            </div>
          </div>
        </div>

        <LowerThird
          headline="VPS: mạng, đĩa, bản quyền"
          accent={C.blue}
          delay={4}
          size={66}
        />
      </Safe>
    </Film>
  );
};

const S12Copyright: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 10, 10), display: "flex", alignItems: "center", gap: 18 }}>
        <Stamp color={C.inkSoft}>Ghi chú bản quyền</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", gap: 18 }}>
          {[
            { file: AV.moseca, name: "Moseca", at: 4 },
            { file: AV.spleeter, name: "Spleeter", at: 16 },
          ].map((m) => (
            <div
              key={m.name}
              style={{
                ...appear(frame, m.at, 12, 14),
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <RepoMark file={m.file} size={72} />
              <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 46, color: C.ink }}>
                {m.name}
              </span>
            </div>
          ))}
        </div>
        <Rule start={20} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 24, 14, 18),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 82,
            lineHeight: 1.04,
            letterSpacing: "-0.015em",
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Tự chịu trách nhiệm bản quyền
        </div>
      </div>

      <div style={{ ...appear(frame, 92, 14, 14), display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: serifItalic, fontSize: 44, lineHeight: 1.3, color: C.inkSoft, textWrap: "balance" }}>
          Người dùng tự đảm bảo tuân thủ luật bản quyền nơi mình sống
        </div>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.inkMuted }}>
          Ghi rõ trong README Moseca và Spleeter
        </div>
      </div>
    </Black>
  );
};
