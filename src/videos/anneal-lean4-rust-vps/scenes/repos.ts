import type { RepoFact } from "../../../kit";
import facts from "../facts.json";

// The real repo facts, keyed by `asked` (owner/name as script.json spells it).
export const REPOS = facts.repos as (RepoFact & { repo: string; asked: string; language: string; description: string })[];

export const repo = (asked: string): RepoFact => {
  const r = REPOS.find((x) => x.asked === asked || x.repo === asked);
  if (!r) throw new Error(`no repo fact for ${asked}`);
  return r as RepoFact;
};
