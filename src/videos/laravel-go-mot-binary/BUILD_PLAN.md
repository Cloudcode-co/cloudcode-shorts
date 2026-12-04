# Laravel Go Video Build Plan

## Overview
- **Format**: Explainer with countdown-style art direction
- **Scenes**: 14 scenes (s1-s14)
- **Ranks**: 5 ranks (based on music sections)
- **FPS**: 60
- **Duration**: 140 seconds

## Rank Breakdown (mapping scenes to ranks)

### Rank #14 (Active Build - End of Drop)
- Scene 8: "Deploy đúng một file binary"
- Scene 9: "Một binary, nhưng còn Node"
- Scene 10: "Queue vẫn là process riêng"

### Rank #13 (Late Reflection - End of Reflect)
- Scene 11: "Tắt debug trước khi mở cổng"
- Scene 12: "Mười lăm năm so với v0.2.0"

### Rank #12 (Outro Build)
- Scene 13: "Không có một con số benchmark nào"
- Scene 14: "Lưu lại để thử"

### Rank #11 (Hook - Early Build)
- Scene 1: "Không PHP, không Nginx"
- Scene 2: "Thường thì PHP-FPM. Còn đây là net/http"
- Scene 3: "Chưa đầy 30 ngày, đã v0.2.0"

### Rank #10 (Build Phase)
- Scene 4: "Một dòng là có CLI"
- Scene 5: "Go 1.27, Node và Git"
- Scene 6: "Mặc định là PostgreSQL"
- Scene 7: "Một lệnh bật cả ba"

## Art Direction: Top 5 Countdown
- Giant rank number (#14..#10) that slams in and stays as watermark
- Logo card with repo, name, and real stars
- 5-dot progress rail
- Color progression: darker to brighter
- #10 gets accent color treatment
- #11 gets brighter treatment
- #1 (emergency #10 in top 5) gets gold treatment + flash
- Bold condensed typography

## Technical Components
1. RankNumber component with slam animation
2. Rank card layout with reactor logo, name, stars
3. Progress rail with 5 dots
4. Scene transitions (zoom punch on rank reveal, whip between scenes)
5. Fast pacing: every 1.5s cut

## Implementation Order
1. Read andalyze scene data
2. Set up color palette (Laravel Go branding)
3. Create RankNumber component with animation
4. Create RankCard component
5. Wire scenes to ranks with transitions
6. Add music and voiceovers
7. QA and refinement

## Final Deliverable
- Complete Video.tsx with all scenes
- All voiceover clips verified
- Music integrated
- 10 QA stills generated
