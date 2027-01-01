import { siFfmpeg } from "simple-icons";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { easeOut } from "../../../kit";
import { Terminal } from "../components/Terminal";
import { AV, C, FOOT, LEN, mono, sans, serif, serifItalic } from "../theme";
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
// s4 — VRAM TABLE (25.95s – 42.49s, 993f) — Build chapter opens
// Title card -> 1034M / 4.1 GB -> 7 GB VRAM -> Large vs Small table.
// ============================================================================
const S4_CUT1 = 72;
const S4_CUT2 = 232;
const S4_CUT3 = 470;

export const Scene4Vram: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S4_CUT1}>
      <ChapterCard
        chapter="Chương 2"
        title="Cần gì để chạy"
        subtitle="Hai phiên bản: v1-Large và v1-Small"
        accent={C.teal}
      />
    </Sequence>
    <Sequence from={S4_CUT1} durationInFrames={S4_CUT2 - S4_CUT1}>
      <S4Params />
    </Sequence>
    <Sequence from={S4_CUT2} durationInFrames={S4_CUT3 - S4_CUT2}>
      <S4SevenGb />
    </Sequence>
    <Sequence from={S4_CUT3} durationInFrames={LEN.s4 - S4_CUT3}>
      <S4Table />
    </Sequence>
  </AbsoluteFill>
);

const S4Params: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 2, 14, 14) }}>
        <Stamp color={C.inkSoft} style={{ fontSize: 44 }}>
          v1-Large (mặc định)
        </Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={slam(frame, 4, 14)}>
          <BigValue value="1034M" size={200} color={C.ink} />
        </div>
        <Rule start={10} color={C.teal} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 14, 16, 14),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 66,
            color: C.ink,
          }}
        >
          tham số
        </div>
      </div>

      <div style={{ ...appear(frame, 94, 14, 18), display: "flex", alignItems: "baseline", gap: 20 }}>
        <span
          style={{
            fontFamily: serif,
            fontWeight: 800,
            fontSize: 132,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            color: C.teal,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          4.1 GB
        </span>
        <span style={{ fontFamily: serifItalic, fontSize: 46, color: C.inkSoft }}>lưu trữ</span>
      </div>
    </Black>
  );
};

const S4SevenGb: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 2, 14, 14) }}>
        <Stamp color={C.inkSoft} style={{ fontSize: 44 }}>
          v1-Large
        </Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={slam(frame, 10, 14)}>
          <BigValue value="7" unit="GB" size={360} color={C.blue} unitColor={C.ink} />
        </div>
        <Rule start={16} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 20, 16, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 76,
            lineHeight: 1.08,
            color: C.ink,
          }}
        >
          VRAM ở bf16
        </div>
      </div>

      <div style={{ ...appear(frame, 26, 16, 14), display: "flex", flexDirection: "column", gap: 8 }}>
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

const TABLE_ROWS = [
  { label: "Tham số", large: "1034M", small: "444M", at: 4 },
  { label: "Lưu trữ", large: "4.1 GB", small: "1.8 GB", at: 12 },
  { label: "VRAM bf16", large: "7 GB", small: "4 GB", at: 20 },
  { label: "Mặc định", large: "highest", small: "medium", at: 28 },
];

const S4Table: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 12, 12) }}>
        <Stamp color={C.inkSoft}>Hai phiên bản · cùng 4 stem</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            ...appear(frame, 2, 12, 12),
            display: "flex",
            alignItems: "baseline",
            paddingBottom: 14,
          }}
        >
          <div style={{ width: 230 }} />
          <div style={{ width: 270 }}>
            <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 40, color: C.inkMuted }}>
              v1-Large
            </div>
          </div>
          <div style={{ width: 267 }}>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 46, color: C.blue }}>
              v1-Small
            </div>
          </div>
        </div>
        {TABLE_ROWS.map((row) => (
          <div
            key={row.label}
            style={{
              ...appear(frame, row.at, 12, 14),
              display: "flex",
              alignItems: "baseline",
              borderTop: `1px solid ${C.rule}`,
              padding: "18px 0 16px",
            }}
          >
            <div style={{ width: 230, fontFamily: sans, fontWeight: 500, fontSize: 34, color: C.inkMuted }}>
              {row.label}
            </div>
            <div
              style={{
                width: 270,
                fontFamily: serif,
                fontWeight: 700,
                fontSize: 58,
                lineHeight: 1,
                color: C.inkMuted,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {row.large}
            </div>
            <div
              style={{
                width: 267,
                fontFamily: serif,
                fontWeight: 700,
                fontSize: 58,
                lineHeight: 1,
                color: C.ink,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {row.small}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ ...slam(frame, 100, 10), display: "flex", alignItems: "baseline", gap: 22, transformOrigin: "left bottom" }}>
          <span
            style={{
              fontFamily: serif,
              fontWeight: 800,
              fontSize: 150,
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              color: C.blue,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            ~40×
          </span>
          <span style={{ fontFamily: serifItalic, fontSize: 44, color: C.inkSoft }}>
            nhanh hơn v1-Large
          </span>
        </div>
        <div
          style={{
            ...appear(frame, 230, 16, 16),
            fontFamily: serifItalic,
            fontSize: 58,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Máy anh em đủ chưa?
        </div>
      </div>
    </Black>
  );
};

// ============================================================================
// s5 — PIP INSTALL (42.49s – 53.03s, 632f)
// Footage (server racks) + Terminal -> footage (typing) + Terminal.
// ============================================================================
const S5_CUT = 410;
const CMD_PIP = "pip install git+https://github.com/facebookresearch/stem-fission";
const CMD_RUN = "stem-fission song.wav";

export const Scene5Pip: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S5_CUT}>
      <S5Install len={S5_CUT} />
    </Sequence>
    <Sequence from={S5_CUT} durationInFrames={LEN.s5 - S5_CUT}>
      <S5Run len={LEN.s5 - S5_CUT} />
    </Sequence>
  </AbsoluteFill>
);

const ReqRow: React.FC<{ children: React.ReactNode; at: number; color?: string }> = ({
  children,
  at,
  color = C.blue,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...appear(frame, at, 14, 16), display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: color, flexShrink: 0 }} />
      <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 46, color: C.ink }}>{children}</span>
    </div>
  );
};

const S5Install: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.racks} len={len} objectPosition="50% 50%" dim={0.5}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ ...appear(frame, 0, 12, 12), display: "flex", alignItems: "center", gap: 18 }}>
            <RepoMark file={AV.meta} size={70} />
            <Stamp color={C.inkSoft}>Cài bằng pip từ GitHub</Stamp>
          </div>
          <div
            style={{
              ...appear(frame, 4, 16, 20),
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 72,
              lineHeight: 1.06,
              letterSpacing: "-0.01em",
              color: C.ink,
              textWrap: "balance",
            }}
          >
            Cài bằng pip một dòng
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ReqRow at={220}>Python 3.11 trở lên</ReqRow>
            <ReqRow at={292} color={C.teal}>
              GPU khuyến nghị mạnh
            </ReqRow>
          </div>
          <div style={appear(frame, 0, 6, 10)}>
            <Terminal
              cmds={[CMD_PIP]}
              width={767}
              fontSize={40}
              minHeight={250}
              bg="rgba(9,11,14,0.92)"
              fg={C.ink}
              accent={C.blue}
            />
          </div>
        </div>
      </Safe>
    </Film>
  );
};

const S5Run: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.typing} len={len} trimBeforeSec={2} objectPosition="50% 50%" dim={0.52}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              ...appear(frame, 22, 14, 18),
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 76,
              lineHeight: 1.06,
              color: C.ink,
              textWrap: "balance",
            }}
          >
            Chạy file WAV là ra stem
          </div>
          <div
            style={{
              ...appear(frame, 62, 14, 14),
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: C.blue }} />
            <span style={{ fontFamily: serif, fontWeight: 600, fontSize: 46, color: C.ink }}>
              WAV chạy sẵn
            </span>
          </div>
        </div>

        <div style={appear(frame, 0, 6, 10)}>
          <Terminal
            cmds={[CMD_RUN]}
            width={767}
            fontSize={48}
            minHeight={190}
            bg="rgba(9,11,14,0.92)"
            fg={C.ink}
            accent={C.blue}
          />
        </div>
      </Safe>
    </Film>
  );
};

// ============================================================================
// s6 — UV PATH (53.03s – 61.17s, 488f)
// uv tool install with Python 3.12 -> uv tool update-shell.
// ============================================================================
const S6_CUT = 252;
const CMD_UV = "uv tool install --python 3.12 git+https://github.com/facebookresearch/stem-fission";
const CMD_SHELL = "uv tool update-shell";

export const Scene6Uv: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S6_CUT}>
      <S6UvInstall />
    </Sequence>
    <Sequence from={S6_CUT} durationInFrames={LEN.s6 - S6_CUT}>
      <S6UpdateShell />
    </Sequence>
  </AbsoluteFill>
);

const S6UvInstall: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ ...appear(frame, 0, 12, 12) }}>
          <Stamp color={C.inkSoft}>README · cách cài bằng uv</Stamp>
        </div>
        <div
          style={{
            ...appear(frame, 4, 16, 20),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 76,
            lineHeight: 1.04,
            letterSpacing: "-0.01em",
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Đường uv của README
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            ...appear(frame, 138, 14, 14),
            fontFamily: serifItalic,
            fontSize: 46,
            color: C.blue,
          }}
        >
          Ví dụ dùng Python 3.12
        </div>
        <div style={appear(frame, 0, 6, 10)}>
          <Terminal
            cmds={[CMD_UV]}
            width={767}
            fontSize={40}
            minHeight={250}
            bg={C.panel}
            fg={C.ink}
            accent={C.blue}
          />
        </div>
      </div>
    </Black>
  );
};

const S6UpdateShell: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 12, 12) }}>
        <Stamp color={C.inkSoft}>uv · Python 3.12</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            ...appear(frame, 10, 14, 18),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 72,
            lineHeight: 1.04,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Không thấy lệnh: update-shell
        </div>
        <div style={appear(frame, 0, 6, 10)}>
          <Terminal
            cmds={[CMD_SHELL]}
            width={767}
            fontSize={52}
            minHeight={200}
            bg={C.panel}
            fg={C.ink}
            accent={C.blue}
          />
        </div>
        <div
          style={{
            ...appear(frame, 122, 16, 14),
            fontFamily: serifItalic,
            fontSize: 44,
            color: C.inkSoft,
            textWrap: "pretty",
          }}
        >
          Chạy update-shell rồi mở lại shell
        </div>
      </div>

      <div style={{ height: 1 }} />
    </Black>
  );
};

// ============================================================================
// s7 — FOUR WAV FILES (61.17s – 75.94s, 886f)
// Footage (sound engineer) + file list -> "32-bit" plate -> formats plate.
// ============================================================================
const S7_CUT1 = 270;
const S7_CUT2 = 575;

export const Scene7Wav: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S7_CUT1}>
      <S7Files len={S7_CUT1} />
    </Sequence>
    <Sequence from={S7_CUT1} durationInFrames={S7_CUT2 - S7_CUT1}>
      <S7Float />
    </Sequence>
    <Sequence from={S7_CUT2} durationInFrames={LEN.s7 - S7_CUT2}>
      <S7Formats />
    </Sequence>
  </AbsoluteFill>
);

const OUT_FILES = [
  { name: "vocals.wav", color: C.vocals, at: 88 },
  { name: "drums.wav", color: C.drums, at: 126 },
  { name: "bass.wav", color: C.bass, at: 164 },
  { name: "other.wav", color: C.other, at: 202 },
];

const S7Files: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.engineer} len={len} objectPosition="50% 42%" dim={0.46}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 12, 12) }}>
          <Stamp color={C.inkSoft}>Lệnh cơ bản · một bài hát</Stamp>
        </div>

        <div
          style={{
            ...appear(frame, 2, 14, 18),
            backgroundColor: "rgba(5,6,7,0.82)",
            border: `1px solid ${C.rule}`,
            borderRadius: 14,
            padding: "24px 28px 22px",
          }}
        >
          <div style={{ fontFamily: serifItalic, fontSize: 42, color: C.inkSoft }}>
            separated/song/
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 12 }}>
            {OUT_FILES.map((f) => (
              <div
                key={f.name}
                style={{
                  ...appear(frame, f.at, 12, 16),
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  height: 64,
                }}
              >
                <div style={{ width: 16, height: 16, backgroundColor: f.color, borderRadius: 3 }} />
                <span
                  style={{
                    fontFamily: mono,
                    fontWeight: 500,
                    fontSize: 42,
                    color: C.ink,
                  }}
                >
                  {f.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <LowerThird
          headline="Bốn file WAV 32-bit"
          subline="Ghi ra thư mục separated/song"
          accent={C.blue}
          delay={4}
        />
      </Safe>
    </Film>
  );
};

const S7Float: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 12, 12) }}>
        <Stamp color={C.inkSoft}>WAV · separated/song</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={slam(frame, 4, 14)}>
          <BigValue value="32-bit" unit="float" size={196} color={C.ink} unitColor={C.blue} />
        </div>
        <Rule start={12} color={C.blue} thickness={3} width={140} />
        <div
          style={{
            ...appear(frame, 112, 16, 16),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 68,
            lineHeight: 1.1,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Giữ độ dài và sample rate
        </div>
        <div
          style={{
            ...appear(frame, 130, 16, 14),
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 38,
            lineHeight: 1.35,
            color: C.inkMuted,
          }}
        >
          Đúng độ dài và sample rate của bài hát gốc
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Rule start={4} color={C.rule} width="100%" />
        <div
          style={{
            ...appear(frame, 26, 14, 12),
            fontFamily: serifItalic,
            fontSize: 40,
            color: C.inkSoft,
          }}
        >
          vocals.wav · drums.wav · bass.wav · other.wav
        </div>
      </div>
    </Black>
  );
};

const S7Formats: React.FC = () => {
  const frame = useCurrentFrame();
  const secondP = interpolate(frame, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  return (
    <Black style={{ justifyContent: "space-between" }}>
      <div style={{ ...appear(frame, 0, 12, 12) }}>
        <Stamp color={C.inkSoft}>Định dạng file</Stamp>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            ...appear(frame, 4, 16, 18),
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 76,
            lineHeight: 1.06,
            color: C.ink,
            textWrap: "balance",
          }}
        >
          Chỉ WAV chạy sẵn
        </div>
        <div style={{ ...appear(frame, 12, 14, 14), display: "flex", alignItems: "baseline", gap: 20 }}>
          <span
            style={{
              fontFamily: serif,
              fontWeight: 800,
              fontSize: 128,
              lineHeight: 0.95,
              color: C.blue,
            }}
          >
            WAV
          </span>
          <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 40, color: C.inkSoft }}>
            không cần cài thêm
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Rule start={18} color={C.rule} width="100%" />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: secondP,
            transform: `translateY(${(1 - secondP) * 18}px)`,
          }}
        >
          <GlyphChip path={siFfmpeg.path} hex={siFfmpeg.hex} size={82} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 62, color: C.inkSoft }}>
              FLAC, MP3
            </div>
            <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 40, color: C.ink }}>
              cần TorchCodec như FFmpeg
            </div>
            <div style={{ fontFamily: serifItalic, fontSize: 38, color: C.inkMuted }}>
              Thư viện hệ thống, không đi kèm
            </div>
          </div>
        </div>
      </div>
    </Black>
  );
};
