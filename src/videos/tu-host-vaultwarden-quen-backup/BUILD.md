# tu-host-vaultwarden-quen-backup

A silent meme short (no voiceover) told entirely as a dark group chat, following
the `chat-thread` art direction. The dev self-hosts Vaultwarden on a VPS, forgets
to back up, loses everything when the VPS expires, and Google Password Manager
bails them out — each scene's verbatim `headline` from script.json arrives as a
message bubble with a typing indicator before it, the brand logo as the avatar
(Vaultwarden/Google), and the GIPHY cat sticker as the scene's reaction.

Timing comes from timeline.json (each scene exactly its length, music sections
landing on the scene starts) and beatmap.json: the message slams sit on the
downbeats/frame 43, 124, 157, 192, and the red "VPS hết hạn" reveal punches in
on frame 683 where the track's energy jumps. The empty-vault "0 mục" card lands
on frame 1003 and the Google punchline on the outro section at 1326. Music plays
loud (`level 0.55`) with no ducking, plus quiet sfx on cuts and reveals.

QA fixed: the phone initially drifted under TikTok's side zones (widened the
frame and kept it inside SAFE), the opening Brand lockup overlapped the phone on
early frames (dropped the phone 84px on scene 1), and the first pass used
paraphrased dialogue — replaced with the script's exact captions.
