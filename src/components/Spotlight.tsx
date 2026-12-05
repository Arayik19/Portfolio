import { useEffect } from 'react'

/**
 * Cursor spotlight: one window listener drives a page-wide glow
 * (--mx/--my on <html>) and the border glow of every `.spot-card` (--cx/--cy).
 */
export function Spotlight() {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    let x = 0
    let y = 0

    const update = () => {
      frame = 0
      root.style.setProperty('--mx', `${x}px`)
      root.style.setProperty('--my', `${y}px`)
      document.querySelectorAll<HTMLElement>('.spot-card').forEach((el) => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--cx', `${x - r.left}px`)
        el.style.setProperty('--cy', `${y - r.top}px`)
      })
    }

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="spotlight-bg" aria-hidden="true" />
}
