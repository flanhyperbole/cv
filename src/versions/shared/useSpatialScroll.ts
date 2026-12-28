import { useEffect, useRef } from 'react'

export interface SpatialScrollOptions {
  /**
   * Enable page snapping with a cubic ease-in-out tween.
   * - `number`: N evenly spaced pages (horizontal corridor / sticky stage layouts)
   * - `'sections'`: one snap target per `[data-space-section]` centre (flow layouts)
   */
  snapPages?: number | 'sections'
  /** Tween duration in ms for snap transitions. */
  snapDuration?: number
  /** Axis used to measure each section's proximity to the viewport centre. */
  axis?: 'x' | 'y'
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Scroll → spatial CSS variables, plus optional eased page snapping.
 *
 * On the root:  --p (damped, eased global progress 0..1), --p-raw,
 *               --rev (0 at first page → 1 at last page, for reversed choreography)
 * On every [data-space-section]:
 *   --sp   local progress 0..1 as the section passes through the viewport
 *   --dist signed distance of the section centre from viewport centre, in vh
 *   --near 0..1 proximity to viewport centre (1 = centred, 0 = >=1vh away)
 *
 * Motion lives in CSS custom properties driven by one damped rAF loop:
 * no React re-render per frame, and every edition can map these numbers onto
 * whichever axis or projection it wants.
 */
export function useSpatialScroll(options: SpatialScrollOptions = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const snapPages = options.snapPages
  const snapDuration = options.snapDuration ?? 640
  const axis = options.axis ?? 'y'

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

    const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

    /** Layout position unaffected by CSS 3D transforms on the section. */
    const layoutTop = (el: HTMLElement): number => {
      let top = 0
      let node: HTMLElement | null = el
      while (node) {
        top += node.offsetTop
        node = node.offsetParent as HTMLElement | null
      }
      return top
    }

    const snapTargets = (): number[] => {
      const max = maxScroll()
      const count = typeof snapPages === 'number' ? snapPages : sections.length
      if (count <= 1) return [0]
      if (typeof snapPages === 'number') {
        return Array.from({ length: count }, (_, i) => (max * i) / (count - 1))
      }
      const raw = sections.map((el) => {
        const top = layoutTop(el)
        const stage = el.querySelector<HTMLElement>('.ed-stage')
        // Align the composed stage (which can exceed section height) with the
        // viewport top rather than the geometric section centre, so headings
        // and first cards are never chopped off at a snap landing.
        const stageTop = stage
          ? top + (el.offsetHeight - stage.offsetHeight) / 2 - 48
          : top - 16
        return Math.min(max, Math.max(0, stageTop))
      })
      // Guarantee distinct, monotonically increasing landings even for short sections.
      const minGap = 40
      for (let i = 1; i < raw.length; i++) {
        if (raw[i] <= raw[i - 1] + minGap) {
          raw[i] = Math.min(max, raw[i - 1] + minGap)
        }
      }
      return raw
    }

    const read = () => {
      const max = maxScroll()
      const raw = Math.min(1, Math.max(0, window.scrollY / max))
      targetP = raw
      root.style.setProperty('--p-raw', raw.toFixed(4))
    }

    const frame = () => {
      // Ease in and out between adjacent pages so corridor/orbit motion has
      // a deliberate accel/decel profile even before the snap tween settles.
      const pages = typeof snapPages === 'number' ? snapPages : sections.length
      let easedTarget = targetP
      if (pages > 1) {
        const seg = Math.min(pages - 1, Math.max(0, targetP * (pages - 1)))
        const i = Math.min(pages - 2, Math.floor(seg))
        easedTarget = (i + easeInOut(seg - i)) / (pages - 1)
      }

      const damp = reduce.matches ? 1 : 0.2
      currentP += (easedTarget - currentP) * damp
      root.style.setProperty('--p', currentP.toFixed(4))
      root.style.setProperty('--rev', currentP.toFixed(4))

      const vh = window.innerHeight || 1
      const vw = window.innerWidth || 1
      const mid = window.scrollY + vh / 2

      for (const el of sections) {
        let dist: number
        let span: number
        if (axis === 'x') {
          const rect = el.getBoundingClientRect()
          dist = (rect.left + rect.width / 2 - vw / 2) / vw
          span = Math.max(1.2, rect.width / vw)
        } else {
          const center = layoutTop(el) + el.offsetHeight / 2
          dist = (center - mid) / vh
          span = Math.max(1.2, el.offsetHeight / vh)
        }
        const local = Math.min(1, Math.max(0, 0.5 + dist / span))
        el.style.setProperty('--sp', local.toFixed(4))
        el.style.setProperty('--dist', dist.toFixed(4))
        el.style.setProperty('--near', Math.max(0, 1 - Math.abs(dist)).toFixed(4))
      }

      raf = requestAnimationFrame(frame)
    }

    // ── eased page snapping ──────────────────────────────────────────────────
    let idleTimer = 0
    let tweenRaf = 0
    let tweening = false

    const cancelTween = () => {
      if (tweenRaf) cancelAnimationFrame(tweenRaf)
      tweenRaf = 0
      tweening = false
    }

    const tweenTo = (target: number) => {
      cancelTween()
      const start = window.scrollY
      const delta = target - start
      if (Math.abs(delta) < 2) return
      if (reduce.matches) {
        window.scrollTo(0, target)
        read()
        return
      }
      const t0 = performance.now()
      tweening = true
      const step = (now: number) => {
        const u = Math.min(1, (now - t0) / snapDuration)
        window.scrollTo(0, start + delta * easeInOut(u))
        read()
        if (u < 1) {
          tweenRaf = requestAnimationFrame(step)
        } else {
          tweening = false
          tweenRaf = 0
        }
      }
      tweenRaf = requestAnimationFrame(step)
    }

    const snapNearest = () => {
      if (!snapPages || reduce.matches || tweening) return
      const targets = snapTargets()
      const y = window.scrollY
      let nearest = targets[0]
      let best = Infinity
      for (const t of targets) {
        const d = Math.abs(t - y)
        if (d < best) {
          best = d
          nearest = t
        }
      }
      tweenTo(nearest)
    }

    const onScroll = () => {
      if (tweening) return
      read()
      if (snapPages && !reduce.matches) {
        window.clearTimeout(idleTimer)
        idleTimer = window.setTimeout(snapNearest, 110)
      }
    }

    const onUserInterrupt = () => {
      cancelTween()
      window.clearTimeout(idleTimer)
    }

    const onKey = (event: KeyboardEvent) => {
      if (!snapPages) return
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      const forward =
        event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ' || event.key === 'ArrowRight'
      const backward =
        event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'ArrowLeft'
      if (!forward && !backward) return
      event.preventDefault()
      const targets = snapTargets()
      const y = window.scrollY
      let index = targets.reduce((best, t, i) => (Math.abs(t - y) < Math.abs(targets[best] - y) ? i : best), 0)
      index = Math.min(targets.length - 1, Math.max(0, index + (forward ? 1 : -1)))
      tweenTo(targets[index])
    }

    const onResize = () => {
      measure()
      read()
    }

    measure()
    read()
    currentP = targetP
    raf = requestAnimationFrame(frame)

    const ro = new ResizeObserver(measure)
    ro.observe(root)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    if (snapPages) {
      window.addEventListener('wheel', onUserInterrupt, { passive: true })
      window.addEventListener('touchstart', onUserInterrupt, { passive: true })
      window.addEventListener('keydown', onKey)
    }

    return () => {
      cancelAnimationFrame(raf)
      cancelTween()
      window.clearTimeout(idleTimer)
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchstart', onUserInterrupt)
      window.removeEventListener('keydown', onKey)
    }
  }, [snapPages, snapDuration, axis])

  return ref
}
