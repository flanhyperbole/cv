import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SectionTheme } from '../types'
import { useReducedMotion } from './useReducedMotion'
import { display } from '../store/scroll'

const MARGIN = 1.4
const ZOOM_AMOUNT = 0.1

interface BackgroundPlaneProps {
  index: number
  theme: SectionTheme
  texture: THREE.Texture
}

export function BackgroundPlane({ index, theme, texture }: BackgroundPlaneProps) {
  const reduced = useReducedMotion()
  const mesh = useRef<THREE.Mesh>(null)
  const mat = useRef<THREE.MeshBasicMaterial>(null)
  const viewport = useThree((s) => s.viewport)
  const phase = index * 1.7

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
  }, [texture])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const weight = display.weights[index] ?? 0
    const time = state.clock.elapsedTime

    if (mat.current) {
      mat.current.opacity = weight
      mat.current.color.lerp(targetColour, 1 - Math.exp(-dt * 3))
    }

    if (mesh.current) {
      mesh.current.visible = weight > 0.002
      // Cover-fit the viewport while preserving the image's aspect ratio.
      const img = texture.image as { width?: number; height?: number } | undefined
      const aspect = img?.width && img?.height ? img.width / img.height : 1
      const fitW = viewport.width * MARGIN
      const fitH = viewport.height * MARGIN
      const cover = Math.max(fitH, fitW / aspect)
      const zoom = reduced ? 1 : 1 + ZOOM_AMOUNT * (0.5 + 0.5 * Math.sin(time * 0.05 + phase))
      const scW = cover * aspect * zoom
      const scH = cover * zoom
      mesh.current.scale.set(scW, scH, 1)
      mesh.current.position.x = theme.centerX || reduced
        ? 0
        : Math.sin(time * 0.07 + phase) * viewport.width * 0.04
      const aligned = theme.alignTop ?? 0
      if (aligned > 0) {
        const centreY = reduced
          ? 0
          : Math.cos(time * 0.05 + phase) * viewport.height * 0.04
        const topY = viewport.height / 2 - scH / 2
        mesh.current.position.y = centreY + (topY - centreY) * aligned
      } else if (reduced) {
        mesh.current.position.y = 0
      } else {
        mesh.current.position.y = Math.cos(time * 0.05 + phase) * viewport.height * 0.04
      }
    }
  })

  return (
    <mesh ref={mesh} renderOrder={index}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        ref={mat}
        map={texture}
        transparent
        depthWrite={false}
        opacity={0}
        color="#ffffff"
        toneMapped={false}
      />
    </mesh>
  )
}