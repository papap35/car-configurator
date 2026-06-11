import { useState, useMemo, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import CarModel from './components/CarModel'
import CarModelGLB from './components/CarModelGLB'
import ConfiguratorPanel from './components/ConfiguratorPanel'
import { BRANDS, findModel } from './data/brands'
import './App.css'

function App() {
  const [brandId, setBrandId] = useState(BRANDS[0].id)
  const [modelId, setModelId] = useState(BRANDS[0].models[0].id)
  const [useRealModel, setUseRealModel] = useState(false)
  const { brand, model } = findModel(brandId, modelId)

  const [selectedColor, setSelectedColor] = useState(model.colors[0])
  const [selectedWheel, setSelectedWheel] = useState(model.wheels[0])

  const handleModelSelect = (nextBrandId, nextModelId) => {
    const { model: nextModel } = findModel(nextBrandId, nextModelId)
    setBrandId(nextBrandId)
    setModelId(nextModelId)
    setSelectedColor(nextModel.colors[0])
    setSelectedWheel(nextModel.wheels[0])
  }

  const totalPrice = useMemo(
    () => model.basePrice + selectedColor.price + selectedWheel.price,
    [model, selectedColor, selectedWheel]
  )

  return (
    <div className="app">
      <div className="viewer">
        <button
          type="button"
          className="model-toggle"
          onClick={() => setUseRealModel((v) => !v)}
        >
          {useRealModel ? '切換回示意模型' : '切換到真實模型 Demo'}
        </button>
        <Canvas shadows camera={{ position: [4, 2, 5], fov: 40 }}>
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.2}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <Suspense fallback={null}>
            {useRealModel ? (
              <CarModelGLB bodyColor={selectedColor.hex} />
            ) : (
              <CarModel
                bodyColor={selectedColor.hex}
                wheelStyle={selectedWheel.id}
                dimensions={model.dimensions}
              />
            )}
          </Suspense>
          <ContactShadows position={[0, -0.4, 0]} opacity={0.5} scale={10} blur={2} />
          <Environment preset="city" />
          <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
        </Canvas>
      </div>

      <ConfiguratorPanel
        brand={brand}
        model={model}
        onModelSelect={handleModelSelect}
        selectedColorId={selectedColor.id}
        onColorChange={setSelectedColor}
        selectedWheelId={selectedWheel.id}
        onWheelChange={setSelectedWheel}
        totalPrice={totalPrice}
      />
    </div>
  )
}

export default App
