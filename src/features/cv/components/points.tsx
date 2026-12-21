type PointsProps = { items: string[] }

export function Points({ items }: PointsProps) {
  return (
    <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
      {items.map((p) => (
        <li key={p} className="flex gap-3">
          <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-cyan" />

          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}
