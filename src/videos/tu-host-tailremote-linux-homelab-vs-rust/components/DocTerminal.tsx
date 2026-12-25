import { useCurrentFrame } from "remotion";
import { CONTENT_W, TYPE_DELAY, mono } from "../../../kit";

// Local copy of kit Terminal upgraded with word-boundary wrapping so long CLI
// commands never break mid-word while keeping exact character-for-character
// typing cadence synced with kit `TYPE_DELAY` and `typingFrames(cmds)`.
const CHARS_PER_FRAME = 1.5;
const LINE_PAUSE = 14;
const PROMPT = "$ ";
const PADDING_X = 28;

type WrappedLine = { start: number; end: number };

const wrapCommand = (cmd: string, maxCols: number): WrappedLine[] => {
  const lines: WrappedLine[] = [];
  let i = 0;
  const n = cmd.length;
  while (i < n) {
    while (i < n && cmd[i] === " " && lines.length > 0) i++;
    if (i >= n) break;
    if (n - i <= maxCols) {
      lines.push({ start: i, end: n });
      break;
    }
    let breakAt = cmd.lastIndexOf(" ", i + maxCols);
    if (breakAt <= i) {
      // Single token longer than maxCols: fall back to hard break
      breakAt = i + maxCols;
    } else {
      // Keep `--flag <digits>` pairs together (e.g. `--width 1920`)
      const tail = cmd.slice(i, breakAt);
      const nextWord = cmd.slice(breakAt + 1).split(" ")[0] ?? "";
      const lastSpace = tail.lastIndexOf(" ");
      const lastWord = lastSpace === -1 ? tail : tail.slice(lastSpace + 1);
      if (lastWord.startsWith("--") && /^\d+$/.test(nextWord) && lastSpace > 0) {
        breakAt = i + lastSpace;
      }
    }
    lines.push({ start: i, end: breakAt });
    i = breakAt;
  }
  return lines.length ? lines : [{ start: 0, end: 0 }];
};

export const DocTerminal: React.FC<{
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
  bg = "#0E1218",
  fg = "#F2F0EB",
  accent = "#10B981",
}) => {
  const frame = useCurrentFrame();
  // JetBrains Mono glyphs are 0.6em wide; pre-wrap full commands on word
  // boundaries so words never split mid-token or jump lines while typing.
  const cols = Math.floor((width - 2 * PADDING_X) / (fontSize * 0.6));
  const step = Math.max(8, cols - PROMPT.length);
  const lineHeight = Math.round(fontSize * 1.41);

  let budget = Math.max(0, frame - TYPE_DELAY) * CHARS_PER_FRAME;
  const typedLengths = cmds.map((c) => {
    const n = Math.max(0, Math.min(c.length, Math.floor(budget)));
    budget -= n + LINE_PAUSE;
    return n;
  });
  const active = typedLengths.findIndex((n, i) => n < cmds[i].length);
  const cursorLine = active === -1 ? cmds.length - 1 : active;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  const rows: { prompt: boolean; text: string; cursor: boolean }[] = [];
  cmds.forEach((cmd, i) => {
    if (i > cursorLine) return;
    const typedLen = typedLengths[i];
    const wrapped = wrapCommand(cmd, step);
    const visibleLines = wrapped.filter((line, j) => j === 0 || typedLen > wrapped[j - 1].end);
    visibleLines.forEach((line, j) => {
      const shownEnd = Math.min(line.end, typedLen);
      const text = shownEnd > line.start ? cmd.slice(line.start, shownEnd) : "";
      rows.push({
        prompt: j === 0,
        text,
        cursor: i === cursorLine && j === visibleLines.length - 1,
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
