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

export type RepoState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; repos: Repo[] }
