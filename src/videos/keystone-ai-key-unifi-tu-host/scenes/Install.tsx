import { AbsoluteFill } from "remotion";
import { SAFE, TYPE_DELAY, typingFrames } from "../../../kit";
import { C, a, label } from "../palette";
import { Sheet, enter, useIn } from "../draw";
import { Headline } from "../head";
import { Footage } from "../footage";
import { Terminal } from "../Terminal";

// s9: install. A one-liner for Proxmox (LXC Debian 13), else clone + setup
// script + Docker Compose. The commands are the video, typed exactly. The
// terminal is widened so commands wrap only at word/path boundaries, ending
// just left of TikTok's right-hand button rail.
const TERM_W = 777;

export const Install: React.FC<{ len: number }> = ({ len }) => {
  const term = useIn(10, 16);
  const alt = useIn(Math.round(TYPE_DELAY + typingFrames(CMDS) + 30), 16);

  return (
    <AbsoluteFill>
      <Footage src={a("footage/developer-typing-in-terminal-pixabay-232538.mp4")} duration={12} trim={0} />
      <Sheet grid={false}>
        <Headline>Proxmox: một dòng</Headline>

        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            top: SAFE.top + 300,
            width: TERM_W,
            ...enter(term, 18),
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: -52,
              fontFamily: label,
              fontWeight: 700,
              fontSize: 38,
              color: C.accent,
            }}
          >
            PROXMOX · LXC DEBIAN 13
          </div>
          <Terminal cmds={CMDS} width={TERM_W} accent={C.amber} bg={C.deep} minHeight={620} fontSize={36} />
        </div>

        {/* Alternative path. */}
        <div
          style={{
            position: "absolute",
            left: SAFE.left,
            right: SAFE.right,
            bottom: SAFE.bottom + 60,
            ...enter(alt, 16),
            borderTop: `3px solid ${C.faint}`,
            paddingTop: 18,
          }}
        >
          <div style={{ fontFamily: label, fontWeight: 700, fontSize: 42, color: C.line }}>
            Không có Proxmox?
          </div>
          <div style={{ fontFamily: label, fontWeight: 400, fontSize: 36, lineHeight: 1.35, color: C.faint }}>
            clone repo → chạy script setup → Docker Compose
          </div>
        </div>
      </Sheet>
    </AbsoluteFill>
  );
};

const CMDS = [
  'bash -c "$(curl -fsSL https://raw.githubusercontent.com/seeARMS/keystone/main/scripts/proxmox-lxc.sh)"',
  "git clone https://github.com/seeARMS/keystone.git",
  "cd keystone",
  "python3 scripts/setup-compose.py",
  "docker compose up -d",
];

// How long the terminal keeps typing, for the typing sound effect.
export const INSTALL_TYPING = typingFrames(CMDS);
