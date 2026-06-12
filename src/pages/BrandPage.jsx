import { Link, Navigate, useParams } from 'react-router-dom'
import { BRANDS } from '../data/brands'
import { useCompare } from '../context/useCompare'
import CompareBar from '../components/CompareBar'

export default function BrandPage() {
  const { brandId } = useParams()
  const brand = BRANDS.find((b) => b.id === brandId)
  const { isSelected, toggleItem, items, maxItems } = useCompare()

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
        {brand.models.map((model) => {
          const selected = isSelected(brand.id, model.id)
          const disabled = !selected && items.length >= maxItems
          return (
            <div key={model.id} className="card">
              <Link to={`/configurator/${brand.id}/${model.id}`} className="card-link">
                <h2>{model.name}</h2>
                <p>{model.category}</p>
                <p className="card-price">NT$ {model.basePrice.toLocaleString()} 起</p>
              </Link>
              <label className="compare-checkbox">
                <input
                  type="checkbox"
                  checked={selected}
                  disabled={disabled}
                  onChange={() => toggleItem(brand.id, model.id)}
                />
                加入比較{disabled ? `（最多${maxItems}款）` : ''}
              </label>
            </div>
          )
        })}
      </div>
      <CompareBar />
    </div>
  )
}
