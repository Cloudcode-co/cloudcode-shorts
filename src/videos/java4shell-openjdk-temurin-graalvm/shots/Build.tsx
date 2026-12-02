import { useCurrentFrame } from "remotion";
import {
  Terminal,
  beatmap,
  display,
  hit,
  mono,
  sans,
  snap,
  type BeatmapJson,
} from "../../../kit";
import beatJson from "../beatmap.json";
import {
  Code,
  Dot,
  H,
  HeadlineBox,
  Panel,
  RepoImg,
  Shell,
  Stat,
} from "../parts";
import { IN } from "../timing";
import { C, pAt, rise, slam, tnum } from "../theme";

const MAP = beatmap(beatJson as BeatmapJson);
const S4 = IN.buildS4;
const S5 = IN.buildS5;

export const BuildShot: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const g = start + f;
  const pulse = hit(MAP.downbeats, g, 14) * 0.6;
  const at = (offset: number) => snap(MAP.beats, start + offset) - start;
  const stage4 = f >= S4;
  const stage5 = f >= S5;

  const h3 = pAt(f, 0, 14) * (1 - pAt(f, S4, 8));
  const h4 = pAt(f, S4 + 2, 14) * (1 - pAt(f, S5, 8));
  const h5 = pAt(f, S5 + 2, 14);

  const zero = pAt(f, at(170), 14);
  const fix = pAt(f, at(300), 14);
  const repo = pAt(f, at(50), 14);
  const noRelease = pAt(f, at(190), 14);
  const selfBuild = pAt(f, at(310), 14);
  const leftIn = pAt(f, S5 + 2, 14);
  const temurinIn = pAt(f, S5 + 20, 14);
  const checks = [at(S5 + 80), at(S5 + 170), at(S5 + 260), at(S5 + 350)].map((x) =>
    pAt(f, x, 12),
  );
  const verdict = pAt(f, at(S5 + 450), 14);

  return (
    <Shell>
      <HeadlineBox>
        <H p={h3} size={72}>
          <Code size={0.8} color={C.green}>
            java -version
          </Code>
          <br />
          là đủ
        </H>
        <H p={h4} size={72}>
          GitHub không
          <br />
          phát hành binary
        </H>
        <H p={h5} size={74} style={slam(h5, 1.05)}>
          Temurin:
          <br />
          binary dựng sẵn
        </H>
      </HeadlineBox>

      <Panel
        header={stage5 ? "So sánh phân phối" : stage4 ? "Sức khoẻ phân phối" : "Kiểm tra runtime"}
        right={stage5 ? "PREBUILT vs SOURCE" : stage4 ? "OPENJDK/JDK" : "JDK RUNTIME"}
        pulse={pulse}
        tone={stage5 ? C.lineBright : C.line}
      >
        {/* s3 — the command is the check, there is no patch file */}
        {f < S4 + 10 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: 1 - pAt(f, S4, 8),
            }}
          >
            <div
              style={{
                border: `1px solid ${C.lineBright}`,
                borderRadius: 14,
                overflow: "hidden",
                flexShrink: 0,
                ...rise(pAt(f, 0, 12), 12),
              }}
            >
              <Terminal
                cmds={["java -version"]}
                width={722}
                fontSize={48}
                minHeight={212}
                bg={C.inset}
                fg={C.text}
                accent={C.green}
              />
            </div>

            <div style={{ display: "flex", gap: 22, marginTop: 22, flex: 1 }}>
              <div
                style={{
                  flex: 1,
                  borderRight: `1px solid ${C.line}`,
                  paddingRight: 22,
                  opacity: 0.3 + 0.7 * zero,
                }}
              >
                <div style={{ fontFamily: sans, fontSize: 34, color: C.dim, fontWeight: 500 }}>
                  bản vá rời
                </div>
                <div
                  style={{
                    fontFamily: display,
                    fontSize: 210,
                    fontWeight: 800,
                    lineHeight: 0.86,
                    letterSpacing: "-0.05em",
                    color: C.text,
                    ...tnum,
                  }}
                >
                  0
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.faint }}>
                  không có file nào
                </div>
              </div>
              <div style={{ flex: 1.55, opacity: 0.3 + 0.7 * fix }}>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.dim, fontWeight: 500 }}>
                  fix nằm trong
                </div>
                <div
                  style={{
                    fontFamily: display,
                    fontSize: 74,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.035em",
                    color: C.text,
                    marginTop: 6,
                  }}
                >
                  build mới
                </div>
                <div
                  style={{
                    fontFamily: sans,
                    fontSize: 35,
                    lineHeight: 1.34,
                    color: C.dim,
                    marginTop: 16,
                  }}
                >
                  Số build là thứ duy nhất cần so.
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginTop: 26,
                    padding: "13px 16px",
                    border: `1px solid ${C.lineBright}`,
                    borderRadius: 10,
                  }}
                >
                  <Dot color={C.green} size={13} pulse={pulse} />
                  <span style={{ fontFamily: sans, fontSize: 34, color: C.text, fontWeight: 700 }}>
                    Không có bản vá rời
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* s4 — openjdk/jdk is source, not a binary distribution */}
        {stage4 && f < S5 + 10 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: pAt(f, S4, 7) * (1 - pAt(f, S5, 8)),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18, ...rise(repo, 14) }}>
              <RepoImg name="openjdk" size={112} />
              <div>
                <div
                  style={{
                    fontFamily: display,
                    fontSize: 54,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: C.text,
                  }}
                >
                  openjdk/jdk
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                  Phát triển main-line
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 22,
                marginTop: 18,
                paddingBottom: 16,
                borderBottom: `1px solid ${C.line}`,
              }}
            >
              {[
                ["23.601", "sao"],
                ["GPL-2.0", "giấy phép"],
                ["Java", "ngôn ngữ"],
              ].map(([v, k]) => (
                <div key={k} style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: mono,
                      fontSize: 40,
                      fontWeight: 700,
                      color: C.text,
                      ...tnum,
                    }}
                  >
                    {v}
                  </div>
                  <div style={{ fontFamily: sans, fontSize: 34, color: C.faint }}>{k}</div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                marginTop: 20,
                opacity: 0.3 + 0.7 * noRelease,
              }}
            >
              <span
                style={{
                  fontFamily: display,
                  fontSize: 150,
                  fontWeight: 800,
                  lineHeight: 0.85,
                  letterSpacing: "-0.05em",
                  color: C.amber,
                  ...tnum,
                }}
              >
                0
              </span>
              <div>
                <div
                  style={{
                    fontFamily: display,
                    fontSize: 56,
                    fontWeight: 800,
                    lineHeight: 1.02,
                    color: C.text,
                  }}
                >
                  release công khai
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.dim, marginTop: 6 }}>
                  Không phát hành binary
                </div>
              </div>
            </div>

            <div style={{ marginTop: "auto", opacity: 0.3 + 0.7 * selfBuild }}>
              <Stat
                label="Tải repo về thì"
                value="Phải tự build"
                color={C.amber}
                size={54}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 16,
                }}
              >
                <Dot color={C.amber} size={14} pulse={pulse} />
                <span style={{ fontFamily: sans, fontSize: 35, color: C.text }}>
                  Đây là repo phát triển, không phải bản phát hành.
                </span>
              </div>
            </div>
          </div>
        ) : null}

        {/* s5 — the same job, one vendor ships binaries */}
        {stage5 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: pAt(f, S5, 7),
            }}
          >
            <div style={{ display: "flex", gap: 14, flex: 1, minHeight: 0 }}>
              {/* source side */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: `1px solid ${C.line}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  ...rise(leftIn, 16),
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <RepoImg name="openjdk" size={58} radius={14} />
                  <span
                    style={{
                      fontFamily: display,
                      fontSize: 36,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: C.text,
                    }}
                  >
                    openjdk/jdk
                  </span>
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.faint, marginTop: 8 }}>
                  Nguồn
                </div>
                <Stat label="Binary" value="Tự build" color={C.amber} size={40} />
                <Stat label="Release" value="Không có" color={C.amber} size={40} />
                <Stat label="Sao" value="23.601" monoValue color={C.text} size={40} />
                <div
                  style={{
                    marginTop: "auto",
                    fontFamily: display,
                    fontSize: 46,
                    fontWeight: 800,
                    color: C.amber,
                    letterSpacing: "-0.02em",
                  }}
                >
                  PHẢI BUILD
                </div>
              </div>

              {/* prebuilt side */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: `1px solid ${C.green}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  background: "rgba(61,232,164,0.035)",
                  ...rise(temurinIn, 16),
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <RepoImg name="adoptium" size={58} radius={14} />
                  <span
                    style={{
                      fontFamily: display,
                      fontSize: 36,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: C.text,
                    }}
                  >
                    Eclipse Temurin
                  </span>
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.faint, marginTop: 8 }}>
                  Binary dựng sẵn
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginTop: 6,
                    opacity: 0.35 + 0.65 * checks[0],
                  }}
                >
                  <Dot color={C.green} size={12} />
                  <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.green }}>
                    Miễn phí
                  </span>
                </div>
                <div style={{ opacity: 0.35 + 0.65 * checks[1] }}>
                  <Stat
                    label="Kiểm thử"
                    value="AQAvit"
                    color={C.green}
                    size={40}
                    monoValue
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    padding: "7px 0",
                    borderBottom: `1px solid ${C.line}`,
                    opacity: 0.35 + 0.65 * checks[3],
                  }}
                >
                  <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>OpenSSF</span>
                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 36,
                      fontWeight: 700,
                      color: checks[3] > 0.5 ? C.green : C.dim,
                    }}
                  >
                    Baseline L2
                  </span>
                  <span style={{ fontFamily: mono, fontSize: 34, color: C.faint }}>26/11</span>
                </div>
                <div
                  style={{
                    marginTop: "auto",
                    fontFamily: display,
                    fontSize: 46,
                    fontWeight: 800,
                    color: C.green,
                    letterSpacing: "-0.02em",
                  }}
                >
                  DÙNG ĐƯỢC
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 12,
                padding: "13px 16px",
                border: `1px solid ${C.lineBright}`,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                gap: 12,
                ...rise(verdict, 10),
              }}
            >
              <Dot color={C.green} size={14} pulse={pulse} />
              <span style={{ fontFamily: sans, fontSize: 35, fontWeight: 700, color: C.text }}>
                Binary OpenJDK dựng sẵn, miễn phí
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontFamily: mono,
                  fontSize: 34,
                  color: C.green,
                }}
              >
                AQAvit
              </span>
            </div>
          </div>
        ) : null}
      </Panel>
    </Shell>
  );
};
