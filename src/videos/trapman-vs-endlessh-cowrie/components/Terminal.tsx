import { useCurrentFrame } from "remotion";
import { CONTENT_W, mono } from "../../../kit";

// Local Terminal matching kit timing/typing behavior while wrapping cleanly on
// command boundaries (before `&&`, at spaces, or after `/`) instead of mid-word.
export const TYPE_DELAY = 16;
const CHARS_PER_FRAME = 1.5;
const LINE_PAUSE = 14;
const PROMPT = "$ ";
const PADDING_X = 28;

export const typingFrames = (cmds: string[]) =>
  Math.ceil(
    cmds.reduce((sum, c) => sum + c.length + LINE_PAUSE, -LINE_PAUSE) / CHARS_PER_FRAME,
  );

type Segment = { start: number; end: number };

const planCommandLines = (cmd: string, step: number): Segment[] => {
  const segments: Segment[] = [];
  // Break manually before `&&` when a command chains multiple steps.
  const chunks: { start: number; end: number }[] = [];
  let cursor = 0;
  while (cursor < cmd.length) {
    const andIdx = cmd.indexOf(" && ", cursor);
    if (andIdx === -1) {
      chunks.push({ start: cursor, end: cmd.length });
      break;
    }
    chunks.push({ start: cursor, end: andIdx });
    cursor = andIdx + 1; // keep "&& ..." starting right at "&&"
  }

  for (const chunk of chunks) {
    let pos = chunk.start;
    while (pos < chunk.end) {
      if (chunk.end - pos <= step) {
        segments.push({ start: pos, end: chunk.end });
        break;
      }
      const limit = pos + step;
      // Prefer breaking at a space, or right after a `/` path separator.
      let breakAt = -1;
      let skipChar = false;
      for (let k = limit; k > pos; k--) {
        if (cmd[k] === " ") {
          breakAt = k;
          skipChar = true;
          break;
        }
        if (cmd[k - 1] === "/") {
          breakAt = k;
          skipChar = false;
          break;
        }
      }
      if (breakAt <= pos) {
        breakAt = limit;
        skipChar = false;
      }
      segments.push({ start: pos, end: breakAt });
      pos = skipChar ? breakAt + 1 : breakAt;
    }
  }

  return segments;
};

export const Terminal: React.FC<{
  cmds: string[];
  width?: number;
  fontSize?: number;
  minHeight?: number;
  bg?: string;
  fg?: string;
  accent?: string;
}> = ({
  cmds,
  width = CONTENT_W,
  fontSize = 34,
  minHeight = 330,
  bg = "#1f1f1f",
  fg = "#FFFFFF",
  accent = "#FFC800",
}) => {
  const frame = useCurrentFrame();
  const cols = Math.floor((width - 2 * PADDING_X) / (fontSize * 0.6));
  const step = cols - PROMPT.length;
  const lineHeight = Math.round(fontSize * 1.41);

  let budget = Math.max(0, frame - TYPE_DELAY) * CHARS_PER_FRAME;
  const typedLengths = cmds.map((c) => {
    const n = Math.max(0, Math.min(c.length, Math.floor(budget)));
    budget -= n + LINE_PAUSE;
    return n;
  });
  const active = typedLengths.findIndex((n, i) => n < cmds[i].length);
  const cursorCmd = active === -1 ? cmds.length - 1 : active;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  const rows: { prompt: boolean; text: string; cursor: boolean }[] = [];
  cmds.forEach((cmd, i) => {
    if (i > cursorCmd) return;
    const typedCount = typedLengths[i];
    const segments = planCommandLines(cmd, step);
    const visibleLines: { prompt: boolean; text: string }[] = [];

    segments.forEach((seg, j) => {
      if (j === 0 || typedCount > seg.start) {
        const end = Math.min(seg.end, typedCount);
        visibleLines.push({
          prompt: j === 0,
          text: cmd.slice(seg.start, Math.max(seg.start, end)),
        });
      }
    });

    visibleLines.forEach((line, j) => {
      rows.push({
        prompt: line.prompt,
        text: line.text,
        cursor: i === cursorCmd && j === visibleLines.length - 1,
      });
    });
  });

  return (
    <div
      style={{
        width,
        fontFamily: mono,
        fontSize,
        lineHeight: `${lineHeight}px`,
        minHeight,
        background: bg,
        borderRadius: 28,
        padding: `30px ${PADDING_X}px`,
        boxSizing: "border-box",
      }}
    >
      {rows.map((row, k) => (
        <div key={k} style={{ height: lineHeight, whiteSpace: "pre", color: fg }}>
          <span style={{ color: accent }}>{row.prompt ? PROMPT : " ".repeat(PROMPT.length)}</span>
          {row.text}
          {row.cursor && (
            <span
              style={{
                display: "inline-block",
                width: "0.55em",
                height: "1em",
                marginLeft: 4,
                verticalAlign: "-0.15em",
                background: cursorOn ? accent : "transparent",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};
