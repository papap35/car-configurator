import { Link } from 'react-router-dom'
import { useCompare } from '../context/useCompare'
import { findModel } from '../data/brands'

export default function ComparePage() {
  const { items, toggleItem, clear } = useCompare()

  const entries = items
    .map(({ brandId, modelId }) => ({ brandId, modelId, ...findModel(brandId, modelId) }))
    .filter((e) => e.brand && e.model)

  if (entries.length === 0) {
    return (
      <div className="page">
        <Link to="/" className="back-link">
          ← 所有車廠
        </Link>
        <h1>車型比較</h1>
        <p>目前沒有選擇任何車型，請先到車廠頁點選「加入比較」。</p>
      </div>
    )
  }

  const specKeys = [...new Set(entries.flatMap((e) => Object.keys(e.model.specs)))]

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← 所有車廠
      </Link>
      <h1>車型比較</h1>
      <div className="compare-table-wrapper">
        <table className="compare-table">
          <thead>
            <tr>
              <th></th>
              {entries.map((e) => (
                <th key={`${e.brandId}-${e.modelId}`}>
                  <div className="compare-head">
                    <strong>{e.brand.name}</strong>
                    <span>{e.model.name}</span>
                    <button
                      type="button"
                      className="compare-remove"
                      onClick={() => toggleItem(e.brandId, e.modelId)}
                    >
                      移除
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>分類</th>
              {entries.map((e) => (
                <td key={`${e.brandId}-${e.modelId}-category`}>{e.model.category}</td>
              ))}
            </tr>
            <tr>
              <th>起始價格</th>
              {entries.map((e) => (
                <td key={`${e.brandId}-${e.modelId}-price`}>
                  NT$ {e.model.basePrice.toLocaleString()}
                </td>
              ))}
            </tr>
            {specKeys.map((key) => (
              <tr key={key}>
                <th>{key}</th>
                {entries.map((e) => (
                  <td key={`${e.brandId}-${e.modelId}-${key}`}>
                    {e.model.specs[key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th>顏色選項</th>
              {entries.map((e) => (
                <td key={`${e.brandId}-${e.modelId}-colors`}>{e.model.colors.length} 種</td>
              ))}
            </tr>
            <tr>
              <th>輪框選項</th>
              {entries.map((e) => (
                <td key={`${e.brandId}-${e.modelId}-wheels`}>{e.model.wheels.length} 種</td>
              ))}
            </tr>
            <tr>
              <th>前往配置</th>
              {entries.map((e) => (
                <td key={`${e.brandId}-${e.modelId}-link`}>
                  <Link to={`/configurator/${e.brandId}/${e.modelId}`}>賞車/選配 →</Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <button type="button" className="compare-clear" onClick={clear}>
        清除全部
      </button>
    </div>
  )
}
