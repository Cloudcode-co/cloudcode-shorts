import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AV, C, FOOT, LEN, serif } from "../theme";
import {
  ChapterCard,
  Film,
  LowerThird,
  RepoMark,
  Safe,
  Stamp,
  appear,
} from "../components/Doc";

// ============================================================================
// s13 — OUTRO (141.80s – 150.00s, 492f)
// Outro title card -> closing CTA over footage.
// ============================================================================
const S13_CUT = 176;

export const Scene13Outro: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Sequence from={0} durationInFrames={S13_CUT}>
      <ChapterCard
        chapter="Chương 5"
        title="Lưu lại, thử sau"
        subtitle="7 GB VRAM, đáng thay Demucs?"
        accent={C.blue}
      />
    </Sequence>
    <Sequence from={S13_CUT} durationInFrames={LEN.s13 - S13_CUT}>
      <S13End len={LEN.s13 - S13_CUT} />
    </Sequence>
  </AbsoluteFill>
);

const S13End: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  return (
    <Film clip={FOOT.devNight} len={len} trimBeforeSec={4} objectPosition="52% 46%" dim={0.5}>
      <Safe style={{ justifyContent: "space-between" }}>
        <div style={{ ...appear(frame, 0, 12, 12), display: "flex", alignItems: "center", gap: 18 }}>
          <RepoMark file={AV.meta} size={74} />
          <div>
            <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 42, color: C.ink }}>
              facebookresearch/stem-fission
            </div>
            <Stamp>v1-Large · 7 GB VRAM bf16</Stamp>
          </div>
        </div>

        <LowerThird
          headline="Lưu lại, thử sau"
          subline="Lưu video"
          accent={C.blue}
          delay={14}
          size={92}
          extra={
            <div
              style={{
                ...appear(frame, 32, 14, 14),
                fontFamily: serif,
                fontWeight: 600,
                fontSize: 54,
                lineHeight: 1.2,
                color: C.ink,
                paddingLeft: 28,
                textWrap: "balance",
              }}
            >
              Follow để xem tiếp
            </div>
          }
        />
      </Safe>
    </Film>
  );
};
