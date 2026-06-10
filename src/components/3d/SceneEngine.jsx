import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Line } from '@react-three/drei'
import { scrollState, prefersReducedMotion } from '../../lib/scrollState'

/* ------------------------------------------------------------------ */
/* Scroll-bound camera engine                                          */
/* ------------------------------------------------------------------ */

// One keyframe per section. scrollState.progress (0→1, written by the GSAP
// ScrollTrigger in useScrollProgress) is mapped across these and the camera
// is eased toward the interpolated pose with frame-rate independent damping.
const KEYFRAMES = [
  { pos: new THREE.Vector3(0, 15, 64), target: new THREE.Vector3(0, 11, 0) }, // Hero — far panoramic
  { pos: new THREE.Vector3(8.5, 14.5, 12), target: new THREE.Vector3(0, 12.5, 0) }, // Homes — nacelle close-up
  { pos: new THREE.Vector3(-36, 2.5, -20), target: new THREE.Vector3(22, 10, -50) }, // Manufacturing — low profile pan
  { pos: new THREE.Vector3(0, 105, 85), target: new THREE.Vector3(0, 0, -28) }, // Economy — bird's-eye
]

const SECTIONS = KEYFRAMES.length - 1

// Section-space coordinate: 0=hero … 3=economy
const sectionSpace = () => scrollState.progress * SECTIONS

// 1 at the given section, fading to 0 one section away
const proximity = (s, center) => Math.max(0, 1 - Math.abs(s - center))

const smoothstep = (t) => t * t * (3 - 2 * t)

function CameraRig() {
  const { camera } = useThree()
  const look = useRef(new THREE.Vector3().copy(KEYFRAMES[0].target))
  const desiredPos = useRef(new THREE.Vector3())
  const desiredTgt = useRef(new THREE.Vector3())

  useFrame(({ clock }, delta) => {
    const s = sectionSpace()
    const i = Math.min(Math.floor(s), SECTIONS - 1)
    const t = smoothstep(s - i)

    desiredPos.current.lerpVectors(KEYFRAMES[i].pos, KEYFRAMES[i + 1].pos, t)
    desiredTgt.current.lerpVectors(KEYFRAMES[i].target, KEYFRAMES[i + 1].target, t)

    // Gentle idle drift so the shot never feels frozen
    if (!prefersReducedMotion) {
      const tt = clock.elapsedTime
      desiredPos.current.x += Math.sin(tt * 0.22) * 0.6
      desiredPos.current.y += Math.sin(tt * 0.31) * 0.3
    }

    // Frame-rate independent exponential damping — no stutter, no snapping
    const k = 1 - Math.exp(-delta * 3.4)
    camera.position.lerp(desiredPos.current, k)
    look.current.lerp(desiredTgt.current, k)
    camera.lookAt(look.current)
  })

  return null
}

/* ------------------------------------------------------------------ */
/* Wind turbines                                                       */
/* ------------------------------------------------------------------ */

function TurbineBlade({ length = 7 }) {
  const geo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.quadraticCurveTo(0.34, length * 0.3, 0.16, length * 0.72)
    shape.lineTo(0.03, length)
    shape.lineTo(-0.03, length)
    shape.lineTo(-0.16, length * 0.72)
    shape.quadraticCurveTo(-0.34, length * 0.3, 0, 0)
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: false })
    g.translate(0, 0, -0.035)
    return g
  }, [length])

  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color="#dfeaf2" metalness={0.35} roughness={0.45} />
    </mesh>
  )
}

function Turbine({
  position,
  height = 14,
  bladeLength = 7,
  speed = 0.9,
  // Synced turbines share speed + phase so a whole array rotates in lockstep
  synced = false,
}) {
  const rotor = useRef()
  const beacon = useRef()
  const angle = useRef(synced ? 0 : Math.random() * Math.PI * 2)

  useFrame(({ clock }, delta) => {
    // Baseline spin, boosted to high speed while the Manufacturing section
    // (section index 2) is in view.
    const boost = 1 + proximity(sectionSpace(), 2) * 2.2
    const motion = prefersReducedMotion ? 0.15 : 1
    angle.current += delta * speed * boost * motion
    if (rotor.current) rotor.current.rotation.z = angle.current
    if (beacon.current) {
      beacon.current.material.opacity = 0.45 + Math.sin(clock.elapsedTime * 2.2) * 0.35
    }
  })

  return (
    <group position={position}>
      {/* Monopile foundation */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.55, 0.75, 3, 12]} />
        <meshStandardMaterial color="#5c7287" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.22, 16]} />
        <meshStandardMaterial color="#8fa6ba" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Tower */}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.22, 0.46, height, 10]} />
        <meshStandardMaterial color="#b9cad8" metalness={0.55} roughness={0.35} />
      </mesh>

      {/* Nacelle */}
      <mesh position={[0, height, 0.25]}>
        <boxGeometry args={[0.85, 0.7, 1.7]} />
        <meshStandardMaterial color="#cfdde9" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Beacon light on the nacelle */}
      <mesh ref={beacon} position={[0, height + 0.45, 0.25]}>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
      </mesh>

      {/* Hub + blades — rotor spins around its local Z axis */}
      <group ref={rotor} position={[0, height, 1.18]}>
        <mesh>
          <sphereGeometry args={[0.32, 16, 16]} />
          <meshStandardMaterial color="#e8f2f8" metalness={0.6} roughness={0.25} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
            <TurbineBlade length={bladeLength} />
          </group>
        ))}
      </group>

      {/* Cyan halo on the waterline */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 1.15, 32]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

// The 3 hero turbines framed in section 0/1
const HERO_TURBINES = [
  { position: [-16, 0, -8], height: 13, bladeLength: 6.5, speed: 0.85 },
  { position: [0, 0, 0], height: 14, bladeLength: 7, speed: 0.95 },
  { position: [15, 0, -14], height: 12.5, bladeLength: 6.2, speed: 0.8 },
]

// Deep-water industrial array swept across in section 2 — synchronized rotation
const FAR_X = [-49, -35, -21, -7, 7, 21, 35, 49]
const FAR_TURBINES = FAR_X.map((x) => ({ position: [x, 0, -48] }))

/* ------------------------------------------------------------------ */
/* Geometric ocean                                                     */
/* ------------------------------------------------------------------ */

function Ocean() {
  const mesh = useRef()
  const geo = useMemo(() => new THREE.PlaneGeometry(380, 380, 88, 88), [])

  useFrame(({ clock }) => {
    const t = prefersReducedMotion ? 0 : clock.elapsedTime
    const pos = mesh.current.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      pos.setZ(
        i,
        Math.sin(x * 0.12 + t * 0.7) * 0.42 +
          Math.cos(y * 0.09 + t * 0.45) * 0.3 +
          Math.sin((x + y) * 0.05 + t * 0.3) * 0.22
      )
    }
    pos.needsUpdate = true
    mesh.current.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={mesh} geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
      <meshStandardMaterial
        color="#0b2231"
        emissive="#041019"
        metalness={0.55}
        roughness={0.42}
        flatShading
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* Homes — glowing energy stream down the hero turbine                 */
/* ------------------------------------------------------------------ */

function EnergyStream({ height = 14 }) {
  const group = useRef()
  const columnMat = useRef()
  const ringMat = useRef()
  const cableMat = useRef()
  const discMat = useRef()
  const pulses = useRef([])
  const cablePulses = useRef([])

  useFrame(({ clock }) => {
    const intensity = Math.max(0, 1 - Math.abs(sectionSpace() - 1) * 1.6)
    group.current.visible = intensity > 0.02
    if (!group.current.visible) return

    const t = clock.elapsedTime
    columnMat.current.opacity = 0.35 * intensity
    ringMat.current.opacity = (0.5 + Math.sin(t * 3) * 0.2) * intensity
    cableMat.current.opacity = 0.55 * intensity
    discMat.current.opacity = 0.3 * intensity

    // Energy packets streaming down the tower
    pulses.current.forEach((p, i) => {
      if (!p) return
      const y = height - ((t * 5 + i * (height / 3)) % height)
      p.position.y = y
      p.material.opacity = 0.85 * intensity
    })
    // …then racing along the sub-surface grid wire
    cablePulses.current.forEach((p, i) => {
      if (!p) return
      p.position.x = (t * 9 + i * 23) % 46
      p.material.opacity = 0.8 * intensity
    })
  })

  return (
    <group ref={group}>
      {/* Glowing column hugging the tower */}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.3, 0.3, height, 12, 1, true]} />
        <meshBasicMaterial
          ref={columnMat}
          color="#22d3ee"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Halo at the nacelle where energy is harvested */}
      <mesh position={[0, height, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.05, 10, 40]} />
        <meshBasicMaterial
          ref={ringMat}
          color="#7deaff"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Falling energy packets */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => (pulses.current[i] = el)} position={[0, height, 0]}>
          <sphereGeometry args={[0.26, 10, 10]} />
          <meshBasicMaterial
            color="#7deaff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Splash glow where the stream meets the water */}
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.6, 32]} />
        <meshBasicMaterial
          ref={discMat}
          color="#22d3ee"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Sub-surface grid wire running toward the residential network */}
      <group position={[0, -1.3, 0]} rotation={[0, -0.42, 0]}>
        <mesh position={[23, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 46, 8]} />
          <meshBasicMaterial
            ref={cableMat}
            color="#22d3ee"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {[0, 1].map((i) => (
          <mesh key={i} ref={(el) => (cablePulses.current[i] = el)}>
            <sphereGeometry args={[0.24, 10, 10]} />
            <meshBasicMaterial
              color="#7deaff"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Manufacturing — wake rings behind the deep-water array              */
/* ------------------------------------------------------------------ */

function WakeRings() {
  const rings = useRef([])

  useFrame(({ clock }) => {
    const strength = 0.2 + proximity(sectionSpace(), 2) * 0.8
    const t = prefersReducedMotion ? 0 : clock.elapsedTime
    rings.current.forEach((ring, i) => {
      if (!ring) return
      const phase = (t * 0.35 + i * 0.21) % 1
      const scale = 1 + phase * 2.4
      ring.scale.setScalar(scale)
      ring.material.opacity = (1 - phase) * 0.28 * strength
    })
  })

  return (
    <group>
      {FAR_TURBINES.map(({ position }, i) => (
        <mesh
          key={i}
          ref={(el) => (rings.current[i] = el)}
          position={[position[0], 0.08, position[2]]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[1.5, 1.75, 40]} />
          <meshBasicMaterial
            color="#7deaff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Economy — shimmering grid network seen from the satellite view      */
/* ------------------------------------------------------------------ */

const NETWORK_LINES = [
  FAR_X.map((x) => [x, 0.3, -48]), // deep-water trunk line
  HERO_TURBINES.map((t) => [t.position[0], 0.3, t.position[2]]), // coastal chain
  [
    [0, 0.3, 0],
    [-7, 0.3, -48],
  ],
  [
    [0, 0.3, 0],
    [7, 0.3, -48],
  ],
]

function GridNetwork() {
  const group = useRef()
  const pulses = useRef([])

  useFrame(({ clock }) => {
    const glow = 0.12 + proximity(sectionSpace(), 3) * 0.6
    group.current.traverse((obj) => {
      if (obj.material && obj.material.isLineMaterial) obj.material.opacity = glow
    })
    const t = clock.elapsedTime
    pulses.current.forEach((p, i) => {
      if (!p) return
      const phase = ((t * 0.1 + i / 4) % 1) * 98
      p.position.set(-49 + phase, 0.4, -48)
      p.material.opacity = Math.min(1, glow * 2.2)
    })
  })

  return (
    <group ref={group}>
      {NETWORK_LINES.map((points, i) => (
        <Line key={i} points={points} color="#22d3ee" lineWidth={1.4} transparent opacity={0.15} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} ref={(el) => (pulses.current[i] = el)}>
          <sphereGeometry args={[0.45, 8, 8]} />
          <meshBasicMaterial
            color="#7deaff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Scene assembly                                                      */
/* ------------------------------------------------------------------ */

function Scene() {
  return (
    <>
      <CameraRig />

      {/* Atmosphere */}
      <color attach="background" args={['#050a13']} />
      <fog attach="fog" args={['#050a13', 35, 235]} />
      <ambientLight intensity={0.35} color="#7da6c4" />
      <directionalLight position={[40, 60, 20]} intensity={1.6} color="#bfdcff" />
      <directionalLight position={[-30, 18, -40]} intensity={0.7} color="#22d3ee" />
      <hemisphereLight args={['#16344f', '#020910', 0.6]} />
      <Stars radius={220} depth={50} count={2600} factor={4} saturation={0} fade speed={0.6} />

      <Ocean />

      {HERO_TURBINES.map((cfg, i) => (
        <Turbine key={`hero-${i}`} {...cfg} />
      ))}
      {FAR_TURBINES.map((cfg, i) => (
        <Turbine key={`far-${i}`} {...cfg} height={15} bladeLength={7.4} speed={1.05} synced />
      ))}

      <EnergyStream height={14} />
      <WakeRings />
      <GridNetwork />
    </>
  )
}

export default function SceneEngine() {
  return (
    <div className="fixed top-0 left-0 w-screen h-screen -z-10" aria-hidden="true">
      <Canvas
        camera={{ position: KEYFRAMES[0].pos.toArray(), fov: 48, near: 0.1, far: 400 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
