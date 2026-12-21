import type {Repo} from '@/types/repo'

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
    signal,
    headers: { Accept: 'application/vnd.github+json' },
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
