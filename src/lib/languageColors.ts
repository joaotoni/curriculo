const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Dart: "#00B4AB",
  Python: "#3572A5",
  Vue: "#41b883",
  Shell: "#89e051",
  Dockerfile: "#384d54",
};

export function getLanguageColor(language: string): string {
  return languageColors[language] || "#00f5ff";
}
