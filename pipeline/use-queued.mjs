// A script written ahead, instead of the LLM step (pipeline/write-script.mjs).
// Someone (a person, or Claude on a schedule) commits a folder to
// pipeline/queue/<slug>/ holding a script.json shaped like the ones in
// src/videos/*/script.json; facts.json is optional. A run with no topic and no
// source link takes the oldest queued folder, and this script turns it into a
// video folder the rest of the pipeline knows: voice defaults filled in, real
// GitHub numbers and logos for the repos it names, stock footage for the
// scenes that ask for it. scripts/save-video.sh commits the queue folder's
// removal with the video, so each queued script is used once.
//
//   node pipeline/use-queued.mjs <queue-folder-name>
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { readJson, report, slugify, writeJson } from "./lib.mjs";
import { FORMATS, formatOf } from "./formats.mjs";
import { addFootage, footageOn } from "./footage.mjs";

export const QUEUE = "pipeline/queue";

// The oldest queued folder (by name, so a date prefix orders them), or null.
export const nextQueued = () => {
  if (!existsSync(QUEUE)) return null;
  const name = readdirSync(QUEUE, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(`${QUEUE}/${d.name}/script.json`))
    .map((d) => d.name)
    .sort()[0];
  return name ? { name, script: readJson(`${QUEUE}/${name}/script.json`) } : null;
};

const main = async (name) => {
  const dir = `${QUEUE}/${name}`;
  const script = readJson(`${dir}/script.json`);
  const format = formatOf(script.format);
  if (FORMATS[format].voiced === false) throw new Error(`queued ${name}: ${format} videos can't be queued yet`);

  const problems = [];
  for (const key of ["title", "caption", "topic"]) if (!script[key]?.trim?.()) problems.push(`no ${key}`);
  if (!Array.isArray(script.hashtags) || !script.hashtags.length) problems.push("no hashtags");
  if (!Array.isArray(script.scenes) || !script.scenes.length) problems.push("no scenes");
  for (const [i, s] of (script.scenes ?? []).entries()) {
    if (!s.id || !s.text?.trim() || !s.headline?.trim()) problems.push(`scene ${i + 1} needs id, text and headline`);
  }
  if (problems.length) throw new Error(`queued ${name} rejected: ${problems.join("; ")}`);

  let slug = slugify(script.slug || name) || `video-${new Date().toISOString().slice(0, 10)}`;
  const base = slug;
  for (let n = 2; existsSync(`src/videos/${slug}`); n++) slug = `${base}-${n}`;

  const { voices } = readJson("pipeline/voices.json");
  const scenes = script.scenes.map((s) => ({
    commands: [],
    repos: [],
    footage: "",
    lines: [],
    ...s,
  }));
  mkdirSync(`src/videos/${slug}`, { recursive: true });
  writeJson(`src/videos/${slug}/script.json`, {
    slug,
    format,
    topic: script.topic,
    title: script.title,
    caption: script.caption,
    hashtags: script.hashtags.slice(0, 5).map((h) => (h.startsWith("#") ? h : `#${h}`)),
    musicPrompt: script.musicPrompt ?? "",
    musicSections: script.musicSections ?? [],
    sources: script.sources ?? [],
    voiceId: script.voiceId || voices[0].id,
    modelId: script.modelId || "eleven_v3",
    voiceSettings: script.voiceSettings ?? { stability: 0.5, similarity_boost: 0.75 },
    scenes,
  });
  // Anything else the folder holds (images the builder may show) goes with it.
  if (existsSync(`${dir}/public`)) cpSync(`${dir}/public`, `public/videos/${slug}`, { recursive: true });

  // Real numbers and logos straight from GitHub, as write-script.mjs does.
  const gh = { "User-Agent": "cloudcode-shorts", ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) };
  mkdirSync(`public/videos/${slug}/repos`, { recursive: true });
  const repos = [];
  for (const full of new Set(scenes.flatMap((s) => s.repos))) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(full)) continue;
    const res = await fetch(`https://api.github.com/repos/${full}`, { headers: gh }).catch(() => null);
    if (!res?.ok) {
      console.log(`skip ${full}: ${res?.status ?? "no answer"}`);
      continue;
    }
    const r = await res.json();
    const avatar = `repos/${r.owner.login}.png`;
    const img = await fetch(`${r.owner.avatar_url}&s=400`).catch(() => null);
    if (img?.ok) writeFileSync(`public/videos/${slug}/${avatar}`, Buffer.from(await img.arrayBuffer()));
    repos.push({
      repo: r.full_name,
      asked: full,
      name: r.name,
      stars: r.stargazers_count,
      description: r.description,
      license: r.license?.spdx_id ?? null,
      language: r.language,
      pushedAt: r.pushed_at,
      url: r.html_url,
      avatar: img?.ok ? avatar : null,
    });
  }
  // A repo GitHub doesn't know keeps no logo reference.
  const known = new Set(repos.map((r) => r.asked));
  const file = `src/videos/${slug}/script.json`;
  const written = readJson(file);
  for (const s of written.scenes) s.repos = s.repos.filter((r) => known.has(r));
  writeJson(file, written);

  const facts = existsSync(`${dir}/facts.json`) ? readJson(`${dir}/facts.json`) : {};
  writeJson(`src/videos/${slug}/facts.json`, {
    ...facts,
    topic: script.topic,
    models: ["queued script"],
    date: new Date().toISOString().slice(0, 10),
    repos,
    queued: name,
  });

  if (footageOn()) {
    for (const s of written.scenes.filter((s) => s.footage?.trim()).slice(0, 4)) {
      const clip = await addFootage(slug, s.footage.trim().slice(0, 100), s.id).catch((err) => console.log(err.message));
      console.log(`Footage for ${s.id} ("${s.footage}"): ${clip?.file ?? "none"}`);
    }
  }

  rmSync(dir, { recursive: true, force: true });
  console.log(`Queued script ${name} → src/videos/${slug}`);
  report(slug);
};

if (process.argv[1]?.endsWith("use-queued.mjs")) await main(process.argv[2]);
