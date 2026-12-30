import { useCurrentFrame } from "remotion";
import { TYPE_DELAY } from "../../kit";
import { mono } from "./palette";

const CHARS_PER_FRAME = 1.5;
const LINE_PAUSE = 14;
const PROMPT = "$ ";
const PADDING_X = 24;

// Break a command only at whitespace or after a "/" inside a URL path so a
// word like "latest" or "sudo sh" is never split mid-token.
const wrapCommand = (text: string, maxLen: number): string[] => {
  const pieces: { text: string; space: boolean }[] = [];
  text.split(" ").forEach((word, wi) => {
    const isUrl = /^https?:\/\//.test(word);
    const segs = isUrl ? word.match(/[^/]+\/?|\//g) ?? [word] : [word];
    segs.forEach((seg, si) => {
      pieces.push({ text: seg, space: wi > 0 && si === 0 });
    });
  });
  const lines: string[] = [];
  let cur = "";
  for (const p of pieces) {
    const add = (p.space && cur.length > 0 ? " " : "") + p.text;
    if (cur.length + add.length <= maxLen) {
      cur += add;
    } else {
      if (cur.length > 0) lines.push(cur);
      let rest = p.text;
      while (rest.length > maxLen) {
        lines.push(rest.slice(0, maxLen));
        rest = rest.slice(maxLen);
      }
      cur = rest;
    }
  }
  lines.push(cur);
  return lines;
};

// Local copy of the kit Terminal with word/slash-aware wrapping.
export const TermWrap: React.FC<{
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
  const step = Math.max(4, cols - PROMPT.length);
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
    const lines = wrapCommand(t, step);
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
