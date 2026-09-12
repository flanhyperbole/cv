import { useEffect } from 'react'
import { clamp01, measureSegments, useScrollStore } from '../store/scroll'

/**
 * Bridges the DOM scroll position into the shared scroll store.
 * Measures section positions once content/layout settles, then keeps
 * publishing `t` (0..1) on scroll/resize.
 *
 * `t` is derived from the document position of the viewport centre, so the
 * 3D sculpture that sits at the screen centre tracks the content point the
 * viewer is actually reading.
 */
export function useScrollProgress(): void {
  const setT = useScrollStore((s) => s.setT)
  const setMetrics = useScrollStore((s) => s.setMetrics)

  useEffect(() => {
    const measure = () => {
      const metrics = measureSegments()
      if (metrics) setMetrics(metrics)
    }

    const onScroll = () => {
      const metrics = useScrollStore.getState().metrics
      if (metrics && metrics.segments.length) {
        const content = metrics.segments[metrics.segments.length - 1].bottom
        setT(clamp01((window.scrollY + window.innerHeight / 2) / content))
      } else {
        const total = document.documentElement.scrollHeight - window.innerHeight
        setT(total > 0 ? clamp01(window.scrollY / total) : 0)
      }
    }

    const ro = new ResizeObserver(measure)
    ro.observe(document.body)

    measure()
    onScroll()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [setT, setMetrics])
}