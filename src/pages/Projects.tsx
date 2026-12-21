import { useEffect, useState, type ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/cv'
import { fetchPublicRepos, languageColors, usernameFromUrl, type Repo } from '../lib/github'

const username = usernameFromUrl(profile.github)

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; repos: Repo[] }

export function Projects() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [language, setLanguage] = useState<string | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    fetchPublicRepos(username, ctrl.signal)
      .then((repos) => setState({ status: 'ready', repos }))
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === 'AbortError')) setState({ status: 'error' })
      })
    return () => ctrl.abort()
  }, [])

  const repos = state.status === 'ready' ? state.repos : []
  const languages = [...new Set(repos.map((r) => r.language).filter((l): l is string => !!l))].sort()
  const shown = language ? repos.filter((r) => r.language === language) : repos

  return (
    <section className="py-16 sm:py-24">
      <Reveal>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">Projects</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          My public work on GitHub, pulled in live from{' '}
          <a href={profile.github} target="_blank" rel="noreferrer" className="font-medium text-cyan hover:underline">
            @{username}
          </a>
          .
        </p>
      </Reveal>

      {languages.length > 1 && (
        <Reveal delay={0.05}>
          <div className="mt-8 flex flex-wrap gap-2">
            <Filter active={language === null} onClick={() => setLanguage(null)}>
              All <span className="opacity-60">{repos.length}</span>
            </Filter>
            {languages.map((l) => (
              <Filter key={l} active={language === l} onClick={() => setLanguage(l)}>
                <Dot language={l} /> {l}
              </Filter>
            ))}
          </div>
        </Reveal>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {state.status === 'loading' && [0, 1, 2, 3].map((i) => <Skeleton key={i} />)}

        {state.status === 'error' && (
          <Message>
            Couldn't load projects from GitHub right now.{' '}
            <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="text-cyan hover:underline">
              See them on GitHub
            </a>
            .
          </Message>
        )}

        {state.status === 'ready' && repos.length === 0 && <Message>No public projects yet.</Message>}

        {shown.map((repo, i) => (
          <Reveal key={repo.id} delay={Math.min(i, 6) * 0.05} className="h-full">
            <RepoCard repo={repo} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function RepoCard({ repo }: { repo: Repo }) {
  return (
    <article className="spot-card group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-lg font-semibold break-words">
          <a href={repo.html_url} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 group-hover:text-cyan">
            {prettify(repo.name)}
          </a>
        </h2>
        <div className="relative z-10 flex shrink-0 items-center gap-1 text-muted">
          {repo.homepage && (
            <IconLink href={/^https?:\/\//.test(repo.homepage) ? repo.homepage : `https://${repo.homepage}`} label={`Open live site for ${repo.name}`}>
              <path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
            </IconLink>
          )}
          <IconLink href={repo.html_url} label={`View ${repo.name} source on GitHub`}>
            <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
          </IconLink>
        </div>
      </div>

      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{repo.description ?? 'No description yet.'}</p>

      {!!repo.topics?.length && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 6).map((t) => (
            <span key={t} className="rounded-full bg-cyan/10 px-2.5 py-0.5 text-xs font-medium text-cyan">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <Dot language={repo.language} /> {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && <span>★ {repo.stargazers_count}</span>}
        {repo.forks_count > 0 && <span>⑂ {repo.forks_count}</span>}
        <span>Updated {new Date(repo.pushed_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
        {repo.archived && <span className="rounded-full border border-line px-2 py-0.5">Archived</span>}
      </div>
    </article>
  )
}

function prettify(name: string) {
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function Dot({ language }: { language: string }) {
  return (
    <span
      className="inline-block size-2.5 rounded-full"
      style={{ background: languageColors[language] ?? 'var(--color-cyan)' }}
      aria-hidden="true"
    />
  )
}

function Filter({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
        active ? 'border-cyan bg-cyan/10 text-ink' : 'border-line bg-surface/60 text-muted hover:border-cyan/60'
      }`}
    >
      {children}
    </button>
  )
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="rounded-full p-1.5 transition-colors hover:bg-cyan/10 hover:text-cyan"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  )
}

function Skeleton() {
  return (
    <div className="spot-card flex h-44 animate-pulse flex-col justify-end p-6">
      <div className="h-3 w-1/3 rounded-full bg-line" />
      <div className="mt-3 h-2.5 w-2/3 rounded-full bg-line/70" />
      <div className="mt-2 h-2.5 w-1/2 rounded-full bg-line/70" />
    </div>
  )
}

function Message({ children }: { children: ReactNode }) {
  return <p className="spot-card p-6 text-muted sm:col-span-2">{children}</p>
}
