# Build notes for fstab-reboot-ssh-chet

**Topic:** Linux VPS fstab fix gone wrong
**Format:** Meme-style comedy video with fast cuts
**Duration:** 25.2 seconds
**FPS:** 60

## Art direction: Group chat messaging format

Video plays as a messaging thread with:
- Text as captions in bubbles
- Cat GIFs as talking avatars (reaction stickers)
- Dark bedroom background throughout
- Panic/anxiety animations on key beats

## Scene breakdown

1. **0:00-0:05 (Scene 1):** Hook - Dev working on fstab at 2 AM
   - Caption: "dev 2 giờ sáng sửa /etc/fstab trên VPS để mount thêm ổ mới"
   - Cat typing laptop GIF as avatar
   - Bedroom night background with computer lights

2. **0:05-0:09.2 (Scene 2):** Build - Mistake made
   - Caption: "ghi sai đúng một chữ, reboot xong SSH im re luôn"
   - Cat panic GIF with jittery animation
   - Alarm clock visual cue via the jitter

3. **0:09.2-0:13.7 (Scene 3):** Panic - Emergency mode
   - Caption: "mở console thấy nó kẹt ở emergency mode, mặt tái mét"
   - Shocked cat GIF with spinning animation
   - Red heartbeat visual (blood pressure)

4. **0:13.7-0:20.2 (Scene 4):** Rescue - In rescue mode
   - Caption: "vào rescue mode mount lại, sửa một dòng, mất 40 phút cuộc đời"
   - Cat crying GIF with bouncing animation
   - Pulsing clock/pulse effect

5. **0:20.2-0:25.2 (Scene 5):** Punchline - The lesson
   - Caption: "từ nay sửa fstab là bật sẵn hai tab SSH, một tab để cầu nguyện"
   - Cat facepalm GIF popping in
   - Green highlight box with the "3 tab SSH" rule

## Timing & pacing

- Hard cuts between scenes (no transitions for meme style)
- Each scene timed to its duration from timeline.json
- Animations play continuously during scene hold
- Facepalm animation on final scene

## Assets used

- **Memes (GIPHY):** 5 cat reaction GIFs staged by facts.json
- **Images (Pixabay):**
  - `bedroom-at-night-computer-pixabay-5884606.jpg` - Scene 1 background (dim, atmospheric)
  - `monitor-screen-code-dark-room-night-pixabay-1734494.jpg` - Not used (dark scene needs the bedroom feel)
  - `server-rack-data-center-dark-pixabay-197303.jpg` - Not used
- **Music:** `music.mp3` with 0.55 volume (meme format = no voiceover ducking needed)

## Technical notes

- Format: meme (silent, caption-style)
- Uses plain text div with white color, no captions component (meme format)
- Bright yellows for meme-style impactful text
- Mobile-first 1080×1920 layout with Safe Area padding
- No transitions (hard cuts between scenes)
- Global animations defined in <style> block for each GIF

## What I built

- 5-scene meme video with cat reaction avatars
- Fast-paced edits matching the frantic dev experience
- Panic and adrenaline embedded through jitter, spin, pulse animations
- Punchline delivered with nostalgic "lesson learned" aesthetic
