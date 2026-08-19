import { NextApiRequest, NextApiResponse } from "next";
import { GitHubLanguagesApplication } from "@/application/GitHubLanguagesApplication";
import { GitHubLanguageDomain } from "@/domain/GitHubLanguageDomain";

const username = "joaotoni";
const CACHE_TTL_MS = 60 * 60 * 1000;

let cache: { data: GitHubLanguageDomain[]; expiresAt: number } | null = null;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");

  if (cache && cache.expiresAt > Date.now()) {
    return res.status(200).json(cache.data);
  }

  try {
    const getLanguages = new GitHubLanguagesApplication();
    const languages = await getLanguages.execute(username);

    cache = { data: languages, expiresAt: Date.now() + CACHE_TTL_MS };

    res.status(200).json(languages);
  } catch (error) {
    console.error("Erro ao buscar linguagens do GitHub", error);
    res.status(500).json({ error: "Erro ao buscar linguagens do GitHub" });
  }
}
