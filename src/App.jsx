import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BrandPage from './pages/BrandPage'
import ConfiguratorPage from './pages/ConfiguratorPage'
import ComparePage from './pages/ComparePage'
import { CompareProvider } from './context/CompareContext'
import './App.css'

function App() {
  return (
    <CompareProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/brands/:brandId" element={<BrandPage />} />
          <Route path="/configurator/:brandId/:modelId" element={<ConfiguratorPage />} />
          <Route path="/compare" element={<ComparePage />} />
        </Routes>
      </BrowserRouter>
    </CompareProvider>
  )
}

export default App
