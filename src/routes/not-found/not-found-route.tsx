import {Link} from 'react-router'

export function NotFoundRoute() {
  return (
    <section className="py-24 text-center">
      <h1 className="font-display text-5xl font-bold text-gradient">404</h1>

      <p className="mt-3 text-muted">This page doesn't exist.</p>

      <Link to="/" className="mt-6 inline-block font-medium text-cyan hover:underline">
        Back to introduction
      </Link>
    </section>
  )
}
