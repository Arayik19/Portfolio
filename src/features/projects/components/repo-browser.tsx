import type {RepoState} from '@/types/repo'

import {useState} from 'react'
import {RepoCard} from './repo-card'
import {GridMessage} from './grid-message'
import {LanguageDot} from './language-dot'
import {Reveal} from '@/components/reveal'
import {FilterButton} from './filter-button'
import {RepoSkeleton} from './repo-skeleton'

type RepoBrowserProps = { state: RepoState; githubUrl: string }

export function RepoBrowser({ state, githubUrl }: RepoBrowserProps) {
  const [language, setLanguage] = useState<string | null>(null)

  const repos = state.status === 'ready' ? state.repos : []
  const languages = [...new Set(repos.map((r) => r.language).filter((l): l is string => !!l))].sort()
  const shown = language ? repos.filter((r) => r.language === language) : repos

  return (
    <>
      {languages.length > 1 && (
        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-wrap gap-2">
            <FilterButton active={language === null} onClick={() => setLanguage(null)}>
              All <span className="opacity-60">{repos.length}</span>
            </FilterButton>

            {languages.map((l) => (
              <FilterButton key={l} active={language === l} onClick={() => setLanguage(l)}>
                <LanguageDot language={l} /> {l}
              </FilterButton>
            ))}
          </div>
        </Reveal>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {state.status === 'loading' && [0, 1, 2, 3].map((i) => <RepoSkeleton key={i} />)}

        {state.status === 'error' && (
          <GridMessage>
            Couldn't load projects from GitHub right now.{' '}
            <a target="_blank" rel="noreferrer" className="text-cyan hover:underline" href={`${githubUrl}?tab=repositories`}>
              See them on GitHub
            </a>
            .
          </GridMessage>
        )}

        {state.status === 'ready' && repos.length === 0 && <GridMessage>No public projects yet.</GridMessage>}

        {shown.map((repo, i) => (
          <Reveal key={repo.id} className="h-full" delay={Math.min(i, 6) * 0.05}>
            <RepoCard repo={repo} />
          </Reveal>
        ))}
      </div>
    </>
  )
}
