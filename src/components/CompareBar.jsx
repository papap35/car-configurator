import { Link } from 'react-router-dom'
import { useCompare } from '../context/useCompare'

export default function CompareBar() {
  const { items, clear } = useCompare()

  if (items.length === 0) return null

  return (
    <div className="compare-bar">
      <span>已選 {items.length} 款車型</span>
      <Link to="/compare" className="compare-link">
        比較車型
      </Link>
      <button type="button" className="compare-clear" onClick={clear}>
        清除
      </button>
    </div>
  )
}
