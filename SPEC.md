# Car Configurator - 後續開發規格

## 現況

已完成：
- Vite + React + Three.js (React Three Fiber + drei) 基礎架構
- 多車廠/車型資料結構（[src/data/brands.js](src/data/brands.js)）：每個車型有 `specs`、`colors`、`wheels`、`dimensions`
- 示意3D車型（程序化幾何體組成），支援即時換色、換輪框、依車型比例縮放
- 配置面板：車廠/車型選單、顏色選擇、輪框選配、規格表、即時價格試算

---

## 待辦項目

### 1. 真實 3D 模型（優先）
**目標**：用真實車輛GLB模型取代示意幾何體

- [x] 技術驗證（POC）：[CarModelGLB.jsx](src/components/CarModelGLB.jsx) 已示範
  - 改用自架模型 `public/models/CarConcept.glb`（"Car Concept" by Darmstadt Graphics Group GmbH, CC BY 4.0，授權檔見 [CarConcept-LICENSE.md](public/models/CarConcept-LICENSE.md)），不再依賴外部CDN
  - `<Suspense>` 處理載入中狀態，`<Center>`（drei）自動置中模型
  - 依材質名稱 `Paint 1/2 *` 動態複製並替換車身顏色、`Rim1/2` 替換輪框顏色
  - 主畫面右上角「切換到真實模型 Demo」按鈕可切換示意模型/真實模型，畫面左下角顯示CC BY授權標示
  - **已知限制**：模型檔案約12MB，正式環境需做模型壓縮（見下方效能優化項）；目前只有一款車型，4個demo車型共用同一個模型
- [ ] 評估正式模型來源（多車型）：
  - Poly Pizza / Sketchfab CC0低多邊形車輛包，鋪滿4個demo車型讓「選車型→外觀不同」成立
  - 自行建模（Blender）：車身、輪框、內裝分開成獨立mesh
  - 取得車廠官方授權模型（長期目標，需洽談）
- [ ] 換配件機制（輪框等）：
  - 方案A：每種輪框做成獨立GLB，動態載入並對齊到輪軸座標
  - 方案B：同一模型內預放多組輪框mesh，用 `visible` 切換
- [ ] 效能優化：模型壓縮（Draco/Meshopt，CarConcept.glb目前12MB過大）、依裝置調整貼圖解析度、行動裝置降級方案

### 2. 車型列表頁與路由
**目標**：從單頁配置器擴充為「選車廠 → 選車型 → 進入配置頁」的完整流程

- [x] 導入 `react-router-dom`
- [x] 首頁：車廠列表（[HomePage.jsx](src/pages/HomePage.jsx)）
- [x] 車廠頁：該車廠所有車型卡片（名稱、分類、起始價格，[BrandPage.jsx](src/pages/BrandPage.jsx)）
- [x] 配置頁：3D配置器依路由參數 `/configurator/:brandId/:modelId` 載入對應車型資料（[ConfiguratorPage.jsx](src/pages/ConfiguratorPage.jsx)）
- [ ] 卡片縮圖（目前為純文字卡片，待補圖片或3D縮圖）
- [x] 車型比較頁：可在車廠頁勾選「加入比較」（最多4款，跨車廠），於 `/compare` 並排比較規格、顏色/輪框選項數、起始價格（[ComparePage.jsx](src/pages/ComparePage.jsx)、[CompareContext.jsx](src/context/CompareContext.jsx)），選擇狀態存於 localStorage

### 3. 後端與資料管理
**目標**：車型/規格/3D資源不再寫死在前端程式碼

- [ ] 後端API（Node.js/Express 或其他）：
  - `GET /api/brands`
  - `GET /api/brands/:brandId/models`
  - `GET /api/models/:modelId`（含specs、colors、wheels、3D模型URL）
- [ ] 資料庫設計（PostgreSQL/MongoDB）：車廠、車型、年式、選配項目、價格
- [ ] 3D資源儲存：S3（或同等服務）+ CDN，前端改為動態抓取模型URL
- [ ] 後台CMS：供管理者新增/編輯車型資料、上傳3D模型與貼圖、管理選配與價格

### 4. 使用者功能
- [ ] 收藏/我的清單（localStorage 或登入後雲端同步）
- [ ] 配置結果匯出（估價單 PDF）
- [ ] 詢價/預約試駕表單（串接經銷商，需設計通知流程）
- [ ] 使用者帳號系統（儲存個人配置紀錄）

### 5. 響應式與行動裝置體驗
- [ ] 手機版面：3D檢視器與配置面板改為上下排列或可收合
- [ ] 觸控操作：3D旋轉/縮放手勢優化
- [ ] 3D效能：行動裝置自動降低模型細節層級（LOD）

### 6. 法律與授權（需提早確認，影響整體規劃）
- [ ] 車廠Logo、車型外觀、規格資料的著作權/商標使用授權
- [ ] 3D模型授權來源確認
- [ ] 建議：先以1-2個品牌/車型完成完整流程驗證（含3D與選配），再決定是否擴大規模

---

## 建議優先順序

1. 真實3D模型技術驗證（換色/換配件流程，用免費素材）
2. 車型列表頁與路由（產品架構成形）
3. 後端API + 資料庫（資料不再寫死）
4. 後台CMS
5. 使用者功能、響應式優化
6. 法律授權確認（應與第1項並行儘早進行）
