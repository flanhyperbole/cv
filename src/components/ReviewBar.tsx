import { EDITIONS, type EditionId, type Route, routeUrl } from '../versions/registry'

interface Props {
  route: Route
  navigate: (route: Route) => void
}

export function ReviewBar({ route, navigate }: Props) {
  const current: EditionId | null = route.kind === 'edition' ? route.id : null

  return (
    <nav className="review-bar" aria-label="CV edition switcher">
      <button
        type="button"
        className="review-bar-btn"
        aria-current={route.kind === 'index' ? 'page' : undefined}
        onClick={() => navigate({ kind: 'index' })}
        title="Edition index (I)"
      >
        INDEX
      </button>
      <span className="review-bar-sep" aria-hidden="true" />
      {EDITIONS.map((e) => (
        <button
          key={e.id}
          type="button"
          className="review-bar-btn"
          aria-current={current === e.id ? 'page' : undefined}
          onClick={() => navigate({ kind: 'edition', id: e.id })}
          title={`${e.number} — ${e.approach} (key ${e.number})`}
        >
          {e.number}
        </button>
      ))}
      <button
        type="button"
        className="review-bar-btn"
        aria-current={route.kind === 'legacy' ? 'page' : undefined}
        onClick={() => navigate({ kind: 'legacy' })}
        title="00 — Original tile-flip CV (key 0)"
      >
        00
      </button>
      <span className="review-bar-sep" aria-hidden="true" />
      <span className="review-bar-name">
        {route.kind === 'index'
          ? 'OVERVIEW'
          : route.kind === 'legacy'
            ? '00 ORIGINAL'
            : `${EDITIONS.find((e) => e.id === current)?.number} ${EDITIONS.find((e) => e.id === current)?.name}`}
      </span>
      <a
        className="review-bar-btn"
        href={route.kind === 'index' ? '?clean=1' : `${routeUrl(route)}&clean=1`}
        title="Open without review bar"
        aria-label="Open without review bar"
      >
        ×
      </a>
    </nav>
  )
}
