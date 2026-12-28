import { Canvas } from '@react-three/fiber'
import { Component, type ReactNode } from 'react'
import { useScrollProgress } from '../../three/useScrollProgress'
import { Scene } from '../../three/Scene'
import { SectionNav, ScrollProgressBar } from '../../components/SectionNav'
import { Hero } from '../../components/sections/Hero'
import { Skills } from '../../components/sections/Skills'
import { Experience } from '../../components/sections/Experience'
import { Contact } from '../../components/sections/Contact'
import './legacy.css'

class CanvasGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <div className="no-webgl" aria-hidden="true" /> : this.props.children
  }
}

export default function LegacyApp() {
  useScrollProgress()

  return (
    <div className="app edition-legacy">
      <CanvasGuard>
        <div className="cv-layer" aria-hidden="true">
          <Canvas
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            camera={{ position: [0, 0, 5], fov: 45 }}
          >
            <Scene />
          </Canvas>
        </div>
      </CanvasGuard>

      <ScrollProgressBar />
      <SectionNav />

      <main className="sections">
        <Hero />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
