import * as THREE from 'three'
import { MODE_INDEX, SECTIONS } from '../theme'
import { display } from '../store/scroll'

export interface BlendedTheme {
  color: THREE.Color
  emissive: THREE.Color
  mode: number
  amplitude: number
  frequency: number
  speed: number
  index: number
}

const tmpColor = { color: new THREE.Color(), emissive: new THREE.Color() }
const finalTheme: BlendedTheme = {
  color: new THREE.Color(),
  emissive: new THREE.Color(),
  mode: 0,
  amplitude: 0.7,
  frequency: 2,
  speed: 0.6,
  index: 0,
}

/** Deterministic per-section blended target computed from the shared display state. */
export function currentTheme(): BlendedTheme {
  const weights = display.weights
  const count = SECTIONS.length
  if (weights.length !== count) {
    const s = SECTIONS[0]
    finalTheme.color.set(s.accent)
    finalTheme.emissive.set(s.emissive)
    finalTheme.mode = MODE_INDEX[s.mode]
    finalTheme.amplitude = s.amplitude
    finalTheme.frequency = s.frequency
    finalTheme.speed = s.speed
    finalTheme.index = 0
    return finalTheme
  }

  tmpColor.color.set(SECTIONS[0].accent).multiplyScalar(0)
  tmpColor.emissive.set(SECTIONS[0].emissive).multiplyScalar(0)
  const out = { ...finalTheme, index: display.index }
  out.amplitude = 0
  out.frequency = 0
  out.speed = 0
  out.mode = 0

  for (let i = 0; i < count; i++) {
    const w = weights[i]
    if (w <= 0.0001) continue
    const s = SECTIONS[i]
    tmpColor.color.add(new THREE.Color(s.accent).multiplyScalar(w))
    tmpColor.emissive.add(new THREE.Color(s.emissive).multiplyScalar(w))
    out.amplitude += s.amplitude * w
    out.frequency += s.frequency * w
    out.speed += s.speed * w
    out.mode += MODE_INDEX[s.mode] * w
  }

  out.color.copy(tmpColor.color)
  out.emissive.copy(tmpColor.emissive)
  return out
}