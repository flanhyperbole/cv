import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SectionTheme } from '../types'
import { useReducedMotion } from './useReducedMotion'
import { display } from '../store/scroll'

const MARGIN = 1.4
const ZOOM_AMOUNT = 0.1

const COLS = 6
const ROWS = 4
const TILE_COUNT = COLS * ROWS
const FLIP_ANGLE = THREE.MathUtils.degToRad(120)
const SPREAD = 0.6

function buildTileGeometries(): THREE.BufferGeometry[] {
  const geoms: THREE.BufferGeometry[] = []
  const w = 1 / COLS
  const h = 1 / ROWS
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const u0 = col / COLS
      const u1 = (col + 1) / COLS
      const v0 = row / ROWS
      const v1 = (row + 1) / ROWS
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [-w / 2, h / 2, 0, w / 2, h / 2, 0, -w / 2, -h / 2, 0, w / 2, -h / 2, 0],
          3,
        ),
      )
      geometry.setAttribute(
        'uv',
        new THREE.Float32BufferAttribute([u0, v1, u1, v1, u0, v0, u1, v0], 2),
      )
      geometry.setIndex([0, 2, 1, 2, 3, 1])
      geoms.push(geometry)
    }
  }
  return geoms
}

const TILE_GEOMETRIES = buildTileGeometries()

function tileStagger(i: number): number {
  const row = (i / COLS) | 0
  const col = i % COLS
  const line = row * COLS + (row % 2 === 0 ? col : COLS - 1 - col)
  return TILE_COUNT > 1 ? line / (TILE_COUNT - 1) : 0
}

interface BackgroundPlaneProps {
  index: number
  theme: SectionTheme
  texture: THREE.Texture
}

export function BackgroundPlane({ index, theme, texture }: BackgroundPlaneProps) {
  const reduced = useReducedMotion()
  const group = useRef<THREE.Group>(null)
  const tiles = useRef<(THREE.Mesh | null)[]>([])
  const prevWeights = useRef<number[]>([])
  const viewport = useThree((s) => s.viewport)
  const phase = index * 1.7

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        opacity: 0,
        color: '#ffffff',
        toneMapped: false,
      }),
    [texture],
  )
  const materialRef = useRef(material)

  // Subtle tint: mostly the photo, nudged toward the section accent.
  const targetColour = useMemo(
    () => new THREE.Color('#ffffff').lerp(new THREE.Color(theme.accent), theme.tint),
    [theme.accent, theme.tint],
  )

  useEffect(() => {
    // oxlint-disable-next-line react/immutability -- texture is owned by the useTexture cache
    texture.colorSpace = THREE.SRGBColorSpace
    // oxlint-disable-next-line react/immutability -- texture is owned by the useTexture cache
    texture.anisotropy = 8
    // oxlint-disable-next-line react/immutability -- texture is owned by the useTexture cache
    texture.needsUpdate = true
  }, [texture, material])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const weights = display.weights
    const weight = weights[index] ?? 0
    const prev = prevWeights.current[index] ?? weight
    prevWeights.current = weights.slice()

    const leaving = weight < prev - 1e-4
    const p = 1 - weight
    const time = state.clock.elapsedTime

    materialRef.current.opacity = reduced ? weight : leaving ? 1 : weight
    materialRef.current.color.lerp(targetColour, 1 - Math.exp(-dt * 3))

    if (group.current) {
      group.current.visible = weight > 0.002
      // Cover-fit the viewport while preserving the image's aspect ratio.
      const img = texture.image as { width?: number; height?: number } | undefined
      const aspect = img?.width && img?.height ? img.width / img.height : 1
      const fitW = viewport.width * MARGIN
      const fitH = viewport.height * MARGIN
      const cover = Math.max(fitH, fitW / aspect)
      const zoom = reduced ? 1 : 1 + ZOOM_AMOUNT * (0.5 + 0.5 * Math.sin(time * 0.05 + phase))
      const scW = cover * aspect * zoom
      const scH = cover * zoom
      group.current.scale.set(scW, scH, 1)
      group.current.position.x = theme.centerX || reduced
        ? 0
        : Math.sin(time * 0.07 + phase) * viewport.width * 0.04
      const aligned = theme.alignTop ?? 0
      if (aligned > 0) {
        const centreY = reduced
          ? 0
          : Math.cos(time * 0.05 + phase) * viewport.height * 0.04
        const topY = viewport.height / 2 - scH / 2
        group.current.position.y = centreY + (topY - centreY) * aligned
      } else if (reduced) {
        group.current.position.y = 0
      } else {
        group.current.position.y = Math.cos(time * 0.05 + phase) * viewport.height * 0.04
      }
    }

    for (let i = 0; i < TILE_COUNT; i++) {
      const mesh = tiles.current[i]
      if (!mesh) continue
      let target = 0
      if (!reduced && leaving) {
        const s = tileStagger(i)
        const inv = THREE.MathUtils.clamp((p - s * SPREAD) / (1 - SPREAD), 0, 1)
        target = FLIP_ANGLE * (1 - Math.pow(1 - inv, 3))
      }
      mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, target, 9, dt)
    }
  })

  return (
    <group ref={group}>
      {Array.from({ length: TILE_COUNT }, (_, i) => {
        const col = i % COLS
        const row = (i / COLS) | 0
        const x = (col + 0.5) / COLS - 0.5
        const y = (row + 0.5) / ROWS - 0.5
        return (
          <mesh
            key={i}
            ref={(m) => {
              tiles.current[i] = m
            }}
            position={[x, y, -index * 0.001]}
            geometry={TILE_GEOMETRIES[i]}
            material={material}
            renderOrder={index}
          />
        )
      })}
    </group>
  )
}