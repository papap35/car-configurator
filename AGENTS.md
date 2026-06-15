# AGENTS.md — Car Configurator 開發規範

本文件定義 AI 與人類協作開發本專案時的程式撰寫、測試、流程與文件慣例。
SPEC.md 決定「做什麼、按什麼順序」；本文件決定「怎麼做、品質門檻是什麼」。

---

## 1. 寫程式的原則

**分層架構**（依賴方向由上而下，下層不依賴上層）：

```
pages/        路由層：組裝 components，處理路由參數與導航
  ↓
components/   UI 層 + 3D 呈現層（CarModel*.jsx、ConfiguratorPanel、CompareBar）
  ↓
context/      跨頁狀態（CompareContext），透過 hook 暴露給 pages/components
  ↓
data/         純資料與查詢函式（brands.js），不依賴 React
```

- **純函式優先**：`data/brands.js` 的查詢函式（如 `findModel`）必須是無副作用的純函式，方便未來補單元測試。
- **3D 元件解耦**：`CarModel.jsx` / `CarModelGLB.jsx` 不直接讀取路由或全域 context，所有資料透過 props 傳入（顏色、輪框、尺寸、模型 URL 等）。
- **防禦性資料處理**：`findModel` 找不到對應 brand/model 時回傳 `undefined`/`{}`，呼叫端（如 `ConfiguratorPage`）需檢查並 `<Navigate to="/" replace />` 處理。
- **React Context 拆檔慣例**（避免 `react-refresh/only-export-components`）：
  - `xxxContextDef.js`：只放 `createContext` 與常數
  - `xxxContext.jsx`：只 export Provider 元件
  - `useXxx.js`：只 export 對應的 hook
- **避免在 useEffect 裡 setState 造成連鎖渲染**：若某狀態需要在 props 變更時重置，優先用 `key` 讓元件重新 mount（參考 `ConfiguratorPage.jsx` 的 `ConfiguratorView` 模式），而不是用 effect 同步。
- **樣式**：集中在 `src/App.css`，新增 class 延用既有 kebab-case 命名與 CSS 變數（`--text`、`--accent`、`--border` 等）。

---

## 2. 測試的原則

目前專案**沒有任何測試框架**，這是已知技術債（見 SPEC.md「技術債與基礎強化」）。

- 新功能不強制要求 100% 覆蓋率，但**純邏輯函式**（`data/brands.js` 查詢函式、材質名稱判斷如 `isBodyPaintMaterial`、價格計算邏輯）應優先補測試，這類函式最容易意外壞掉又最容易測。
- 若要引入測試框架，建議 **Vitest + React Testing Library**（與 Vite 原生整合，設定成本最低）。
- 命名規則：`*.test.js` / `*.test.jsx`，放在被測檔案同目錄。
- 執行指令：`yarn test`（需在引入框架時於 `package.json` 加入腳本）。
- 3D 渲染本身難以在 jsdom 下測試，以 `yarn dev` 手動驗證畫面為主；但材質判斷、座標計算等純邏輯應拆出獨立函式以便測試。

---

## 3. 開發流程原則

- **Branch 命名**：`<type>/<scope>-<簡述>`，`type` 採 Conventional Commits 類型（`feat`/`fix`/`docs`/`refactor`/`chore`/`test`）。
- **PR 前自我 review checklist**（硬性門檻）：
  - [ ] `yarn lint` 通過
  - [ ] `yarn build` 成功
  - [ ] `yarn dev` 手動驗證過畫面（AI 在本專案無法使用 preview 工具，需請使用者協助或自行確認）
  - [ ] SPEC.md 對應項目狀態已更新（`[ ]` → `[x]` 或 `[~]`）
  - [ ] 若新增/更換 3D 模型素材，授權標示（`ConfiguratorPage` 頁尾 attribution、`*-LICENSE.md`）已同步更新

---

## 4. Commit 原則

- 採用 **Conventional Commits**：`<type>(<scope>): <description>`
- 常用 `type`：`feat`、`fix`、`docs`、`refactor`、`test`、`chore`、`style`
- Commit 前確認：變更內容與訊息一致、未包含臨時除錯程式碼（如 `console.log`）。

---

## 5. SPEC.md 判讀與更新原則

- **狀態標記**：
  - `[ ]` 未開始
  - `[~]` 進行中/部分完成（需在項目下方補充說明完成了哪部分、剩餘什麼）
  - `[x]` 完成
  - `[-]` 取消/不做（需說明原因）
- **優先級判讀**：依 P0 → P4 順序執行；同優先級內依條列順序，除非使用者指定先做某項。
- **新增功能格式**：比照現有項目，包含「背景」+「功能規格」，並標註狀態。
- 每完成一項功能，對應 PR 必須在同一 branch 內更新 SPEC.md 狀態，不留待之後補。

---

## 附錄：技術棧速查表

- **框架**：Vite 8 + React 19、react-router-dom v7
- **3D**：three ^0.184、@react-three/fiber ^9、@react-three/drei ^10
- **套件管理**：yarn
- **指令**：
  - `yarn dev` — 開發伺服器（固定 port 5188，見 `vite.config.js`）
  - `yarn build` — production build
  - `yarn lint` — ESLint（含 `react-hooks`、`react-refresh` 規則）
  - `yarn preview` — 預覽 build 結果
- **測試**：尚未建立（見第 2 章）
- **部署**：尚未設定（目前僅本地 git repo，未推送遠端）
