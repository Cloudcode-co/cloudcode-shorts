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
  Footage,
  FOOTAGE,
  H,
  HeadlineBox,
  Panel,
  RepoImg,
  Shell,
  Stat,
} from "../parts";
import { DROPS, IN, SHOTS } from "../timing";
import { C, count, flashAt, pAt, rise, slam, tnum } from "../theme";

const MAP = beatmap(beatJson as BeatmapJson);
const S7 = IN.revealS7;
const S8 = IN.revealS8;
const S9 = IN.revealS9;
const S10 = IN.revealS10;
const DROP1 = DROPS.first - SHOTS.reveal.at; // 760
const DROP2 = DROPS.second - SHOTS.reveal.at; // 3159

const ZULU_ROWS = [
  { jdk: "JDK 21", zulu: "21.0.13.1", temurin: "21.0.13.1" },
  { jdk: "JDK 17", zulu: "17.0.21.1", temurin: "17.0.21.1" },
  { jdk: "JDK 8", zulu: "8.0.514", temurin: "8u514" },
];

export const RevealShot: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const g = start + f;
  const pulse = hit(MAP.downbeats, g, 14) * 0.8;
  const at = (offset: number) => snap(MAP.beats, start + offset) - start;

  const racks = Math.max(0, Math.min(pAt(f, 0, 24), 1 - pAt(f, S7 - 34, 30)));
  const engineer = pAt(f, S9, 20) * (1 - pAt(f, S10 - 24, 24));

  const h6 = pAt(f, 0, 14) * (1 - pAt(f, S7, 8));
  const h7 = pAt(f, S7 + 2, 14) * (1 - pAt(f, S8, 8));
  const h8 = pAt(f, S8 + 2, 14) * (1 - pAt(f, S9, 8));
  const h9 = pAt(f, S9 + 2, 14) * (1 - pAt(f, S10, 8));
  const h10 = pAt(f, S10 + 2, 14);

  const corretto = pAt(f, at(70), 14);
  const temurin = pAt(f, at(210), 14);
  const deltaAt = at(320);
  const delta = count(f, deltaAt, 45, 9);
  const dropSlam = f < DROP1 ? 0 : pAt(f, DROP1, 14);
  const bandScale = f < DROP1 ? 1 : 1 + 0.1 * (1 - dropSlam);

  const zuluRows = ZULU_ROWS.map((_, i) => pAt(f, at(S7 + 70 + i * 80), 12));
  const crossVendor = pAt(f, at(S7 + 380), 14);

  const noData = pAt(f, at(S8 + 80), 14);
  const source = pAt(f, at(S8 + 210), 14);
  const docker = pAt(f, at(S9 + 180), 14);
  const bootSlam = f < DROP2 ? 0 : pAt(f, DROP2, 14);

  const stage6 = f < S7 + 10;
  const stage7 = f >= S7 && f < S8 + 10;
  const stage8 = f >= S8 && f < S9 + 10;
  const stage9 = f >= S9 && f < S10 + 10;
  const stage10 = f >= S10;

  return (
    <Shell
      backdrop={
        <>
          <Footage
            file={FOOTAGE.racks}
            dim={0.84}
            opacity={racks * 0.75}
            loopFrames={1260}
            pos="50% 40%"
          />
          <Footage
            file={FOOTAGE.engineer}
            dim={0.86}
            opacity={engineer * 0.55}
            loopFrames={660}
            trimBefore={60}
            pos="50% 30%"
          />
        </>
      }
    >
      <HeadlineBox>
        <H p={h6} size={73}>
          Corretto cùng số
          <br />
          sớm 9 ngày
        </H>
        <H p={h7} size={73}>
          Zulu khớp
          <br />
          cùng bộ số
        </H>
        <H p={h8} size={72}>
          GraalVM:
          <br />
          chưa có dữ liệu
        </H>
        <H p={h9} size={74}>
          Tự build
          <br />
          trong Docker
        </H>
        <H p={h10} size={74} style={slam(h10, 1.05)}>
          Đừng đoán
          <br />
          theo tag
        </H>
      </HeadlineBox>

      <Panel
        header={
          stage10
            ? "Release audit"
            : stage9
              ? "Build trong container"
              : stage8
                ? "Đối chiếu vendor"
                : stage7
                  ? "Đối chiếu vendor"
                  : "Sức khoẻ phân phối"
        }
        right={
          stage10
            ? "TAG vs BUILD"
            : stage9
              ? "TEMURIN-BUILD"
              : stage8
                ? "GRAALVM"
                : stage7
                  ? "ZULU"
                  : "18/11 vs 27/11"
        }
        pulse={pulse}
        tone={stage6 && f > DROP1 ? C.lineBright : C.line}
      >
        {/* s6 — Corretto ships the same fix nine days earlier */}
        {stage6 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: 1 - pAt(f, S7, 8),
            }}
          >
            <div style={{ ...rise(corretto, 14) }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "10px 0",
                  borderBottom: `1px solid ${C.line}`,
                }}
              >
                <RepoImg name="corretto" size={70} radius={16} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.text }}>
                    Amazon Corretto 8
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 34, color: C.faint, ...tnum }}>
                    18/11/2026
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: mono,
                    fontSize: 42,
                    fontWeight: 700,
                    color: C.green,
                    ...tnum,
                  }}
                >
                  8.514.01.1
                </span>
                <Dot color={C.green} size={13} pulse={pulse} />
              </div>
            </div>

            <div style={{ ...rise(temurin, 14) }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "10px 0",
                  borderBottom: `1px solid ${C.line}`,
                }}
              >
                <RepoImg name="adoptium" size={70} radius={16} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.text }}>
                    Eclipse Temurin 8
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 34, color: C.faint, ...tnum }}>
                    27/11/2026
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: mono,
                    fontSize: 42,
                    fontWeight: 700,
                    color: C.green,
                    ...tnum,
                  }}
                >
                  8u514
                </span>
                <Dot color={C.green} size={13} pulse={pulse} />
              </div>
            </div>

            <div
              style={{
                flex: 1,
                minHeight: 0,
                marginTop: 14,
                border: `1px solid ${C.lineBright}`,
                borderRadius: 14,
                padding: "16px 18px",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                opacity: 0.35 + 0.65 * pAt(f, deltaAt - 30, 14),
                transform: `scale(${bandScale})`,
                transformOrigin: "50% 50%",
              }}
            >
              <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                Corretto sớm hơn Temurin
              </span>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <span
                  style={{
                    fontFamily: display,
                    fontSize: 172,
                    fontWeight: 800,
                    lineHeight: 0.94,
                    letterSpacing: "-0.05em",
                    color: C.pink,
                    ...tnum,
                  }}
                >
                  −{delta}
                </span>
                <span
                  style={{
                    fontFamily: display,
                    fontSize: 56,
                    fontWeight: 600,
                    color: C.text,
                  }}
                >
                  ngày
                </span>
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.dim, marginTop: "auto" }}>
                Adoptium đăng guidance CVE 18/11, 9 ngày sau mới lên trang chủ.
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.pink,
                  opacity: flashAt(f, DROP1, 9) * 0.26,
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>
        ) : null}

        {/* s7 — Zulu publishes the same build strings */}
        {stage7 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: pAt(f, S7, 7) * (1 - pAt(f, S8, 8)),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                Cùng một bộ số ở hai vendor
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontFamily: mono,
                  fontSize: 34,
                  color: C.green,
                }}
              >
                MATCH
              </span>
            </div>

            <div style={{ border: `1px solid ${C.line}`, borderRadius: 12, overflow: "hidden" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 16px",
                  borderBottom: `1px solid ${C.line}`,
                  background: C.panelDeep,
                }}
              >
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
                  <RepoImg name="mdogan" size={48} radius={12} />
                  <span style={{ fontFamily: display, fontSize: 40, fontWeight: 800, color: C.text }}>
                    Zulu
                  </span>
                </div>
                <div style={{ width: 54, textAlign: "center" }} />
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    justifyContent: "flex-end",
                  }}
                >
                  <span style={{ fontFamily: display, fontSize: 40, fontWeight: 800, color: C.text }}>
                    Temurin
                  </span>
                  <RepoImg name="adoptium" size={48} radius={12} />
                </div>
              </div>

              {ZULU_ROWS.map((r, i) => (
                <div
                  key={r.jdk}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "8px 16px",
                    borderBottom: i < ZULU_ROWS.length - 1 ? `1px solid ${C.line}` : "none",
                    opacity: 0.28 + 0.72 * zuluRows[i],
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: mono, fontSize: 34, color: C.faint }}>{r.jdk}</div>
                    <div
                      style={{
                        fontFamily: mono,
                        fontSize: 44,
                        fontWeight: 700,
                        color: zuluRows[i] > 0.5 ? C.text : C.dim,
                        ...tnum,
                      }}
                    >
                      {r.zulu}
                    </div>
                  </div>
                  <div style={{ width: 54, textAlign: "center" }}>
                    <Dot color={C.green} size={12} dimmed={zuluRows[i] < 0.5} />
                  </div>
                  <div style={{ flex: 1, textAlign: "right" }}>
                    <div style={{ fontFamily: mono, fontSize: 34, color: C.faint }}>{r.jdk}</div>
                    <div
                      style={{
                        fontFamily: mono,
                        fontSize: 44,
                        fontWeight: 700,
                        color: zuluRows[i] > 0.5 ? C.green : C.dim,
                        ...tnum,
                      }}
                    >
                      {r.temurin}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 12,
              }}
            >
              <Dot color={C.amber} size={12} />
              <span style={{ fontFamily: sans, fontSize: 34, color: C.amber }}>
                Bảng cask macOS, chỉ để đối chiếu số
              </span>
            </div>

            <div style={{ marginTop: "auto", opacity: crossVendor }}>
              <div
                style={{
                  fontFamily: display,
                  fontSize: 50,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: C.text,
                }}
              >
                So số build dùng được
                <br />
                cho nhiều vendor.
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 12,
                }}
              >
                <Dot color={C.green} size={12} pulse={pulse} />
                <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                  Không riêng Temurin.
                </span>
              </div>
            </div>
          </div>
        ) : null}

        {/* s8 — GraalVM has no patch numbers in the sources */}
        {stage8 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: pAt(f, S8, 7) * (1 - pAt(f, S9, 8)),
            }}
          >
            <div
              style={{
                flex: 1,
                minHeight: 0,
                border: `2px dashed ${C.lineBright}`,
                borderRadius: 14,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                opacity: 0.35 + 0.65 * noData,
              }}
            >
              <span style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>Vendor</span>
              <span
                style={{
                  fontFamily: display,
                  fontSize: 78,
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  color: C.text,
                }}
              >
                GraalVM
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 16,
                  marginTop: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: display,
                    fontSize: 150,
                    fontWeight: 800,
                    lineHeight: 0.86,
                    color: C.amber,
                  }}
                >
                  —
                </span>
                <span
                  style={{
                    fontFamily: display,
                    fontSize: 46,
                    fontWeight: 600,
                    color: C.amber,
                  }}
                >
                  chưa có số
                </span>
              </div>
              <div
                style={{
                  fontFamily: sans,
                  fontSize: 35,
                  lineHeight: 1.35,
                  color: C.dim,
                  marginTop: 10,
                }}
              >
                Nguồn chỉ nhắc GraalVM như nền tảng okhttp hỗ trợ. Không có số bản vá.
              </div>
            </div>

            <div
              style={{
                marginTop: 14,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 14px",
                border: `1px solid ${C.line}`,
                borderRadius: 10,
                opacity: 0.35 + 0.65 * source,
              }}
            >
              <RepoImg name="lysine-dev" size={54} radius={12} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: mono, fontSize: 34, color: C.text }}>
                  lysine-dev/okhttp
                </div>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.faint }}>
                  Nguồn nhắc GraalVM
                </div>
              </div>
              <Dot color={C.amber} size={12} />
            </div>

            <div style={{ marginTop: 12 }}>
              <Stat
                label="Số bản vá đối chiếu được"
                value="0"
                color={C.amber}
                monoValue
                size={50}
              />
            </div>
          </div>
        ) : null}

        {/* s9 — build it in a container, nothing lands on the VPS */}
        {stage9 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: pAt(f, S9, 7) * (1 - pAt(f, S10, 8)),
            }}
          >
            <div
              style={{
                border: `1px solid ${C.lineBright}`,
                borderRadius: 14,
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <Terminal
                cmds={[
                  "git clone https://github.com/adoptium/temurin-build",
                  "./makejdk-any-platform.sh --docker --clean-docker-build jdk8u",
                ]}
                width={722}
                fontSize={38}
                minHeight={372}
                bg={C.inset}
                fg={C.text}
                accent={C.green}
              />
            </div>

            <div style={{ opacity: 0.35 + 0.65 * docker, marginTop: 12 }}>
              <Stat label="Môi trường" value="Docker" monoValue color={C.green} size={40} />
              <Stat
                label="Dependency trên VPS"
                value="Không cần cài"
                color={C.text}
                size={40}
              />
              <Stat
                label="Repo"
                value="temurin-build"
                monoValue
                color={C.steel}
                size={40}
              />
            </div>

            <div
              style={{
                marginTop: "auto",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                border: `1px solid ${C.lineBright}`,
                borderRadius: 10,
              }}
            >
              <Dot color={C.green} size={13} pulse={pulse} />
              <span style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.text }}>
                Clone repo, build trong container
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontFamily: mono,
                  fontSize: 34,
                  color: C.green,
                }}
              >
                jdk8u
              </span>
            </div>
          </div>
        ) : null}

        {/* s10 — the repo tag is older than the patch */}
        {stage10 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "18px 24px 20px",
              display: "flex",
              flexDirection: "column",
              opacity: pAt(f, S10, 7),
            }}
          >
            <div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                Tag mới nhất của repo
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                  marginTop: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: mono,
                    fontSize: 58,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: C.text,
                  }}
                >
                  v2023.01.03
                </span>
                <span
                  style={{
                    padding: "4px 10px",
                    border: `1px solid ${C.amber}`,
                    borderRadius: 7,
                    fontFamily: sans,
                    fontSize: 34,
                    fontWeight: 700,
                    color: C.amber,
                  }}
                >
                  Cũ
                </span>
              </div>
              <div style={{ fontFamily: mono, fontSize: 40, color: C.faint, ...tnum }}>
                13/01/2023
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                margin: "18px 0 16px",
              }}
            >
              <div style={{ flex: 1, height: 1, backgroundColor: C.line }} />
              <span style={{ fontFamily: sans, fontSize: 34, color: C.amber }}>khác nhau</span>
              <div style={{ flex: 1, height: 1, backgroundColor: C.line }} />
            </div>

            <div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                Bản vá java4shell
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 58,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: C.green,
                  ...tnum,
                }}
              >
                27/11/2026
              </div>
              <div style={{ fontFamily: sans, fontSize: 34, color: C.dim, marginTop: 2 }}>
                Tag 2023 không phải bản phát hành 2026.
              </div>
            </div>

            <div
              style={{
                marginTop: "auto",
                border: `1px solid ${C.lineBright}`,
                borderRadius: 12,
                padding: "14px 16px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                transform: `scale(${1 + 0.06 * (1 - bootSlam)})`,
                opacity: 0.35 + 0.65 * bootSlam,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: sans, fontSize: 34, color: C.dim }}>
                  Boot JDK khi build native
                </div>
                <div
                  style={{
                    fontFamily: display,
                    fontSize: 52,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: C.text,
                  }}
                >
                  lùi 1 major
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 66,
                    height: 66,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `1px solid ${C.lineBright}`,
                    borderRadius: 8,
                    fontFamily: mono,
                    fontSize: 40,
                    color: C.text,
                  }}
                >
                  N
                </span>
                <span
                  style={{
                    width: 66,
                    height: 66,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `1px solid ${C.green}`,
                    borderRadius: 8,
                    fontFamily: mono,
                    fontSize: 40,
                    color: C.green,
                  }}
                >
                  N-1
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </Panel>
    </Shell>
  );
};
