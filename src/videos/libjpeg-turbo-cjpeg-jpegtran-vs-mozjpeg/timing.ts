import { FPS } from "../../kit";
import durations from "./durations.json";

const len = (s: number) => Math.round(s * FPS);
const vf = (id: string) => Math.round((durations as Record<string, number>)[id] * FPS);

// Scene lengths straight from timeline.json (seconds), rounded to frames.
export const LEN = {
  s1: len(5.106),
  s2: len(6.542),
  s3: len(7.013),
  s4: len(8.606),
  s5: len(8.867),
  s6: len(8.449),
  s7: len(7.901),
  s8: len(7.822),
  s9: len(8.293),
  s10: len(9.871),
};

// Five long shots, each building in place: the quiz question, the guess
// (countdown + reveal on the drop), the two tools, the fair comparison, and
// the sign-off. Grouping follows the music's four sections, with the reveal
// split out so it gets its own shot.
export const SHOT = {
  hook: LEN.s1,
  guess: LEN.s2,
  tools: LEN.s3 + LEN.s4,
  method: LEN.s5 + LEN.s6 + LEN.s7 + LEN.s8,
  out: LEN.s9 + LEN.s10,
};

export const TOTAL = SHOT.hook + SHOT.guess + SHOT.tools + SHOT.method + SHOT.out;

// Voiceover clip length in frames, per scene.
export const VOICE = {
  s1: vf("s1"),
  s2: vf("s2"),
  s3: vf("s3"),
  s4: vf("s4"),
  s5: vf("s5"),
  s6: vf("s6"),
  s7: vf("s7"),
  s8: vf("s8"),
  s9: vf("s9"),
  s10: vf("s10"),
};

// Where each scene's voice starts inside its shot (local frames).
export const AT = {
  hook: { s1: 0 },
  guess: { s2: 0 },
  tools: { s3: 0, s4: LEN.s3 },
  method: {
    s5: 0,
    s6: LEN.s5,
    s7: LEN.s5 + LEN.s6,
    s8: LEN.s5 + LEN.s6 + LEN.s7,
  },
  out: { s9: 0, s10: LEN.s9 },
};
