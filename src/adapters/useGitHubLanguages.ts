import { GitHubLanguageDomain } from "@/domain/GitHubLanguageDomain";
import { useEffect, useState } from "react";

export default function useGitHubLanguages() {
  const [languages, setLanguages] = useState<GitHubLanguageDomain[]>([]);

  useEffect(() => {
    fetch("/api/github-languages")
      .then((res) => res.json())
      .then((data: GitHubLanguageDomain[]) => {
        if (Array.isArray(data)) setLanguages(data);
      });
  }, []);

  return languages;
}
