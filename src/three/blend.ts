import * as THREE from 'three'
import { SECTIONS } from '../theme'
import { display } from '../store/scroll'

export interface BlendedTheme {
  color: THREE.Color
  emissive: THREE.Color
  index: number
}

const finalTheme: BlendedTheme = {
  color: new THREE.Color(),
  emissive: new THREE.Color(),
  index: 0,
}

/**
 * Accent colour blended by the shared scroll weights — used by the ambient
 * light and overlay tint so the whole scene stays in the current section's
 * palette even though backgrounds are now images.
 */
export function currentTheme(): BlendedTheme {
  const weights = display.weights
  const count = SECTIONS.length
  const color = new THREE.Color(0)
  const emissive = new THREE.Color(0)

  if (weights.length === count) {
    for (let i = 0; i < count; i++) {
      const w = weights[i]
      if (w <= 0.0001) continue
      color.add(new THREE.Color(SECTIONS[i].accent).multiplyScalar(w))
      emissive.add(new THREE.Color(SECTIONS[i].emissive).multiplyScalar(w))
    }
  }

  if (color.r + color.g + color.b === 0) {
    color.set(SECTIONS[0].accent)
    emissive.set(SECTIONS[0].emissive)
  }

  finalTheme.color.copy(color)
  finalTheme.emissive.copy(emissive)
  finalTheme.index = display.index
  return finalTheme
}