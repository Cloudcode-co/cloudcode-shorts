import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, display, easeOut, mono, sans } from "../../kit";
import {
  BeatScene,
  BigNo,
  C,
  Frame,
  Headline,
  Label,
  NumberRow,
  Picture,
  Plate,
  Rule,
  Underline,
} from "./parts";

const SWITCH = "footage/network-switch-ethernet-ports-pixabay-378976.mp4";
const RACK = "footage/server-rack-network-cables-pixabay-14900.mp4";
const TYPE = "footage/person-typing-on-laptop-pixabay-10822.mp4";

/* ================= scene 4: ports, link speed, trunk/access ================= */

const PortStrip: React.FC = () => {
  const f = useCurrentFrame();
  const plug = interpolate(f, [12, 46], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 640,
        width: CONTENT_W,
        height: 400,
        background: "rgba(6,17,32,0.92)",
        borderTop: `3px solid ${C.line}`,
        boxSizing: "border-box",
        padding: "46px 30px",
      }}
    >
      <div style={{ position: "absolute", left: 30, top: 26, fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.muted }}>
        switch
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 18 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ position: "relative" }}>
            <div
              style={{
                height: 92,
                background: "#0E2540",
                border: "2px solid rgba(244,248,253,0.45)",
                boxSizing: "border-box",
                padding: 10,
              }}
            >
              <div style={{ height: 30, background: "rgba(0,0,0,0.55)" }} />
            </div>
            <div
              style={{
                position: "absolute",
                right: 10,
                top: 52,
                width: 12,
                height: 12,
                background: i % 3 === 0 ? C.red : "rgba(244,248,253,0.5)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: -34 * plug,
                height: 30,
                background: i % 2 === 0 ? C.red : "rgba(244,248,253,0.85)",
                opacity: plug,
              }}
            />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 26, fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.white }}>
        Cổng vật lý có mạng riêng, đèn link riêng.
      </div>
    </div>
  );
};

const S4A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={0.6} pos="50% 45%" dim={0.5} />
    <Headline top={390} size={96} at={4}>
      Trực quan hóa chuẩn hạ tầng
    </Headline>
    <Underline top={700} width={320} at={18} />
    <Label top={770} size={42} color={C.white} width={680}>
      Switch port, link, trunk và access.
    </Label>
  </Frame>
);

const S4B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={3} pos="58% 50%" dim={0.6} />
    <Headline top={330} size={68} at={4}>
      Hàng cổng switch thực tế
    </Headline>
    <PortStrip />
  </Frame>
);

const LinkThickness: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [8, 42], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={380} viewBox="0 0 780 380">
      <g fill="rgba(12,35,64,0.96)" stroke="rgba(244,248,253,0.6)" strokeWidth="2">
        <rect x="20" y="20" width="150" height="240" />
        <rect x="610" y="20" width="150" height="240" />
      </g>
      <g fontFamily={display} fontWeight="800" fontSize="36" fill={C.white} textAnchor="middle">
        <text x="95" y="66">Switch</text>
        <text x="685" y="66">Server</text>
      </g>
      <line x1="170" y1="150" x2={170 + 440 * grow} y2="150" stroke={C.red} strokeWidth="26" />
      <line x1="170" y1="250" x2={170 + 440 * grow} y2="250" stroke="rgba(244,248,253,0.8)" strokeWidth="8" />
      <g opacity={grow > 0.9 ? 1 : 0}>
        <text x="200" y="122" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.red}>
          dây dày
        </text>
        <text x="200" y="294" fontFamily={sans} fontWeight="700" fontSize="34" fill="rgba(244,248,253,0.8)">
          dây mảnh
        </text>
      </g>
      <text x="390" y="352" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="36" fill={C.white}>
        độ dày = tốc độ link
      </text>
    </svg>
  );
};

const S4C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={5.6} pos="42% 55%" dim={0.62} />
    <Headline top={330} size={70} at={4}>
      Độ dày dây cáp
    </Headline>
    <Plate top={620} height={460} rail={false}>
      <div style={{ paddingTop: 28 }}>
        <LinkThickness />
      </div>
    </Plate>
  </Frame>
);

const TrunkAccess: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [6, 44], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  const dash = 400 * (1 - draw);
  return (
    <div style={{ display: "flex", gap: 18 }}>
      {[
        { label: "Trunk", strokes: [188, 198, 208] },
        { label: "Access", strokes: [198] },
      ].map((side) => (
        <div
          key={side.label}
          style={{
            width: 380,
            background: "rgba(6,17,32,0.92)",
            borderTop: `3px solid ${C.line}`,
            padding: 24,
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: display, fontWeight: 800, fontSize: 52, color: side.label === "Trunk" ? C.red : C.white }}>
            {side.label}
          </div>
          <svg width="330" height="300" viewBox="0 0 330 300">
            <g fill="rgba(12,35,64,0.96)" stroke="rgba(244,248,253,0.6)" strokeWidth="2">
              <rect x="85" y="6" width="160" height="58" />
              <rect x="85" y="236" width="160" height="58" />
            </g>
            <g fontFamily={display} fontWeight="800" fontSize="34" fill={C.white} textAnchor="middle">
              <text x="165" y="44">Switch</text>
              <text x="165" y="274">LAN</text>
            </g>
            {side.strokes.map((y, i) => (
              <line
                key={i}
                x1="165"
                y1="64"
                x2="165"
                y2={236 - 0}
                stroke={side.label === "Trunk" ? C.red : "rgba(244,248,253,0.85)"}
                strokeWidth={side.label === "Trunk" ? 5 : 9}
                strokeDasharray="240"
                strokeDashoffset={dash}
                transform={`translate(${(y - 198) * 0.6},0)`}
              />
            ))}
            <line x1="165" y1="64" x2="165" y2="236" stroke="rgba(244,248,253,0.2)" strokeWidth="2" strokeDasharray="8 8" />
          </svg>
        </div>
      ))}
    </div>
  );
};

const S4D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={8.4} pos="58% 40%" dim={0.64} />
    <Headline top={300} size={66} at={4}>
      Phân biệt trunk và access
    </Headline>
    <div style={{ position: "absolute", left: SAFE.left, top: 470, width: CONTENT_W }}>
      <TrunkAccess />
    </div>
  </Frame>
);

const S4E: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={4} pos="50% 50%" dim={0.6} />
    <Headline top={330} size={76} at={4}>
      Trực quan hóa chuẩn hạ tầng
    </Headline>
    <Rule top={500} width={CONTENT_W} />
    <NumberRow n="01" text="Hàng cổng switch thực tế" top={600} at={14} size={52} />
    <NumberRow n="02" text="Độ dày dây = tốc độ link" top={810} at={38} size={52} />
    <NumberRow n="03" text="Trunk và access link" top={1020} at={62} size={52} />
  </Frame>
);

const S4F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Frame>
      <Picture file={SWITCH} dur={dur} from={13} pos="50% 50%" dim={0.72} zoom={[1.14, 1.18]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 600, width: CONTENT_W, opacity: p }}>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1, color: C.white }}>
          Dây dày
          <span style={{ color: C.red }}> = </span>
          link nhanh
        </div>
        <div style={{ height: 26, background: C.red, width: 560, marginTop: 40 }} />
        <div style={{ height: 8, background: C.white, width: 220, marginTop: 26 }} />
        <div style={{ marginTop: 36, fontFamily: sans, fontWeight: 700, fontSize: 44, color: C.white }}>
          Trunk khác access, nhìn là thấy.
        </div>
      </div>
    </Frame>
  );
};

const S4_LENS = [62, 90, 90, 90, 90, 57];

export const S4: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S4A, S4B, S4C, S4D, S4E, S4F]}
    lens={S4_LENS}
    story={2}
    items={[
      { text: "Hàng cổng switch thực tế", at: 4 },
      { text: "Độ dày dây = tốc độ link", at: 164 },
      { text: "Phân biệt trunk và access link", at: 260 },
    ]}
  />
);

/* ================= scene 5: auto layout, 40th container ================= */

const CableRoute: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [8, 54], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={420} viewBox="0 0 780 420">
      <rect x="10" y="10" width="760" height="400" fill="rgba(6,17,32,0.9)" stroke="rgba(244,248,253,0.35)" strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={70 + i * 170} y="40" width="130" height="216" fill="rgba(18,40,63,0.98)" stroke="rgba(244,248,253,0.4)" strokeWidth="2" />
          <rect x={82 + i * 170} y="58" width="106" height="40" fill="rgba(0,0,0,0.45)" />
          <text x={135 + i * 170} y="244" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.muted}>
            NIC
          </text>
        </g>
      ))}
      <path
        d="M522 292 C 470 330 420 300 400 270 C 380 240 350 238 330 268 C 310 298 260 298 240 268 C 220 238 190 238 170 268 C 150 298 100 298 80 268 L 60 250"
        fill="none"
        stroke={C.red}
        strokeWidth="12"
        strokeDasharray="900"
        strokeDashoffset={900 * (1 - draw)}
        strokeLinecap="round"
      />
      <circle cx="522" cy="292" r="10" fill={C.red} />
    </svg>
  );
};

const S5A: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={0.8} pos="50% 42%" dim={0.54} />
    <Headline top={380} size={96} at={4}>
      Tự động sắp xếp thông minh
    </Headline>
    <Underline top={700} width={320} at={18} />
    <Label top={780} size={42} color={C.white} width={680}>
      Cáp tự né linh kiện, VM tự chảy theo cột.
    </Label>
  </Frame>
);

const S5B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={3.4} pos="58% 50%" dim={0.62} />
    <Headline top={330} size={68} at={4}>
      Cáp tự động tránh card mạng
    </Headline>
    <Plate top={590} height={500} rail={false}>
      <div style={{ paddingTop: 30 }}>
        <CableRoute />
      </div>
    </Plate>
    <Label top={1120} size={38} color={C.muted} width={700}>
      Đường dây uốn quanh NIC, không đè lên linh kiện.
    </Label>
  </Frame>
);

const VmColumns: React.FC = () => {
  const f = useCurrentFrame();
  const land = interpolate(f, [26, 50], [-120, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ position: "absolute", left: SAFE.left, top: 600, width: CONTENT_W, height: 460, background: "rgba(6,17,32,0.92)", borderTop: `3px solid ${C.line}`, boxSizing: "border-box", padding: 26 }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.muted }}>Proxmox</div>
      <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
        {[0, 1, 2].map((col) => (
          <div key={col} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            {Array.from({ length: 5 }).map((_, row) => (
              <div key={row} style={{ height: 46, background: "#18324F", opacity: 0.45 + row * 0.1 }} />
            ))}
          </div>
        ))}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
          <div style={{ height: 46, background: C.red, transform: `translateY(${land}px)` }} />
          {[0, 1, 2].map((row) => (
            <div key={row} style={{ height: 46, background: "#18324F", opacity: 0.55 + row * 0.1 }} />
          ))}
          <div style={{ marginTop: 6, fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.red }}>mới</div>
        </div>
      </div>
    </div>
  );
};

const S5C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={6.2} pos="45% 55%" dim={0.64} />
    <Headline top={330} size={66} at={4}>
      Máy ảo tự chia cột
    </Headline>
    <VmColumns />
  </Frame>
);

const LockGrid: React.FC = () => {
  const f = useCurrentFrame();
  const show = interpolate(f, [20, 40], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={420} viewBox="0 0 780 420">
      <text x="30" y="66" fontFamily={display} fontWeight="800" fontSize="78" fill={C.white}>
        39
      </text>
      <text x="140" y="66" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.muted}>
        container trước
      </text>
      <text x="560" y="66" fontFamily={display} fontWeight="800" fontSize="78" fill={C.red}>
        40
      </text>
      <text x="740" y="104" textAnchor="end" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.red}>
        container mới
      </text>
      {[0, 1, 2].map((col) =>
        Array.from({ length: 13 }).map((_, row) => (
          <rect
            key={`${col}-${row}`}
            x={30 + col * 150}
            y={150 + row * 20}
            width={130}
            height={14}
            fill={row % 4 === 0 ? "#1D4066" : "#142C49"}
            stroke="rgba(244,248,253,0.16)"
          />
        )),
      )}
      <g opacity={show}>
        <rect x="560" y="150" width="130" height="44" fill={C.red} />
        <text x="625" y="236" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.red}>
          mới
        </text>
        <line x1="560" y1="250" x2="690" y2="250" stroke={C.red} strokeWidth="3" strokeDasharray="8 6" />
      </g>
      <text x="30" y="112" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.muted}>
        không xê dịch
      </text>
    </svg>
  );
};

const S5D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={RACK} dur={dur} from={9} pos="50% 40%" dim={0.66} />
    <Headline top={300} size={66} at={4}>
      Container thứ 40 không xô lệch 39 cái trước
    </Headline>
    <Plate top={540} height={520} rail={false}>
      <div style={{ paddingTop: 40 }}>
        <LockGrid />
      </div>
    </Plate>
  </Frame>
);

const S5E: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={SWITCH} dur={dur} from={12} pos="50% 50%" dim={0.6} />
    <Headline top={330} size={76} at={4}>
      Tự động sắp xếp thông minh
    </Headline>
    <Rule top={500} width={CONTENT_W} />
    <NumberRow n="01" text="Cáp tự động tránh card mạng" top={600} at={14} size={52} />
    <NumberRow n="02" text="VM và container tự chảy theo cột" top={810} at={38} size={52} />
    <NumberRow n="03" text="Không cần xếp lại layout cũ" top={1020} at={62} size={52} />
  </Frame>
);

const S5F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Frame>
      <Picture file={RACK} dur={dur} from={13} pos="50% 50%" dim={0.72} zoom={[1.14, 1.18]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 640, width: CONTENT_W, opacity: p, fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1.02, color: C.white }}>
        Layout cũ
        <br />
        <span style={{ color: C.white }}>giữ nguyên</span>
      </div>
    </Frame>
  );
};

const S5_LENS = [73, 90, 90, 90, 90, 46];

export const S5: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S5A, S5B, S5C, S5D, S5E, S5F]}
    lens={S5_LENS}
    story={2}
    items={[
      { text: "Cáp tự động tránh card mạng", at: 4 },
      { text: "VM và container tự chảy theo cột", at: 175 },
      { text: "Không cần xếp lại layout cũ", at: 255 },
    ]}
  />
);

/* ================= scene 6: AI writes the file ================= */

const S6A: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // The track drops at 37.013 s; this scene starts at 36.918 s, so frame 5.
  const p = interpolate(f, [5, 17], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={TYPE} dur={dur} from={0.6} pos="55% 45%" dim={0.62} zoom={[1.04, 1.1]} />
      <BigNo n={3} size={104} at={2} top={304} left={SAFE.left} />
      <div
        style={{
          position: "absolute",
          left: SAFE.left - 8,
          top: 430,
          fontFamily: display,
          fontWeight: 800,
          fontSize: 330,
          lineHeight: 0.8,
          letterSpacing: -16,
          color: C.white,
          opacity: p,
          transform: `scale(${1.2 - p * 0.2})`,
          transformOrigin: "left center",
        }}
      >
        AI
      </div>
      <Underline top={748} width={420} at={14} height={12} />
      <Headline top={800} size={72} at={20}>
        Dùng AI tạo file sơ đồ
      </Headline>
      <Label top={950} size={40} color={C.muted} width={700}>
        Phỏng vấn homelab, tự viết file.
      </Label>
    </Frame>
  );
};

const FlowStep: React.FC<{ top: number; n: string; text: string; at: number }> = ({ top, n, text, at }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  const line = interpolate(f, [at + 4, at + 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          top,
          width: CONTENT_W - 100,
          height: 130,
          background: "rgba(6,17,32,0.92)",
          borderTop: `3px solid ${C.line}`,
          borderLeft: `10px solid ${C.red}`,
          display: "flex",
          alignItems: "center",
          gap: 26,
          padding: "0 24px",
          boxSizing: "border-box",
          opacity: p,
          transform: `translateX(${(1 - p) * 70}px)`,
        }}
      >
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 58, color: C.red }}>{n}</span>
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 48, color: C.white, lineHeight: 1.05 }}>{text}</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: SAFE.left + 48,
          top: top + 130,
          width: 4,
          height: 56 * line,
          background: C.red,
        }}
      />
    </>
  );
};

const S6B: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={TYPE} dur={dur} from={3.6} pos="45% 50%" dim={0.64} />
    <Headline top={330} size={66} at={4}>
      AI phỏng vấn cấu trúc homelab
    </Headline>
    <FlowStep top={520} n="01" text="Hỏi cấu trúc homelab" at={12} />
    <FlowStep top={706} n="02" text="Sinh file cấu hình" at={30} />
    <FlowStep top={892} n="03" text="Mở file, editor tự xếp" at={50} />
  </Frame>
);

const DocCard: React.FC = () => {
  const f = useCurrentFrame();
  const write = interpolate(f, [10, 56], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        top: 600,
        width: CONTENT_W,
        background: "rgba(6,17,32,0.94)",
        borderTop: `3px solid ${C.line}`,
        boxSizing: "border-box",
      }}
    >
      <div style={{ height: 78, background: C.red, display: "flex", alignItems: "center", padding: "0 28px", fontFamily: mono, fontWeight: 700, fontSize: 42, color: "#fff" }}>
        .homelab.json
      </div>
      <div style={{ padding: "24px 28px 30px" }}>
        {[
          { k: "switch", v: "port, VLAN, trunk" },
          { k: "proxmox", v: "VM, container, zone" },
          { k: "server", v: "hardware, card mạng" },
        ].map((row, i) => {
          const p = interpolate(write, [i * 0.24, i * 0.24 + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={row.k} style={{ display: "flex", alignItems: "baseline", gap: 18, borderBottom: `2px solid ${C.line}`, padding: "18px 0", opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}>
              <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 36, color: C.muted }}>{row.k}</span>
              <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.white }}>{row.v}</span>
            </div>
          );
        })}
        <div
          style={{
            marginTop: 22,
            height: 6,
            width: `${write * 100}%`,
            background: C.red,
          }}
        />
        <div style={{ marginTop: 16, fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.muted }}>
          CLAUDE.md hướng dẫn AI viết file.
        </div>
      </div>
    </div>
  );
};

const S6C: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={TYPE} dur={dur} from={6.4} pos="62% 45%" dim={0.66} />
    <Headline top={330} size={66} at={4}>
      Tự viết file cấu hình dự án
    </Headline>
    <DocCard />
  </Frame>
);

const AutoLayout: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 20], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  const pos = interpolate(f, [10, 52], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  const nodes = [
    { x: 80, y: 70, tx: 60, ty: 40, label: "GW" },
    { x: 300, y: 40, tx: 280, ty: 40, label: "SW" },
    { x: 560, y: 90, tx: 500, ty: 40, label: "AP" },
    { x: 150, y: 260, tx: 120, ty: 220, label: "VM" },
    { x: 460, y: 300, tx: 360, ty: 220, label: "VM" },
    { x: 250, y: 330, tx: 600, ty: 220, label: "NAS" },
  ];
  return (
    <svg width={CONTENT_W} height={360} viewBox="0 0 780 360" style={{ opacity: p }}>
      <g fill="none" stroke={C.red} strokeWidth="4" opacity={pos}>
        <path d="M160 100 V 200 H 190" strokeDasharray="4 6" />
        <path d="M380 100 V 200 H 430" strokeDasharray="4 6" />
      </g>
      {nodes.map((n) => {
        const x = n.x + (n.tx - n.x) * pos;
        const y = n.y + (n.ty - n.y) * pos;
        return (
          <g key={n.label + n.x} transform={`translate(${x}, ${y})`}>
            <rect width="140" height="66" fill="rgba(12,35,64,0.96)" stroke="rgba(244,248,253,0.65)" strokeWidth="2" />
            <text x="70" y="44" textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="36" fill={C.white}>
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const S6D: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={TYPE} dur={dur} from={9} pos="40% 55%" dim={0.66} />
    <Headline top={330} size={66} at={4}>
      Mở file, editor tự xếp
    </Headline>
    <Plate top={600} height={440} rail={false}>
      <div style={{ paddingTop: 30 }}>
        <AutoLayout />
      </div>
    </Plate>
    <Label top={1080} size={38} color={C.muted} width={700}>
      Đọc cấu hình, đặt máy ảo vào cột, nối cáp.
    </Label>
  </Frame>
);

const McpRoadmap: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [12, 46], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <svg width={CONTENT_W} height={330} viewBox="0 0 780 330">
      <rect x="20" y="100" width="250" height="130" fill="rgba(12,35,64,0.96)" stroke="rgba(244,248,253,0.6)" strokeWidth="2" />
      <text x="145" y="176" textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="50" fill={C.white}>
        homelab
      </text>
      <rect x="510" y="100" width="250" height="130" fill="rgba(6,17,32,0.96)" stroke={C.red} strokeWidth="4" strokeDasharray="12 10" />
      <text x="635" y="158" textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="54" fill={C.white}>
        AI
      </text>
      <text x="635" y="202" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="34" fill={C.muted}>
        assistant
      </text>
      <line x1="270" y1="165" x2={270 + 240 * draw} y2="165" stroke={C.red} strokeWidth="8" strokeDasharray="10 8" />
      <g opacity={draw > 0.9 ? 1 : 0}>
        <text x="390" y="138" textAnchor="middle" fontFamily={display} fontWeight="800" fontSize="40" fill={C.red}>
          MCP
        </text>
        <text x="390" y="300" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="36" fill={C.muted}>
          lộ trình
        </text>
      </g>
    </svg>
  );
};

const S6E: React.FC<{ dur: number }> = ({ dur }) => (
  <Frame>
    <Picture file={TYPE} dur={dur} from={11.4} pos="58% 50%" dim={0.68} />
    <Headline top={330} size={66} at={4}>
      Lộ trình hỗ trợ kết nối MCP
    </Headline>
    <Plate top={620} height={390} rail={false}>
      <div style={{ padding: "30px 0" }}>
        <McpRoadmap />
      </div>
    </Plate>
    <Label top={1060} size={38} color={C.white} width={700}>
      AI sửa sơ đồ đang mở, trực tiếp.
    </Label>
  </Frame>
);

const S6F: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: easeOut });
  return (
    <Frame>
      <Picture file={TYPE} dur={dur} from={13.6} pos="50% 45%" dim={0.72} zoom={[1.12, 1.18]} />
      <div style={{ position: "absolute", left: SAFE.left, top: 560, width: CONTENT_W, fontFamily: display, fontWeight: 800, fontSize: 96, lineHeight: 1.0, color: C.white, opacity: p }}>
        Dùng AI
        <br />
        tạo file sơ đồ
      </div>
      <div style={{ position: "absolute", left: SAFE.left, top: 810, width: 260, height: 10, background: C.red, opacity: p }} />
      <div style={{ position: "absolute", left: SAFE.left, top: 860, fontFamily: mono, fontWeight: 700, fontSize: 44, color: C.white, opacity: p }}>
        CLAUDE.md
      </div>
    </Frame>
  );
};

const S6_LENS = [67, 90, 90, 90, 90, 85];

export const S6: React.FC<{ len: number }> = () => (
  <BeatScene
    shots={[S6A, S6B, S6C, S6D, S6E, S6F]}
    lens={S6_LENS}
    story={3}
    items={[
      { text: "AI phỏng vấn cấu trúc homelab", at: 4 },
      { text: "File cấu hình .homelab.json", at: 170 },
      { text: "Mở file, editor tự xếp", at: 270 },
      { text: "MCP nối AI với sơ đồ đang mở", at: 365 },
    ]}
    wipe={6}
  />
);

export const LENS_B = {
  s4: S4_LENS,
  s5: S5_LENS,
  s6: S6_LENS,
};
