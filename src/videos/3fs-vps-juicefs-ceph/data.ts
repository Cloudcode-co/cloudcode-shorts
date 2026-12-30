import { beatmap, snap } from "../../kit";
import beatmapJson from "./beatmap.json";
import script from "./script.json";
import timeline from "./timeline.json";
import type { Tone } from "./palette";

export const MAP = beatmap(beatmapJson);

export type Id =
  | "s1"
  | "s2"
  | "s3"
  | "s4"
  | "s5"
  | "s6"
  | "s7"
  | "s8"
  | "s9"
  | "s10"
  | "s11"
  | "s12"
  | "s13"
  | "s14";

export const IDS: Id[] = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s13", "s14"];

// Every scene is exactly Math.round(length * 60) frames, in order.
export const LEN: Record<Id, number> = (() => {
  const out = {} as Record<Id, number>;
  for (const id of IDS) out[id] = Math.round(timeline.scenes[id].length * 60);
  return out;
})();

export const START: Record<Id, number> = (() => {
  const out = {} as Record<Id, number>;
  let at = 0;
  for (const id of IDS) {
    out[id] = at;
    at += LEN[id];
  }
  return out;
})();

export const TOTAL = IDS.reduce((s, id) => s + LEN[id], 0);

// Frames the outgoing scene keeps playing under a transition; the next scene
// still starts on its exact timeline frame.
export const TAIL: Record<Id, number> = {
  s1: 10,
  s2: 0,
  s3: 10,
  s4: 0,
  s5: 10,
  s6: 0,
  s7: 0,
  s8: 8,
  s9: 12,
  s11: 10,
  s12: 10,
  s13: 14,
  s10: 0,
  s14: 0,
};

export const SCENE_DUR = (id: Id) => LEN[id] + TAIL[id];

// ---------------------------------------------------------------- clips

export type ClipKey =
  | "server"
  | "desk"
  | "terminal"
  | "fiber"
  | "ports"
  | "code"
  | "rack"
  | "gpu"
  | "tunnel"
  | "typing"
  | "network"
  | "board"
  | "glitch";

export type Clip = { file: string; dur: number; author: string; pos: string };

export const CLIPS: Record<ClipKey, Clip> = {
  server: { file: "footage/server-room-data-center-pixabay-380334.mp4", dur: 8, author: "MrWashingt0n", pos: "50% 50%" },
  desk: { file: "footage/developer-at-desk-night-pixabay-3145.mp4", dur: 43, author: "Life-Of-Vids", pos: "50% 50%" },
  terminal: { file: "footage/developer-laptop-terminal-pixabay-14214.mp4", dur: 40, author: "voltamax", pos: "50% 50%" },
  fiber: { file: "footage/fiber-optic-network-cables-pixabay-356423.mp4", dur: 5, author: "Masvill", pos: "50% 50%" },
  ports: { file: "footage/hard-drive-server-rack-pixabay-14900.mp4", dur: 24, author: "cipnt", pos: "50% 50%" },
  code: { file: "footage/programmer-coding-screen-pixabay-348042.mp4", dur: 10, author: "doktorkleinmusic", pos: "50% 36%" },
  rack: { file: "footage/server-racks-data-center-corridor-pixabay-14906.mp4", dur: 8, author: "cipnt", pos: "50% 50%" },
  gpu: { file: "footage/gpu-graphics-card-close-up-pixabay-15793.mp4", dur: 10, author: "macdanet", pos: "50% 50%" },
  tunnel: { file: "footage/supercomputer-server-room-pixabay-4001.mp4", dur: 30, author: "FindingFootage", pos: "50% 50%" },
  typing: { file: "footage/typing-keyboard-close-up-night-pixabay-232538.mp4", dur: 12, author: "Darioguzben", pos: "50% 50%" },
  network: { file: "footage/abstract-digital-data-network-pixabay-12716.mp4", dur: 20, author: "NewHumanDesigns", pos: "50% 50%" },
  board: { file: "footage/cloud-computing-server-pixabay-13461.mp4", dur: 11, author: "onijake", pos: "50% 50%" },
  glitch: { file: "footage/error-glitch-screen-pixabay-286634.mp4", dur: 10, author: "seyhmuskino", pos: "50% 50%" },
};

// ---------------------------------------------------------------- hud

export type Tele = {
  label: string;
  unit: string;
  value: number | string;
  dec?: number;
  from: number;
  countStart?: number;
  countDur: number;
  secondary: string;
  group?: boolean;
};

export const TELE: Record<Id, Tele> = {
  s1: {
    label: "NODE",
    unit: "node",
    value: 240,
    from: 0,
    countDur: 60,
    secondary: "REPO 3FS · CHƯA CÓ RELEASE",
    group: true,
  },
  s2: {
    label: "CONSISTENCY",
    unit: "strong",
    value: "CRAQ",
    from: 0,
    countDur: 1,
    secondary: "C++ · MIT · KHÔNG EVENTUAL",
  },
  s3: {
    label: "CLIENT",
    unit: "interface",
    value: 4,
    from: 0,
    countDur: 45,
    secondary: "FUSE · USRBIO · NATIVE · BLOB",
  },
  s4: {
    label: "READ PEAK",
    unit: "TiB/s",
    value: 4.67,
    dec: 2,
    from: 0.96,
    countStart: 85,
    countDur: 95,
    secondary: "AVG 0.96 · WRITE 3.23 TIB/S",
  },
  s5: {
    label: "KVCACHE",
    unit: "PiB",
    value: 100,
    from: 0,
    countDur: 55,
    secondary: "300 NODE · 6.3 TIB/S · 14.7 MS",
  },
  s6: {
    label: "RAM CẦN",
    unit: "GiB",
    value: 32,
    from: 0,
    countDur: 50,
    secondary: "SSE4.2 + AVX2 · ĐĨA 60 GIB",
  },
  s7: {
    label: "LỆNH",
    unit: "bước",
    value: 3,
    from: 0,
    countDur: 45,
    secondary: "UBUNTU 24.04 · RUST 1.100.1",
  },
  s8: {
    label: "DAEMON",
    unit: "binary",
    value: 5,
    from: 0,
    countDur: 45,
    secondary: "METADATA · FOUNDATIONDB",
  },
  s9: {
    label: "STRIPE",
    unit: "stripe",
    value: 20000,
    from: 0,
    countDur: 70,
    secondary: "g++10 + g++11 · std::shuffle",
    group: true,
  },
  s10: {
    label: "JUICEFS · GO · APACHE-2.0",
    unit: "một dòng curl",
    value: 1,
    from: 20000,
    countDur: 45,
    secondary: "OBJECT STORAGE · REDIS/SQLITE",
  },
  s11: {
    label: "SPEEDUP",
    unit: "× EFS/S3FS",
    value: 10,
    from: 1,
    countDur: 45,
    secondary: "SQLITE · 1 FILE · 1 MÁY",
  },
  s12: {
    label: "RELEASE",
    unit: "ceph-ansible",
    value: 2022,
    from: 10,
    countDur: 55,
    group: false,
    secondary: "v6.0.28 (2022-08-18) · DEPRECATED",
  },
  s13: {
    label: "NODE ĐO",
    unit: "node",
    value: 300,
    from: 2022,
    countDur: 45,
    secondary: "1 VPS · KHÔNG CÓ SỐ NÀO",
  },
  s14: {
    label: "NODE",
    unit: "node",
    value: 240,
    from: 300,
    countDur: 45,
    secondary: "REPO 3FS · CHƯA CÓ RELEASE",
    group: true,
  },
};

export const SCENE_TONE: Record<Id, Tone> = {
  s1: "cold",
  s2: "cold",
  s3: "cold",
  s4: "cold",
  s5: "cold",
  s6: "warm",
  s7: "warm",
  s8: "warm",
  s9: "warning",
  s10: "green",
  s11: "green",
  s12: "ceph",
  s13: "dusk",
  s14: "dawn",
};

// ---------------------------------------------------------------- shots

export type SimKind =
  | "drives"
  | "chain"
  | "rings"
  | "stream"
  | "lattice"
  | "shuffle"
  | "clash"
  | "juice"
  | "single"
  | "ceph"
  | "vps"
  | "words"
  | "cta";

export type Entry = {
  kind: "footage" | SimKind;
  clip?: ClipKey;
  tone?: Tone;
  variant?: number;
  drive?: number;
  pos?: string;
  words?: string[];
};

export type ShotSpec = {
  at: number;
  len: number;
  kind: "footage" | SimKind;
  clip?: ClipKey;
  trim?: number;
  pos?: string;
  tone: Tone;
  variant: number;
  drive: number;
  words?: string[];
  seed: number;
  credit: string;
  move: "in" | "left" | "right" | "up" | "down";
};

const WORDS_S6 = ["SSE4.2", "AVX2", "x86_64", "ARMv8-A LSE", "32 GiB RAM", "60 GiB đĩa"];
const WORDS_S7 = ["Ubuntu 24.04", "clang-18", "lld-18", "Rust 1.100.1", "CMake", "Ninja", "git submodule", "docker build", "docker run"];
const WORDS_S8 = ["storage_main", "meta_main", "mgmtd_main", "admin_cli", "hf3fs_fuse_main", "FoundationDB", "/opt/hf3fs"];

const PLAN: Record<Id, Entry[]> = {
  s1: [
    { kind: "drives", variant: 1 },
    { kind: "footage", clip: "server" },
    { kind: "drives", variant: 2 },
    { kind: "lattice", variant: 0 },
    { kind: "footage", clip: "ports" },
    { kind: "drives", variant: 3, drive: 1.4 },
    { kind: "footage", clip: "code" },
  ],
  s2: [
    { kind: "footage", clip: "code" },
    { kind: "chain", variant: 0 },
    { kind: "footage", clip: "board" },
    { kind: "footage", clip: "server" },
    { kind: "footage", clip: "gpu" },
    { kind: "footage", clip: "network" },
    { kind: "chain", variant: 0 },
    { kind: "footage", clip: "fiber" },
    { kind: "chain", variant: 1 },
    { kind: "footage", clip: "ports" },
    { kind: "chain", variant: 2 },
    { kind: "chain", variant: 0, drive: 1.5 },
    { kind: "footage", clip: "code" },
    { kind: "chain", variant: 2 },
  ],
  s3: [
    { kind: "rings", variant: 1 },
    { kind: "footage", clip: "terminal" },
    { kind: "rings", variant: 1 },
    { kind: "footage", clip: "code" },
    { kind: "rings", variant: 1 },
    { kind: "footage", clip: "network" },
    { kind: "rings", variant: 1 },
    { kind: "rings", variant: 2 },
    { kind: "footage", clip: "fiber" },
    { kind: "rings", variant: 2 },
    { kind: "footage", clip: "board" },
    { kind: "rings", variant: 2 },
    { kind: "footage", clip: "tunnel" },
    { kind: "rings", variant: 2, drive: 1.4 },
    { kind: "rings", variant: 1 },
    { kind: "footage", clip: "ports" },
    { kind: "rings", variant: 2 },
  ],
  s4: [
    { kind: "footage", clip: "server" },
    { kind: "stream", variant: 1 },
    { kind: "stream", variant: 1, drive: 1.3 },
    { kind: "footage", clip: "ports" },
    { kind: "stream", variant: 1, drive: 1.7 },
    { kind: "footage", clip: "fiber" },
    { kind: "stream", variant: 2 },
    { kind: "footage", clip: "gpu" },
    { kind: "drives", variant: 1 },
    { kind: "drives", variant: 2 },
    { kind: "footage", clip: "board" },
    { kind: "drives", variant: 3 },
    { kind: "footage", clip: "ports" },
    { kind: "footage", clip: "fiber" },
    { kind: "drives", variant: 3, drive: 1.4 },
    { kind: "footage", clip: "server" },
    { kind: "drives", variant: 2 },
    { kind: "stream", variant: 1, drive: 1.4 },
    { kind: "footage", clip: "fiber" },
  ],
  s5: [
    { kind: "lattice", variant: 1 },
    { kind: "lattice", variant: 1 },
    { kind: "footage", clip: "gpu" },
    { kind: "lattice", variant: 1, drive: 1.3 },
    { kind: "footage", clip: "board" },
    { kind: "stream", variant: 1, drive: 1.3 },
    { kind: "footage", clip: "tunnel" },
    { kind: "lattice", variant: 2 },
    { kind: "footage", clip: "fiber" },
    { kind: "lattice", variant: 2, drive: 1.4 },
    { kind: "footage", clip: "gpu" },
    { kind: "lattice", variant: 1 },
    { kind: "stream", variant: 1 },
  ],
  s6: [
    { kind: "vps", variant: 1 },
    { kind: "footage", clip: "desk" },
    { kind: "vps", variant: 1 },
    { kind: "words", words: WORDS_S6 },
    { kind: "footage", clip: "terminal" },
    { kind: "words", words: WORDS_S6 },
    { kind: "vps", variant: 2 },
    { kind: "vps", variant: 2, drive: 1.3 },
    { kind: "footage", clip: "typing" },
    { kind: "vps", variant: 2 },
    { kind: "footage", clip: "code" },
    { kind: "vps", variant: 1 },
  ],
  s7: [
    { kind: "words", words: WORDS_S7 },
    { kind: "footage", clip: "typing" },
    { kind: "words", words: WORDS_S7 },
    { kind: "footage", clip: "terminal" },
    { kind: "footage", clip: "desk" },
    { kind: "words", words: WORDS_S7 },
    { kind: "footage", clip: "board" },
    { kind: "footage", clip: "typing" },
    { kind: "words", words: WORDS_S7 },
    { kind: "footage", clip: "code" },
    { kind: "words", words: WORDS_S7 },
    { kind: "footage", clip: "rack" },
    { kind: "footage", clip: "typing" },
  ],
  s8: [
    { kind: "words", words: WORDS_S8 },
    { kind: "words", words: WORDS_S8 },
    { kind: "footage", clip: "terminal" },
    { kind: "words", words: WORDS_S8 },
    { kind: "footage", clip: "code" },
    { kind: "words", words: WORDS_S8 },
    { kind: "footage", clip: "desk" },
    { kind: "lattice", variant: 3 },
    { kind: "footage", clip: "board" },
    { kind: "lattice", variant: 3 },
    { kind: "footage", clip: "ports" },
    { kind: "lattice", variant: 3, drive: 1.3 },
    { kind: "footage", clip: "terminal" },
    { kind: "words", words: WORDS_S8 },
    { kind: "footage", clip: "typing" },
  ],
  s9: [
    { kind: "shuffle", variant: 1 },
    { kind: "clash", variant: 1 },
    { kind: "clash", variant: 2, drive: 1.6 },
    { kind: "footage", clip: "glitch" },
    { kind: "shuffle", variant: 2 },
    { kind: "drives", variant: 4 },
    { kind: "footage", clip: "glitch" },
    { kind: "shuffle", variant: 2, drive: 1.4 },
    { kind: "footage", clip: "ports" },
    { kind: "shuffle", variant: 1 },
    { kind: "footage", clip: "code", tone: "warning" },
    { kind: "shuffle", variant: 2 },
  ],
  s10: [
    { kind: "juice", variant: 1 },
    { kind: "footage", clip: "terminal" },
    { kind: "juice", variant: 2 },
    { kind: "footage", clip: "board" },
    { kind: "juice", variant: 2 },
    { kind: "footage", clip: "network" },
    { kind: "juice", variant: 3 },
    { kind: "footage", clip: "typing" },
    { kind: "juice", variant: 3 },
    { kind: "footage", clip: "terminal" },
    { kind: "juice", variant: 1 },
    { kind: "footage", clip: "network" },
    { kind: "juice", variant: 2 },
  ],
  s11: [
    { kind: "single", variant: 1 },
    { kind: "footage", clip: "terminal" },
    { kind: "single", variant: 1 },
    { kind: "footage", clip: "network" },
    { kind: "single", variant: 2 },
    { kind: "footage", clip: "fiber" },
    { kind: "single", variant: 3 },
    { kind: "footage", clip: "board" },
    { kind: "single", variant: 3, drive: 1.3 },
    { kind: "footage", clip: "code" },
    { kind: "single", variant: 2 },
  ],
  s12: [
    { kind: "ceph", variant: 1 },
    { kind: "footage", clip: "server" },
    { kind: "ceph", variant: 1 },
    { kind: "footage", clip: "ports" },
    { kind: "ceph", variant: 2 },
    { kind: "footage", clip: "board" },
    { kind: "ceph", variant: 3 },
    { kind: "footage", clip: "fiber" },
    { kind: "ceph", variant: 3 },
    { kind: "footage", clip: "server" },
    { kind: "ceph", variant: 3, drive: 1.3 },
    { kind: "footage", clip: "terminal" },
  ],
  s13: [
    { kind: "vps", variant: 3, tone: "dusk" },
    { kind: "footage", clip: "server", tone: "dusk" },
    { kind: "vps", variant: 3, tone: "dusk" },
    { kind: "footage", clip: "fiber", tone: "dusk" },
    { kind: "vps", variant: 1, tone: "dusk" },
    { kind: "footage", clip: "desk", tone: "dusk" },
    { kind: "juice", variant: 1, tone: "green" },
    { kind: "footage", clip: "typing", tone: "green" },
    { kind: "juice", variant: 3, tone: "green" },
    { kind: "ceph", variant: 3, tone: "ceph" },
    { kind: "footage", clip: "server", tone: "ceph" },
    { kind: "ceph", variant: 1, tone: "ceph" },
    { kind: "vps", variant: 1, tone: "dusk" },
  ],
  s14: [
    { kind: "cta", tone: "dawn" },
  ],
};

// The music's one drop lands inside s9 (global 112.315 s); cut the shot there.
const FORCED: Partial<Record<Id, { at: number; entry: Entry }>> = {
  s9: { at: 106, entry: { kind: "clash", variant: 2, drive: 1.8 } },
};

const MOVES: ShotSpec["move"][] = ["in", "left", "right", "up", "down"];

const beatCuts = (id: Id, dur: number, forced: number[]): number[] => {
  const start = START[id];
  const n = Math.max(1, Math.round(dur / 60));
  const beats = MAP.beats.map((b) => b - start).filter((b) => b > 14 && b < dur - 14);
  // Snap a cut to the music only when a beat is close (the quiet outro has no
  // beats at all); otherwise use the evenly spaced frame.
  const nearBeat = (f: number) => {
    if (!beats.length) return f;
    const c = snap(beats, f);
    return Math.abs(c - f) <= 15 ? c : f;
  };
  const raw = Array.from({ length: n - 1 }, (_, i) => Math.round(((i + 1) * dur) / n));
  const snapped = raw.map(nearBeat);
  let cuts = [...new Set([...snapped, ...forced])].sort((a, b) => a - b);
  cuts = cuts.filter((c, i) => c >= 18 && c <= dur - 18 && (i === 0 || c - cuts[i - 1] >= 18 || forced.includes(c)));
  // Fast cuts: no shot longer than 1.3 s (78 frames), inside the 1.5 s rule.
  const out: number[] = [];
  let prev = 0;
  for (const c of [...cuts, dur]) {
    let a = prev;
    while (c - a > 78) {
      const mid = Math.round((a + c) / 2);
      const near = nearBeat(mid);
      const add = near > a + 18 && near < c - 18 ? near : mid;
      out.push(add);
      a = add;
    }
    if (c < dur) out.push(c);
    prev = c;
  }
  return [0, ...out.sort((a, b) => a - b), dur];
};

const buildSceneShots = (id: Id): ShotSpec[] => {
  const dur = SCENE_DUR(id);
  if (id === "s14") {
    return [
      {
        at: 0,
        len: dur,
        kind: "cta",
        tone: "dawn",
        variant: 1,
        drive: 1,
        seed: 14,
        credit: "MÔ PHỎNG · CODE",
        move: "in",
      },
    ];
  }
  const forced = FORCED[id];
  const cuts = beatCuts(id, dur, forced ? [forced.at] : []);
  const entries = PLAN[id];
  const baseTone = SCENE_TONE[id];
  const shots: ShotSpec[] = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const at = cuts[i];
    const len = cuts[i + 1] - at;
    const entry = forced && at === forced.at ? forced.entry : entries[Math.min(entries.length - 1, Math.floor((i * entries.length) / (cuts.length - 1)))];
    const tone = entry.tone ?? baseTone;
    const seed = ((START[id] + at) * 131 + i * 17) % 997;
    let trim: number | undefined;
    let credit = "MÔ PHỎNG · CODE";
    if (entry.kind === "footage" && entry.clip) {
      const c = CLIPS[entry.clip];
      const maxTrim = Math.max(0, c.dur * 60 - len - 30);
      trim = maxTrim > 0 ? seed % maxTrim : 0;
      credit = `PIXABAY · ${c.author.toUpperCase()}`;
    }
    shots.push({
      at,
      len,
      kind: entry.kind,
      clip: entry.clip,
      trim,
      pos: entry.pos ?? (entry.clip ? CLIPS[entry.clip].pos : undefined),
      tone,
      variant: entry.variant ?? 1,
      drive: entry.drive ?? 1,
      words: entry.words,
      seed,
      credit,
      move: MOVES[seed % MOVES.length],
    });
  }
  return shots;
};

export const SHOTS: Record<Id, ShotSpec[]> = (() => {
  const out = {} as Record<Id, ShotSpec[]>;
  for (const id of IDS) out[id] = buildSceneShots(id);
  return out;
})();

// ---------------------------------------------------------------- commands

export type CmdCue = { at: number; cmds: string[] };

const sceneCmds = (i: number) => script.scenes[i].commands ?? [];

export const CMD: Partial<Record<Id, CmdCue>> = {
  s7: { at: 300, cmds: sceneCmds(6) },
  s8: { at: 170, cmds: sceneCmds(7) },
  s10: { at: 430, cmds: sceneCmds(9) },
  s12: { at: 200, cmds: sceneCmds(11) },
};

// ---------------------------------------------------------------- subtitles

export type Sub = { at: number; text: string };

const sub = (id: Id, offset: number, text: string): Sub => ({ at: START[id] + offset, text });

export const SUBS: Sub[] = [
  sub("s1", 0, "240 node, 20 ổ NVMe mỗi node"),
  sub("s1", 140, "20 ổ 30.72TB PCIe 5.0 mỗi storage node"),
  sub("s1", 285, "mà repo 3FS chưa có release nào"),

  sub("s2", 0, "Filesystem phân tán C++, license MIT"),
  sub("s2", 195, "Làm riêng cho AI training và inference"),
  sub("s2", 405, "Thường thì eventual consistency…"),
  sub("s2", 555, "…còn 3FS dùng CRAQ, strong consistency"),

  sub("s3", 0, "Nó có FUSE và USRBIO"),
  sub("s3", 160, "cộng native filesystem và blob client"),
  sub("s3", 430, "Branch vnext thêm erasure coding"),
  sub("s3", 625, "và KVCache client gọi thẳng storage service"),
  sub("s3", 830, "qua chunk API"),

  sub("s4", 0, "Cluster production 240 node"),
  sub("s4", 155, "Read trung bình 0.96 TiB/s, đỉnh 4.67"),
  sub("s4", 470, "Write đỉnh 3.23 TiB/s"),
  sub("s4", 650, "Mỗi node 20 ổ 30.72TB PCIe 5.0"),
  sub("s4", 880, "và 2 NIC RDMA 400Gbps"),

  sub("s5", 0, "KVCache: instance 300 node"),
  sub("s5", 145, "Giữ khoảng 100 PiB"),
  sub("s5", 345, "Read trung bình 6.3 TiB/s"),
  sub("s5", 505, "Latency 14.7 mili giây"),
  sub("s5", 625, "Tức là thay được cache DRAM"),

  sub("s6", 0, "Dựng trên VPS được không?"),
  sub("s6", 155, "Host cần SSE4.2 với AVX2"),
  sub("s6", 330, "Build full cần khoảng 32 GiB RAM"),
  sub("s6", 515, "và 60 GiB đĩa trống"),

  sub("s7", 0, "Repo có sẵn Docker build env Ubuntu 24.04"),
  sub("s7", 180, "với clang-18 và Rust 1.100.1"),
  sub("s7", 400, "Ba lệnh: kéo submodule"),
  sub("s7", 520, "build image"),
  sub("s7", 640, "rồi chạy container"),

  sub("s8", 0, "Build xong ra storage_main, meta_main"),
  sub("s8", 185, "mgmtd_main, hf3fs_fuse_main"),
  sub("s8", 380, "tức phải tự dựng từng daemon"),
  sub("s8", 560, "Metadata cần transactional KV store"),
  sub("s8", 725, "như FoundationDB"),

  sub("s9", 0, "Bẫy nữa: trộn binary g++10 với g++11"),
  sub("s9", 175, "cùng cluster có thể hỏng dữ liệu"),
  sub("s9", 395, "vì 3FS dùng std::shuffle chia chain"),
  sub("s9", 520, "stripe 20000: seed nào cũng khác"),

  sub("s10", 0, "Còn JuiceFS viết bằng Go, Apache-2.0"),
  sub("s10", 180, "Data trên object storage"),
  sub("s10", 320, "Metadata ở Redis hoặc SQLite"),
  sub("s10", 480, "Cài một dòng curl"),
  sub("s10", 600, "format, mount -d là chạy"),

  sub("s11", 0, "Nhưng SQLite là file đơn"),
  sub("s11", 170, "không nhiều máy cùng đọc"),
  sub("s11", 330, "'Nhanh hơn 10 lần' là so với Amazon EFS và S3FS"),
  sub("s11", 500, "không phải 3FS hay Ceph"),

  sub("s12", 0, "Ceph: ceph-ansible release mới nhất từ 2022"),
  sub("s12", 180, "stable-3.0 tới 7.0 deprecated"),
  sub("s12", 400, "dự án khuyên chuyển sang cephadm"),
  sub("s12", 560, "stable-9.0: Ceph squid, Ansible 2.15–2.19"),

  sub("s13", 0, "Mọi số của 3FS đều đo trên 240–300 node"),
  sub("s13", 190, "với NIC 400Gbps RDMA"),
  sub("s13", 355, "Không có số nào cho một VPS"),
  sub("s13", 525, "JuiceFS thì thử trong vài phút"),
  sub("s13", 665, "Ceph thì theo cephadm"),

  sub("s14", 0, "Lưu video lại để thử sau, follow để xem thêm…"),
  sub("s14", 300, "còn 240 node với repo chưa release"),
  sub("s14", 450, "thì tính sau nhé"),
];
