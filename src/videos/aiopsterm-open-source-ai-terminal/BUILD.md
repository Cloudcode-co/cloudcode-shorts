# aiopsterm-open-source-ai-terminal

A 96-second quiz-show explainer for aiopsterm: a deep-violet TV studio with a gold
proscenium, using the project's own green pixel mark as the light colour. It walks
through agent-free SSH, command approval, JumpServer asset sync, Kubernetes,
DB AI plus MCP, the unified AI session inbox with its telemetry toggle, and the
four-command source build, ending on a save/follow CTA. Every scene is cut to
`timeline.json` (voice plus the kit's 0.9s `BREATH`), so the music drop lands on s6.

Review check: the four stills flagged as showing the previous scene are a sampling
artifact. `pipeline/review-video.mjs` puts the "middle of scene sN" at the midpoint
of cumulative `durations.json` lengths, while the composition starts each scene at
its `timeline.json` start (voice + breath), so from s6 onward those frames land in
the previous scene. At the real midpoints — s6 2798, s8 3942, s9 4546, s11 5497 —
the video shows the JumpServer sync, DB AI/MCP, session inbox/privacy toggle, and
closing CTA its voiceover and headline name, so no scene content was changed.
