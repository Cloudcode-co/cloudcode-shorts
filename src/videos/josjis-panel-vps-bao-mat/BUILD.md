# josjis-panel-vps-bao-mat

Ops-console explainer for josjis: every scene is a dense monitoring panel on a
slowly drifting blue grid (the palette taken from josjis' own robot-face avatar),
with Space Grotesk for headlines and JetBrains Mono for data, status lights,
bordered value chips and a whitelist/audit-log motif. Real install/tunnel
commands type out in the kit `Terminal` on the two Steps scenes.

Scene starts come from timeline.json and every scene's motion snaps to the
beatmap: entrances land on beats/downbeats, the Services scene drops its third
panel on the track's drop with a flash, and the reveal slams the logo on a
downbeat. RAM and the install scenes layer their listed footage behind the
panels, darkened for text contrast.

Fixed after the first QA round: text under 34px, an invented question line in
the hook, and invented example data (a live RAM counter, fake audit-log lines, a
firewall countdown) — all replaced with the script/facts wording, and the `→`
arrow removed.

Fixed in the reviewer round: the opening hook now shows both spec lines
("Không có trang đăng ký" and "Chỉ vào qua SSH tunnel") together from the start
and stretches them to fill the frame; the s2 reveal now shows the headline
"josjis: một binary Go", the repo/licence tag row, the "Cài xong để trống" line
and the avatar together up front (avatar enters at the top of the scene, with a
downbeat punch kept as the accent); and the s3 DATA chips were lightened
(MariaDB was dark navy and read as an empty box). Scenes s6–s11 were re-checked
and each already shows its own card with its own voice, so no re-order was
needed.
