# PhoneBox — Android Stream Deck

News-desk bulletin for PhoneBox, built to the "news-desk" direction: a slim
BREAKING bar and a scrolling bottom ticker persist across the whole video, a
big 1/3 counter slams in when each of the three projects is introduced, and
each story sits on its own full-frame, darkened, slowly-zooming picture
(footage or a photo of the subject) — never a flat colour.

- Three stories: PhoneBox (s2–s10, counter 1/3), DashHub (s11, 2/3) and
  Homedroid (s12, 3/3). Each is introduced on a card with its real GitHub
  avatar, name and star count from facts.json; facts slide in as white
  lower-thirds with the single red accent.
- Palette is navy/white with one red accent over Bricolage Grotesque and
  Be Vietnam Pro; quick alternating wipes (10 frames) between scenes, and the
  music drop at 74.57 s lands on the Allow/Deny AI-quota reveal in s9.
- Commands go through the kit Terminal, typed character by character with the
  typing sfx (s5, s6, s11). Footage loops (server room, developer desk, homelab
  rack) and stills came from `npm run footage` / `npm run image`.

QA fixes made after the first stills: the story counter now sits on an
absolute position instead of flowing to the top-left corner, the s1 hook was
pulled below the BREAKING bar, s4's Smart Stack note no longer sits on the
lower-third, and the ticker drifts continuously so it never empties mid-video.
