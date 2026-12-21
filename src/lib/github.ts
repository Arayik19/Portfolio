export type Repo = {
  id: number
  name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  topics?: string[]
  fork: boolean
  archived: boolean
  pushed_at: string
}

const CACHE_TTL = 60 * 60 * 1000 // 1 hour: keeps visitors well under GitHub's 60 requests/hour limit

export async function fetchPublicRepos(username: string, signal?: AbortSignal): Promise<Repo[]> {
  const key = `gh-repos:${username}`
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) ?? 'null') as { at: number; repos: Repo[] } | null
    if (cached && Date.now() - cached.at < CACHE_TTL) return cached.repos
  } catch {
    // ignore unreadable cache
  }

  const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner&sort=pushed`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  })
  if (!res.ok) throw new Error(`GitHub responded with ${res.status}`)

  const repos = ((await res.json()) as Repo[])
    .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
    .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.pushed_at) - Date.parse(a.pushed_at))

  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), repos }))
  } catch {
    // storage full or disabled
  }
  return repos
}

export function usernameFromUrl(url: string) {
  return url.replace(/\/+$/, '').split('/').pop() ?? ''
}

// A few common GitHub language colours; anything else falls back to the theme cyan.
export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Java: '#b07219',
  'C#': '#178600',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00ADD8',
  Rust: '#dea584',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  Dart: '#00B4AB',
  PHP: '#4F5D95',
  Ruby: '#701516',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Vue: '#41b883',
  Shell: '#89e051',
  'Jupyter Notebook': '#DA5B0B',
}
