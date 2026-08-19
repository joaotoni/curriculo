import { GitHubRepositoryApplication } from "@/application/GitHubRepositoryApplication";
import { GitHubLanguageDomain } from "@/domain/GitHubLanguageDomain";

export class GitHubLanguagesApplication {
  async execute(username: string): Promise<GitHubLanguageDomain[]> {
    const getRepos = new GitHubRepositoryApplication();
    const repos = await getRepos.execute(username);

    if (!Array.isArray(repos)) {
      return [];
    }

    const ownRepos = repos.filter((repo: any) => !repo.fork);

    const languagesPerRepo = await Promise.all(
      ownRepos.map(async (repo: any) => {
        try {
          const response = await fetch(`https://api.github.com/repos/${username}/${repo.name}/languages`);
          if (!response.ok) return {};
          return (await response.json()) as Record<string, number>;
        } catch {
          return {};
        }
      })
    );

    const totals: Record<string, number> = {};
    for (const languages of languagesPerRepo) {
      for (const [language, bytes] of Object.entries(languages)) {
        totals[language] = (totals[language] || 0) + bytes;
      }
    }

    const totalBytes = Object.values(totals).reduce((sum, bytes) => sum + bytes, 0);
    if (totalBytes === 0) return [];

    return Object.entries(totals)
      .map(([language, bytes]) => ({
        language,
        percentage: Math.round((bytes / totalBytes) * 1000) / 10,
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }
}
