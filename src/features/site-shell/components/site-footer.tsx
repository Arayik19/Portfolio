type SiteFooterProps = { name: string }

export function SiteFooter({ name }: SiteFooterProps) {
  return (
    <footer className="border-t border-line/70 py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} {name}. Built with React, TypeScript, Tailwind CSS and Motion.
    </footer>
  )
}
