# PERSONAL SPACE｜網站架構 V2.0

## 定位
以六個章節呈現個人經歷、AI LAB、作品、生活、旅行與好奇心。維持既定的灰綠色極簡介面、RPG 章節選單、照片及互動內容。

## 程式架構
- `index.html`：HTML 六章節、畫面內容與檔案引用（不再內嵌大量 CSS/JS）。
- `styles/base.css`：最初版基礎樣式；原本位於其他樣式之前。
- `interactions.css`、`palette.css`、`layout.css`、`finishing.css`：既有全域／相容樣式，**此次未更改**。
- `styles/chapters.css`：旅行、好奇心、閱讀、選物、AI LAB、經歷等功能樣式。
- `styles/navigation.css`：左側六章節 RPG 選單。
- `styles/theme.css`：灰綠色系、視覺層級與實拍圖呈現。
- `scripts/navigation.js`：章節切換、方向鍵、狀態標記、進度。
- `interactions.js`：經歷階段、AI 作品、作品燈箱、生活圖片切換。
- `scripts/chapters.js`：旅行地圖、星圖、書架、選物室、旅行偏好、商品櫃。
- `assets/`：照片及插畫。
- `tests/site-smoke.test.cjs`：不需安裝套件的內容與互動回歸驗收。

## 核心保留條件
1. 六章節及選單順序與原有 UI 一致。
2. 選單按鍵操作、進度條、選中狀態、右側內容同步。
3. AI LAB 4 項、經歷 3 階段、旅行 9 個目的地、書架 6 本與生活互動均保留。
4. 不替換使用者實拍，不混淆實拍與示意，也不公開公司內部實際專案資料。
5. 尊重偏好減少動態效果的訪客設定。
6. 修改時先保留可回復的 Git commit，通過驗收後才發布至 main。

## 驗收
本地指令：`node --test tests/site-smoke.test.cjs`

此次屬「不改視覺效果的等效拆分」。新架構已確認原始 HTML 靜態內容、ID 及 CSS 規則順序保留；實際瀏覽器畫面與手機操作仍須獨立驗收。

## 後續建議（尚未執行）
- 有截圖回歸驗收環境後，再整合歷史 CSS 覆寫規則。
- 若需為不同對象展示作品，可加入可分享的章節深層連結。
- 不急著導入 React / Vue 或 CMS；六章靜態網站目前不需要更重的框架。
