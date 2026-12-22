import type {Repo} from '@/types/repo'

// Repos to leave off the page. Matched ignoring case, spaces, dashes and underscores.
export const hiddenRepos = ['snake', 'routedcarlist', 'nodejscustomtask']

// Repos to always show first. The entry is a fallback, used only when GitHub's list does not include the repo.
// Its homepage is also used when the repo on GitHub has no website set.
export const pinnedRepos: Repo[] = [
  {
    id: -1,
    fork: false,
    archived: false,
    name: 'spark-deck',
    forks_count: 0,
    homepage: 'https://arayik19.github.io/spark-deck/',
    stargazers_count: 0,
    language: 'TypeScript',
    pushed_at: '2026-12-21T13:20:40Z',
    html_url: 'https://github.com/Arayik19/spark-deck',
    topics: ['expo', 'react-native', 'typescript', 'zod'],
    description:
      'A card-based creativity app: draw prompt cards to spark ideas, keep the ones that click, then play them head-to-head to make a choice.',
  },
]
