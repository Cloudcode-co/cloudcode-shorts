import React from "react";
import { useCurrentFrame } from "remotion";
import { mono } from "../../kit";

// A copy of the kit's Terminal with a human typing pace: the kit types
// 90 characters a second, which reads as a machine. This one types about 27,
// so a viewer can follow a long URL as it lands.
export const TYPE_DELAY = 18;
export const CHARS_PER_FRAME = 0.45;
const LINE_PAUSE = 14;
const PROMPT = "$ ";
export const LINE_HEIGHT = 48;
export const MONO_SIZE = 34;

// How long the terminal keeps typing `cmds`, from TYPE_DELAY on.
export const typingFrames = (cmds: string[]) =>
  Math.ceil(
    cmds.reduce((sum, c) => sum + c.length + LINE_PAUSE, -LINE_PAUSE) / CHARS_PER_FRAME,
  );

// Break a line on a word, a slash or a space, never in the middle of a word
// or a path. A line that has no break point at all is cut hard.
export const wrapText = (text: string, cols: number): string[] => {
  const out: string[] = [];
  let rest = text;
  while (rest.length > cols) {
    let cut = rest.lastIndexOf(" ", cols);
    if (cut <= 0) cut = rest.lastIndexOf("/", cols);
    if (cut <= 0) cut = rest.lastIndexOf("=", cols);
    if (cut <= 0) cut = cols;
    out.push(rest.slice(0, cut).trimEnd());
    rest = rest.slice(cut).replace(/^\s+/, "");
  }
  out.push(rest);
  return out;
};

// The typed command block. Each command is typed character by character at a
// human pace, with a blinking cursor on the line being typed.
export const Typed: React.FC<{
  cmds: string[];
  width: number;
  fontSize?: number;
  fg: string;
  accent: string;
}> = ({ cmds, width, fontSize = MONO_SIZE, fg, accent }) => {
  const frame = useCurrentFrame();
  const cols = Math.max(12, Math.floor(width / (fontSize * 0.6)));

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
    const lines = wrapText(t, cols - PROMPT.length);
    lines.forEach((text, j) =>
      rows.push({ prompt: j === 0, text, cursor: i === cursorLine && j === lines.length - 1 }),
    );
  });

  return (
    <div style={{ fontFamily: mono, fontSize, lineHeight: `${LINE_HEIGHT}px` }}>
      {rows.map((row, k) => (
        <div key={k} style={{ height: LINE_HEIGHT, whiteSpace: "pre", color: fg }}>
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
