import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Three.js 官方範例素材，用於驗證「真實GLB模型 + 即時換色」的技術流程。
// 正式上線前需替換成有合法授權的車輛模型。
const CAR_MODEL_URL = 'https://threejs.org/examples/models/gltf/ferrari.glb'

export default function CarModelGLB({ bodyColor, wheelColor, autoRotate = true }) {
  const { scene } = useGLTF(CAR_MODEL_URL)
  const cloned = useMemo(() => scene.clone(true), [scene])
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4
    }
  })

  useEffect(() => {
    cloned.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return

      const name = obj.material.name?.toLowerCase() ?? ''
      const isBody = name.includes('body') || name.includes('main') || name.includes('paint')
      const isWheel = name.includes('rim') || name.includes('wheel')

      if ((isBody && bodyColor) || (isWheel && wheelColor)) {
        if (!obj.userData.clonedMaterial) {
          obj.material = obj.material.clone()
          obj.userData.clonedMaterial = true
        }
        obj.material.color = new THREE.Color(isBody ? bodyColor : wheelColor)
      }
    })
  }, [cloned, bodyColor, wheelColor])

  return (
    <group ref={groupRef}>
      <primitive object={cloned} scale={0.9} position={[0, -0.4, 0]} />
    </group>
  )
}

useGLTF.preload(CAR_MODEL_URL)
