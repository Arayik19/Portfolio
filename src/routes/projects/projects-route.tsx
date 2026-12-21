import type {RepoState} from '@/types/repo'

import {useState, useEffect} from 'react'
import {profile} from '@/constants/cv'
import {Reveal} from '@/components/reveal'
import {RepoBrowser} from '@/features/projects'
import {usernameFromUrl} from './username-from-url'
import {fetchPublicRepos} from './fetch-public-repos'

const username = usernameFromUrl(profile.github)

export function ProjectsRoute() {
  const [state, setState] = useState<RepoState>({ status: 'loading' })

  useEffect(() => {
    const ctrl = new AbortController()
    fetchPublicRepos(username, ctrl.signal)
      .then((repos) => setState({ status: 'ready', repos }))
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === 'AbortError')) setState({ status: 'error' })
      })
    return () => ctrl.abort()
  }, [])

  return (
    <section className="py-16 sm:py-24">
      <Reveal>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">Projects</span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-muted">
          My public work on GitHub, pulled in live from{' '}
          <a target="_blank" rel="noreferrer" href={profile.github} className="font-medium text-cyan hover:underline">
            @{username}
          </a>
          .
        </p>
      </Reveal>

      <RepoBrowser state={state} githubUrl={profile.github} />
    </section>
  )
}
