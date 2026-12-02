import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import PageHero from '../components/PageHero'

/**
 * Forwards to another page: a path on this site (old Wix addresses) or an external site (/shop).
 * The pre-rendered HTML also carries a meta refresh (see `redirect` in route meta), so this works before JS loads.
 */
export default function ExternalRedirect({ to, label }: { to: string; label: string }) {
  const navigate = useNavigate()
  const internal = to.startsWith('/')

  useEffect(() => {
    if (internal) navigate(to, { replace: true })
    else window.location.replace(to)
  }, [to, internal, navigate])

  const style = { textDecoration: 'underline' }
  return (
    <PageHero eyebrow="Redirecting" title={`Taking you to ${label}.`}>
      <p className="muted">
        If nothing happens,{' '}
        {internal ? (
          <Link to={to} style={style}>
            continue to {label}
          </Link>
        ) : (
          <a href={to} style={style}>
            continue to {to.replace(/^https?:\/\/|\/$/g, '')}
          </a>
        )}
        .
      </p>
    </PageHero>
  )
}
