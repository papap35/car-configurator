// 車廠/車型資料結構
// 每個 model 都有自己的規格(specs)、顏色(colors)、輪框選配(wheels)與3D比例(dimensions)
// dimensions 是相對比例，1 = 與示意模型基準尺寸相同，CarModel 會用它來縮放車身

export const BRANDS = [
  {
    id: 'demo-motors',
    name: 'Demo Motors',
    models: [
      {
        id: 'sedan-x',
        name: 'Sedan X',
        category: '中型轎車',
        basePrice: 800000,
        dimensions: { length: 1, width: 1, height: 1 },
        modelUrl: '/models/CarConcept.glb',
        modelAttribution: '3D模型："Car Concept" by Darmstadt Graphics Group GmbH，授權 CC BY 4.0',
        specs: {
          引擎: '1.5L 渦輪增壓',
          最大馬力: '177 hp',
          變速系統: '8速手自排',
          驅動方式: '前輪驅動',
          座位數: '5人',
          平均油耗: '16.5 km/L',
          車身尺寸: '4675 x 1800 x 1450 mm',
        },
        colors: [
          { id: 'pearl-white', label: '珍珠白', hex: '#f2f2f2', price: 0 },
          { id: 'jet-black', label: '曜石黑', hex: '#1c1c1c', price: 0 },
          { id: 'racing-red', label: '競速紅', hex: '#c0392b', price: 15000 },
          { id: 'ocean-blue', label: '海洋藍', hex: '#2e6f9e', price: 15000 },
        ],
        wheels: [
          { id: 'standard', label: '17吋標準輪框', price: 0 },
          { id: 'sport', label: '18吋運動輪框', price: 25000 },
          { id: 'chrome', label: '18吋鍍鉻輪框', price: 35000 },
        ],
      },
      {
        id: 'suv-y',
        name: 'SUV Y',
        category: '中型休旅',
        basePrice: 1100000,
        dimensions: { length: 1.1, width: 1.05, height: 1.3 },
        modelUrl: '/models/CarConcept.glb',
        modelAttribution: '3D模型："Car Concept" by Darmstadt Graphics Group GmbH，授權 CC BY 4.0',
        specs: {
          引擎: '2.0L 渦輪增壓',
          最大馬力: '238 hp',
          變速系統: '8速手自排',
          驅動方式: '四輪驅動',
          座位數: '5/7人',
          平均油耗: '12.8 km/L',
          車身尺寸: '4710 x 1885 x 1690 mm',
        },
        colors: [
          { id: 'pearl-white', label: '珍珠白', hex: '#f2f2f2', price: 0 },
          { id: 'titanium-gray', label: '鈦合金灰', hex: '#6b6f76', price: 0 },
          { id: 'forest-green', label: '森林綠', hex: '#2f5d3a', price: 18000 },
          { id: 'jet-black', label: '曜石黑', hex: '#1c1c1c', price: 0 },
        ],
        wheels: [
          { id: 'standard', label: '18吋標準輪框', price: 0 },
          { id: 'sport', label: '19吋運動輪框', price: 30000 },
          { id: 'chrome', label: '20吋鍍鉻輪框', price: 45000 },
        ],
      },
    ],
  },
  {
    id: 'volt-ev',
    name: 'Volt EV',
    models: [
      {
        id: 'ev-hatch',
        name: 'EV Hatch',
        category: '電動掀背',
        basePrice: 950000,
        dimensions: { length: 0.9, width: 0.95, height: 1.05 },
        modelUrl: '/models/ToyCar.glb',
        modelAttribution: '3D模型："Toy Car" by Guido Odendahl / Eric Chadwick，授權 CC0 1.0',
        specs: {
          馬達: '單馬達 後驅',
          最大馬力: '204 hp',
          續航里程: '450 km',
          電池容量: '58 kWh',
          充電規格: 'CCS2 / 11kW AC',
          座位數: '5人',
          車身尺寸: '4310 x 1850 x 1530 mm',
        },
        colors: [
          { id: 'arctic-white', label: '極地白', hex: '#f5f5f5', price: 0 },
          { id: 'midnight-blue', label: '午夜藍', hex: '#1b2a4a', price: 0 },
          { id: 'sunset-orange', label: '日落橘', hex: '#d9622b', price: 20000 },
          { id: 'jet-black', label: '曜石黑', hex: '#1c1c1c', price: 0 },
        ],
        wheels: [
          { id: 'standard', label: '18吋空力輪框', price: 0 },
          { id: 'sport', label: '19吋運動輪框', price: 28000 },
          { id: 'chrome', label: '19吋鍍鉻輪框', price: 38000 },
        ],
      },
      {
        id: 'ev-suv',
        name: 'EV SUV',
        category: '電動休旅',
        basePrice: 1450000,
        dimensions: { length: 1.15, width: 1.1, height: 1.35 },
        modelUrl: '/models/ToyCar.glb',
        modelAttribution: '3D模型："Toy Car" by Guido Odendahl / Eric Chadwick，授權 CC0 1.0',
        specs: {
          馬達: '雙馬達 四驅',
          最大馬力: '340 hp',
          續航里程: '520 km',
          電池容量: '82 kWh',
          充電規格: 'CCS2 / 11kW AC',
          座位數: '5/6人',
          車身尺寸: '4870 x 1935 x 1680 mm',
        },
        colors: [
          { id: 'arctic-white', label: '極地白', hex: '#f5f5f5', price: 0 },
          { id: 'titanium-gray', label: '鈦合金灰', hex: '#6b6f76', price: 0 },
          { id: 'midnight-blue', label: '午夜藍', hex: '#1b2a4a', price: 0 },
          { id: 'sunset-orange', label: '日落橘', hex: '#d9622b', price: 25000 },
        ],
        wheels: [
          { id: 'standard', label: '19吋空力輪框', price: 0 },
          { id: 'sport', label: '20吋運動輪框', price: 35000 },
          { id: 'chrome', label: '21吋鍍鉻輪框', price: 50000 },
        ],
      },
    ],
  },
]

export function findModel(brandId, modelId) {
  const brand = BRANDS.find((b) => b.id === brandId)
  const model = brand?.models.find((m) => m.id === modelId)
  return { brand, model }
}
