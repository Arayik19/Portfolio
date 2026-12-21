import type {ReactNode} from 'react'

type ChipProps = { children: ReactNode }

export function Chip({ children }: ChipProps) {
  return (
    <span className="rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  )
}
