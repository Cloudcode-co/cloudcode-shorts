# tu-host-mail-server-vao-spam

Meme skit in the Vietnamese TikTok meme look: one still photo fills the frame
behind each line — the Pixabay server-room aisle for s1–s3, then a lamp-lit
desk at night for the sad s4 (I swapped facts.json's `bedroom at night` image,
which was Christmas bokeh, for a real desk photo via `npm run image`). One big
cat sticker acts out each line in the lower half, and the line itself sits up
top as a yellow/black-outlined `MemeCaption`.

Timing follows `timeline.json` scene starts exactly (so the music's
Hook/Build/Drop/Outro land on the cuts), with a `flash` cut into the build and
out of the drop, a `zoomPunch` between s2→s3, and beat-synced pumps. The drop
(13 frames into s3) carries the reveal: the blacklist caption slams in with a
`thud`, the room shakes and the shocked cat pops on the beat. s4 uses a teary
`sad crying cat` sticker rather than the happy one in facts.json, and the music
plays at `level={0.55}` with no voice. QA stills were checked for the caption
sitting inside the safe area, no text under the overlay, and no empty halves.
