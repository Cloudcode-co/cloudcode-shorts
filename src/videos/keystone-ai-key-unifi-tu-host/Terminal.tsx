import { useCurrentFrame } from "remotion";
import { mono } from "../../kit";

// A copy of the kit Terminal whose long commands wrap at sensible points
// (after spaces, slashes and query/anchors) instead of breaking mid-token, so
// URLs and file names stay legible on a phone screen. Dots and hyphens stay
// inside their token so hostnames ("raw.githubusercontent.com") and file names
// ("proxmox-lxc.sh") don't split. Commands are still typed character by
// character, exactly as given.
const CHARS_PER_FRAME = 1.5;
const LINE_PAUSE = 14;
const PROMPT = "$ ";
const PADDING_X = 20;

// Wrap after spaces, path slashes, query separators and dots — never after a
// hyphen, so file names ("proxmox-lxc.sh") stay whole. The "://" slashes are
// skipped so "https://" stays glued to its host.
const BREAK_AFTER = new Set([" ", "/", "?", "=", "&", "."]);

// Greedy wrap that prefers the last break-ok character; falls back to a hard
// cut when a single token is wider than the line.
const wrap = (text: string, step: number): string[] => {
  const lines: string[] = [];
  let rest = text;
  while (rest.length > step) {
    let cut = -1;
    for (let i = step - 1; i >= 0; i--) {
      const c = rest[i];
      // Keep "://" together with its host.
      if (c === ":" && rest[i + 1] === "/" && rest[i + 2] === "/") continue;
      if (BREAK_AFTER.has(c)) {
        cut = i + 1;
        break;
      }
    }
    if (cut <= 0) cut = step;
    lines.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  lines.push(rest);
  return lines;
};

export const Terminal: React.FC<{
  cmds: string[];
  width?: number;
  fontSize?: number;
  minHeight?: number;
  bg?: string;
  fg?: string;
  accent?: string;
  typeDelay?: number;
}> = ({
  cmds,
  width = 777,
  fontSize = 44,
  minHeight = 330,
  bg = "#1f1f1f",
  fg = "#FFFFFF",
  accent = "#FFC800",
  typeDelay = 16,
}) => {
  const frame = useCurrentFrame();
  const cols = Math.floor((width - 2 * PADDING_X) / (fontSize * 0.6));
  const step = Math.max(1, cols - PROMPT.length);
  const lineHeight = Math.round(fontSize * 1.41);

  let budget = Math.max(0, frame - typeDelay) * CHARS_PER_FRAME;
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
    wrap(t, step).forEach((text, j) =>
      rows.push({ prompt: j === 0, text, cursor: i === cursorLine && j === wrap(t, step).length - 1 }),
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
