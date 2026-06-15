# SPEC.md — Car Configurator 功能規格與路線圖

## 現有功能盤點

| 模組 | 已完成 |
|---|---|
| 基礎架構 | Vite + React 19 + Three.js（React Three Fiber + drei），yarn |
| 資料結構 | 多車廠/車型資料（[src/data/brands.js](src/data/brands.js)），每個車型有 `specs`、`colors`、`wheels`、`dimensions`、`basePrice` |
| 示意 3D | 程序化幾何體車型（[CarModel.jsx](src/components/CarModel.jsx)），即時換色、換輪框樣式、依車型比例縮放 |
| 真實 3D POC | 自架 GLB 模型（[CarModelGLB.jsx](src/components/CarModelGLB.jsx) + `public/models/CarConcept.glb`），依材質名稱動態換色 |
| 路由與頁面 | 首頁/車廠頁/配置頁（[HomePage.jsx](src/pages/HomePage.jsx)、[BrandPage.jsx](src/pages/BrandPage.jsx)、[ConfiguratorPage.jsx](src/pages/ConfiguratorPage.jsx)） |
| 比較功能 | 跨車廠比較（[ComparePage.jsx](src/pages/ComparePage.jsx) + [CompareContext.jsx](src/context/CompareContext.jsx)），狀態存於 localStorage |

---

## 待開發功能規格

### P0 — 核心價值主張的阻斷項（必做，理由：不解決則「選車型賞車」與正式上線都無法成立）

#### 1. 法律與授權確認 `[ ]`
**背景**：目前 3D 模型、車型外觀、車廠 Logo、規格資料均為 demo 素材（CC BY 4.0 或自編資料）。正式上線前若未確認授權來源，整個產品的素材基礎都可能需要重做。

**功能規格**：
- 確認車廠 Logo、車型外觀、規格資料的著作權/商標使用授權範圍
- 確認 3D 模型素材正式授權來源（demo 素材 vs 採購/自建模型）
- 建議先以 1-2 個品牌/車型完成完整流程驗證（含 3D 與選配），再決定是否擴大規模

---

#### 2. 多車型 3D 模型差異化 `[~]`
**背景**：目前無論示意模型或真實 GLB 模型，4 個 demo 車型外觀完全相同（僅有 `dimensions` 縮放差異），「選車型 → 看到不同的車」這個核心價值主張尚未成立。

**完成部分**：
- [src/data/brands.js](src/data/brands.js) 每個 model 新增 `modelUrl`（GLB 路徑）與 `modelAttribution`（授權標示文字）欄位
- [CarModelGLB.jsx](src/components/CarModelGLB.jsx) 改為依 `modelUrl` 動態載入模型（`useGLTF(modelUrl)`），並依 `MODEL_MATERIAL_MAP` 對照表判斷各模型的車身烤漆/輪框材質
- 不同模型原始比例差異很大，改為依模型 bounding box 自動正規化縮放（`TARGET_SIZE`），避免切換模型時大小跳動
- 新增第二個模型素材 `public/models/ToyCar.glb`（CC0 1.0，[ToyCar-LICENSE.md](public/models/ToyCar-LICENSE.md)），目前 2/4 車型（Demo Motors）沿用 `CarConcept.glb`、另 2/4 車型（Volt EV）改用 `ToyCar.glb`，已有 2 種外觀差異

**剩餘工作**（受限於本環境僅能存取 github.com，Poly Pizza / Sketchfab / Kenney 等素材站均無法連線）：
- 受限於受信任素材來源（目前只找到 KhronosGroup glTF-Sample-Assets 內的 CarConcept/ToyCar 兩種合適模型），尚未做到 4 車型各自外觀皆不同
- `ToyCar.glb` 沒有獨立的輪框材質（`isWheel` 恆回傳 `false`），EV Hatch / EV SUV 切換輪框目前對真實模型無視覺效果（與第 3 項換配件機制待辦重疊）
- 待找到/採購更多合適素材後，可直接擴充 `MODEL_MATERIAL_MAP` 並更新對應 model 的 `modelUrl`

---

### P1 — 提升核心 3D 賞車體驗的進階功能

#### 3. 換配件機制（輪框）`[ ]`
**背景**：目前 GLB 真實模型 demo 只能換車身顏色，無法換輪框樣式；配置面板上的「輪框選配」對真實模型 demo 沒有視覺效果，功能不完整。

**功能規格**：
- 方案 A：每種輪框做成獨立 GLB，動態載入並對齊到輪軸座標
- 方案 B：同一模型內預放多組輪框 mesh，用 `visible` 屬性切換
- 與第 2 項（多車型模型）一併規劃素材來源，避免重複找模型

---

#### 4. 3D 模型效能優化 `[ ]`
**背景**：`CarConcept.glb` 約 12MB，正式環境載入時間過長，行動裝置可能無法流暢顯示，且第 2 項會引入更多模型檔案，問題會放大。

**功能規格**：
- 使用 `gltf-transform`（或同類工具）做 Draco/Meshopt 壓縮
- 依裝置調整貼圖解析度
- 行動裝置降級方案（簡化模型或靜態圖片 fallback）

---

#### 5. 車型列表卡片縮圖 `[ ]`
**背景**：目前首頁與車廠頁的車型卡片只有純文字，缺少視覺辨識度，使用者難以快速比較外觀。

**功能規格**：
- 為每個車型補上縮圖（可用 3D 模型截圖，或廠商提供的圖片）
- [HomePage.jsx](src/pages/HomePage.jsx) / [BrandPage.jsx](src/pages/BrandPage.jsx) 卡片加入圖片區塊與對應樣式（`App.css` `.card`）

---

### P2 — 響應式與行動裝置體驗

#### 6. 響應式版面與觸控優化 `[~]`
**背景**：目前 `.app` 採左右並排（3D 檢視器 + 配置面板），小螢幕會擠壓變形，且 3D 操作手勢未針對觸控優化。

**完成部分**：
- [App.css](src/App.css) 新增 `max-width: 768px` media query：`.app` 改為上下排列（`flex-direction: column`），`.viewer` 固定 `60vh` 高度並設定 `touch-action: none` 避免與頁面滾動手勢衝突，`.panel` 改為全寬、上邊框取代左邊框
- `.compare-bar` 在小螢幕改為左右貼齊版面、可換行，避免溢出
- `OrbitControls` 已設定 `enablePan={false}`，drei 預設單指旋轉/雙指縮放即可在觸控裝置運作，本次未額外調整手勢參數

**剩餘工作**：
- 需在實機/瀏覽器裝置模擬器以 375px/414px 寬度實際測試（本環境 AI 無法開瀏覽器預覽，請使用者執行 `yarn dev` 協助確認）

---

### P3 — 資料管理基礎建設

#### 7. 後端 API 與資料庫 `[ ]`
**背景**：車型/規格/3D 資源目前全部寫死在 [src/data/brands.js](src/data/brands.js)，每次新增車型都需要改程式碼並重新部署，無法交給非工程人員維護。

**功能規格**：
- `GET /api/brands`
- `GET /api/brands/:brandId/models`
- `GET /api/models/:modelId`（含 `specs`、`colors`、`wheels`、3D 模型 URL）
- 資料庫（PostgreSQL/MongoDB）儲存車廠、車型、年式、選配項目、價格
- 3D 資源改放 S3（或同等服務）+ CDN，前端動態抓取模型 URL

---

#### 8. 後台 CMS `[ ]`
**背景**：依賴第 7 項 API 完成後，才能讓非工程人員管理車型資料、上傳 3D 模型。

**功能規格**：
- 新增/編輯車型資料
- 上傳 3D 模型與貼圖
- 管理選配項目與價格

---

### P4 — 差異化 / 依賴外部資源的使用者功能

#### 9. 使用者帳號與收藏 `[ ]`
**背景**：目前比較清單只存在單一瀏覽器的 localStorage（[CompareContext.jsx](src/context/CompareContext.jsx)），無法跨裝置同步，也無法保存個人配置紀錄。

**功能規格**：
- 收藏/我的清單功能
- 使用者帳號系統，儲存個人配置紀錄（依賴第 7 項後端）

---

#### 10. 配置匯出與詢價 `[ ]`
**背景**：使用者完成配置後目前無法留存結果或進一步行動（詢價、預約試駕）。

**功能規格**：
- 配置結果匯出為估價單 PDF
- 詢價/預約試駕表單，需設計通知流程並串接經銷商（外部依賴，資料來源待確認）

---

## 技術債與基礎強化

- **測試覆蓋率**：專案目前沒有任何測試框架或測試檔案。優先補上 [src/data/brands.js](src/data/brands.js) 等純函式（如 `findModel`）的單元測試，建議導入 Vitest + React Testing Library。
- **Lint 門檻**：每次 PR 前必須通過 `yarn lint`（已知規則：`react-hooks`、`react-refresh/only-export-components`）。

---

## 優先開發路徑建議

1 與 2（法律授權確認、多車型 3D 差異化）建議並行進行 → 3（換配件機制）→ 4（模型效能優化）→ 5（卡片縮圖）→ 6（響應式）→ 7 → 8（後端 API / CMS）→ 9 → 10（帳號 / 匯出與詢價）
