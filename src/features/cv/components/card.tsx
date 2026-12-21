import type {ReactNode} from 'react'

type CardProps = { className?: string; children: ReactNode }

export function Card({ className = '', children }: CardProps) {
  return <div className={`spot-card p-6 ${className}`}>{children}</div>
}
