import { Link, Navigate, useParams } from 'react-router-dom'
import { BRANDS } from '../data/brands'

export default function BrandPage() {
  const { brandId } = useParams()
  const brand = BRANDS.find((b) => b.id === brandId)

  if (!brand) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← 所有車廠
      </Link>
      <h1>{brand.name}</h1>
      <div className="card-grid">
        {brand.models.map((model) => (
          <Link
            key={model.id}
            to={`/configurator/${brand.id}/${model.id}`}
            className="card"
          >
            <h2>{model.name}</h2>
            <p>{model.category}</p>
            <p className="card-price">NT$ {model.basePrice.toLocaleString()} 起</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
