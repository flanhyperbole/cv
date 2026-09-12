import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from './useReducedMotion'
import { display, updateScrollDisplay } from '../store/scroll'
import { currentTheme } from './blend'

const NOISE_GLSL = `
float morph_hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float morph_noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = mix(
    mix(morph_hash(i), morph_hash(i + vec3(1.0, 0.0, 0.0)), f.x),
    mix(morph_hash(i + vec3(0.0, 1.0, 0.0)), morph_hash(i + vec3(1.0, 1.0, 0.0)), f.x),
    f.y
  );
  float b = mix(
    mix(morph_hash(i + vec3(0.0, 0.0, 1.0)), morph_hash(i + vec3(1.0, 0.0, 1.0)), f.x),
    mix(morph_hash(i + vec3(0.0, 1.0, 1.0)), morph_hash(i + vec3(1.0, 1.0, 1.0)), f.x),
    f.y
  );
  return mix(a, b, f.z);
}
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uSpeed;
uniform float uMode;
uniform float uAnim;
`

const COMPUTE_GLSL = `
#include <begin_vertex>
{
  vec3 p = position;
  vec3 wp = p * uFreq;
  vec3 drift = vec3(0.0, uTime * uSpeed * 0.6, uTime * uSpeed * 0.25);
  float n = morph_noise(wp + drift);
  float h = 0.0;
  if (uMode < 0.5) {
    h = pow(max(n - 0.42, 0.0), 3.0) * 5.0;
  } else if (uMode < 1.5) {
    h = (n - 0.5) * 1.8;
  } else if (uMode < 2.5) {
    h = pow(abs(sin(n * 16.0 + uTime * 0.8 * uSpeed)), 7.0) * 1.1;
  } else {
    h = (morph_hash(floor(wp * 1.6 + vec3(uTime * uSpeed * 0.5))) - 0.5) * 2.4;
  }
  transformed += normal * (h * uAmp * uAnim * 0.6);
}
`

function makeMaterial(): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: '#38e1ff',
    emissive: '#0aa6d6',
    emissiveIntensity: 0.85,
    metalness: 0.3,
    roughness: 0.25,
  })

  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.9 },
    uFreq: { value: 2.4 },
    uSpeed: { value: 0.6 },
    uMode: { value: 0 },
    uAnim: { value: 1 },
  }

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = NOISE_GLSL + '\n' + shader.vertexShader
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      COMPUTE_GLSL,
    )
  }
  material.customProgramCacheKey = () => 'morphic-sculpture'
  material.userData.uniforms = uniforms
  return material
}

export function Sculpture() {
  const reduced = useReducedMotion()
  const group = useRef<THREE.Group>(null)
  const wire = useRef<THREE.Mesh>(null)
  const wireMat = useRef<THREE.MeshStandardMaterial>(null)
  const ringA = useRef<THREE.MeshBasicMaterial>(null)
  const ringB = useRef<THREE.MeshBasicMaterial>(null)
  const material = useMemo(() => makeMaterial(), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    updateScrollDisplay(dt)
    const theme = currentTheme()
    const u = material.userData.uniforms as Record<string, { value: number }>

    // oxlint-disable-next-line react/immutability -- frame-loop material updates are the R3F pattern
    u.uTime.value += dt * (reduced ? 0 : 0.6)
    u.uAmp.value = THREE.MathUtils.damp(u.uAmp.value, theme.amplitude, 6, dt)
    u.uFreq.value = THREE.MathUtils.damp(u.uFreq.value, theme.frequency, 6, dt)
    u.uSpeed.value = THREE.MathUtils.damp(u.uSpeed.value, theme.speed, 6, dt)
    u.uMode.value = THREE.MathUtils.damp(u.uMode.value, theme.mode, 5, dt)
    u.uAnim.value = THREE.MathUtils.damp(u.uAnim.value, reduced ? 0 : 1, 3, dt)

    // oxlint-disable-next-line react/immutability -- shared material mutated in the frame loop
    material.color.lerp(theme.color, 1 - Math.exp(-dt * 5))
    material.emissive.lerp(theme.emissive, 1 - Math.exp(-dt * 5))
    // oxlint-disable-next-line react/immutability -- shared material mutated in the frame loop
    material.emissiveIntensity = 0.85 + display.kick * 1.2

    if (wireMat.current) wireMat.current.color.lerp(theme.color, 1 - Math.exp(-dt * 5))
    if (ringA.current) ringA.current.color.lerp(theme.color, 1 - Math.exp(-dt * 5))
    if (ringB.current) ringB.current.color.lerp(theme.emissive, 1 - Math.exp(-dt * 5))

    if (group.current) {
      if (reduced) {
        group.current.rotation.set(0, 0, 0)
        group.current.scale.setScalar(0.85)
      } else {
        const spin = 0.1 + display.kick * 5
        group.current.rotation.y += dt * spin
        group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.22
        group.current.scale.setScalar(0.85 * (1 + display.kick * 0.05))
      }
    }
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1, 3]} />
        <primitive object={material} attach="material" />
      </mesh>

      <mesh ref={wire} scale={1.04}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          ref={wireMat}
          wireframe
          transparent
          opacity={0.08}
          color="#ffffff"
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.32, 1.34, 96]} />
        <meshBasicMaterial
          ref={ringA}
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          color="#38e1ff"
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0.6, 0.3]}>
        <ringGeometry args={[1.62, 1.64, 96]} />
        <meshBasicMaterial
          ref={ringB}
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          color="#0aa6d6"
        />
      </mesh>
    </group>
  )
}