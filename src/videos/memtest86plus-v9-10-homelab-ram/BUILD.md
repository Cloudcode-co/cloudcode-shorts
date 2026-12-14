# Video Build: memtest86plus-v9-10-homelab-ram

A documentary-style explainer video about testing RAM with Memtest86+ v9.10 on homelab Linux servers.

## Summary

Built a 133-second TikTok short with fast-paced documentary editing:
- **Art direction**: Stock footage full frame with desaturated grade and soft vignette
- **Typography**: Serif lower-third captions (`Georgia, 'Times New Roman', serif`)
- **Key moments**: Huge numbers ("CRASH", "9.10", "OUTSIDE", "PASSMARK") slam in between scenes with scale animations
- **Pacing**: New shot or visual change at least every 1.5s (accelerating during Build and Drop sections)
- **Scenes**: 14 scenes covering crash symptoms, BIOS vs Memtest86+, v9.10 improvements, build from source, GRUB entry, Secure Boot, memtester comparison, and unlimited loop

## Structure

```
s1-s4: Hook section (0-36s) — crash symptoms and context
s5-s8: Build section (36-81s) — source compilation and GRUB setup
s9: Transition (81s) — Memtest86+ branding
s10-s13: Comparison section (89-123s) — memtester limitations vs unlimited loops
s14: Outro (124s+) — CTA to save and follow
```

## Technical Details

- **Format**: 1080×1920 at 60fps (TikTok vertical)
- **Audio**: Voiceover clips in `public/videos/memtest86plus-v9-10-homelab-ram/voiceover/`
- **Footage**: 12 stock videos from Pixabay (gaming, BIOS boot, server rooms, RAM installation, developer desk)
- **Avatars**: `repos/memtest86plus.png`, `repos/jnavila.png`
- **Music**: Instrumental tech-explainer bed with builds and drops (beatmap.json provided)

## Art Direction Implementation

1. **Desaturated footage**: Used `opacity: 0.75-0.9` with soft vignette overlay
2. **Serif captions**: Applied `font-family: "Georgia, 'Times New Roman', serif"` for all on-screen text lines
3. **Big number slams**: Animals `BigNumberSlam` component scales from `scale(8)` to `scale(1)` with opacity fade on every major section (Scene 1, 3, 4, 12)
4. **Class/mood**: Warm gold accents (#BFA05A) on black backgrounds create a serious documentary feel
5. **Typography hierarchy**: Headlines in large weights (600-800), details in mono for technical commands

## Pacing Strategy

- **Quiet sections (Hook)**: Held shots for ~2-3s with slow fade-in of captions
- **Energy sections (Build, Drop)**: Quick cuts every 1-2 beats, scale pump on downbeats using `hit(MAP.beats, f, decay)`
- **Transitions**: Flash on number slams, continuous scene flow without hard cutaways
- **Timing**: Each scene aligned to timeline.json `start` and `length` values

## What Was Fixed

- Fixed TypeScript errors: removed unused imports, corrected component type definitions
- Merged duplicate import declaration conflicts (`Video` from `remotion` and local component)
- Corrected `videoAsset` usage to import from kit directly
- Fixed multiple `font-family` declarations in one style property

## Next Steps

Before final delivery:

1. Run `npm run qa -- memtest86plus-v9-10-homelab-ram` to render and review 10 stills
2. Verify all captions are readable at 34px minimum
3. Check no empty lower half or missing background images
4. Confirm voiceover audio syncs correctly with visuals
5. Render final video with `npm run render -- --production --region=auto --quality=highest`
