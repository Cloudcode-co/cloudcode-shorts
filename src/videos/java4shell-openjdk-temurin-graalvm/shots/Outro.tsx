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
  Dot,
  Flatline,
  Footage,
  FOOTAGE,
  H,
  HeadlineBox,
  Panel,
  Shell,
} from "../parts";
import { IN, VERSIONS } from "../timing";
import { C, pAt, rise, slam, tnum } from "../theme";

const MAP = beatmap(beatJson as BeatmapJson);
const S12 = IN.outroS12;

export const OutroShot: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const g = start + f;
  const pulse = hit(MAP.downbeats, g, 14) * 0.8;
  const at = (offset: number) => snap(MAP.beats, start + offset) - start;

  const h11 = pAt(f, 0, 14) * (1 - pAt(f, S12, 8));
  const h12 = pAt(f, S12 + 2, 14);

  const outageA = pAt(f, at(40), 14);
  const outageB = pAt(f, at(120), 14);
  const save = pAt(f, at(240), 14);
  const end = pAt(f, S12 + 2, 14);

  return (
    <Shell
      backdrop={
        <Footage
          file={FOOTAGE.smiling}
          dim={0.84}
          opacity={pAt(f, S12, 24) * 0.55}
          loopFrames={2460}
          trimBefore={120}
          pos="50% 42%"
        />
      }
    >
      {/* s11 — both sources are down, keep the numbers elsewhere */}
      {f < S12 + 10 ? (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            opacity: 1 - pAt(f, S12, 8),
          }}
        >
          <HeadlineBox>
            <H p={h11} size={84}>
              Nguồn cũng sập
            </H>
          </HeadlineBox>

          <Panel header="Trạng thái nguồn" right="OUTAGE" pulse={pulse}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding: "18px 24px 20px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ flex: 1, minHeight: 0, ...rise(outageA, 14) }}>
                <div
                  style={{
                    height: "100%",
                    border: `1px solid ${C.red}`,
                    borderRadius: 12,
                    padding: "14px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    background: "rgba(255,92,108,0.05)",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: display,
                        fontSize: 50,
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        color: C.text,
                      }}
                    >
                      openjdk.org
                    </div>
                    <div style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                      Trang chủ dự án
                    </div>
                  </div>
                  <Flatline width={170} />
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      width: 128,
                      justifyContent: "flex-end",
                    }}
                  >
                    <Dot color={C.red} size={13} pulse={pulse} />
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: 34,
                        fontWeight: 700,
                        color: C.red,
                      }}
                    >
                      Đang lỗi
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ flex: 1, minHeight: 0, marginTop: 14, ...rise(outageB, 14) }}>
                <div
                  style={{
                    height: "100%",
                    border: `1px solid ${C.red}`,
                    borderRadius: 12,
                    padding: "14px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    background: "rgba(255,92,108,0.05)",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: display,
                        fontSize: 50,
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        color: C.text,
                      }}
                    >
                      GitHub docs
                    </div>
                    <div style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                      Tài liệu build
                    </div>
                  </div>
                  <Flatline width={170} />
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      width: 128,
                      justifyContent: "flex-end",
                    }}
                  >
                    <Dot color={C.red} size={13} pulse={pulse} />
                    <span
                      style={{
                        fontFamily: sans,
                        fontSize: 34,
                        fontWeight: 700,
                        color: C.red,
                      }}
                    >
                      Unicorn
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: "auto",
                  border: `1px solid ${C.lineBright}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  ...rise(save, 14),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <Dot color={C.green} size={13} pulse={pulse} />
                  <span
                    style={{
                      fontFamily: sans,
                      fontSize: 35,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    Lưu bộ số ở chỗ khác
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    columnGap: 22,
                    rowGap: 8,
                  }}
                >
                  {VERSIONS.map((v) => (
                    <div
                      key={v.build}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        borderBottom: `1px solid ${C.line}`,
                        paddingBottom: 5,
                      }}
                    >
                      <span
                        style={{
                          width: 92,
                          fontFamily: mono,
                          fontSize: 34,
                          color: C.faint,
                        }}
                      >
                        {v.jdk}
                      </span>
                      <span
                        style={{
                          flex: 1,
                          fontFamily: mono,
                          fontSize: 34,
                          fontWeight: 700,
                          color: C.text,
                          ...tnum,
                        }}
                      >
                        {v.build}
                      </span>
                      <Dot color={C.green} size={10} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Panel>
        </div>
      ) : null}

      {/* s12 — sign-off: what build are you on? */}
      {f >= S12 ? (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            opacity: end,
          }}
        >
          <HeadlineBox height={158}>
            <H p={h12} size={70} style={slam(h12, 1.05)}>
              Lưu lại, thử ngay
            </H>
          </HeadlineBox>

          <div style={{ fontFamily: sans, fontSize: 36, color: C.dim, marginTop: 10 }}>
            JDK của anh em đang ở
          </div>
          <div
            style={{
              fontFamily: display,
              fontSize: 136,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              color: C.text,
              marginTop: 2,
            }}
          >
            SỐ BUILD?
          </div>

          <div
            style={{
              marginTop: 20,
              border: `1px solid ${C.lineBright}`,
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <Terminal
              cmds={["java -version"]}
              width={775}
              fontSize={46}
              minHeight={196}
              bg={C.inset}
              fg={C.text}
              accent={C.green}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginTop: 18,
              marginBottom: 8,
            }}
          >
            <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
              So với 6 số đã vá
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontFamily: mono,
                fontSize: 34,
                color: C.green,
              }}
            >
              27/11
            </span>
          </div>

          <div
            style={{
              border: `1px solid ${C.line}`,
              borderRadius: 12,
              overflow: "hidden",
              background: C.panelDeep,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
              }}
            >
              {VERSIONS.map((v, i) => (
                <div
                  key={v.build}
                  style={{
                    padding: "12px 14px",
                    borderBottom: i < 3 ? `1px solid ${C.line}` : "none",
                    borderRight: i % 3 < 2 ? `1px solid ${C.line}` : "none",
                  }}
                >
                  <div style={{ fontFamily: mono, fontSize: 34, color: C.faint }}>{v.jdk}</div>
                  <div
                    style={{
                      fontFamily: mono,
                      fontSize: 38,
                      fontWeight: 700,
                      color: C.text,
                      ...tnum,
                    }}
                  >
                    {v.build}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: "auto",
              paddingTop: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: sans,
                fontSize: 42,
                fontWeight: 700,
                color: C.text,
              }}
            >
              Follow để xem tiếp
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Dot color={C.green} size={15} pulse={pulse} />
              <span style={{ fontFamily: mono, fontSize: 34, color: C.green }}>java -version</span>
            </div>
          </div>
        </div>
      ) : null}
    </Shell>
  );
};
