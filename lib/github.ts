export interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

const FEATURED = [
  "mdb-rag",
  "mdb-outbox",
  "mdb-ai-agents",
  "langchain",
  "mdb-mern",
  "mdb-rdbms-migration-lab",
];

export async function getFeaturedRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/danielbgg/repos?sort=updated&per_page=100",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const all: Repo[] = await res.json();
    return FEATURED.map((name) => all.find((r) => r.name === name)).filter(
      Boolean
    ) as Repo[];
  } catch {
    return [];
  }
}
