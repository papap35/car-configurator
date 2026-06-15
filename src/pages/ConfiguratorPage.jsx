import { useState, Suspense } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import CarModel from '../components/CarModel'
import CarModelGLB from '../components/CarModelGLB'
import ConfiguratorPanel from '../components/ConfiguratorPanel'
import { findModel } from '../data/brands'

const WHEEL_COLORS = {
  standard: '#222222',
  sport: '#111111',
  chrome: '#cfcfcf',
}

function ConfiguratorView({ brand, model, onModelSelect }) {
  const [useRealModel, setUseRealModel] = useState(false)
  const [selectedColor, setSelectedColor] = useState(model.colors[0])
  const [selectedWheel, setSelectedWheel] = useState(model.wheels[0])

  const totalPrice = model.basePrice + selectedColor.price + selectedWheel.price

  return (
    <div className="app">
      <div className="viewer">
        <Link to={`/brands/${brand.id}`} className="back-link viewer-back">
          ← {brand.name}
        </Link>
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
              <CarModelGLB
                modelUrl={model.modelUrl}
                bodyColor={selectedColor.hex}
                wheelColor={WHEEL_COLORS[selectedWheel.id]}
              />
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
        {useRealModel && model.modelAttribution && (
          <p className="model-attribution">{model.modelAttribution}</p>
        )}
      </div>

      <ConfiguratorPanel
        brand={brand}
        model={model}
        onModelSelect={onModelSelect}
        selectedColorId={selectedColor.id}
        onColorChange={setSelectedColor}
        selectedWheelId={selectedWheel.id}
        onWheelChange={setSelectedWheel}
        totalPrice={totalPrice}
      />
    </div>
  )
}

export default function ConfiguratorPage() {
  const { brandId, modelId } = useParams()
  const navigate = useNavigate()
  const { brand, model } = findModel(brandId, modelId)

  if (!brand || !model) {
    return <Navigate to="/" replace />
  }

  const handleModelSelect = (nextBrandId, nextModelId) => {
    navigate(`/configurator/${nextBrandId}/${nextModelId}`)
  }

  return (
    <ConfiguratorView
      key={`${brand.id}-${model.id}`}
      brand={brand}
      model={model}
      onModelSelect={handleModelSelect}
    />
  )
}
