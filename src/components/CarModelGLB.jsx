import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Center } from '@react-three/drei'
import * as THREE from 'three'

// "Car Concept" by Darmstadt Graphics Group GmbH (CC BY 4.0)
// https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept
// 用於驗證「真實GLB模型 + 即時換色」的技術流程。正式上線前需替換成有合法授權的車輛模型，
// 若繼續使用此素材則需保留 CC BY 4.0 標示（見 ConfiguratorPage 頁尾）。
const CAR_MODEL_URL = '/models/CarConcept.glb'

// "Paint 1" / "Paint 2" 材質涵蓋車身的兩種烤漆分區；輪框使用 "Rim1"/"Rim2"
function isBodyPaintMaterial(name) {
  return name.includes('paint')
}

function isRimMaterial(name) {
  return name.includes('rim')
}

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
      const isBody = isBodyPaintMaterial(name)
      const isWheel = isRimMaterial(name)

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
      <Center>
        <primitive object={cloned} scale={1.2} />
      </Center>
    </group>
  )
}

useGLTF.preload(CAR_MODEL_URL)
