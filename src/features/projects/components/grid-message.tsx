import type {ReactNode} from 'react'

type GridMessageProps = { children: ReactNode }

export function GridMessage({ children }: GridMessageProps) {
  return <p className="spot-card p-6 text-muted sm:col-span-2">{children}</p>
}
