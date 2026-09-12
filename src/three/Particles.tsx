import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { display } from '../store/scroll'
import { currentTheme } from './blend'

const COUNT = 900

function makePositions(): Float32Array {
  const arr = new Float32Array(COUNT * 3)
  for (let i = 0; i < COUNT; i++) {
    const r = 2.4 + Math.pow(Math.random(), 0.7) * 2.4
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    arr[i * 3 + 2] = r * Math.cos(phi)
  }
  return arr
}

export function Particles() {
  const ref = useRef<THREE.Points>(null)
  const mat = useRef<THREE.PointsMaterial>(null)

  const positions = useMemo(() => makePositions(), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const theme = currentTheme()
    if (mat.current) {
      mat.current.color.lerp(theme.color, 1 - Math.exp(-dt * 4))
      mat.current.opacity = 0.5 + display.kick * 0.35
      mat.current.size = 0.025 + display.kick * 0.01
    }
    if (ref.current && display.kick > 0.05) {
      const pulse = 1 + display.kick * 0.15
      ref.current.scale.setScalar(pulse)
    }
    if (ref.current) {
      ref.current.rotation.y += dt * 0.02
      ref.current.rotation.x += dt * 0.008
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={mat}
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        color="#38e1ff"
      />
    </points>
  )
}