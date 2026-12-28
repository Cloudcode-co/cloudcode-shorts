import { Sequence, useCurrentFrame } from "remotion";
import { Terminal, mono, typingFrames } from "../../../kit";
import { C, nums, serif } from "../palette";
import { Bed, ChapterCard, Dip, Footage, LowerThird, ease, enter } from "../parts";

const HDD = "footage/hard-disk-drive-hardware-pixabay-19179.mp4";
const DESK = "footage/developer-desk-night-pixabay-369865.mp4";
const RACKS = "footage/server-room-racks-pixabay-377885.mp4";
const GLASS = "footage/hourglass-time-pixabay-357743.mp4";

// ---------------------------------------------------------------- s8
const RATE_CMDS = ["supergif --fps 20 --width 640 --rate 2.5 input.mp4 smaller.gif"];
export const RATE_TYPING = typingFrames(RATE_CMDS);
export const RATE_AT = 16;

const DialLabel: React.FC<{ x: number; value: string; label: string; active: boolean; big?: boolean; show: number }> = ({
  x,
  value,
  label,
  active,
  big,
  show,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: 236,
      width: 260,
      marginLeft: -130,
      textAlign: "center",
      opacity: show,
      transform: `translateY(${(1 - show) * 14}px)`,
    }}
  >
    <div
      style={{
        fontFamily: nums,
        fontWeight: 700,
        fontSize: big ? 104 : 80,
        lineHeight: 1,
        color: active ? C.rust : C.paper,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {value}
    </div>
    <div style={{ fontFamily: serif, fontSize: 38, color: active ? C.paper : C.dim, marginTop: 10 }}>{label}</div>
  </div>
);

export const S8Rate: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = ease(f, 4, 18);
  const showDial = ease(f, 14, 18);
  const m1 = ease(f, 140, 46);
  const m2 = ease(f, 250, 50);
  const x = 388 + (105 - 388) * m1 * (1 - m2) + (672 - 388) * m2;
  const activeLeft = m1 > 0.5 && m2 < 0.5;
  const activeRight = m2 > 0.5;
  const activeMid = !activeLeft && !activeRight;
  return (
    <>
      <Bed style={{ justifyContent: "center", gap: 26 }}>
        <div
          style={{
            ...enter(head, 16),
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 66,
            lineHeight: 1.08,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          --rate: đổi chi tiết lấy dung lượng
        </div>
        <div style={{ position: "relative", height: 450, opacity: showDial }}>
          <div style={{ position: "absolute", left: 0, top: 150, width: 777, height: 2, background: C.lineStrong }} />
          {[105, 388, 672].map((tx) => (
            <div
              key={tx}
              style={{
                position: "absolute",
                left: tx - 1,
                top: 136,
                width: 2,
                height: 30,
                background: C.lineStrong,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: x - 3,
              top: 50,
              width: 6,
              height: 160,
              background: C.rust,
              boxShadow: "0 0 22px rgba(221,124,78,0.45)",
            }}
          />
          <DialLabel x={105} value="0.5" label="chi tiết hơn" active={activeLeft} show={ease(f, 18, 14)} />
          <DialLabel x={388} value="1" label="mặc định" active={activeMid} big show={ease(f, 24, 14)} />
          <DialLabel x={672} value="2.5" label="file nhỏ hơn" active={activeRight} show={ease(f, 30, 14)} />
        </div>
        <div style={{ height: 210, position: "relative" }}>
          <Sequence from={RATE_AT} durationInFrames={len - RATE_AT}>
            <Terminal cmds={RATE_CMDS} fontSize={34} minHeight={210} bg={C.ink2} fg={C.paper} accent={C.rust} />
          </Sequence>
        </div>
      </Bed>
      <Dip len={len} />
    </>
  );
};

// ---------------------------------------------------------------- s9
const S9Spec: React.FC = () => {
  const f = useCurrentFrame();
  const p = ease(f, 2, 16);
  return (
    <Bed style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          ...enter(p, 16),
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 92,
          color: C.paper,
          textAlign: "center",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        854×480, 20 fps
      </div>
      <div style={{ width: 220 * p, height: 4, background: C.rust, marginTop: 30 }} />
    </Bed>
  );
};

const S9Big: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = ease(f, 0, 16);
  const b = ease(f, 10, 16);
  const readme = ease(f, 120, 18);
  return (
    <Bed style={{ justifyContent: "center" }}>
      <div style={{ ...enter(ease(f, 0, 14), 12), fontFamily: serif, fontSize: 44, color: C.dim, letterSpacing: "0.04em" }}>
        854×480, 20 fps · file tạm
      </div>
      <div
        style={{
          fontFamily: nums,
          fontWeight: 900,
          fontSize: 224,
          lineHeight: 1.0,
          color: C.rust,
          opacity: a1,
          transform: `scale(${0.93 + 0.07 * a1})`,
          transformOrigin: "left center",
          fontVariantNumeric: "tabular-nums",
          marginTop: 14,
        }}
      >
        1,5 GB
      </div>
      <div
        style={{
          ...enter(b, 18),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 96,
          lineHeight: 1.05,
          color: C.paper,
          marginTop: 38,
        }}
      >
        mỗi phút
      </div>
      <div
        style={{
          ...enter(readme, 14),
          marginTop: 84,
          paddingTop: 26,
          borderTop: `1px solid ${C.line}`,
          fontFamily: serif,
          fontSize: 46,
          lineHeight: 1.25,
          color: C.dim,
          textWrap: "balance",
        }}
      >
        README khuyên bắt đầu bằng clip ngắn
      </div>
    </Bed>
  );
};

export const S9Turning: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={68}>
      <ChapterCard label="Chương III" title="Điểm chết" size={178} />
    </Sequence>
    <Sequence from={68} durationInFrames={119}>
      <Footage file={HDD} len={119} from={0} push={0.09} dark={0.26} position="50% 50%">
        <LowerThird delay={6} title="Điểm chết nằm ở đĩa tạm" />
      </Footage>
    </Sequence>
    <Sequence from={187} durationInFrames={120}>
      <Footage file={HDD} len={120} from={300} push={0.11} dark={0.3} position="64% 50%">
        <LowerThird delay={4} title="CLI ghi frame đã decode ra file tạm" />
      </Footage>
    </Sequence>
    <Sequence from={307} durationInFrames={120}>
      <S9Spec />
    </Sequence>
    <Sequence from={427} durationInFrames={len - 427}>
      <S9Big />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s10
const S10Guard: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 16);
  const node = ease(f, 6, 16);
  const changed = ease(f, 64, 14);
  const stopped = ease(f, 122, 14);
  const final = ease(f, 190, 16);
  const attr = (name: string) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        border: `2px solid ${changed > 0.3 ? C.red : C.lineStrong}`,
        borderRadius: 12,
        padding: "14px 22px",
        background: `rgba(219,96,80,${0.14 * changed})`,
      }}
    >
      <span style={{ fontFamily: mono, fontSize: 40, color: changed > 0.3 ? C.red : C.paper }}>{name}</span>
      <span
        style={{
          fontFamily: serif,
          fontSize: 36,
          color: C.red,
          opacity: changed,
          transform: `translateY(${(1 - changed) * 8}px)`,
        }}
      >
        đổi
      </span>
    </div>
  );
  return (
    <Bed style={{ justifyContent: "center" }}>
      <div
        style={{
          ...enter(head, 16),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 58,
          lineHeight: 1.1,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Không đổi file input lúc encode
      </div>
      <div style={{ ...enter(ease(f, 12, 14), 14), fontFamily: serif, fontSize: 44, color: C.rust, marginTop: 14 }}>
        Size hoặc mtime đổi: encoder dừng
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 30 }}>
        <div style={{ ...enter(node, 14), fontFamily: serif, fontSize: 38, color: C.dim, marginBottom: 10 }}>
          File input
        </div>
        <div
          style={{
            ...enter(node, 14),
            fontFamily: mono,
            fontSize: 46,
            color: C.paper,
            border: `2px solid ${C.lineStrong}`,
            borderRadius: 14,
            padding: "18px 34px",
          }}
        >
          input.mp4
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 22 }}>{attr("size")}{attr("mtime")}</div>
        <div style={{ position: "relative", width: 4, height: 84, background: C.lineStrong, margin: "4px 0" }}>
          <div
            style={{
              position: "absolute",
              left: -92,
              top: 34,
              width: 188,
              height: 6,
              background: C.red,
              opacity: stopped,
              transform: `scaleX(${0.4 + 0.6 * stopped})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 118,
              top: 12,
              fontFamily: serif,
              fontWeight: 600,
              fontSize: 40,
              color: C.red,
              opacity: stopped,
              whiteSpace: "nowrap",
            }}
          >
            encoder dừng
          </div>
        </div>
        <div
          style={{
            ...enter(node, 14),
            fontFamily: mono,
            fontSize: 46,
            color: C.paper,
            border: `2px solid ${C.lineStrong}`,
            borderRadius: 14,
            padding: "18px 34px",
            opacity: node * (1 - 0.6 * stopped),
          }}
        >
          output.gif
        </div>
      </div>
      <div
        style={{
          ...enter(final, 18),
          marginTop: 54,
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 62,
          lineHeight: 1.1,
          color: C.paper,
          textAlign: "center",
        }}
      >
        Dừng trước khi ghi GIF
      </div>
    </Bed>
  );
};

export const S10InputGuard: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={130}>
      <Footage file="footage/computer-chip-macro-pixabay-311332.mp4" len={130} from={240} push={0.07} dark={0.46} position="50% 50%">
        <LowerThird delay={8} title="Không đổi file input lúc encode" />
      </Footage>
    </Sequence>
    <Sequence from={130} durationInFrames={len - 130}>
      <S10Guard />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s11
const S11Bars: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 18);
  const r1 = ease(f, 20, 16);
  const g1 = ease(f, 26, 50);
  const r2 = ease(f, 100, 16);
  const g2 = ease(f, 106, 46);
  const note = ease(f, 280, 18);
  return (
    <Bed>
      <div
        style={{
          ...enter(head, 16),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 64,
          lineHeight: 1.08,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Chậm hơn ffmpeg trên bảng benchmark
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
        <div style={enter(r1, 16)}>
          <div style={{ fontFamily: serif, fontSize: 44, color: C.dim }}>Supergif rate 2.5</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 4 }}>
            <span
              style={{
                fontFamily: nums,
                fontWeight: 700,
                fontSize: 112,
                lineHeight: 1,
                color: C.rust,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              ~77,9 giây
            </span>
          </div>
          <div style={{ fontFamily: serif, fontSize: 38, color: C.dim, marginTop: 4 }}>cho 11 clip</div>
          <div style={{ height: 24, background: C.line, marginTop: 16, width: 777 }}>
            <div style={{ height: "100%", width: `${g1 * 100}%`, background: C.rust }} />
          </div>
        </div>
        <div style={enter(r2, 16)}>
          <div style={{ fontFamily: serif, fontSize: 44, color: C.dim }}>ff-256-none</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 4 }}>
            <span
              style={{
                fontFamily: nums,
                fontWeight: 900,
                fontSize: 128,
                lineHeight: 1,
                color: C.paper,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              ~4,9 giây
            </span>
          </div>
          <div style={{ height: 24, background: C.line, marginTop: 16, width: 777 }}>
            <div style={{ height: "100%", width: `${g2 * 6.3}%`, background: C.slate }} />
          </div>
        </div>
      </div>
      <div style={{ ...enter(note, 14), borderTop: `1px solid ${C.line}`, paddingTop: 22 }}>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 48, color: C.paper }}>
          Số đo có chạy song song
        </div>
        <div style={{ fontFamily: serif, fontSize: 42, color: C.dim, marginTop: 8 }}>
          Tác giả: dùng paired timings trong log
        </div>
      </div>
    </Bed>
  );
};

export const S11Speed: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={150}>
      <Footage file={GLASS} len={150} from={0} push={0.08} dark={0.34} position="50% 50%">
        <LowerThird delay={10} title="Trên bảng benchmark của tác giả" />
      </Footage>
    </Sequence>
    <Sequence from={150} durationInFrames={len - 150}>
      <S11Bars />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s12
const S12PerClip: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 16);
  const big = ease(f, 6, 18);
  const sub = ease(f, 18, 14);
  const dots = ease(f, 120, 14);
  const label = ease(f, 132, 14);
  const wiki = ease(f, 240, 16);
  return (
    <Bed>
      <div
        style={{
          ...enter(head, 14),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 60,
          lineHeight: 1.1,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Chia đều từng clip: chỉ −17,05%
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: nums,
            fontWeight: 900,
            fontSize: 184,
            lineHeight: 1,
            color: C.rust,
            opacity: big,
            transform: `scale(${0.94 + 0.06 * big})`,
            transformOrigin: "left center",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          −17,05%
        </div>
        <div style={{ ...enter(sub, 12), fontFamily: serif, fontSize: 44, color: C.dim, marginTop: 8 }}>
          So với gifsicle lossy80
        </div>

        <div style={{ ...enter(dots, 14), display: "flex", gap: 12, marginTop: 56 }}>
          {Array.from({ length: 11 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                background: i < 7 ? C.rust : "transparent",
                border: `2px solid ${i < 7 ? C.rust : C.lineStrong}`,
                opacity: ease(f, 120 + i * 4, 12),
                transform: `scale(${0.86 + 0.14 * ease(f, 120 + i * 4, 12)})`,
                boxSizing: "border-box",
              }}
            />
          ))}
        </div>
        <div style={{ ...enter(label, 14), fontFamily: serif, fontWeight: 600, fontSize: 52, color: C.paper, marginTop: 18 }}>
          7/11 clip đủ điều kiện
        </div>

        <div
          style={{
            ...enter(wiki, 16),
            borderTop: `1px solid ${C.line}`,
            marginTop: 44,
            paddingTop: 22,
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 46, color: C.paper }}>wiki.mkv</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span
              style={{
                fontFamily: nums,
                fontWeight: 900,
                fontSize: 112,
                lineHeight: 1.04,
                color: C.red,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              +2,87%
            </span>
            <span style={{ fontFamily: serif, fontSize: 44, color: C.dim }}>nhiều byte hơn</span>
          </div>
        </div>
      </div>
    </Bed>
  );
};

export const S12PerClipScene: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={177}>
      <Footage file={RACKS} len={177} from={1200} push={0.08} dark={0.18} position="40% 50%">
        <LowerThird delay={8} stamp="So với gifsicle lossy80" title="Chia đều cho từng clip" />
      </Footage>
    </Sequence>
    <Sequence from={177} durationInFrames={len - 177}>
      <S12PerClip />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s13
const S13Encoder: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 16);
  const oldP = ease(f, 8, 16);
  const oldG = ease(f, 14, 46);
  const newP = ease(f, 24, 16);
  const newG = ease(f, 30, 46);
  return (
    <Bed>
      <div style={{ ...enter(head, 14), fontFamily: serif, fontSize: 42, color: C.rust }}>
        Trên Apple M4 Max, không tính decode video
      </div>
      <div
        style={{
          ...enter(ease(f, 6, 18), 16),
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 64,
          lineHeight: 1.1,
          color: C.paper,
          textWrap: "balance",
          marginTop: 14,
        }}
      >
        Encoder 19,47 s, trước là 23,30 s
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 56 }}>
        <div style={enter(oldP, 14)}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <span style={{ fontFamily: serif, fontSize: 46, color: C.dim }}>Bản 0.1.1</span>
            <span
              style={{
                fontFamily: nums,
                fontWeight: 700,
                fontSize: 88,
                lineHeight: 1,
                color: C.slate,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              23,30 s
            </span>
          </div>
          <div style={{ height: 26, background: C.line, marginTop: 16, width: 777 }}>
            <div style={{ height: "100%", width: `${oldG * 100}%`, background: C.slate }} />
          </div>
        </div>
        <div style={enter(newP, 14)}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <span style={{ fontFamily: serif, fontSize: 46, color: C.rust }}>Bản 0.1.2</span>
            <span
              style={{
                fontFamily: nums,
                fontWeight: 900,
                fontSize: 100,
                lineHeight: 1,
                color: C.rust,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              19,47 s
            </span>
          </div>
          <div style={{ height: 26, background: C.line, marginTop: 16, width: 777 }}>
            <div style={{ height: "100%", width: `${newG * 83.6}%`, background: C.rust }} />
          </div>
        </div>
      </div>
      <div style={{ fontFamily: serif, fontSize: 40, color: C.dim, marginBottom: 14 }}>
        Số liệu của bản phát hành v0.1.2
      </div>
    </Bed>
  );
};

const S13Ledger: React.FC = () => {
  const f = useCurrentFrame();
  const head = ease(f, 2, 20);
  const r1 = ease(f, 16, 16);
  const r2 = ease(f, 44, 16);
  return (
    <Bed style={{ justifyContent: "center" }}>
      <div style={{ ...enter(head, 14), fontFamily: serif, fontSize: 46, color: C.rust }}>
        Bản phát hành
      </div>
      <div
        style={{
          ...enter(head, 20),
          fontFamily: nums,
          fontWeight: 900,
          fontSize: 220,
          lineHeight: 1.02,
          color: C.paper,
          marginTop: 4,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        v0.1.2
      </div>
      <div style={{ ...enter(head, 14), fontFamily: serif, fontSize: 58, color: C.dim, marginBottom: 70 }}>
        25.12.2026 · GitHub
      </div>
      <div style={{ borderTop: `1px solid ${C.line}`, padding: "46px 0", ...enter(r1, 14) }}>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: 58, lineHeight: 1.14, color: C.paper }}>
          Output giống hệt từng byte
        </div>
        <div style={{ fontFamily: serif, fontSize: 44, color: C.dim, marginTop: 14 }}>11 GIF, so với bản 0.1.1</div>
      </div>
      <div style={{ borderTop: `1px solid ${C.line}`, padding: "46px 0", ...enter(r2, 14) }}>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 62,
            lineHeight: 1.18,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          Bản macOS chưa notarized, kiểm SHA256SUMS
        </div>
      </div>
    </Bed>
  );
};

export const S13Release: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={168}>
      <ChapterCard
        label="Chương IV"
        title="Một tuần tuổi"
        sub="Bản phát hành v0.1.2"
        stamp="25.12.2026 · GitHub"
        size={140}
      />
    </Sequence>
    <Sequence from={168} durationInFrames={241}>
      <Footage file={DESK} len={241} from={300} push={0.08} dark={0.32} position="50% 50%">
        <LowerThird delay={80} stamp="v0.1.2 · 25.12.2026" title="Ít RAM hơn với clip dài" />
      </Footage>
    </Sequence>
    <Sequence from={409} durationInFrames={240}>
      <S13Encoder />
    </Sequence>
    <Sequence from={649} durationInFrames={len - 649}>
      <S13Ledger />
    </Sequence>
    <Dip len={len} />
  </>
);

// ---------------------------------------------------------------- s14
const S14Final: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = ease(f, 0, 16);
  const c2 = ease(f, 12, 16);
  const n1 = ease(f, 110, 18);
  const n2 = ease(f, 120, 18);
  const final = ease(f, 260, 18);
  return (
    <Bed>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          style={{
            ...enter(c1, 14),
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 52,
            lineHeight: 1.1,
            color: C.paper,
            textWrap: "balance",
          }}
        >
          Lưu lại, đo trên clip của bạn
        </div>
        <div style={{ ...enter(c1, 14), fontFamily: serif, fontSize: 42, color: C.rust }}>
          Lưu video để thử sau
        </div>
        <div style={{ ...enter(c2, 14), fontFamily: serif, fontSize: 42, color: C.dim }}>
          Follow để xem thêm
        </div>
        <div style={{ height: 2, background: C.line, marginTop: 12, width: `${ease(f, 16, 20) * 100}%` }} />
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
        <div
          style={{
            fontFamily: nums,
            fontWeight: 900,
            fontSize: 176,
            lineHeight: 1.02,
            color: C.rust,
            opacity: n1,
            transform: `scale(${0.94 + 0.06 * n1})`,
            transformOrigin: "left center",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          −32,2%
        </div>
        <div style={{ ...enter(n1, 12), fontFamily: serif, fontSize: 46, color: C.dim, marginBottom: 26 }}>
          nhỏ hơn ở cùng mức lỗi
        </div>
        <div
          style={{
            fontFamily: nums,
            fontWeight: 900,
            fontSize: 244,
            lineHeight: 0.98,
            color: C.paper,
            opacity: n2,
            transform: `scale(${0.94 + 0.06 * n2})`,
            transformOrigin: "left center",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ×15
        </div>
        <div style={{ ...enter(n2, 12), fontFamily: serif, fontSize: 46, color: C.dim }}>chậm hơn ffmpeg</div>
      </div>
      <div
        style={{
          ...enter(final, 18),
          borderTop: `1px solid ${C.line}`,
          paddingTop: 26,
          fontFamily: serif,
          fontWeight: 600,
          fontSize: 56,
          lineHeight: 1.16,
          color: C.paper,
          textWrap: "balance",
        }}
      >
        Nhỏ hơn 32%, chậm hơn 15 lần. Anh em tự quyết.
      </div>
    </Bed>
  );
};

export const S14Outro: React.FC<{ len: number }> = ({ len }) => (
  <>
    <Sequence durationInFrames={304}>
      <Footage file={DESK} len={304} from={120} push={0.1} dark={0.28} position="50% 48%">
        <LowerThird
          delay={16}
          stamp="Trước khi bỏ gifsicle"
          title="Đo trên chính clip của mình"
        />
      </Footage>
    </Sequence>
    <Sequence from={304} durationInFrames={len - 304}>
      <S14Final />
    </Sequence>
    <Dip len={len} />
  </>
);
