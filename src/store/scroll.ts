import { create } from 'zustand'
import * as THREE from 'three'

export interface ScrollMetrics {
  segments: { id: string; top: number; bottom: number }[]
  total: number
}

export type Segment = { id: string; top: number; bottom: number }

interface ScrollState {
  t: number
  metrics: ScrollMetrics | null
  setT: (t: number) => void
  setMetrics: (m: ScrollMetrics) => void
}

export const useScrollStore = create<ScrollState>((set) => ({
  t: 0,
  metrics: null,
  setT: (t) => set({ t }),
  setMetrics: (metrics) => set({ metrics }),
}))

/**
 * Shared, damped display state consumed by all 3D actors.
 * `updateScrollDisplay` is called once per frame by the sculpture so that
 * every consumer sees the exact same interpolated progress.
 */
export const display = {
  value: 0,
  index: 0,
  weights: [] as number[],
  kick: 0,
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function smooth(v: number): number {
  const t = clamp01(v)
  return t * t * (3 - 2 * t)
}

/**
 * Split scroll progress [0,1] into per-section weights.
 *
 * Each boundary between sections takes part in the transition when it crosses
 * the viewport centre: the weight favours the section being scrolled toward, so
 * the sculpture is fully "new" by the time that section's content is on screen.
 * A blend window of ~±0.3 viewport heights around the boundary keeps the change
 * readable without feeling jerky.
 */
export function sectionWeights(
  segments: Segment[],
  t: number,
  viewport = typeof window === 'undefined' ? 800 : window.innerHeight,
): { index: number; weights: number[] } {
  const n = segments.length
  if (n === 0) return { index: 0, weights: [1] }

  const content = segments[n - 1].bottom
  const px = clamp01(t) * Math.max(1, content)
  const windowPx = Math.max(1, viewport * 0.6)

  const blendFrom = (boundary: number) => clamp01(0.5 + (px - boundary) / windowPx)

  const weights = new Array(n).fill(0)
  for (let k = 0; k < n; k++) {
    const entered = k === 0 ? 1 : smooth(blendFrom(segments[k].top))
    const exiting = k === n - 1 ? 1 : 1 - smooth(blendFrom(segments[k].bottom))
    weights[k] = entered * exiting
  }

  let index = 0
  for (let k = 1; k < n; k++) if (weights[k] > weights[index]) index = k

  return { index, weights }
}

export function updateScrollDisplay(dt: number): void {
  const { t, metrics } = useScrollStore.getState()
  display.value = THREE.MathUtils.damp(display.value, t, 6, dt)

  const { index, weights } = sectionWeights(metrics?.segments ?? [], display.value)
  if (index !== display.index) display.kick = 1
  display.index = index
  display.weights = weights
  display.kick = Math.max(0, display.kick - dt * 1.6)
}

/** Recompute segment bounds from the live DOM (used after resize/content change). */
export function measureSegments(): ScrollMetrics | null {
  const els = Array.from(document.querySelectorAll<HTMLElement>('section[data-section]'))
  if (els.length === 0) return null

  const scrollY = window.scrollY
  const rows = els.map((el) => {
    const rect = el.getBoundingClientRect()
    return {
      id: el.id,
      top: rect.top + scrollY,
      bottom: rect.top + scrollY + rect.height,
    }
  })

  const firstTop = rows[0].top
  for (const r of rows) {
    r.top -= firstTop
    r.bottom -= firstTop
  }

  return {
    segments: rows,
    total: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
  }
}