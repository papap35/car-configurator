import { BRANDS } from '../data/brands'

export default function ConfiguratorPanel({
  brand,
  model,
  onModelSelect,
  selectedColorId,
  onColorChange,
  selectedWheelId,
  onWheelChange,
  totalPrice,
}) {
  return (
    <div className="panel">
      <div className="selectors">
        <select
          value={brand.id}
          onChange={(e) => {
            const nextBrand = BRANDS.find((b) => b.id === e.target.value)
            onModelSelect(nextBrand.id, nextBrand.models[0].id)
          }}
        >
          {BRANDS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
        <select
          value={model.id}
          onChange={(e) => onModelSelect(brand.id, e.target.value)}
        >
          {brand.models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <h1>{model.name}</h1>
      <p className="category">{model.category}</p>
      <p className="price">NT$ {totalPrice.toLocaleString()}</p>

      <section>
        <h2>外觀顏色</h2>
        <div className="swatches">
          {model.colors.map((color) => (
            <button
              key={color.id}
              className={`swatch ${selectedColorId === color.id ? 'active' : ''}`}
              style={{ backgroundColor: color.hex }}
              title={`${color.label}${color.price ? ` (+NT$${color.price.toLocaleString()})` : ''}`}
              onClick={() => onColorChange(color)}
            />
          ))}
        </div>
        <p className="option-label">
          {model.colors.find((c) => c.id === selectedColorId)?.label}
        </p>
      </section>

      <section>
        <h2>輪框</h2>
        <div className="options-list">
          {model.wheels.map((wheel) => (
            <button
              key={wheel.id}
              className={`option ${selectedWheelId === wheel.id ? 'active' : ''}`}
              onClick={() => onWheelChange(wheel)}
            >
              {wheel.label}
              {wheel.price > 0 && <span> (+NT${wheel.price.toLocaleString()})</span>}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>規格</h2>
        <table className="specs">
          <tbody>
            {Object.entries(model.specs).map(([key, value]) => (
              <tr key={key}>
                <th>{key}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
