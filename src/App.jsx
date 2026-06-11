import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BrandPage from './pages/BrandPage'
import ConfiguratorPage from './pages/ConfiguratorPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/brands/:brandId" element={<BrandPage />} />
        <Route path="/configurator/:brandId/:modelId" element={<ConfiguratorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
