import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Center } from '@react-three/drei'
import * as THREE from 'three'

// 不同 GLB 素材的材質命名習慣不同，依 modelUrl 對照「車身烤漆」/「輪框」材質的判斷規則。
// 找不到對應設定時使用 DEFAULT_MATERIAL_MAP（兩者皆不命中，模型維持原始材質顏色）。
const MODEL_MATERIAL_MAP = {
  // "Car Concept" by Darmstadt Graphics Group GmbH (CC BY 4.0)
  // https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept
  '/models/CarConcept.glb': {
    isBody: (name) => name.includes('paint'),
    isWheel: (name) => name.includes('rim'),
  },
  // "Toy Car" by Guido Odendahl / Eric Chadwick (CC0 1.0)
  // https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar
  // 此模型沒有獨立的輪框材質，車身與輪框共用同一材質，目前無法單獨換輪框顏色。
  '/models/ToyCar.glb': {
    isBody: (name) => name === 'toycar',
    isWheel: () => false,
  },
}

const DEFAULT_MATERIAL_MAP = { isBody: () => false, isWheel: () => false }

// 各模型原始比例差異很大，統一縮放到相同的最大邊長，避免切換模型時大小跳動。
// 此數值對齊舊版 CarConcept 固定 scale=1.2 時的視覺大小。
const TARGET_SIZE = 5.2

export default function CarModelGLB({ modelUrl, bodyColor, wheelColor, autoRotate = true }) {
  const { scene } = useGLTF(modelUrl)
  const cloned = useMemo(() => scene.clone(true), [scene])
  const groupRef = useRef()
  const materialMap = MODEL_MATERIAL_MAP[modelUrl] ?? DEFAULT_MATERIAL_MAP

  const scale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(cloned)
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    return maxDim > 0 ? TARGET_SIZE / maxDim : 1
  }, [cloned])

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4
    }
  })

  useEffect(() => {
    cloned.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return

      const name = obj.material.name?.toLowerCase() ?? ''
      const isBody = materialMap.isBody(name)
      const isWheel = materialMap.isWheel(name)

      if ((isBody && bodyColor) || (isWheel && wheelColor)) {
        if (!obj.userData.clonedMaterial) {
          obj.material = obj.material.clone()
          obj.userData.clonedMaterial = true
        }
        obj.material.color = new THREE.Color(isBody ? bodyColor : wheelColor)
      }
    })
  }, [cloned, bodyColor, wheelColor, materialMap])

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={cloned} scale={scale} />
      </Center>
    </group>
  )
}

useGLTF.preload('/models/CarConcept.glb')
useGLTF.preload('/models/ToyCar.glb')
