import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'

const PARTICLE_COUNT = 1400

/** Gerado uma vez no módulo (evita Math.random durante render). */
function buildParticlePositions(): Float32Array {
  const pos = new Float32Array(PARTICLE_COUNT * 3)
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const u = Math.random()
    const v = Math.random()
    const theta = 2 * Math.PI * u
    const phi = Math.acos(2 * v - 1)
    const r = 1.82 + Math.random() * 0.35
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    pos[i * 3 + 2] = r * Math.cos(phi)
  }
  return pos
}

const PARTICLE_POSITIONS = buildParticlePositions()

function ParticleGlobe() {
  const pointsRef = useRef<THREE.Points>(null)
  const groupRef = useRef<THREE.Group>(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const copy = new Float32Array(PARTICLE_POSITIONS)
    geo.setAttribute('position', new THREE.BufferAttribute(copy, 3))
    return geo
  }, [])

  useFrame((state) => {
    const g = groupRef.current
    const p = pointsRef.current
    if (!g || !p) return
    const t = state.clock.elapsedTime
    g.rotation.y = t * 0.055 + mouse.current.x * 0.12
    g.rotation.x = Math.sin(t * 0.09) * 0.06 + mouse.current.y * 0.08
    p.rotation.y = t * 0.02
  })

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          size={0.038}
          color="#22d3ee"
          transparent
          opacity={0.88}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <mesh>
        <sphereGeometry args={[2.15, 40, 40]} />
        <meshBasicMaterial color="#0a66c2" wireframe transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  )
}

export function CyberScene() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <ParticleGlobe />
      <Stars radius={90} depth={45} count={3500} factor={2.5} saturation={0} fade speed={0.35} />
    </>
  )
}
