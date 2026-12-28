import { useEffect, useRef } from 'react'

/**
 * Scroll → spatial CSS variables.
 *
 * On the root:  --p (damped global progress 0..1), --p-raw
 * On every [data-space-section]:
 *   --sp   local progress 0..1 as the section passes through the viewport
 *   --dist signed distance of the section centre from viewport centre, in vh
 *   --near 0..1 proximity to viewport centre (1 = centred, 0 = >=1vh away)
 *
 * Motion lives in CSS custom properties driven by one damped rAF loop:
 * no React re-render per frame, and every edition can map these numbers onto
 * whichever axis or projection it wants.
 */
export function useSpatialScroll() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    let sections: HTMLElement[] = []
    let targetP = 0
    let currentP = 0
    let raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    const measure = () => {
      sections = Array.from(root.querySelectorAll<HTMLElement>('[data-space-section]'))
    }

    const read = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      targetP = Math.min(1, Math.max(0, window.scrollY / max))
      root.style.setProperty('--p-raw', targetP.toFixed(4))
    }

    const frame = () => {
      const damp = reduce.matches ? 1 : 0.11
      currentP += (targetP - currentP) * damp
      root.style.setProperty('--p', currentP.toFixed(4))

      const vh = window.innerHeight || 1
      const mid = window.scrollY + vh / 2

      for (const el of sections) {
        const rect = el.getBoundingClientRect()
        const top = rect.top + window.scrollY
        const center = top + rect.height / 2
        const dist = (center - mid) / vh
        const span = Math.max(1.2, rect.height / vh)
        const local = Math.min(1, Math.max(0, 0.5 + dist / span))
        el.style.setProperty('--sp', local.toFixed(4))
        el.style.setProperty('--dist', dist.toFixed(4))
        el.style.setProperty('--near', Math.max(0, 1 - Math.abs(dist)).toFixed(4))
      }

      raf = requestAnimationFrame(frame)
    }

    measure()
    read()
    currentP = targetP
    raf = requestAnimationFrame(frame)

    const onResize = () => {
      measure()
      read()
    }

    const ro = new ResizeObserver(measure)
    ro.observe(root)
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return ref
}
