# nvdriver — News desk

A 91-second tech news bulletin in three stories: 1/3 the closed-driver problem
and NVIDIA's Turing-only open modules, 2/3 nvdriver's pure-Rust `#![no_std]`
kernel module and unmodified userspace, 3/3 the V100 HBM2 unlock, P2P and hwmon
sensors, then a caution/save-follow end card. Navy, white and one red accent,
Archivo headlines, a slim breaking bar, a running fact ticker, project cards with
the real avatars and star counts, lower-thirds, and full-frame darkened photos
with slow zooms and fast crop cuts. The music drop at 41.9 s lands on the 3/3
counter and the 1107 MHz / +26.2% / 1,041.7 GB/s stat sequence; story changes use
a red news wipe and the drop uses a red flash.

## QA fixes

- Collision pass: the big story counter now punches in at each story start and
  hands over to the small `1/3` index in the breaking bar, so it never sits over
  the cards or headers; the s1 bar moved below the Cloudcode lockup.
- Typography pass: reworked the hook headline, s7 title and s10 end card to stop
  lone-word wraps; shortened every bar string that ellipsized; moved the s2
  architecture block, s4 module block and s5/s7/s8/s9 headers clear of the bar.
- Readability pass: added a lower-third to the hook so the lower half is not
  empty, raised the darkening on the code-photo story, and lifted the hwmon
  `libnvidia-ml.so` strike above the ticker.
- Timing pass: removed the gap between the V100 stats, made the drop title enter
  under the flash instead of cross-fading pink, and replaced the ghosted outro
  crossfade with a clean card entry plus CTA rules.
- Pacing pass: crop-cut the server footage every 1.5 s and the photo backdrops
  every 50–90 frames, with the content reveals landing on downbeats/phrases.

`npx tsc` passes; all QA stills were re-rendered and checked after the fixes.
