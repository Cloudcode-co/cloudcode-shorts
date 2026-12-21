import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { CONTENT_W, SAFE, Terminal, TYPE_DELAY, typingFrames } from "../../../kit";
import { C } from "../palette";
import { Footage, LowerThird } from "./Footage";
import { Flat, inFrames, Rise, RepoChip } from "./parts";
import { repo } from "./repos";

// Content frame inside a footage scene: the safe area, bottom-aligned so the
// text sits on the calm lower half of the frame, clear of the lockup.
const Frame: React.FC<{ children: ReactNode; gap?: number }> = ({ children, gap = 26 }) => (
  <div
    style={{
      position: "absolute",
      left: SAFE.left,
      right: SAFE.right,
      top: SAFE.top,
      bottom: SAFE.bottom + 140,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      gap,
    }}
  >
    {children}
  </div>
);

const Head: React.FC<{ p: number; size?: number; children: React.ReactNode }> = ({ p, size = 68, children }) => (
  <Rise p={p} dy={22}>
    <div
      style={{
        fontFamily: C.serif,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1.06,
        color: C.paper,
        textWrap: "balance",
      }}
    >
      {children}
    </div>
  </Rise>
);

// A single fact line: thin gold keyline, serif.
const Line: React.FC<{ p: number; children: React.ReactNode; color?: string; size?: number }> = ({
  p,
  children,
  color = C.paper,
  size = 44,
}) => (
  <Rise p={p} dy={18}>
    <div
      style={{
        fontFamily: C.serif,
        fontSize: size,
        lineHeight: 1.24,
        color,
        borderLeft: `5px solid ${C.gold}`,
        paddingLeft: 20,
        textWrap: "balance",
      }}
    >
      {children}
    </div>
  </Rise>
);

// ---------------------------------------------------------------------------
// s2 — cargo check vs cargo anneal verify
// ---------------------------------------------------------------------------
export const Explain: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 6);
  const check = inFrames(f, 26);
  const verify = inFrames(f, 150);
  const chip = inFrames(f, 290);
  return (
    <Footage file="footage/programmer-coding-at-computer-screen-pixabay-27706.mp4" len={len} dark={0.66} position="50% 45%">
      <Frame gap={30}>
        <Head p={head}>Anneal đẩy proof qua kernel Lean 4</Head>
        <Cmd p={check} cmd="cargo check" note="chỉ lo type với borrow" color={C.cyan} />
        <Cmd p={verify} cmd="cargo anneal verify" note="kiểm proof — viết bằng Lean 4" color={C.gold} />
        <div style={{ marginTop: 6 }}>
          <RepoChip repo={repo("google/anneal")} p={chip} big />
        </div>
      </Frame>
    </Footage>
  );
};

const Cmd: React.FC<{ p: number; cmd: string; note: string; color: string }> = ({ p, cmd, note, color }) => (
  <Rise p={p} dy={18}>
    <div style={{ background: "rgba(12,17,23,0.8)", borderRadius: 22, padding: "22px 28px", border: `1px solid ${color}44` }}>
      <div style={{ fontFamily: "monospace", fontSize: 46, fontWeight: 700, color }}>{cmd}</div>
      <div style={{ fontFamily: C.serif, fontSize: 40, color: C.paperDim, marginTop: 10 }}>{note}</div>
    </div>
  </Rise>
);

// ---------------------------------------------------------------------------
// s3 — program / specification / proof → receipt
// ---------------------------------------------------------------------------
export const Three: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const items = [inFrames(f, 30), inFrames(f, 110), inFrames(f, 190)];
  const receipt = inFrames(f, 300);
  return (
    <Footage file="footage/hands-typing-on-keyboard-close-up-pixabay-232538.mp4" len={len} dark={0.66} position="50% 60%">
      <Frame gap={24}>
        <Head p={head}>Ba thứ, một receipt</Head>
        {["program", "specification", "proof"].map((w, i) => (
          <Rise key={w} p={items[i]} dy={18}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 22,
                fontFamily: C.serif,
                fontSize: 56,
                color: C.paper,
              }}
            >
              <span style={{ color: C.gold, fontVariantNumeric: "tabular-nums", fontSize: 46 }}>{i + 1}</span>
              {w}
            </div>
          </Rise>
        ))}
        <Rise p={receipt} dy={16}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 38,
              lineHeight: 1.3,
              color: C.cyan,
              background: "rgba(12,17,23,0.8)",
              borderRadius: 20,
              padding: "18px 24px",
            }}
          >
            receipt: proven · assumed · wrong
          </div>
        </Rise>
      </Frame>
    </Footage>
  );
};

// ---------------------------------------------------------------------------
// s4 — the Nix install (terminal is the video)
// ---------------------------------------------------------------------------
const NIX_CMDS = [
  "mkdir -p target",
  "nix build .#omnibus-archive --max-jobs 1 --cores 2 --out-link target/omnibus-link",
  'export XDG_CACHE_HOME="$(mktemp -d)"',
  "cargo run --locked -p cargo-anneal -- setup --local-archive target/omnibus-link",
];

export const Nix: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const chip = inFrames(f, 22);
  return (
    <Footage file="footage/server-room-linux-rack-pixabay-14900.mp4" len={len} dark={0.62} position="50% 60%">
      <Frame gap={24}>
        <Head p={head} size={58}>Cài bằng Nix, không phải cargo install</Head>
        <Terminal cmds={NIX_CMDS} width={CONTENT_W} fontSize={30} accent={C.gold} bg="#0A0D11" fg="#E8E3D6" />
        <RepoChip repo={repo("google/anneal")} p={chip} />
      </Frame>
      <LowerThird title="Đường chính thức: build archive bằng Nix" stamp="21 · 12 · 2026 — VPS Linux" delay={300} />
    </Footage>
  );
};
export const NIX_TYPING = TYPE_DELAY + typingFrames(NIX_CMDS);

// ---------------------------------------------------------------------------
// s5 — SCOPED vs OK
// ---------------------------------------------------------------------------
export const Scoped: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const a1 = inFrames(f, 34);
  const a2 = inFrames(f, 110);
  const a3 = inFrames(f, 190);
  return (
    <Flat len={len}>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        <Head p={head}>SCOPED: chỉ hàm được chọn</Head>
        <Line p={a1} color={C.cyan}>[SCOPED] = hàm được chọn</Line>
        <Line p={a2} color={C.green}>[OK] = cả crate sạch</Line>
        <Line p={a3} size={40}>receipt schema_version: 3</Line>
      </div>
    </Flat>
  );
};

// ---------------------------------------------------------------------------
// s7 — the four TCB components
// ---------------------------------------------------------------------------
export const Tcb: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const rows = [inFrames(f, 30), inFrames(f, 110), inFrames(f, 190), inFrames(f, 270)];
  const items = ["MIR capture", "boundary + spec audit", "receipt integrity", "mechanized MIR semantics"];
  return (
    <Flat len={len}>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Head p={head}>TCB bốn thành phần</Head>
        {items.map((w, i) => (
          <Line key={w} p={rows[i]} size={46}>{w}</Line>
        ))}
      </div>
    </Flat>
  );
};

// ---------------------------------------------------------------------------
// s8 — anchored to lean-miri, rustc, Miri
// ---------------------------------------------------------------------------
export const Anchors: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const a1 = inFrames(f, 40);
  const a2 = inFrames(f, 150);
  return (
    <Flat len={len}>
      <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        <Head p={head}>Neo vào lean-miri, rustc, Miri</Head>
        <Line p={a1}>kernel-checked refinement vs lean-miri</Line>
        <Line p={a2} size={42}>differential test: rustc · Miri · MIR semantics</Line>
      </div>
    </Flat>
  );
};

// ---------------------------------------------------------------------------
// s9 — sandbox only wraps the Lean part
// ---------------------------------------------------------------------------
export const Sandbox: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const a1 = inFrames(f, 40);
  const a2 = inFrames(f, 130);
  const a3 = inFrames(f, 230);
  return (
    <Footage file="footage/padlock-security-lock-dark-pixabay-217096.mp4" len={len} dark={0.62} position="50% 40%">
      <Frame gap={30}>
        <Head p={head}>Sandbox chỉ bọc phần Lean</Head>
        <Line p={a1}>Tier 1: linux_bwrap</Line>
        <Line p={a2}>Tier 2: linux_landlock_seccomp</Line>
        <Line p={a3} color={C.red}>rustc + build.rs: ngoài sandbox</Line>
      </Frame>
      <LowerThird title="Thiếu sandbox thì fail closed" delay={280} />
    </Footage>
  );
};

// ---------------------------------------------------------------------------
// s10 — alpha, and very narrow
// ---------------------------------------------------------------------------
export const Alpha: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const a1 = inFrames(f, 34);
  const a2 = inFrames(f, 140);
  const a3 = inFrames(f, 250);
  const a4 = inFrames(f, 360);
  return (
    <Footage file="footage/magnifying-glass-inspecting-document-pixabay-123759.mp4" len={len} dark={0.6}>
      <Frame gap={28}>
        <Head p={head}>Alpha, và rất hẹp</Head>
        <Line p={a1} size={42}>0.2.0-alpha · Stage 0 · chưa audit TCB</Line>
        <Line p={a2} size={42}>pointer-free scalar, không returning call</Line>
        <Line p={a3} size={42}>x86_64-unknown-linux-gnu</Line>
        <Line p={a4} size={40} color={C.paperDim}>GitHub: Apache-2.0 / README: 2-Clause BSD</Line>
      </Frame>
    </Footage>
  );
};

// ---------------------------------------------------------------------------
// s11 — the vacuous spec trap
// ---------------------------------------------------------------------------
export const SpecTrap: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const a1 = inFrames(f, 34);
  const a2 = inFrames(f, 130);
  const a3 = inFrames(f, 220);
  return (
    <Flat len={len}>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        <Head p={head}>Spec rỗng: proof pass vô nghĩa</Head>
        <Line p={a1} color={C.red}>Specs.safety = False</Line>
        <Line p={a2}>proof pass, 0 caller</Line>
        <Line p={a3} size={40}>import Init: 473 MiB → bị chặn</Line>
      </div>
    </Flat>
  );
};

// ---------------------------------------------------------------------------
// s12 — Kani vs Verus
// ---------------------------------------------------------------------------
export const Rivals: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const kani = inFrames(f, 40);
  const verus = inFrames(f, 210);
  const chip1 = inFrames(f, 120);
  const chip2 = inFrames(f, 300);
  return (
    <Flat len={len}>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <Head p={head} size={56}>Kani quét mọi giá trị, Verus đẩy cho SMT</Head>
        <Rise p={kani} dy={20}>
          <div style={{ background: "rgba(12,17,23,0.8)", borderRadius: 24, padding: "22px 28px", border: "1px solid #6BB37E44" }}>
            <div style={{ fontFamily: C.serif, fontWeight: 600, fontSize: 50, color: C.green }}>Kani</div>
            <div style={{ fontFamily: C.serif, fontSize: 38, color: C.paperDim, marginTop: 8 }}>
              bit-precise model checker — hai lệnh cài
            </div>
          </div>
        </Rise>
        <RepoChip repo={repo("model-checking/kani")} p={chip1} />
        <Rise p={verus} dy={20}>
          <div style={{ background: "rgba(12,17,23,0.8)", borderRadius: 24, padding: "22px 28px", border: "1px solid #8FD6E344" }}>
            <div style={{ fontFamily: C.serif, fontWeight: 600, fontSize: 50, color: C.cyan }}>Verus</div>
            <div style={{ fontFamily: C.serif, fontSize: 38, color: C.paperDim, marginTop: 8 }}>
              deductive · SMT · không runtime check
            </div>
          </div>
        </Rise>
        <RepoChip repo={repo("verus-lang/verus")} p={chip2} />
      </div>
    </Flat>
  );
};

// ---------------------------------------------------------------------------
// s13 — rocq-of-rust: THIR → Rocq
// ---------------------------------------------------------------------------
export const Rocq: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const steps = [inFrames(f, 40), inFrames(f, 120), inFrames(f, 200)];
  const cmd = inFrames(f, 280);
  const chip = inFrames(f, 340);
  return (
    <Footage file="footage/engineers-reviewing-code-together-pixabay-245932.mp4" len={len} dark={0.62} position="50% 40%">
      <Frame gap={24}>
        <Head p={head} size={60}>rocq-of-rust: THIR sang Rocq</Head>
        {["import THIR", "linking", "simulation"].map((w, i) => (
          <Line key={w} p={steps[i]} size={46}>{w}</Line>
        ))}
        <Rise p={cmd} dy={14}>
          <div style={{ fontFamily: "monospace", fontSize: 42, color: C.gold }}>cargo rocq-of-rust</div>
        </Rise>
        <RepoChip repo={repo("formal-land/rocq-of-rust")} p={chip} />
      </Frame>
      <LowerThird title="Được Ethereum Foundation tài trợ" delay={320} />
    </Footage>
  );
};

// ---------------------------------------------------------------------------
// s14 — outro on the mountain footage
// ---------------------------------------------------------------------------
export const Outro: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const head = inFrames(f, 4);
  const a1 = inFrames(f, 50);
  const a2 = inFrames(f, 130);
  const chip = inFrames(f, 210);
  return (
    <Footage file="footage/mountain-landscape-fog-aerial-pixabay-191735.mp4" len={len} dark={0.58} position="50% 42%">
      <Frame gap={26}>
        <Head p={head} size={66}>Lưu lại, rồi thử đổi 0 thành 1</Head>
        <Line p={a1}>Lưu video để thử sau</Line>
        <Line p={a2}>Follow để xem tiếp</Line>
        <div style={{ marginTop: 4 }}>
          <RepoChip repo={repo("google/anneal")} p={chip} />
        </div>
      </Frame>
      <LowerThird title="Đổi 0 thành 1 — proof của bạn có fail không?" delay={250} />
    </Footage>
  );
};
