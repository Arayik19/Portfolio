import type {Repo} from '@/types/repo'

import {hiddenRepos, pinnedRepos} from './constants'

const CACHE_TTL = 60 * 60 * 1000 // 1 hour: keeps visitors well under GitHub's 60 requests/hour limit

export async function fetchPublicRepos(username: string, signal?: AbortSignal): Promise<Repo[]> {
  const key = `gh-repos:v2:${username}`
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

  const fetched = ((await res.json()) as Repo[])
    .filter((r) => !r.fork && normalize(r.name) !== normalize(username) && !hiddenRepos.includes(normalize(r.name)))
    .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.pushed_at) - Date.parse(a.pushed_at))

  const pinned = pinnedRepos.map((p) => fetched.find((r) => normalize(r.name) === normalize(p.name)) ?? p)
  const repos = [...pinned, ...fetched.filter((r) => !pinned.includes(r))]

  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), repos }))
  } catch {
    // storage full or disabled
  }
  return repos
}

function normalize(name: string) {
  return name.toLowerCase().replace(/[\s_-]+/g, '')
}
