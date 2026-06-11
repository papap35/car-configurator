import { Link } from 'react-router-dom'
import { BRANDS } from '../data/brands'

export default function HomePage() {
  return (
    <div className="page">
      <h1>選擇車廠</h1>
      <div className="card-grid">
        {BRANDS.map((brand) => (
          <Link key={brand.id} to={`/brands/${brand.id}`} className="card">
            <h2>{brand.name}</h2>
            <p>{brand.models.length} 款車型</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
