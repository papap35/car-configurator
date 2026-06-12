import { useEffect, useState } from 'react'
import { CompareContext, MAX_ITEMS } from './compareContextDef'

const STORAGE_KEY = 'car-configurator:compare'

function makeKey(brandId, modelId) {
  return `${brandId}:${modelId}`
}

export function CompareProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const isSelected = (brandId, modelId) =>
    items.some((i) => makeKey(i.brandId, i.modelId) === makeKey(brandId, modelId))

  const toggleItem = (brandId, modelId) => {
    setItems((prev) => {
      if (isSelected(brandId, modelId)) {
        return prev.filter((i) => makeKey(i.brandId, i.modelId) !== makeKey(brandId, modelId))
      }
      if (prev.length >= MAX_ITEMS) return prev
      return [...prev, { brandId, modelId }]
    })
  }

  const clear = () => setItems([])

  return (
    <CompareContext.Provider value={{ items, isSelected, toggleItem, clear, maxItems: MAX_ITEMS }}>
      {children}
    </CompareContext.Provider>
  )
}
