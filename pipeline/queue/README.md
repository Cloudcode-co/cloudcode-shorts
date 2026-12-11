# Queued scripts

A script written ahead, used instead of the LLM script writer
(`pipeline/write-script.mjs`). Each folder here is one video:

```
pipeline/queue/<yyyy-mm-dd>-<hh>-<slug>/script.json   # required
pipeline/queue/<yyyy-mm-dd>-<hh>-<slug>/facts.json    # optional: research notes, kept with the video
pipeline/queue/<yyyy-mm-dd>-<hh>-<slug>/public/       # optional: images, copied to public/videos/<slug>/
```

Any new-video run with no topic and no source link (the 09:00 and 17:30 daily
runs, or an empty `/video`) takes the oldest folder by name, makes the video
from it, and commits the folder's removal with the video
(`scripts/save-video.sh`). The 07:00 weekday run makes nothing, so it never
uses one.

`script.json` has the same shape as `src/videos/*/script.json`:

- `slug`: lower-case, `a-z0-9-`, at most 40 characters
- `format`: a voiced format id from `pipeline/formats.mjs` (`explainer`, `news`,
  `tutorial`, `top5`, `story`, `quiz`, `whatif`, `brief`, `chat`), with that
  format's scene count and word range. `meme` can't be queued.
- `topic`, `title`, `caption` (Vietnamese), `hashtags` (up to 5)
- `musicPrompt` (English, instrumental) and optional `musicSections`
- `sources`: the pages the facts came from
- optional `voiceId` from `pipeline/voices.json` (default: the first, Ninh Đôn)
- `scenes`: each `{ id, text, headline, lines, commands, repos, footage }`;
  `text` is the voice line (ElevenLabs v3 tags like `[excited]` allowed),
  `repos` are `owner/name` on GitHub (stars and logos are fetched), `footage`
  is an optional English stock-footage search

Facts must come from the sources; install commands are copied from the READMEs.
