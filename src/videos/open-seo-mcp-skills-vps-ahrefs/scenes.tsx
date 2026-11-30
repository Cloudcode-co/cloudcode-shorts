import type { ReactNode } from "react";
import { AbsoluteFill, Series, useCurrentFrame } from "remotion";
import { Brand, Sfx, Voice, typingFrames } from "../../kit";
import { C } from "./theme";
import {
  BigNumber,
  BigWord,
  Caption,
  Film,
  Flash,
  SLUG,
  Stamp,
  Statement,
  TerminalStage,
} from "./parts";
import {
  AuditCard,
  EndTitle,
  FanInDiagram,
  McpDiagram,
  SkillCard,
  SourcesCard,
  TokenCard,
} from "./cards";

type FilmShot = {
  kind: "film";
  len: number;
  file: string;
  trim?: number;
  rate?: number;
  pos?: string;
  bright?: number;
  sat?: number;
  contrast?: number;
  from?: number;
  to?: number;
  origin?: string;
};

type CardShot = { kind: "card"; len: number; node: ReactNode; name?: string };

export type Shot = FilmShot | CardShot;

const clip = (len: number, file: string, o: Omit<FilmShot, "kind" | "len" | "file"> = {}): FilmShot => ({
  kind: "film",
  len,
  file,
  ...o,
});

const card = (len: number, node: ReactNode, name?: string): CardShot => ({
  kind: "card",
  len,
  node,
  name,
});

const F = {
  desk: "footage/frustrated-developer-at-desk-pixabay-232538.mp4",
  code: "footage/developer-typing-code-close-up-pixabay-1625.mp4",
  night: "footage/programmer-working-late-night-office-pixabay-215751.mp4",
  dc: "footage/server-room-data-center-pixabay-380334.mp4",
  city: "footage/city-timelapse-night-pixabay-303794.mp4",
  net: "footage/abstract-network-lines-pixabay-45961.mp4",
  paper: "footage/paperwork-documents-desk-pixabay-293084.mp4",
  cables: "footage/network-cables-close-up-pixabay-14900.mp4",
  redchart: "footage/stock-market-chart-screen-pixabay-166289.mp4",
  setup: "footage/dashboard-computer-monitor-pixabay-223892.mp4",
  code2: "footage/code-on-computer-screen-macro-pixabay-14214.mp4",
  digits: "footage/laptop-screen-data-analysis-pixabay-239843.mp4",
  rain: "footage/empty-office-night-lights-pixabay-11722.mp4",
  phone: "footage/smartphone-apps-screen-pixabay-3180.mp4",
  contract: "footage/business-contract-signing-pixabay-198901.mp4",
  cctv: "footage/security-camera-monitoring-pixabay-339863.mp4",
  monitors: "footage/web-developer-two-monitors-pixabay-4733.mp4",
};

// ── the shell: hard cuts inside the scene, one serif lower third over them ──

const SceneShell: React.FC<{
  id: string;
  len: number;
  shots: Shot[];
  headline: string;
  sub?: string;
  stamp?: string;
  brand?: boolean;
  captionAt?: number;
  captionSize?: number;
  flashAt?: number;
  sfx?: ReactNode;
}> = ({
  id,
  len,
  shots,
  headline,
  sub,
  stamp,
  brand,
  captionAt = 8,
  captionSize = 60,
  flashAt,
  sfx,
}) => {
  const f = useCurrentFrame();
  const sum = shots.reduce((n, s) => n + s.len, 0);
  if (sum !== len) throw new Error(`${id}: shots ${sum} != ${len}`);
  let at = 0;
  const onCard = shots.some((s) => {
    const hit = s.kind === "card" && f >= at && f < at + s.len;
    at += s.len;
    return hit;
  });
  // The lockup lives on the opening footage, never over the first black card.
  const brandEnd = shots[0].len;

  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <Series>
        {shots.map((s, i) => (
          <Series.Sequence key={i} durationInFrames={s.len} name={`${id}-${i + 1}`}>
            {s.kind === "film" ? (
              <Film
                file={s.file}
                len={s.len}
                trim={s.trim}
                rate={s.rate}
                pos={s.pos}
                bright={s.bright}
                sat={s.sat}
                contrast={s.contrast}
                from={s.from}
                to={s.to}
                origin={s.origin}
              />
            ) : (
              s.node
            )}
          </Series.Sequence>
        ))}
      </Series>
      {!onCard && stamp && <Stamp text={stamp} />}
      {!onCard && (
        <Caption headline={headline} sub={sub} at={captionAt} size={captionSize} />
      )}
      {flashAt !== undefined && <Flash at={flashAt} />}
      {brand && f < brandEnd && <Brand />}
      {sfx}
      <Voice slug={SLUG} id={id} />
    </AbsoluteFill>
  );
};

// ── s1 · the price ─────────────────────────────────────────────────────────

export const S1: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s1"
    len={len}
    brand
    headline="Tốn $120/tháng cho Ahrefs?"
    sub="Ahrefs: $120+/tháng"
    shots={[
      clip(68, F.night, { trim: 60, pos: "38% 46%", bright: 0.6 }),
      clip(32, F.paper, { trim: 600, pos: "56% 50%", bright: 0.6 }),
      card(
        66,
        <BigNumber
          value="$120"
          size={292}
          kicker="Cái giá"
          label="mỗi tháng"
          sub="Ahrefs, dữ liệu ước tính"
        />,
        "price",
      ),
      clip(65, F.desk, { trim: 240, pos: "50% 58%", bright: 0.7 }),
      clip(36, F.rain, { trim: 240, pos: "50% 50%", bright: 0.62 }),
    ]}
    sfx={
      <>
        <Sfx id="thud" volume={0.5} />
        <Sfx id="pop" at={100} volume={0.22} />
        <Sfx id="whoosh" at={166} volume={0.2} />
      </>
    }
  />
);

// ── s2 · real data ─────────────────────────────────────────────────────────

export const S2: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s2"
    len={len}
    headline="Dữ liệu thật từ GSC và GA4"
    sub="Không dùng ước tính SERP"
    captionSize={56}
    stamp="GOOGLE SEARCH CONSOLE / GA4"
    shots={[
      clip(31, F.redchart, { trim: 60, pos: "50% 46%", bright: 0.58 }),
      card(65, <Statement kicker="Công cụ ngoài" text="Chỉ là dữ liệu ước tính." size={92} />, "estimate"),
      clip(66, F.paper, { trim: 120, pos: "44% 52%", bright: 0.66 }),
      card(
        65,
        <Statement
          kicker="open-seo-mcp-skills"
          text="Dữ liệu thật."
          sub="Từ chính tài khoản anh em."
          size={116}
        />,
        "real",
      ),
      clip(65, F.code, { trim: 700, pos: "55% 50%", bright: 0.6 }),
      card(66, <SourcesCard />, "sources"),
      clip(65, F.cables, { trim: 100, pos: "50% 50%", bright: 0.6 }),
      card(66, <FanInDiagram />, "fanin"),
      clip(65, F.monitors, { trim: 200, pos: "50% 50%", bright: 0.62 }),
      clip(30, F.code, { trim: 500, pos: "55% 50%", bright: 0.6 }),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="pop" at={31} volume={0.2} />
        <Sfx id="pop" at={227} volume={0.2} />
        <Sfx id="ding" at={292} volume={0.24} />
        <Sfx id="pop" at={423} volume={0.2} />
      </>
    }
  />
);

// ── s3 · the protocol ──────────────────────────────────────────────────────

export const S3: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s3"
    len={len}
    headline="Biến Claude thành trợ lý SEO"
    sub="Giao thức MCP trực tiếp"
    stamp="GITHUB / 30.11.2026"
    shots={[
      clip(35, F.cables, { trim: 500, pos: "50% 55%", bright: 0.58 }),
      card(66, <McpDiagram />, "mcp-diagram"),
      clip(65, F.code2, { trim: 100, pos: "50% 50%", bright: 0.58 }),
      card(
        66,
        <BigWord
          word="MCP"
          size={250}
          kicker="Giao thức"
          label="Model Context Protocol"
          sub="Claude truy cập dữ liệu thật."
        />,
        "mcp-word",
      ),
      clip(65, F.dc, { trim: 120, pos: "50% 50%", bright: 0.6 }),
      clip(66, F.setup, { trim: 40, pos: "58% 45%", bright: 0.66 }),
      card(
        65,
        <Statement
          kicker="Phân tích"
          text="Thứ hạng. Kỹ thuật."
          sub="Đề xuất ngay trong Claude."
          size={104}
        />,
        "analyse",
      ),
      clip(37, F.monitors, { trim: 300, pos: "50% 50%", bright: 0.6 }),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="pop" at={101} volume={0.2} />
        <Sfx id="pop" at={166} volume={0.24} />
        <Sfx id="whoosh" at={297} volume={0.18} />
      </>
    }
  />
);

// ── s4 · the audit ─────────────────────────────────────────────────────────

export const S4: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s4"
    len={len}
    headline="Kỹ năng seo-audit toàn diện"
    sub="Kiểm tra trạng thái lập chỉ mục"
    stamp="GOOGLE SEARCH CONSOLE / GA4"
    shots={[
      clip(28, F.cctv, { trim: 0, pos: "50% 40%", bright: 0.6 }),
      clip(66, F.paper, { trim: 400, pos: "58% 50%", bright: 0.64 }),
      card(65, <AuditCard shown={2} />, "audit-2"),
      card(65, <AuditCard shown={3} />, "audit-3"),
      clip(66, F.redchart, { trim: 400, pos: "50% 52%", bright: 0.56 }),
      clip(65, F.monitors, { trim: 500, pos: "45% 50%", bright: 0.6 }),
      card(
        66,
        <BigNumber
          value="3"
          size={420}
          kicker="Bất thường"
          label="nhóm cần quét"
          sub="index, CTR, traffic"
        />,
        "three",
      ),
      clip(77, F.cctv, { trim: 200, pos: "52% 44%", bright: 0.6 }),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="pop" at={94} volume={0.2} />
        <Sfx id="pop" at={159} volume={0.2} />
        <Sfx id="thud" at={355} volume={0.42} />
      </>
    }
  />
);

// ── s5 · AI traffic and wasted ads ─────────────────────────────────────────

export const S5: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s5"
    len={len}
    headline="Đo AI referral và tối ưu Ads"
    sub="Khách từ ChatGPT, Perplexity"
    stamp="GA4 / GOOGLE ADS"
    shots={[
      clip(53, F.phone, { trim: 30, pos: "50% 50%", bright: 0.66 }),
      clip(67, F.digits, { trim: 100, pos: "50% 50%", bright: 0.55 }),
      card(
        65,
        <Statement
          kicker="ai-visibility"
          text="ChatGPT, Perplexity"
          sub="Nguồn khách từ công cụ AI, đo qua GA4."
          size={96}
        />,
        "ai-engines",
      ),
      clip(64, F.phone, { trim: 400, pos: "50% 55%", bright: 0.66 }),
      clip(66, F.net, { trim: 100, pos: "50% 50%", bright: 0.4, contrast: 1.2 }),
      card(67, <SkillCard />, "seo-vs-ads"),
      clip(65, F.paper, { trim: 60, pos: "50% 50%", bright: 0.62 }),
      card(
        64,
        <Statement
          kicker="seo-vs-ads"
          text="ĐÃ TOP"
          sub="Vẫn trả tiền quảng cáo."
          size={176}
        />,
        "already-top",
      ),
      clip(66, F.redchart, { trim: 800, pos: "52% 46%", bright: 0.54 }),
      card(
        51,
        <BigWord
          word="TIỀN OAN."
          size={188}
          kicker="Từ khóa đã top"
          label="vẫn bị tính tiền"
        />,
        "wasted",
      ),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="pop" at={120} volume={0.2} />
        <Sfx id="whoosh" at={382} volume={0.18} />
        <Sfx id="thud" at={447} volume={0.36} />
        <Sfx id="thud" at={577} volume={0.5} />
      </>
    }
  />
);

// ── s6 · one command (the drop) ────────────────────────────────────────────

const S6_CMDS = ["claude mcp add ryze --transport http https://connector.get-ryze.ai/mcp"];

export const S6: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s6"
    len={len}
    headline="Kết nối Ryze MCP server"
    sub="Cấu hình giao tiếp qua HTTP"
    stamp="CLAUDE CODE CLI"
    shots={[
      card(
        65,
        <BigNumber
          value="1"
          size={460}
          kicker="Cài đặt"
          label="lệnh kết nối MCP server"
          sub="claude mcp add ryze"
        />,
        "one-command",
      ),
      card(
        101,
        <TerminalStage
          cmds={S6_CMDS}
          len={101}
          kicker="Claude Code CLI"
          fontSize={44}
          minHeight={340}
          note={
            <span>
              server MCP: <span style={{ color: C.bone }}>connector.get-ryze.ai/mcp</span>
            </span>
          }
          noteAt={62}
        />,
        "terminal",
      ),
      clip(65, F.dc, { trim: 60, pos: "50% 50%", bright: 0.62 }),
      clip(65, F.cables, { trim: 600, pos: "50% 52%", bright: 0.6 }),
      card(
        65,
        <Statement
          kicker="Xong bước một"
          text="Đúng một lệnh."
          sub="Chỉ một lệnh kết nối."
          size={108}
        />,
        "one-done",
      ),
      clip(46, F.monitors, { trim: 700, pos: "50% 50%", bright: 0.6 }),
    ]}
    sfx={
      <>
        <Sfx id="thud" volume={0.5} />
        <Sfx id="typing" at={79} frames={typingFrames(S6_CMDS)} volume={0.2} />
        <Sfx id="ding" at={140} volume={0.28} />
        <Sfx id="pop" at={296} volume={0.22} />
      </>
    }
  />
);

// ── s7 · two more commands ─────────────────────────────────────────────────

const S7_CMDS = [
  "claude plugin marketplace add Ryze-AI-Adgent/open-seo-mcp-skills",
  "claude plugin install open-seo-mcp-skills@ryze",
];

export const S7: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s7"
    len={len}
    headline="Cài bộ plugin mã nguồn mở"
    sub="Thêm kỹ năng vào Claude Code"
    stamp="CLAUDE CODE / MARKETPLACE"
    shots={[
      clip(52, F.code2, { trim: 600, pos: "50% 50%", bright: 0.58 }),
      clip(65, F.setup, { trim: 120, pos: "58% 45%", bright: 0.66 }),
      card(
        131,
        <TerminalStage
          cmds={S7_CMDS}
          len={131}
          kicker="Claude Code / plugin"
          fontSize={38}
          minHeight={380}
          note="Mã nguồn mở, giấy phép MIT"
          noteAt={104}
        />,
        "terminal",
      ),
      card(
        65,
        <BigNumber
          value="2"
          size={420}
          kicker="Plugin"
          label="dòng lệnh cài đặt"
          sub="marketplace / install"
        />,
        "two",
      ),
      clip(66, F.night, { trim: 420, pos: "40% 46%", bright: 0.6 }),
      clip(64, F.code2, { trim: 900, pos: "52% 50%", bright: 0.58 }),
      clip(37, F.setup, { trim: 200, pos: "58% 45%", bright: 0.66 }),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="typing" at={131} frames={typingFrames(S7_CMDS)} volume={0.2} />
        <Sfx id="ding" at={220} volume={0.26} />
        <Sfx id="pop" at={248} volume={0.24} />
      </>
    }
  />
);

// ── s8 · SEOnaut on a VPS ──────────────────────────────────────────────────

const S8_CMDS = [
  "git clone https://github.com/stjudewashere/seonaut.git",
  "docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build",
];

export const S8: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s8"
    len={len}
    headline="Tự host SEOnaut bằng Docker"
    sub="Mã nguồn mở Go + MySQL"
    stamp="GITHUB / 30.11.2026"
    shots={[
      clip(30, F.dc, { trim: 200, pos: "50% 50%", bright: 0.6 }),
      clip(66, F.cables, { trim: 900, pos: "50% 48%", bright: 0.6 }),
      card(
        65,
        <Statement
          kicker="On-page audit"
          text="Tự host."
          sub="Docker trên VPS của bạn."
          size={128}
        />,
        "self-host",
      ),
      card(
        131,
        <TerminalStage
          cmds={S8_CMDS}
          len={131}
          kicker="VPS / Docker"
          fontSize={38}
          minHeight={420}
          note="SEOnaut mặc định chạy cổng 9000"
          noteAt={100}
        />,
        "terminal",
      ),
      clip(65, F.cables, { trim: 1200, pos: "50% 50%", bright: 0.6 }),
      card(
        65,
        <BigNumber
          value="3"
          size={420}
          kicker="SEOnaut"
          label="mức độ lỗi"
          sub="critical, high, low"
        />,
        "levels",
      ),
      clip(65, F.monitors, { trim: 200, pos: "48% 50%", bright: 0.6 }),
      clip(54, F.city, { trim: 900, pos: "50% 80%", bright: 0.58, from: 1.38, to: 1.44, origin: "50% 86%" }),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="typing" at={175} frames={typingFrames(S8_CMDS)} volume={0.2} />
        <Sfx id="ding" at={270} volume={0.26} />
        <Sfx id="thud" at={292} volume={0.36} />
      </>
    }
  />
);

// ── s9 · the token caveat ──────────────────────────────────────────────────

export const S9: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s9"
    len={len}
    headline="Tích hợp linh hoạt và lưu ý token"
    sub="Hỗ trợ kết nối Ahrefs & Semrush"
    stamp="ENDPOINT MCP / RYZE"
    shots={[
      clip(45, F.contract, { trim: 360, pos: "20% 70%", bright: 0.56 }),
      clip(65, F.paper, { trim: 800, pos: "56% 50%", bright: 0.62 }),
      card(
        66,
        <Statement
          kicker="Nếu đã có tài khoản"
          text="Ahrefs & Semrush"
          sub="Vẫn cắm API vào bộ kỹ năng được."
          size={92}
        />,
        "accounts",
      ),
      clip(65, F.contract, { trim: 600, pos: "52% 62%", bright: 0.56 }),
      clip(66, F.cctv, { trim: 400, pos: "50% 42%", bright: 0.6 }),
      card(
        65,
        <Statement
          kicker="Lưu ý"
          text="Cần xác thực."
          sub="Endpoint yêu cầu token tài khoản."
          size={116}
        />,
        "auth",
      ),
      clip(66, F.rain, { trim: 200, pos: "50% 52%", bright: 0.6 }),
      card(65, <TokenCard />, "token"),
      clip(57, F.city, { trim: 1200, pos: "50% 78%", bright: 0.56, from: 1.38, to: 1.44, origin: "50% 86%" }),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.2} />
        <Sfx id="pop" at={110} volume={0.2} />
        <Sfx id="thud" at={307} volume={0.38} />
        <Sfx id="pixel" at={438} volume={0.2} />
        <Sfx id="whoosh" at={503} volume={0.18} />
      </>
    }
  />
);

// ── s10 · the sign-off ─────────────────────────────────────────────────────

export const S10: React.FC<{ len: number }> = ({ len }) => (
  <SceneShell
    id="s10"
    len={len}
    headline="Lưu video và thử ngay!"
    sub="Lưu video để cấu hình"
    shots={[
      clip(41, F.city, { trim: 1500, pos: "50% 78%", bright: 0.54, from: 1.38, to: 1.44, origin: "50% 86%" }),
      clip(61, F.setup, { trim: 180, pos: "56% 46%", bright: 0.66 }),
      card(
        64,
        <Statement
          kicker="Bước cuối"
          text="Lưu video."
          sub="Để dành lúc cấu hình website."
          size={124}
          align="center"
        />,
        "save",
      ),
      clip(66, F.night, { trim: 720, pos: "38% 46%", bright: 0.6 }),
      card(
        65,
        <Statement
          kicker="Theo dõi"
          text="Follow kênh."
          sub="Nhận thêm mẹo dev."
          size={124}
          align="center"
        />,
        "follow",
      ),
      card(
        66,
        <BigNumber
          value="$120"
          size={292}
          kicker="Mỗi tháng"
          label="Ahrefs"
          sub="bạn không phải trả"
        />,
        "price-again",
      ),
      clip(65, F.city, { trim: 1600, pos: "50% 80%", bright: 0.54, from: 1.38, to: 1.44, origin: "50% 86%" }),
      card(113, <EndTitle />, "end"),
    ]}
    sfx={
      <>
        <Sfx id="whoosh" volume={0.18} />
        <Sfx id="pop" at={102} volume={0.2} />
        <Sfx id="pop" at={232} volume={0.2} />
        <Sfx id="ding" at={297} volume={0.26} />
      </>
    }
  />
);
