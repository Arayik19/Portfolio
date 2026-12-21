import {Chip} from './chip'

type ChipsProps = { items: string[]; className?: string }

export function Chips({ items, className = '' }: ChipsProps) {
  if (items.length === 0) return null
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((it) => (
        <Chip key={it}>{it}</Chip>
      ))}
    </div>
  )
}
