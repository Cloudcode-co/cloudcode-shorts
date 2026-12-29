import { Sequence } from "remotion";
import { ShotView, type FootageSpec, type ShotSpec } from "./parts";
import { type SceneId } from "./theme";

const F_S2: FootageSpec = {
  file: "footage/developer-coding-at-night-desk-pixabay-136268.mp4",
  loopFrames: 240,
  trimBefore: 0,
  darken: 0.86,
  objectPosition: "50% 45%",
};
const F_S5: FootageSpec = {
  file: "footage/server-room-rack-blinking-lights-pixabay-377880.mp4",
  loopFrames: 260,
  trimBefore: 120,
  darken: 0.87,
  objectPosition: "50% 50%",
};
const F_S8: FootageSpec = {
  file: "footage/developer-terminal-screen-closeup-pixabay-14214.mp4",
  loopFrames: 260,
  trimBefore: 60,
  darken: 0.87,
  objectPosition: "50% 50%",
};
const F_S13: FootageSpec = {
  file: "footage/person-scrolling-phone-smiling-pixabay-233390.mp4",
  loopFrames: 300,
  trimBefore: 0,
  darken: 0.84,
  objectPosition: "50% 35%",
};

const PCP_AVATAR = "repos/thom-heinrich.png";
const MCP_AVATAR = "repos/modelcontextprotocol.png";

export const SHOTS: Record<SceneId, ShotSpec[]> = {
  // s1 — Ai có link là có quyền
  s1: [
    {
      dur: 79,
      step: 1,
      brand: true,
      headline: "Ai có link là có quyền",
      lines: [
        { text: "PCP 0.5", c: "dim", at: 4 },
        { text: "GET /pcp/0.5/<cap>", c: "accent", at: 26 },
      ],
      out: [{ at: 46, kind: "check", text: "PCP ghi bằng GET" }],
    },
    {
      dur: 79,
      step: 2,
      headline: "Ai có link là có quyền",
      lines: [
        { text: "GET /pcp/0.5/<cap>", c: "accent", at: 2 },
        { text: "ai có link = dùng được quyền", c: "bold", at: 20 },
      ],
      out: [{ at: 42, kind: "big", text: "Ai có URL", sub: "= dùng được quyền" }],
    },
    {
      dur: 79,
      step: 3,
      headline: "Ai có link là có quyền",
      lines: [
        { text: "# bearer link", c: "dim", at: 2 },
        { text: "Coi link như mật khẩu", c: "bold", at: 16 },
      ],
      out: [{ at: 38, kind: "check", text: "Link là bearer credential" }],
    },
    {
      dur: 79,
      step: 3,
      headline: "Ai có link là có quyền",
      lines: [{ text: "Ai có URL = dùng được quyền", c: "accent", at: 2 }],
      out: [
        { at: 20, kind: "check", text: "Ai có URL = dùng được quyền" },
        { at: 44, kind: "check", text: "Coi link như mật khẩu" },
      ],
    },
  ],

  // s2 — MCP cần client, PCP cần link
  s2: [
    {
      dur: 82,
      step: 1,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [
        { text: "# LLM đọc server", c: "dim", at: 2 },
        { text: "MCP: client + config", c: "accent", at: 24 },
      ],
      out: [{ at: 50, kind: "check", text: "MCP: client + config" }],
    },
    {
      dur: 82,
      step: 1,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [
        { text: "MCP", c: "accent", at: 2, size: 56 },
        { text: "cài client + khai config", c: "bold", at: 18 },
      ],
      out: [{ at: 40, kind: "check", text: "MCP client nằm trong app host" }],
    },
    {
      dur: 82,
      step: 1,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [
        { text: "{", c: "dim", at: 0 },
        { text: '  "mcpServers": {', at: 5 },
        { text: '    "memory": {', at: 10 },
        { text: '      "command": "npx",', at: 15 },
        { text: '      "args": ["-y", "@modelcontextprotocol/server-memory"]', at: 20 },
        { text: "    }", c: "dim", at: 28 },
        { text: "  }", c: "dim", at: 32 },
        { text: "}", c: "dim", at: 36 },
      ],
      out: [{ at: 48, kind: "check", text: "khai config trong client" }],
    },
    {
      dur: 81,
      step: 1,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [{ text: "MCP: client + config", c: "bold", at: 2 }],
      out: [{ at: 28, kind: "big", text: "client + config", sub: "MCP cần cài trước" }],
    },
    {
      dur: 81,
      step: 2,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [
        { text: "PCP", c: "accent", at: 2, size: 56 },
        { text: "mở link HTTPS", c: "bold", at: 16 },
        { text: "https://<link>", c: "accent", at: 30 },
      ],
      out: [{ at: 50, kind: "check", text: "Chỉ cần mở link HTTPS" }],
    },
    {
      dur: 81,
      step: 2,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [
        { text: "https://<link>", c: "accent", at: 2 },
        { text: "không plugin", c: "bold", at: 16 },
      ],
      out: [{ at: 40, kind: "check", text: "Không plugin" }],
    },
    {
      dur: 81,
      step: 3,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [{ text: "PCP: mở link HTTPS", c: "bold", at: 2 }],
      out: [
        { at: 16, kind: "check", text: "Không plugin" },
        { at: 40, kind: "check", text: "Không API key" },
      ],
    },
    {
      dur: 81,
      step: 3,
      headline: "MCP cần client, PCP cần link",
      footage: F_S2,
      lines: [{ text: "một link HTTPS", c: "accent", at: 2, size: 56 }],
      out: [{ at: 26, kind: "big", text: "1 link HTTPS", sub: "không plugin, không API key" }],
    },
  ],

  // s3 — Đọc state, theo NEXT
  s3: [
    {
      dur: 80,
      step: 1,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "GET <link>", c: "accent", at: 2 },
        { text: "Agent mở link", c: "bold", at: 18 },
      ],
      out: [{ at: 42, kind: "check", text: "Agent mở link" }],
    },
    {
      dur: 80,
      step: 1,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "PCP: 0.5 | STATE: v0", c: "accent", at: 2 },
        { text: "data + action", c: "bold", at: 18 },
      ],
      out: [{ at: 42, kind: "big", text: "STATE: v0", sub: "trang đầu: data + action" }],
    },
    {
      dur: 80,
      step: 1,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "NEXT", c: "accent", at: 2 },
        { text: "HELP", c: "accent", at: 14 },
        { text: "COMMANDS", c: "accent", at: 26 },
      ],
      out: [{ at: 46, kind: "check", text: "Theo NEXT hoặc gọi HELP" }],
    },
    {
      dur: 80,
      step: 2,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "NEXT", c: "accent", at: 2 },
        { text: "HELP", c: "accent", at: 12 },
        { text: "dựng request", c: "bold", at: 24 },
      ],
      out: [{ at: 46, kind: "check", text: "HELP dựng request" }],
    },
    {
      dur: 80,
      step: 2,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "GET <link>", c: "accent", at: 2 },
        { text: "Server check grant", c: "bold", at: 16 },
      ],
      out: [{ at: 42, kind: "check", text: "Check grant mỗi call" }],
    },
    {
      dur: 79,
      step: 2,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "owner: grant", c: "accent", at: 2 },
        { text: "thu hồi lúc nào cũng được", c: "bold", at: 16 },
      ],
      out: [{ at: 42, kind: "check", text: "Owner thu hồi bất cứ lúc nào" }],
    },
    {
      dur: 79,
      step: 3,
      headline: "Đọc state, theo NEXT",
      lines: [
        { text: "NEXT", c: "accent", at: 2 },
        { text: "HELP", c: "accent", at: 12 },
        { text: "COMMANDS", c: "accent", at: 22 },
      ],
      out: [{ at: 38, kind: "big", text: "NEXT", sub: "data + action" }],
    },
    {
      dur: 79,
      step: 3,
      headline: "Đọc state, theo NEXT",
      lines: [{ text: "STATE: v0", c: "accent", at: 2 }],
      out: [
        { at: 20, kind: "check", text: "Check grant mỗi call" },
        { at: 44, kind: "check", text: "Thu hồi lúc nào cũng được" },
      ],
    },
  ],

  // s4 — 16 byte thành 22 ký tự
  s4: [
    {
      dur: 83,
      step: 1,
      headline: "16 byte thành 22 ký tự",
      lines: [
        { text: "cap nằm trong URL", c: "bold", at: 2 },
        { text: "16 byte ngẫu nhiên", c: "accent", at: 20 },
      ],
      out: [{ at: 46, kind: "big", text: "16 byte", sub: "ngẫu nhiên" }],
    },
    {
      dur: 83,
      step: 1,
      headline: "16 byte thành 22 ký tự",
      cells: {
        at: 6,
        top: { label: "16 byte", n: 16 },
        bottom: { label: "22 ký tự Base64url", n: 22 },
        note: "Base64url, không padding",
        noteAt: 46,
      },
    },
    {
      dur: 83,
      step: 1,
      headline: "16 byte thành 22 ký tự",
      lines: [
        { text: "Base64url", c: "accent", at: 2 },
        { text: "A–Z a–z 0–9 - _", c: "bold", at: 18 },
      ],
      out: [{ at: 44, kind: "check", text: "22 ký tự Base64url" }],
    },
    {
      dur: 83,
      step: 2,
      headline: "16 byte thành 22 ký tự",
      lines: [
        { text: "GET /pcp/0.5/<cap>", c: "accent", at: 2 },
        { text: "cap = 22 ký tự", c: "bold", at: 18 },
      ],
      out: [{ at: 44, kind: "big", text: "22 ký tự", sub: "nằm trong URL" }],
    },
    {
      dur: 83,
      step: 2,
      headline: "16 byte thành 22 ký tự",
      lines: [{ text: "Bearer credential", c: "accent", at: 2, size: 52 }],
      out: [{ at: 36, kind: "check", text: "Link là bearer credential" }],
    },
    {
      dur: 83,
      step: 2,
      headline: "16 byte thành 22 ký tự",
      lines: [{ text: "coi như mật khẩu", c: "bold", at: 2, size: 52 }],
      out: [{ at: 38, kind: "check", text: "Coi link như mật khẩu" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "16 byte thành 22 ký tự",
      lines: [
        { text: ".grants", c: "accent", at: 2 },
        { text: "pcp.db", c: "accent", at: 14 },
      ],
      out: [{ at: 40, kind: "check", text: "Giữ khỏi source control" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "16 byte thành 22 ký tự",
      lines: [
        { text: "# đừng commit", c: "dim", at: 2 },
        { text: ".grants", c: "bold", at: 16 },
        { text: "pcp.db", c: "bold", at: 28 },
      ],
      out: [{ at: 46, kind: "check", text: "Đừng commit .grants hay pcp.db" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "16 byte thành 22 ký tự",
      lines: [{ text: "ai có URL = dùng được quyền", c: "bold", at: 2 }],
      out: [{ at: 26, kind: "big", text: "Bearer", sub: "coi link như mật khẩu" }],
    },
  ],

  // s5 — Chạy cockpit và listener
  s5: [
    {
      dur: 89,
      step: 1,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      cmds: ["python3 -m venv .venv"],
      out: [{ at: 42, kind: "check", text: "Python 3.11+ / venv" }],
    },
    {
      dur: 89,
      step: 1,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      cmds: [". .venv/bin/activate"],
      out: [{ at: 42, kind: "check", text: ".venv/bin/activate" }],
    },
    {
      dur: 89,
      step: 1,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      cmds: ["python -m pip install ."],
      out: [{ at: 44, kind: "check", text: "pip install ." }],
    },
    {
      dur: 89,
      step: 1,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      lines: [
        { text: "Cài từ repo checkout", c: "bold", at: 2 },
        { text: "Python 3.11+ / venv / pip", c: "accent", at: 18 },
      ],
      out: [{ at: 40, kind: "check", text: "Cài xong từ repo" }],
    },
    {
      dur: 88,
      step: 2,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      cmds: ["pcp cockpit"],
      out: [{ at: 36, kind: "text", text: "Dashboard: http://127.0.0.1:8766/", c: "accent" }],
    },
    {
      dur: 88,
      step: 2,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      lines: [{ text: "Dashboard", c: "dim", at: 2 }],
      out: [{ at: 14, kind: "big", text: "8766", sub: "http://127.0.0.1:8766/" }],
    },
    {
      dur: 88,
      step: 3,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      cmds: ["pcp serve --host 127.0.0.1"],
      out: [{ at: 46, kind: "text", text: "Listener: port 8765", c: "accent" }],
    },
    {
      dur: 89,
      step: 3,
      headline: "Chạy cockpit và listener",
      footage: F_S5,
      lines: [
        { text: "Dashboard http://127.0.0.1:8766/", c: "fg", at: 2 },
        { text: "Listener: port 8765", c: "accent", at: 14 },
      ],
      out: [
        { at: 28, kind: "check", text: "Dashboard 8766" },
        { at: 48, kind: "check", text: "Listener 8765" },
      ],
    },
  ],

  // s6 — Wheel pin SHA-256
  s6: [
    {
      dur: 86,
      step: 1,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      cmds: ["python3 -m venv .venv"],
      out: [{ at: 40, kind: "check", text: "Python 3.11+ / venv" }],
    },
    {
      dur: 170,
      step: 1,
      midStep: { at: 85, step: 2 },
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      cmds: [
        ".venv/bin/python -m pip install 'https://pcp.cx/try/pcp_server-0.5.10-py3-none-any.whl#sha256=bd72c50551fd9c3b740e47d60ef7ab1028ce68e36797883591544463e1034e8b'",
      ],
      out: [
        { at: 88, kind: "text", text: "pcp.cx/try/pcp_server-0.5.10", c: "accent" },
        { at: 136, kind: "check", text: "Wheel 0.5.10, pin SHA-256" },
      ],
    },
    {
      dur: 85,
      step: 2,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      cmds: ['export PCP_DB_PATH="$PWD/pcp.db"'],
      out: [{ at: 48, kind: "check", text: "PCP_DB_PATH=$PWD/pcp.db" }],
    },
    {
      dur: 85,
      step: 2,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      cmds: ["export PCP_PORT=8765"],
      out: [{ at: 42, kind: "check", text: "PCP_PORT=8765" }],
    },
    {
      dur: 92,
      step: 2,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      cmds: ['export PCP_PUBLIC_ORIGIN="http://127.0.0.1:$PCP_PORT"'],
      out: [{ at: 58, kind: "check", text: "http://127.0.0.1:8765" }],
    },
    {
      dur: 96,
      step: 2,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      cmds: ["export PCP_MOUNT_PREFIX=/pcp/0.4 PCP_MOUNT_PREFIX_V05=/pcp/0.5"],
      out: [{ at: 66, kind: "check", text: "/pcp/0.4, /pcp/0.5" }],
    },
    {
      dur: 85,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [
        { text: "PCP_DB_PATH", c: "accent", at: 2 },
        { text: "PCP_PORT", c: "accent", at: 14 },
        { text: "PCP_PUBLIC_ORIGIN", c: "accent", at: 26 },
      ],
      out: [{ at: 44, kind: "check", text: "Node SQLite trên 127.0.0.1" }],
    },
    {
      dur: 85,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [{ text: "Node SQLite trên 127.0.0.1", c: "dim", at: 2 }],
      out: [{ at: 14, kind: "big", text: "127.0.0.1:8765", sub: "PCP 0.5, DB pcp.db" }],
    },
    {
      dur: 85,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [
        { text: "sha256=bd72c50551fd9c3b740e47d60ef7ab1028ce68e36797883591544463e1034e8b", at: 2 },
      ],
      out: [{ at: 34, kind: "check", text: "Hash pin package server" }],
    },
    {
      dur: 85,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [
        { text: "export PCP_PORT=8765", c: "accent", at: 2 },
        { text: "http://127.0.0.1:8765", c: "bold", at: 14 },
        { text: "/pcp/0.5", c: "fg", at: 26 },
      ],
      out: [{ at: 42, kind: "check", text: "Origin local 127.0.0.1" }],
    },
    {
      dur: 85,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [{ text: "PCP_PORT", c: "dim", at: 2 }],
      out: [{ at: 14, kind: "big", text: "8765", sub: "PCP_PORT, listener local" }],
    },
    {
      dur: 76,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [
        { text: "pcp.db", c: "accent", at: 2 },
        { text: "pcp.db.apps/", c: "accent", at: 12 },
      ],
      out: [{ at: 28, kind: "check", text: "Giữ pcp.db và pcp.db.apps/ cạnh nhau" }],
    },
    {
      dur: 76,
      step: 3,
      headline: "Wheel pin SHA-256",
      logo: PCP_AVATAR,
      lines: [
        { text: "PCP 0.5", c: "accent", at: 2 },
        { text: "Node SQLite trên 127.0.0.1", c: "bold", at: 12 },
      ],
      out: [{ at: 30, kind: "check", text: "Wheel 0.5.10, pin SHA-256" }],
    },
  ],

  // s7 — Tạo workspace, cấp grant
  s7: [
    {
      dur: 85,
      step: 1,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      cmds: ['pcp workspace create --slug demo --name "My node"'],
      out: [{ at: 58, kind: "check", text: "workspace demo" }],
    },
    {
      dur: 85,
      step: 1,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      cmds: ["pcp app init weather"],
      out: [{ at: 42, kind: "check", text: "app weather" }],
    },
    {
      dur: 85,
      step: 1,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      cmds: ["pcp app check ./weather --smoke"],
      out: [{ at: 50, kind: "check", text: "smoke OK" }],
    },
    {
      dur: 84,
      step: 1,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      cmds: ["pcp app install ./weather"],
      out: [{ at: 46, kind: "check", text: "install ./weather" }],
    },
    {
      dur: 84,
      step: 2,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      cmds: ["pcp grant create --workspace demo --application weather --profile read > .grants"],
    },
    {
      dur: 84,
      step: 2,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      lines: [
        { text: ".grants", c: "accent", at: 2, size: 56 },
        { text: "Entry URL", c: "dim", at: 16 },
      ],
      out: [
        { at: 10, kind: "check", text: "grant profile read" },
        { at: 40, kind: "check", text: "Grant URL nằm trong .grants" },
      ],
    },
    {
      dur: 84,
      step: 2,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      cmds: ["pcp serve --host 127.0.0.1"],
      out: [{ at: 46, kind: "text", text: "Listener: port 8765", c: "accent" }],
    },
    {
      dur: 84,
      step: 3,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      lines: [
        { text: "--profile read", c: "accent", at: 2 },
        { text: "App weather chỉ đọc", c: "bold", at: 16 },
      ],
      out: [{ at: 40, kind: "check", text: "weather chỉ đọc" }],
    },
    {
      dur: 84,
      step: 3,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      lines: [{ text: "Entry URL", c: "accent", at: 2 }],
      out: [{ at: 16, kind: "big", text: ".grants", sub: "Entry URL ở đây" }],
    },
    {
      dur: 84,
      step: 3,
      headline: "Tạo workspace, cấp grant",
      logo: PCP_AVATAR,
      lines: [{ text: "pcp serve --host 127.0.0.1", c: "accent", at: 2 }],
      out: [
        { at: 20, kind: "check", text: "Grant profile read" },
        { at: 44, kind: "check", text: "Listener trên 127.0.0.1" },
      ],
    },
  ],

  // s8 — PASS 0.5.10, state vẫn v0
  s8: [
    {
      dur: 82,
      step: 1,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [
        { text: "Script kiểm chứng", c: "dim", at: 2 },
        { text: "PASS 0.5.10", c: "accent", at: 24, size: 52 },
      ],
      out: [{ at: 50, kind: "check", text: "Script in PASS 0.5.10" }],
    },
    {
      dur: 82,
      step: 1,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [{ text: "PASS 0.5.10", c: "accent", at: 2, size: 56 }],
      out: [{ at: 22, kind: "big", text: "PASS 0.5.10", sub: "Script kiểm chứng in ra" }],
    },
    {
      dur: 82,
      step: 1,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [
        { text: 'city | "Hamburg"', c: "fg", at: 0 },
        { text: 'temperature | "17 °C"', c: "accent", at: 9 },
        { text: 'city | "Lisbon"', c: "fg", at: 18 },
        { text: 'temperature | "22 °C"', c: "accent", at: 27 },
      ],
      out: [{ at: 40, kind: "check", text: "Hamburg 17 °C sang Lisbon 22 °C" }],
    },
    {
      dur: 81,
      step: 2,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [
        { text: "NEXT", c: "accent", at: 2 },
        { text: "GET <link>", c: "fg", at: 16 },
      ],
      out: [{ at: 40, kind: "check", text: "Qua NEXT menu thật" }],
    },
    {
      dur: 81,
      step: 2,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [{ text: "CURRENT_STATE: v0", c: "accent", at: 2 }],
      out: [{ at: 34, kind: "check", text: "State vẫn v0" }],
    },
    {
      dur: 81,
      step: 2,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [
        { text: "CODE: BATCH_EXECUTED", c: "accent", at: 2 },
        { text: "CURRENT_STATE: v0", c: "fg", at: 18 },
      ],
      out: [{ at: 42, kind: "check", text: "BATCH_EXECUTED, state v0" }],
    },
    {
      dur: 81,
      step: 3,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [
        { text: 'city | "Lisbon"', c: "fg", at: 2 },
        { text: 'temperature | "22 °C"', c: "accent", at: 16 },
      ],
      out: [{ at: 40, kind: "check", text: "Lisbon 22 °C" }],
    },
    {
      dur: 81,
      step: 3,
      headline: "PASS 0.5.10, state vẫn v0",
      footage: F_S8,
      lines: [{ text: "PASS 0.5.10", c: "accent", at: 2, size: 56 }],
      out: [
        { at: 16, kind: "check", text: "Agent đi qua NEXT thật" },
        { at: 40, kind: "check", text: "State vẫn v0" },
      ],
    },
  ],

  // s9 — MCP POST, PCP GET
  s9: [
    {
      dur: 84,
      step: 1,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [
        { text: "MCP", c: "accent", at: 2, size: 56 },
        { text: "JSON-RPC 2.0", c: "bold", at: 18 },
      ],
      out: [{ at: 44, kind: "check", text: "MCP: JSON-RPC 2.0" }],
    },
    {
      dur: 84,
      step: 1,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [
        { text: "stdio", c: "fg", at: 2 },
        { text: "Streamable HTTP", c: "fg", at: 18 },
        { text: "POST", c: "accent", at: 32 },
      ],
      out: [{ at: 52, kind: "check", text: "stdio hoặc Streamable HTTP" }],
    },
    {
      dur: 84,
      step: 1,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [{ text: "POST", c: "accent", at: 2, size: 56 }],
      out: [{ at: 24, kind: "big", text: "POST", sub: "Streamable HTTP" }],
    },
    {
      dur: 83,
      step: 2,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [
        { text: "stdio", c: "accent", at: 2 },
        { text: "client spawn server", c: "bold", at: 16 },
      ],
      out: [{ at: 42, kind: "check", text: "Client spawn server" }],
    },
    {
      dur: 83,
      step: 2,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [{ text: "stdio: server không mở port", c: "bold", at: 2 }],
      out: [{ at: 36, kind: "check", text: "Server không mở port" }],
    },
    {
      dur: 83,
      step: 2,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [
        { text: "stdio", c: "dim", at: 2 },
        { text: "Streamable HTTP", c: "accent", at: 16 },
      ],
      out: [{ at: 40, kind: "check", text: "Truy cập ngoài: Streamable HTTP" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [
        { text: "MCP: POST", c: "dim", at: 2 },
        { text: "PCP: GET", c: "accent", at: 20 },
      ],
      out: [{ at: 44, kind: "big", text: "PCP GET", sub: "HTTPS GET" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [
        { text: "PCP", c: "accent", at: 2, size: 56 },
        { text: "HTTPS GET", c: "bold", at: 16 },
      ],
      out: [{ at: 38, kind: "check", text: "PCP: HTTPS GET" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [{ text: "HTTPS GET", c: "dim", at: 2 }],
      out: [{ at: 18, kind: "big", text: "GET", sub: "mọi request của PCP" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [{ text: "URL ≤ 2.000 byte", c: "accent", at: 2, size: 52 }],
      out: [{ at: 36, kind: "check", text: "URL tối đa 2.000 byte" }],
    },
    {
      dur: 83,
      step: 3,
      headline: "MCP POST, PCP GET",
      logo: MCP_AVATAR,
      lines: [{ text: "max_url_bytes=2000", c: "accent", at: 2 }],
      out: [
        { at: 22, kind: "check", text: "URL ≤ 2.000 byte" },
        { at: 46, kind: "check", text: "MCP POST, PCP GET" },
      ],
    },
  ],

  // s10 — NEXT thay vì list tools
  s10: [
    {
      dur: 90,
      step: 1,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "MCP", c: "accent", at: 2, size: 52 },
        { text: "tools", at: 16 },
        { text: "resources", at: 30 },
        { text: "prompts", at: 44 },
      ],
      out: [{ at: 58, kind: "check", text: "MCP: tools, resources, prompts" }],
    },
    {
      dur: 90,
      step: 1,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "tools", c: "accent", at: 2 },
        { text: "resources", c: "accent", at: 12 },
        { text: "prompts", c: "accent", at: 22 },
      ],
      out: [{ at: 40, kind: "big", text: "tools", sub: "resources, prompts" }],
    },
    {
      dur: 90,
      step: 1,
      headline: "NEXT thay vì list tools",
      lines: [{ text: "MCP discovery", c: "dim", at: 2 }],
      out: [{ at: 20, kind: "check", text: "tools, resources, prompts" }],
    },
    {
      dur: 90,
      step: 2,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "PCP", c: "accent", at: 2, size: 52 },
        { text: "NEXT", at: 16 },
        { text: "HELP", at: 28 },
        { text: "COMMANDS", at: 40 },
      ],
      out: [{ at: 58, kind: "check", text: "PCP: NEXT, HELP, COMMANDS" }],
    },
    {
      dur: 90,
      step: 2,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "NEXT", c: "accent", at: 2 },
        { text: "HELP", c: "accent", at: 12 },
        { text: "COMMANDS", c: "accent", at: 22 },
      ],
      out: [{ at: 40, kind: "big", text: "NEXT", sub: "HELP, COMMANDS" }],
    },
    {
      dur: 90,
      step: 2,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "HELP", c: "accent", at: 2 },
        { text: "COMMANDS", c: "accent", at: 14 },
      ],
      out: [{ at: 40, kind: "check", text: "NEXT thay vì list tools" }],
    },
    {
      dur: 90,
      step: 3,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "HTML", c: "accent", at: 2 },
        { text: "Markdown", c: "accent", at: 16 },
        { text: "+ action", c: "bold", at: 30 },
      ],
      out: [{ at: 52, kind: "check", text: "HTML hoặc Markdown kèm action" }],
    },
    {
      dur: 90,
      step: 3,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "HTML", c: "dim", at: 2 },
        { text: "Markdown", c: "dim", at: 12 },
      ],
      out: [{ at: 24, kind: "big", text: "HTML / Markdown", sub: "kèm action tiếp theo" }],
    },
    {
      dur: 90,
      step: 3,
      headline: "NEXT thay vì list tools",
      lines: [
        { text: "Batch: dry run", c: "accent", at: 2 },
        { text: "version check", c: "fg", at: 16 },
        { text: "receipt", c: "fg", at: 28 },
      ],
      out: [{ at: 48, kind: "check", text: "Dry run, version check, receipt" }],
    },
    {
      dur: 90,
      step: 3,
      headline: "NEXT thay vì list tools",
      lines: [{ text: "receipt", c: "accent", at: 2, size: 52 }],
      out: [
        { at: 18, kind: "check", text: "Batch ghi có dry run" },
        { at: 42, kind: "check", text: "Receipt cho retry" },
      ],
    },
  ],

  // s11 — Prefetch vẫn ghi được
  s11: [
    {
      dur: 89,
      step: 1,
      headline: "Prefetch vẫn ghi được",
      lines: [
        { text: "GET + write", c: "accent", at: 2 },
        { text: "RFC 9110 §9.2.1", c: "bold", at: 18 },
      ],
      out: [{ at: 44, kind: "text", text: "Xung đột RFC 9110 §9.2.1" }],
    },
    {
      dur: 89,
      step: 1,
      headline: "Prefetch vẫn ghi được",
      lines: [
        { text: "RFC 9110 §9.2.1", c: "accent", at: 2 },
        { text: "safe-method semantics", c: "dim", at: 18 },
      ],
      out: [{ at: 44, kind: "text", text: "Ghi bằng GET, RFC 9110 §9.2.1" }],
    },
    {
      dur: 89,
      step: 2,
      headline: "Prefetch vẫn ghi được",
      lines: [
        { text: "prefetch lạ", c: "accent", at: 2, size: 52 },
        { text: "kích hoạt write đầu tiên", c: "bold", at: 18 },
      ],
      out: [{ at: 46, kind: "text", text: "Prefetch lạ = write đầu tiên" }],
    },
    {
      dur: 89,
      step: 2,
      headline: "Prefetch vẫn ghi được",
      lines: [
        { text: "Sec-Purpose: prefetch", c: "accent", at: 2 },
        { text: "GET", c: "dim", at: 18 },
      ],
      out: [{ at: 44, kind: "text", text: "Prefetch kích hoạt được write" }],
    },
    {
      dur: 88,
      step: 3,
      headline: "Prefetch vẫn ghi được",
      lines: [
        { text: "nonce", c: "accent", at: 2, size: 52 },
        { text: "chống commit trùng", c: "bold", at: 16 },
      ],
      out: [{ at: 42, kind: "check", text: "Nonce chặn commit trùng" }],
    },
    {
      dur: 88,
      step: 3,
      headline: "Prefetch vẫn ghi được",
      lines: [
        { text: "BATCH_EXECUTED", c: "dim", at: 2 },
        { text: "nonce dùng một lần", c: "fg", at: 18 },
      ],
      out: [
        { at: 20, kind: "check", text: "Nonce chỉ chống commit trùng" },
        { at: 46, kind: "text", text: "Prefetch vẫn là write đầu tiên" },
      ],
    },
  ],

  // s12 — Ticket không phải chữ ký
  s12: [
    {
      dur: 78,
      step: 1,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "GET 1: stage", c: "accent", at: 2 },
        { text: "GET 2: confirm", c: "accent", at: 18 },
      ],
      out: [{ at: 44, kind: "check", text: "Phá hoại cần hai GET" }],
    },
    {
      dur: 78,
      step: 1,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "stage", c: "accent", at: 2 },
        { text: "confirm", c: "bold", at: 14 },
      ],
      out: [{ at: 40, kind: "text", text: "Stage rồi confirm trước khi ticket hết hạn" }],
    },
    {
      dur: 78,
      step: 1,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "ticket", c: "accent", at: 2 },
        { text: "≠ đồng ý của con người", c: "bold", at: 16 },
      ],
      out: [{ at: 44, kind: "text", text: "Ticket không chứng minh con người đồng ý" }],
    },
    {
      dur: 78,
      step: 2,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "ticket", c: "accent", at: 2 },
        { text: "HTTP request", c: "accent", at: 14 },
        { text: "không phải chữ ký", c: "bold", at: 26 },
      ],
      out: [{ at: 46, kind: "text", text: "Ticket hay HTTP request không phải consent" }],
    },
    {
      dur: 78,
      step: 2,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "Grant thu hồi", c: "accent", at: 2 },
        { text: "Grant không tồn tại", c: "accent", at: 16 },
      ],
      out: [{ at: 44, kind: "text", text: "Trả cùng một 404" }],
    },
    {
      dur: 78,
      step: 2,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "expired or revoked grant", c: "dim", at: 2 },
        { text: "= unknown grant", c: "dim", at: 16 },
      ],
      out: [{ at: 42, kind: "text", text: "Cùng một generic 404" }],
    },
    {
      dur: 84,
      step: 2,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "Thu hồi", c: "accent", at: 2 },
        { text: "Không tồn tại", c: "accent", at: 14 },
      ],
      out: [{ at: 40, kind: "text", text: "Thu hồi hay không tồn tại: cùng 404" }],
    },
    {
      dur: 72,
      step: 3,
      headline: "Ticket không phải chữ ký",
      flash: true,
      punch: true,
      out: [{ at: 0, kind: "big", text: "404", sub: "Thu hồi hay không tồn tại", c: "accent", size: 200 }],
    },
    {
      dur: 72,
      step: 3,
      headline: "Ticket không phải chữ ký",
      lines: [
        { text: "localhost", c: "accent", at: 2, size: 52 },
        { text: "chỉ chạy trên máy chạy node", c: "bold", at: 16 },
      ],
      out: [{ at: 44, kind: "text", text: "Link localhost chỉ chạy trên máy chạy node" }],
    },
    {
      dur: 71,
      step: 3,
      headline: "Ticket không phải chữ ký",
      lines: [{ text: "127.0.0.1", c: "accent", at: 2, size: 52 }],
      out: [
        { at: 14, kind: "check", text: "Link localhost chỉ chạy trên máy chạy node" },
        { at: 38, kind: "check", text: "Ticket không phải chữ ký" },
      ],
    },
  ],

  // s13 — Lưu lại, thử sau
  s13: [
    {
      dur: 87,
      step: 1,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      pump: true,
      lines: [{ text: "Lưu video để thử", c: "bold", at: 2, size: 52 }],
      out: [{ at: 38, kind: "check", text: "Lưu video để thử" }],
    },
    {
      dur: 87,
      step: 1,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      pump: true,
      lines: [{ text: "Follow để xem tiếp", c: "accent", at: 2, size: 52 }],
      out: [{ at: 38, kind: "check", text: "Follow để xem tiếp" }],
    },
    {
      dur: 87,
      step: 2,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      lines: [
        { text: "Nhớ nhé:", c: "dim", at: 2 },
        { text: "PCP ghi bằng GET", c: "bold", at: 16 },
      ],
      out: [{ at: 44, kind: "text", text: "PCP ghi bằng GET" }],
    },
    {
      dur: 87,
      step: 2,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      lines: [{ text: "Ai có link = dùng được quyền", c: "accent", at: 2 }],
      out: [{ at: 26, kind: "big", text: "Ai có link", sub: "= dùng được quyền" }],
    },
    {
      dur: 86,
      step: 3,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      lines: [
        { text: "GET", c: "accent", at: 2 },
        { text: "link = quyền", c: "bold", at: 16 },
      ],
      out: [{ at: 40, kind: "check", text: "Ai có link là có quyền" }],
    },
    {
      dur: 86,
      step: 3,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      lines: [{ text: "Coi link như mật khẩu", c: "bold", at: 2 }],
      out: [{ at: 38, kind: "check", text: "Coi link như mật khẩu" }],
    },
    {
      dur: 86,
      step: 3,
      headline: "Lưu lại, thử sau",
      footage: F_S13,
      lines: [{ text: "PCP 0.5", c: "accent", at: 2, size: 52 }],
      out: [
        { at: 16, kind: "check", text: "Ai có link là dùng được quyền đó" },
        { at: 42, kind: "check", text: "Lưu video để thử" },
      ],
    },
  ],
};

export const Scene: React.FC<{
  id: SceneId;
  sceneStart: number;
  tail: number;
}> = ({ id, sceneStart, tail }) => {
  const shots = SHOTS[id];
  let at = 0;
  return (
    <>
      {shots.map((shot, i) => {
        const from = at;
        const isLast = i === shots.length - 1;
        const dur = shot.dur + (isLast ? tail : 0);
        at += shot.dur;
        return (
          <Sequence
            key={i}
            from={from}
            durationInFrames={dur}
            name={`${id} shot ${i + 1}`}
          >
            <ShotView spec={shot} offset={sceneStart + from} />
          </Sequence>
        );
      })}
    </>
  );
};
