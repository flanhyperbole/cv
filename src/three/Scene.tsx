import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'
import { SECTIONS } from '../theme'
import { display as scrollDisplay, updateScrollDisplay } from '../store/scroll'
import { BackgroundPlane } from './BackgroundPlane'

function ScrollDriver() {
  useFrame((_, delta) => {
    updateScrollDisplay(Math.min(delta, 0.05))
  })
  return null
}

function CameraRig() {
  const lookAt = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const { camera, pointer } = state
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.3, 3, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.2, 3, dt)
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      5 - scrollDisplay.value * 0.5,
      2,
      dt,
    )
    camera.lookAt(lookAt.current)
  })

  return null
}

function Backdrop() {
  const textures = useTexture(SECTIONS.map((s) => s.image)) as THREE.Texture[]

  return (
    <>
      {SECTIONS.map((section, index) => (
        <BackgroundPlane
          key={section.id}
          index={index}
          theme={section}
          texture={textures[index]}
        />
      ))}
    </>
  )
}

export function Scene() {
  return (
    <>
      <ScrollDriver />
      <Suspense fallback={null}>
        <Backdrop />
      </Suspense>
      <CameraRig />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.7}
          luminanceThreshold={0.65}
          luminanceSmoothing={0.9}
          mipmapBlur
          radius={0.6}
        />
      </EffectComposer>
    </>
  )
}