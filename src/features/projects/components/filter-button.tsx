import type {ReactNode} from 'react'

type FilterButtonProps = { active: boolean; onClick: () => void; children: ReactNode }

export function FilterButton({ active, onClick, children }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
        active ? 'border-cyan bg-cyan/10 text-ink' : 'border-line bg-surface/60 text-muted hover:border-cyan/60'
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
