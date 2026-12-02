import { useCurrentFrame } from "remotion";
import { beatmap, display, hit, mono, sans, snap, type BeatmapJson } from "../../../kit";
import beatJson from "../beatmap.json";
import {
  Code,
  Dot,
  Footage,
  FOOTAGE,
  H,
  HeadlineBox,
  Panel,
  Segments,
  Shell,
  VersionRow,
} from "../parts";
import { IN, VERSIONS } from "../timing";
import { C, pAt, slam, tnum } from "../theme";

const MAP = beatmap(beatJson as BeatmapJson);
const S2 = IN.hookS2;

// The voice names the builds in order after its opening clause. Each check
// lands on a beat, a little after the word it belongs to.
const CHECK_AT = [430, 510, 590, 670, 750, 830].map(
  (offset) => snap(MAP.beats, S2 + offset) - S2,
);
const CA_AT = snap(MAP.downbeats, S2 + 1010) - S2;

export const HookShot: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const g = start + f;
  const pulse = hit(MAP.downbeats, g, 14) * 0.7;

  const h1 = pAt(f, 0, 14) * (1 - pAt(f, S2, 8));
  const h2 = pAt(f, S2 + 4, 14);
  const s1Body = 1 - pAt(f, S2, 6);
  const s2Body = pAt(f, S2 + 4, 14);

  const checks = CHECK_AT.map((at) => pAt(f, at, 10));
  const done = checks.filter((c) => c > 0.5).length;
  const ca = pAt(f, CA_AT, 12);

  return (
    <Shell
      backdrop={<Footage file={FOOTAGE.coding} dim={0.8} pos="50% 45%" loopFrames={900} />}
    >
      <div style={{ height: 84, flexShrink: 0 }} />
      <HeadlineBox height={182}>
        <H p={h1} size={77}>
          Vá <Code>java4shell</Code>:
          <br />
          so số build
        </H>
        <H p={h2} size={84} style={slam(h2, 1.06)}>
          Bộ số đã vá
        </H>
      </HeadlineBox>

      <Panel
        header={f < S2 ? "Kiểm tra build" : "Danh sách build"}
        right={f < S2 ? "CVE-2026-114938" : "ADOPTIUM · 27/11"}
        pulse={pulse}
      >
        {/* s1: no rebuild, only the build string matters */}
        {f < S2 + 8 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: s1Body,
            }}
          >
            <div style={{ fontFamily: sans, fontSize: 36, fontWeight: 500, color: C.dim }}>
              Không cần build lại
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 2 }}>
              <span
                style={{
                  fontFamily: display,
                  fontSize: 208,
                  fontWeight: 800,
                  lineHeight: 0.9,
                  letterSpacing: "-0.05em",
                  color: C.text,
                }}
              >
                KHÔNG
              </span>
              <Dot color={C.green} size={24} pulse={pulse} />
            </div>
            <div style={{ height: 1, backgroundColor: C.line, margin: "22px 0 24px" }} />
            <div style={{ fontFamily: sans, fontSize: 35, color: C.dim }}>
              Thứ duy nhất cần so
            </div>
            <div
              style={{
                fontFamily: display,
                fontSize: 118,
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: C.text,
                marginTop: 4,
              }}
            >
              số build
            </div>
            <div
              style={{
                alignSelf: "flex-start",
                marginTop: 18,
                padding: "10px 18px",
                border: `1px solid ${C.lineBright}`,
                borderRadius: 8,
                fontFamily: mono,
                fontSize: 44,
                color: C.steel,
              }}
            >
              java -version
            </div>
            <div style={{ marginTop: "auto", paddingTop: 26 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <span style={{ fontFamily: sans, fontSize: 34, color: C.faint }}>
                  Chờ đối chiếu 6 dòng JDK
                </span>
                <span style={{ fontFamily: mono, fontSize: 34, color: C.faint, ...tnum }}>
                  0 / 6
                </span>
              </div>
              <Segments total={6} filled={0} />
            </div>
          </div>
        ) : null}

        {/* s2: the patched build set, verified row by row */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "18px 24px 20px",
            display: "flex",
            flexDirection: "column",
            opacity: s2Body,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              height: 58,
              flexShrink: 0,
            }}
          >
            <Dot color={C.green} size={12} pulse={pulse * (done === 6 ? 1 : 0.4)} />
            <span style={{ fontFamily: sans, fontSize: 34, color: C.dim, fontWeight: 500 }}>
              Không cần build lại
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontFamily: mono,
                fontSize: 42,
                fontWeight: 700,
                color: done === 6 ? C.green : C.text,
                ...tnum,
              }}
            >
              {done}/6
            </span>
          </div>

          {VERSIONS.map((v, i) => (
            <VersionRow key={v.build} jdk={v.jdk} build={v.build} check={checks[i]} />
          ))}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              height: 84,
              flexShrink: 0,
              opacity: 0.42 + 0.58 * ca,
            }}
          >
            <span style={{ width: 104, fontFamily: mono, fontSize: 34, color: C.faint }}>
              cacerts
            </span>
            <span
              style={{
                flex: 1,
                fontFamily: sans,
                fontSize: 34,
                fontWeight: 500,
                color: C.text,
              }}
            >
              siết CA gốc bị distrust
            </span>
            <Dot color={C.amber} size={13} dimmed={ca < 0.5} />
            <span
              style={{
                width: 100,
                textAlign: "right",
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 34,
                color: ca > 0.5 ? C.amber : C.faint,
              }}
            >
              Siết
            </span>
          </div>

          <div style={{ marginTop: "auto", paddingTop: 12 }}>
            <Segments total={6} filled={done} />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 12,
              }}
            >
              <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                So với số build trong java -version
              </span>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 36,
                  fontWeight: 700,
                  color: done === 6 ? C.green : C.dim,
                  ...tnum,
                }}
              >
                {done}/6
              </span>
            </div>
          </div>
        </div>
      </Panel>
    </Shell>
  );
};
