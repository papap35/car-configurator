import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const WHEEL_STYLES = {
  standard: { color: '#222222', radius: 0.45, width: 0.3 },
  sport: { color: '#111111', radius: 0.5, width: 0.35 },
  chrome: { color: '#cfcfcf', radius: 0.45, width: 0.3 },
}

function Wheel({ position, style }) {
  const { color, radius, width } = WHEEL_STYLES[style] ?? WHEEL_STYLES.standard

  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, width, 24]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[radius * 0.4, radius * 0.4, width + 0.01, 16]} />
        <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

export default function CarModel({
  bodyColor,
  wheelStyle,
  dimensions = { length: 1, width: 1, height: 1 },
  autoRotate = true,
}) {
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4
    }
  })

  const { length, width, height } = dimensions

  const wheelPositions = [
    [-1.1 * width, -0.3, 1.1 * length],
    [1.1 * width, -0.3, 1.1 * length],
    [-1.1 * width, -0.3, -1.1 * length],
    [1.1 * width, -0.3, -1.1 * length],
  ]

  return (
    <group ref={groupRef} position={[0, 0.4, 0]}>
      {/* 車身下半部 */}
      <mesh castShadow position={[0, 0, 0]} scale={[width, height, length]}>
        <boxGeometry args={[2.4, 0.7, 4.2]} />
        <meshStandardMaterial color={bodyColor} metalness={0.5} roughness={0.3} />
      </mesh>

      {/* 車頂/座艙 */}
      <mesh castShadow position={[0, 0.55 * height, -0.3 * length]} scale={[width, height, length]}>
        <boxGeometry args={[2, 0.6, 2.4]} />
        <meshStandardMaterial color={bodyColor} metalness={0.5} roughness={0.3} />
      </mesh>

      {/* 車窗 */}
      <mesh position={[0, 0.6 * height, -0.3 * length]} scale={[width, height, length]}>
        <boxGeometry args={[2.02, 0.45, 2.2]} />
        <meshStandardMaterial color="#1a2733" metalness={0.2} roughness={0.1} />
      </mesh>

      {/* 車輪 */}
      {wheelPositions.map((pos, i) => (
        <Wheel key={i} position={pos} style={wheelStyle} />
      ))}
    </group>
  )
}

export const WHEEL_OPTIONS = Object.keys(WHEEL_STYLES)
