import { githubLink } from "~/data/SiteData";
import type { IEdge, IRepository } from "~/model/IRepository";

const OWNER = "ArnaudFlaesch";

const QUERY = `
  query GetGitHubRepositoryDataQuery($repository: String!, $owner: String!) {
    repository(name: $repository, owner: $owner) {
      name
      url
      languages(first: 5) {
        edges {
          node {
            name
            color
          }
          size
        }
        totalSize
      }
    }
  }
`;

// Colors used by GitHub (github-linguist)
const LANGUAGE_COLORS = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  SCSS: "#c6538c",
  Kotlin: "#A97BFF",
  Dockerfile: "#384d54"
};

// Used when no token is configured or the GitHub API call fails.
// Sizes in bytes, as reported by GitHub (GET /repos/{owner}/{repo}/languages) on 2026-12-28.
const fallbackLanguages: Record<string, [keyof typeof LANGUAGE_COLORS, number][]> = {
  "Dash-Web": [
    ["TypeScript", 648754],
    ["HTML", 71482],
    ["SCSS", 55268],
    ["JavaScript", 4182]
  ],
  "Dash-WebServices": [
    ["Kotlin", 353482],
    ["Dockerfile", 847]
  ],
  CashManager: [
    ["TypeScript", 155195],
    ["SCSS", 23377],
    ["HTML", 17534],
    ["JavaScript", 6362]
  ],
  "arnaudflaesch.github.io": [
    ["TypeScript", 104683],
    ["SCSS", 42849],
    ["JavaScript", 4588]
  ]
};

function getFallbackData(name: string): IRepository {
  const edges: IEdge[] = (fallbackLanguages[name] ?? []).map(([language, size]) => ({
    node: { name: language, color: LANGUAGE_COLORS[language] },
    size
  }));
  return {
    name,
    url: `${githubLink}/${name}`,
    languages: { edges, totalSize: edges.reduce((total, edge) => total + edge.size, 0) }
  };
}

export async function fetchProjectData(name: string): Promise<IRepository> {
  const token = process.env.PORTFOLIO_GITHUB_TOKEN;
  if (!token) {
    return getFallbackData(name);
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "arnaudflaesch-portfolio"
      },
      body: JSON.stringify({ query: QUERY, variables: { repository: name, owner: OWNER } })
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const { data } = (await response.json()) as { data?: { repository?: IRepository | null } };
    if (data?.repository) {
      return data.repository;
    }
  } catch (error) {
    console.error("Failed to fetch GitHub repository data for %s:", name, error);
  }
  return getFallbackData(name);
}
