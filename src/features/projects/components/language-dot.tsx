import {languageColors} from '../constants'

type LanguageDotProps = { language: string }

export function LanguageDot({ language }: LanguageDotProps) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-2.5 rounded-full"
      style={{ background: languageColors[language] ?? 'var(--color-cyan)' }}
    />
  )
}
