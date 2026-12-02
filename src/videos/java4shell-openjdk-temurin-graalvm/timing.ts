// Frame positions, derived from timeline.json: each scene is its timeline
// length rounded to whole frames, in order, so every voice clip starts on its
// scene and the music sections land on the cuts.
export type SceneTiming = { at: number; len: number; voice: number };

export const SCENES: Record<string, SceneTiming> = {
  s1: { at: 0, len: 344, voice: 4.833 },
  s2: { at: 344, len: 1333, voice: 21.316 },
  s3: { at: 1677, len: 523, voice: 7.811 },
  s4: { at: 2200, len: 488, voice: 7.236 },
  s5: { at: 2688, len: 637, voice: 9.717 },
  s6: { at: 3325, len: 863, voice: 13.479 },
  s7: { at: 4188, len: 867, voice: 13.557 },
  s8: { at: 5055, len: 502, voice: 7.471 },
  s9: { at: 5557, len: 486, voice: 6.426 },
  s10: { at: 6043, len: 690, voice: 10.606 },
  s11: { at: 6733, len: 440, voice: 6.426 },
  s12: { at: 7173, len: 483, voice: 5.642 },
};

// Four long shots, one per music section in timeline.json.
export const SHOTS = {
  hook: { at: 0, len: SCENES.s1.len + SCENES.s2.len },
  build: { at: 1677, len: SCENES.s3.len + SCENES.s4.len + SCENES.s5.len },
  reveal: {
    at: 3325,
    len: SCENES.s6.len + SCENES.s7.len + SCENES.s8.len + SCENES.s9.len + SCENES.s10.len,
  },
  outro: { at: 6733, len: SCENES.s11.len + SCENES.s12.len },
};

export const TOTAL = 7656;
export const TRANSITION = 10;

// Local offsets inside each shot.
export const IN = {
  hookS2: SCENES.s2.at - SHOTS.hook.at,
  buildS3: SCENES.s3.at - SHOTS.build.at,
  buildS4: SCENES.s4.at - SHOTS.build.at,
  buildS5: SCENES.s5.at - SHOTS.build.at,
  revealS6: SCENES.s6.at - SHOTS.reveal.at,
  revealS7: SCENES.s7.at - SHOTS.reveal.at,
  revealS8: SCENES.s8.at - SHOTS.reveal.at,
  revealS9: SCENES.s9.at - SHOTS.reveal.at,
  revealS10: SCENES.s10.at - SHOTS.reveal.at,
  outroS11: SCENES.s11.at - SHOTS.outro.at,
  outroS12: SCENES.s12.at - SHOTS.outro.at,
};

// The two measured drops in the music, in composition frames.
export const DROPS = { first: 4085, second: 6484 };

export const VERSIONS = [
  { jdk: "JDK 8", build: "8u514" },
  { jdk: "JDK 11", build: "11.0.33.1" },
  { jdk: "JDK 17", build: "17.0.21.1" },
  { jdk: "JDK 21", build: "21.0.13.1" },
  { jdk: "JDK 25", build: "25.0.5.1" },
  { jdk: "JDK 27", build: "27.0.1.1" },
];
