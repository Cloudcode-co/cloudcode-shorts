// The kit's Terminal, copied so long commands break on a space instead of
// mid-word (the docs' `curl https://wasmtime.dev/install.sh -sSf | bash` and
// the long `tinygo build -buildmode=c-shared ...` line). Same look, same
// character-by-character typing, same typingFrames() contract.
import { useCurrentFrame } from "remotion";
import { mono } from "../../kit";

export const TYPE_DELAY = 16;
const CHARS_PER_FRAME = 1.5;
const LINE_PAUSE = 14;
const PROMPT = "$ ";
const PADDING_X = 32;

// How long the terminal keeps typing `cmds`, from TYPE_DELAY on.
export const typingFrames = (cmds: string[]) =>
  Math.ceil(
    cmds.reduce((sum, c) => sum + c.length + LINE_PAUSE, -LINE_PAUSE) / CHARS_PER_FRAME,
  );

// Greedy wrap on word boundaries; a single word longer than the column is
// hard-split so it can never overflow.
const wrap = (text: string, step: number): string[] => {
  const lines: string[] = [];
  let cur = "";
  const push = (word: string) => {
    if (word.length <= step) {
      cur = word;
      return;
    }
    let rest = word;
    while (rest.length > step) {
      if (cur) {
        lines.push(cur);
        cur = "";
      }
      lines.push(rest.slice(0, step));
      rest = rest.slice(step);
    }
    cur = rest;
  };
  for (const word of text.split(" ")) {
    if (!cur) {
      push(word);
    } else if (cur.length + 1 + word.length <= step) {
      cur = `${cur} ${word}`;
    } else {
      lines.push(cur);
      cur = "";
      push(word);
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [""];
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
  width = 777,
  fontSize = 44,
  minHeight = 330,
  bg = "#1f1f1f",
  fg = "#FFFFFF",
  accent = "#FFC800",
}) => {
  const frame = useCurrentFrame();
  const cols = Math.floor((width - 2 * PADDING_X) / (fontSize * 0.6));
  const lineHeight = Math.round(fontSize * 1.41);

  let budget = Math.max(0, frame - TYPE_DELAY) * CHARS_PER_FRAME;
  const typed = cmds.map((c) => {
    const n = Math.max(0, Math.min(c.length, Math.floor(budget)));
    budget -= n + LINE_PAUSE;
    return c.slice(0, n);
  });
  const active = typed.findIndex((t, i) => t.length < cmds[i].length);
  const cursorLine = active === -1 ? cmds.length - 1 : active;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  const rows: { prompt: boolean; text: string; cursor: boolean }[] = [];
  typed.forEach((t, i) => {
    if (i > cursorLine) return;
    const lines = wrap(t, cols - PROMPT.length);
    lines.forEach((text, j) =>
      rows.push({ prompt: j === 0, text, cursor: i === cursorLine && j === lines.length - 1 }),
    );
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
        borderRadius: 20,
        padding: `28px ${PADDING_X}px`,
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
