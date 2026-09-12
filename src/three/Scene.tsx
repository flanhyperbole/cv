import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useRef } from 'react'
import * as THREE from 'three'
import { display as scrollDisplay } from '../store/scroll'
import { currentTheme } from './blend'
import { Particles } from './Particles'
import { Sculpture } from './Sculpture'

function CameraRig() {
  const lookAt = useRef(new THREE.Vector3(0, 0, 0))
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const { camera, pointer } = state
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.4, 3, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.25, 3, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 5 - scrollDisplay.value * 0.5, 2, dt)
    camera.lookAt(lookAt.current)
  })
  return null
}

function AccentLight() {
  const ref = useRef<THREE.PointLight>(null)
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const theme = currentTheme()
    if (ref.current) {
      ref.current.color.lerp(theme.color, 1 - Math.exp(-dt * 4))
      ref.current.intensity = 1.2 + scrollDisplay.kick * 1.5
    }
  })
  return <pointLight ref={ref} position={[-3, 2, 3]} intensity={1.2} color="#38e1ff" />
}

export function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <directionalLight position={[-4, -3, -4]} intensity={0.5} color="#88a0ff" />
      <pointLight position={[3, 2, 3]} intensity={0.8} />
      <AccentLight />

      <Sculpture />
      <Particles />
      <CameraRig />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={1.0}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
          radius={0.75}
        />
      </EffectComposer>
    </>
  )
}