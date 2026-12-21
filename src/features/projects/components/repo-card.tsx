import type {Repo} from '@/types/repo'

import {IconLink} from './icon-link'
import {LanguageDot} from './language-dot'
import {prettifyRepoName} from '../utils/prettify-repo-name'

type RepoCardProps = { repo: Repo }

export function RepoCard({ repo }: RepoCardProps) {
  return (
    <article className="spot-card group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-lg font-semibold break-words">
          <a target="_blank" rel="noreferrer" href={repo.html_url} className="after:absolute after:inset-0 group-hover:text-cyan">
            {prettifyRepoName(repo.name)}
          </a>
        </h2>

        <div className="relative z-10 flex shrink-0 items-center gap-1 text-muted">
          {repo.homepage && (
            <IconLink label={`Open live site for ${repo.name}`} href={/^https?:\/\//.test(repo.homepage) ? repo.homepage : `https://${repo.homepage}`}>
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
            <LanguageDot language={repo.language} /> {repo.language}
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
