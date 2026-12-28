import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { IndexGallery } from './components/IndexGallery'
import { ReviewBar } from './components/ReviewBar'
import { EDITIONS, parseRoute, routeUrl, type Route } from './versions/registry'

const Brutalist = lazy(() => import('./versions/brutalist/Edition'))
const Manga = lazy(() => import('./versions/manga/Edition'))
const Zine = lazy(() => import('./versions/zine/Edition'))
const Cubism = lazy(() => import('./versions/cubism/Edition'))
const Health = lazy(() => import('./versions/health/Edition'))
const Legacy = lazy(() => import('./versions/legacy/LegacyApp'))

function EditionView({ route }: { route: Route }) {
  if (route.kind === 'legacy') return <Legacy />
  if (route.kind === 'edition') {
    switch (route.id) {
      case 'brutalist':
        return <Brutalist />
      case 'manga':
        return <Manga />
      case 'zine':
        return <Zine />
      case 'cubism':
        return <Cubism />
      case 'health':
        return <Health />
    }
  }
  return <IndexGallery navigate={() => {}} />
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseRoute)
  const clean = new URLSearchParams(window.location.search).has('clean')

  const navigate = useCallback((next: Route) => {
    const url = routeUrl(next)
    window.history.pushState(null, '', url)
    window.scrollTo(0, 0)
    setRoute(next)
  }, [])

  useEffect(() => {
    const onPop = () => {
      window.scrollTo(0, 0)
      setRoute(parseRoute())
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const el = event.target as HTMLElement | null
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return
      const k = event.key.toLowerCase()
      if (k === 'i') navigate({ kind: 'index' })
      else if (k === '0') navigate({ kind: 'legacy' })
      else if (k >= '1' && k <= '5') {
        const e = EDITIONS[Number(k) - 1]
        navigate({ kind: 'edition', id: e.id })
      }
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('keydown', onKey)
    }
  }, [navigate])

  useEffect(() => {
    document.documentElement.dataset.edition = route.kind === 'index' ? 'index' : route.kind === 'legacy' ? 'legacy' : route.id
    document.title =
      route.kind === 'index'
        ? 'CV — Five Editions'
        : route.kind === 'legacy'
          ? 'CV — 00 Original'
          : `CV — ${EDITIONS.find((e) => e.id === route.id)?.number} ${EDITIONS.find((e) => e.id === route.id)?.name}`
  }, [route])

  return (
    <>
      <Suspense fallback={<div className="edition-loading">…</div>}>
        <EditionView route={route} />
      </Suspense>
      {!clean && <ReviewBar route={route} navigate={navigate} />}
    </>
  )
}
