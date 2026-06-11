import { CAR } from '../data/carData'

export default function ConfiguratorPanel({
  selectedColorId,
  onColorChange,
  selectedWheelId,
  onWheelChange,
  totalPrice,
}) {
  return (
    <div className="panel">
      <h1>{CAR.name}</h1>
      <p className="price">NT$ {totalPrice.toLocaleString()}</p>

      <section>
        <h2>外觀顏色</h2>
        <div className="swatches">
          {CAR.colors.map((color) => (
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
          {CAR.colors.find((c) => c.id === selectedColorId)?.label}
        </p>
      </section>

      <section>
        <h2>輪框</h2>
        <div className="options-list">
          {CAR.wheels.map((wheel) => (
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
    </div>
  )
}
