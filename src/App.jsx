import { useState, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import CarModel from './components/CarModel'
import ConfiguratorPanel from './components/ConfiguratorPanel'
import { CAR } from './data/carData'
import './App.css'

function App() {
  const [selectedColor, setSelectedColor] = useState(CAR.colors[0])
  const [selectedWheel, setSelectedWheel] = useState(CAR.wheels[0])

  const totalPrice = useMemo(
    () => CAR.basePrice + selectedColor.price + selectedWheel.price,
    [selectedColor, selectedWheel]
  )

  return (
    <div className="app">
      <div className="viewer">
        <Canvas shadows camera={{ position: [4, 2, 5], fov: 40 }}>
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.2}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <CarModel bodyColor={selectedColor.hex} wheelStyle={selectedWheel.id} />
          <ContactShadows position={[0, -0.4, 0]} opacity={0.5} scale={10} blur={2} />
          <Environment preset="city" />
          <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
        </Canvas>
      </div>

      <ConfiguratorPanel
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
