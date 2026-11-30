import { interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, mono, SAFE } from "../../kit";
import { C, clamp, rise, serif } from "./theme";
import { Avatar, Kicker, Safe } from "./parts";

// ── s2: the two real sources ────────────────────────────────────────────────

export const SourcesCard: React.FC = () => {
  const f = useCurrentFrame();
  const p = rise(f, 2, 14);
  const q = rise(f, 10, 16);
  const r = rise(f, 18, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 80,
      }}
    >
      <div>
        <Kicker>Nguồn dữ liệu</Kicker>
      </div>
      <div>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 88,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            color: C.bone,
            opacity: p,
            transform: `translateY(${(1 - p) * 18}px)`,
          }}
        >
          Search Console
          <div
            style={{
              width: CONTENT_W,
              height: 1,
              background: "rgba(237,229,216,0.2)",
              margin: "26px 0",
            }}
          />
          GA4
        </div>
        <div
          style={{
            fontFamily: mono,
            fontSize: 34,
            lineHeight: 1.5,
            color: C.ash,
            opacity: q,
          }}
        >
          dữ liệu thật, từ tài khoản của bạn
        </div>
        <div
          style={{
            marginTop: 18,
            width: 220,
            height: 3,
            background: C.signal,
            transform: `scaleX(${r})`,
            transformOrigin: "left center",
          }}
        />
      </div>
    </Safe>
  );
};

// ── s2: two sources fan into Claude ────────────────────────────────────────

export const FanInDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const draw = rise(f, 4, 22);
  const node = rise(f, 20, 14);
  const out = rise(f, 30, 16);
  return (
    <Safe style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <Kicker>Dữ liệu chảy vào Claude</Kicker>
      <div style={{ position: "relative", width: CONTENT_W, height: 820, marginTop: 26 }}>
        <svg
          width={CONTENT_W}
          height={820}
          viewBox={`0 0 ${CONTENT_W} 820`}
          style={{ position: "absolute", inset: 0 }}
        >
          {[
            "M 0 190 L 330 190 L 330 360 L 450 360",
            "M 0 630 L 330 630 L 330 360",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i === 0 ? C.bone : C.dim}
              strokeWidth={2}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - draw}
              opacity={0.85}
            />
          ))}
        </svg>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 120,
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 44,
            color: C.bone,
            opacity: node,
          }}
        >
          Search Console
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 560,
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 44,
            color: C.bone,
            opacity: node,
          }}
        >
          GA4
        </div>
        <div
          style={{
            position: "absolute",
            left: 470,
            top: 308,
            fontFamily: serif,
            fontWeight: 900,
            fontSize: 68,
            color: C.bone,
            opacity: out,
            transform: `translateY(${(1 - out) * 12}px)`,
          }}
        >
          Claude
        </div>
        <div
          style={{
            position: "absolute",
            left: 470,
            top: 392,
            fontFamily: mono,
            fontSize: 34,
            color: C.signal,
            opacity: out,
          }}
        >
          qua MCP
        </div>
      </div>
    </Safe>
  );
};

// ── s3: the protocol spine ─────────────────────────────────────────────────

export const McpDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const draw = rise(f, 4, 24);
  const p = rise(f, 16, 14);
  const q = rise(f, 28, 16);
  const pulse = (f % 66) / 66;
  return (
    <Safe style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <Kicker>Claude nói chuyện với dữ liệu</Kicker>
      <div style={{ position: "relative", width: CONTENT_W, height: 860, marginTop: 24 }}>
        <svg
          width={CONTENT_W}
          height={860}
          viewBox={`0 0 ${CONTENT_W} 860`}
          style={{ position: "absolute", inset: 0 }}
        >
          <line
            x1={CONTENT_W / 2}
            y1={150}
            x2={CONTENT_W / 2}
            y2={330}
            stroke={C.dim}
            strokeWidth={2}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - draw}
          />
          <line
            x1={CONTENT_W / 2}
            y1={580}
            x2={CONTENT_W / 2}
            y2={720}
            stroke={C.dim}
            strokeWidth={2}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - draw}
          />
          <line
            x1={70}
            y1={720}
            x2={CONTENT_W - 70}
            y2={720}
            stroke={C.slate}
            strokeWidth={2}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - draw}
          />
          <line x1={90} y1={720} x2={90} y2={790} stroke={C.slate} strokeWidth={2} />
          <line x1={CONTENT_W / 2} y1={720} x2={CONTENT_W / 2} y2={790} stroke={C.slate} strokeWidth={2} />
          <line x1={CONTENT_W - 90} y1={720} x2={CONTENT_W - 90} y2={790} stroke={C.slate} strokeWidth={2} />
          <circle
            cx={CONTENT_W / 2}
            cy={180 + pulse * 140}
            r={7}
            fill={C.signal}
            opacity={draw}
          />
          <circle
            cx={CONTENT_W / 2}
            cy={720 - pulse * 130}
            r={7}
            fill={C.signal}
            opacity={draw * 0.8}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: serif,
            fontWeight: 900,
            fontSize: 82,
            color: C.bone,
            opacity: p,
          }}
        >
          Claude
        </div>
        <div
          style={{
            position: "absolute",
            top: 380,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: q,
          }}
        >
          <div
            style={{
              fontFamily: serif,
              fontWeight: 900,
              fontSize: 170,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: C.bone,
            }}
          >
            MCP
          </div>
          <div
            style={{
              marginTop: 16,
              fontFamily: mono,
              fontSize: 34,
              color: C.signal,
            }}
          >
            Model Context Protocol
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 798,
            left: 0,
            width: 200,
            fontFamily: mono,
            fontSize: 34,
            color: C.dim,
            opacity: q,
          }}
        >
          GSC
        </div>
        <div
          style={{
            position: "absolute",
            top: 798,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: mono,
            fontSize: 34,
            color: C.dim,
            opacity: q,
          }}
        >
          GA4
        </div>
        <div
          style={{
            position: "absolute",
            top: 798,
            right: 0,
            width: 200,
            textAlign: "right",
            fontFamily: mono,
            fontSize: 34,
            color: C.dim,
            opacity: q,
          }}
        >
          ADS
        </div>
      </div>
    </Safe>
  );
};

// ── s4: the audit report, one row at a time ────────────────────────────────

export const AuditCard: React.FC<{ shown: number }> = ({ shown }) => {
  const f = useCurrentFrame();
  const rows = ["Trạng thái lập chỉ mục", "Bất thường CTR", "Trang sụt giảm traffic"];
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 52,
      }}
    >
      <div>
        <Kicker>seo-audit / GSC + GA4</Kicker>
        <div
          style={{
            marginTop: 28,
            fontFamily: serif,
            fontWeight: 900,
            fontSize: 96,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: C.bone,
            opacity: rise(f, 0, 12),
          }}
        >
          Quét toàn site
        </div>
      </div>
      <div>
        {rows.map((row, i) => {
          const p = rise(f, 4 + i * 4, 12);
          const visible = i < shown;
          return (
            <div
              key={row}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 22,
                borderTop: `1px solid ${C.slate}`,
                padding: "30px 0 32px",
                opacity: visible ? p : 0,
                transform: `translateY(${(1 - p) * 10}px)`,
              }}
            >
              <span
                style={{
                  width: 16,
                  height: 16,
                  marginTop: 14,
                  background: C.signal,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: serif,
                  fontWeight: 400,
                  fontSize: 58,
                  lineHeight: 1.14,
                  color: C.bone,
                  textWrap: "balance",
                }}
              >
                {row}
              </span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: mono,
          fontSize: 34,
          color: C.ash,
          opacity: rise(f, 18, 14),
        }}
      >
        <span>{shown === 3 ? "quick wins / decaying pages" : "indexation / CTR"}</span>
        <span style={{ color: C.signal }}>GSC + GA4</span>
      </div>
    </Safe>
  );
};

// ── s5: the seo-vs-ads skill ───────────────────────────────────────────────

export const SkillCard: React.FC = () => {
  const f = useCurrentFrame();
  const p = rise(f, 2, 14);
  const q = rise(f, 10, 16);
  const r = rise(f, 18, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 80,
      }}
    >
      <div>
        <Kicker>Kỹ năng seo-vs-ads</Kicker>
      </div>
      <div>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 900,
            fontSize: 104,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: C.bone,
            textWrap: "balance",
            opacity: p,
            transform: `translateY(${(1 - p) * 18}px)`,
          }}
        >
          Từ khóa đã top tự nhiên.
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: serif,
            fontWeight: 400,
            fontSize: 54,
            lineHeight: 1.25,
            color: C.signal,
            opacity: q,
          }}
        >
          Vẫn đang trả tiền quảng cáo.
        </div>
        <div
          style={{
            marginTop: 26,
            width: 220,
            height: 3,
            background: C.signal,
            transform: `scaleX(${r})`,
            transformOrigin: "left center",
          }}
        />
        <div
          style={{
            marginTop: 22,
            fontFamily: mono,
            fontSize: 34,
            color: C.ash,
            opacity: r,
          }}
        >
          GSC × Google Ads
        </div>
      </div>
    </Safe>
  );
};

// ── s9: the real endpoint response ─────────────────────────────────────────

export const TokenCard: React.FC = () => {
  const f = useCurrentFrame();
  const p = rise(f, 2, 14);
  const q = rise(f, 12, 16);
  const r = rise(f, 20, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: SAFE.top + 44,
        paddingBottom: SAFE.bottom + 80,
      }}
    >
      <div>
        <Kicker>Endpoint MCP / Ryze</Kicker>
      </div>
      <div>
        <div
          style={{
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 92,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: C.signal,
            opacity: p,
            transform: `translateY(${(1 - p) * 14}px)`,
          }}
        >
          invalid_token
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: mono,
            fontSize: 34,
            lineHeight: 1.5,
            color: C.dim,
            opacity: q,
          }}
        >
          Missing or invalid access token
        </div>
        <div
          style={{
            marginTop: 38,
            width: CONTENT_W,
            height: 1,
            background: C.slate,
            opacity: r,
          }}
        />
        <div
          style={{
            marginTop: 28,
            fontFamily: serif,
            fontSize: 40,
            lineHeight: 1.4,
            color: C.dim,
            opacity: r,
          }}
        >
          Trả về khi mở endpoint trực tiếp, không qua xác thực tài khoản.
        </div>
      </div>
    </Safe>
  );
};

// ── s10: the last card ─────────────────────────────────────────────────────

export const EndTitle: React.FC = () => {
  const f = useCurrentFrame();
  const p = rise(f, 4, 14);
  const q = rise(f, 24, 16);
  const r = rise(f, 44, 16);
  return (
    <Safe
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        paddingBottom: SAFE.bottom + 110,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Avatar file="repos/Ryze-AI-Adgent.png" size={104} at={4} />
        <div
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.1,
            color: C.bone,
            opacity: p,
          }}
        >
          open-seo-mcp-skills
        </div>
      </div>
      <div
        style={{
          marginTop: 34,
          width: CONTENT_W,
          height: 1,
          background: C.slate,
        }}
      />
      <div
        style={{
          marginTop: 34,
          fontFamily: serif,
          fontWeight: 900,
          fontSize: 82,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          color: C.bone,
          opacity: q,
        }}
      >
        MIT, miễn phí
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: mono,
          fontSize: 34,
          lineHeight: 1.6,
          color: C.ash,
          opacity: r,
        }}
      >
        10.724 star GitHub
        <br />
        cập nhật 30.11.2026
      </div>
    </Safe>
  );
};

// Footer credit for the footage, small and only on the final card. The
// source is the Pixabay library; no per-clip attribution is required.
export const FootageCredit: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: SAFE.left,
      bottom: SAFE.bottom + 18,
      fontFamily: mono,
      fontSize: 34,
      color: "rgba(183,173,157,0.55)",
    }}
  >
    footage: Pixabay
  </div>
);

// A small documentary "chapter" marker used sparingly on one card only.
export const Rule: React.FC<{ at?: number; width?: number }> = ({ at = 0, width = 220 }) => {
  const f = useCurrentFrame();
  const p = rise(f, at, 18);
  return (
    <div
      style={{
        width,
        height: 3,
        background: C.signal,
        transform: `scaleX(${p})`,
        transformOrigin: "left center",
        opacity: interpolate(f, [0, 1], [0, 1], clamp),
      }}
    />
  );
};
