# 財團法人中華民國電腦技能基金會 (CSF)
## 官方線上學習地圖一頁式導覽網站 (Official Course Hub Portal)

本專案為電腦技能基金會 (CSF) 專屬打造的一頁式線上課程導引門戶，整合來自 **104 學習 (104 nabi)**、**Hahow 好學校** 與 **PressPlay Academy (PPA)** 三大主流平台的精選課程，打破通路藩籬，以「五大未來職場職能體系模組」為核心進行導航。

---

### 📂 目錄架構

```
csf-course-portal/
├── index.html       # 語意化 HTML5 主頁面 (純繁體中文、SEO/GEO 結構化 JSON-LD、無障礙標籤)
├── styles.css       # 核心樣式表 (深藍科技學院風、功能按鈕動態微互動、響應式 RWD)
├── tokens.css       # 全域設計變數 (Design Tokens: 色彩、字階、間距、圓角、陰影)
├── base.css         # 基礎標準規範 (防版面溢出 overflow-x: clip、無障礙 focus-visible)
├── app.js           # 核心原生互動邏輯 (按鈕水波紋動態、手機抽屜選單、手勢滑動輪播、即時搜尋)
└── README.md        # 工程師部署與維護手冊
```

---

### 🛠️ 核心功能亮點與技術規範

1. **五大前瞻職能體系分類（方案 A，純繁體中文無奇怪符號）**：
   - **智慧人機協同**：生成式人工智慧工具應用、提示詞工程、自動化工作流程。
   - **數據洞察決策**：Python 網頁爬蟲、資料清洗分析、機器學習與商業數據決策。
   - **敏捷商務工作流**：Excel 商業建模、Word 企劃長文件標準化、職場簡報說服力。
   - **數位視覺與工程**：平面商業視覺設計、AutoCAD 工業與空間立體圖學、多媒體影音。
   - **數位商務營運**：企業電子商務、社群數位行銷、跨部門雲端協同轉型。
   *(完全排除 iPAS 資安內容，專注於電腦技能基金會主力認證體系)*

2. **功能按鈕全動態微互動 (Dynamic Micro-interactions)**：
   - **點擊波紋擴散 (Click Ripple Effect)**：全站所有功能按鈕（輪播按鈕、分類切換按鈕、課程開課按鈕、導航按鈕、路徑羅盤卡片）皆內建原生動態水波紋回饋。
   - **細緻按壓回饋 (Active Press)**：點擊時具備瞬時按下微位移 (`transform: translateY(1px)`)，操作感扎實。
   - **懸浮狀態轉換 (Hover States)**：聚焦邊框點亮、色彩漸變與流暢過渡。

3. **跨平台與多端響應式保護 (RWD)**：
   - **電腦版**：3 欄高質感卡片陣列、頂部固定導航欄、學習路徑快速羅盤。
   - **手機版**：1 欄緊湊排版，雙重保證無橫向溢出截斷（`overflow-x: clip`），所有文字與卡片均維持極佳閱讀視野。

4. **手機端 Navigation Drawer 側邊抽屜選單**：
   - 漢堡按鈕呼叫，平滑向左滑出，搭配深色背景遮罩。
   - 點擊任一跳轉連結後自動收起，支援點擊遮罩或鍵盤 ESC 鍵關閉（具備完整的 `aria-expanded` 與 `aria-hidden` 無障礙支援）。

5. **Banner 手勢滑動與自動輪播 (Touch-Enabled Carousel)**：
   - 支援手機觸控滑動手勢（`touchstart` / `touchmove` / `touchend` 水平滑動偵測）。
   - 每 5 秒自動平滑輪播，滑鼠懸停或手指觸控時自動暫停，離開後自動恢復。
   - 具備箭頭切換與分頁指示點。

6. **即時雙重過濾引擎**：
   - 一鍵切換分類標籤，並具備即時關鍵字搜尋框（支援即時比對課程標題、描述、重點與對應認證）。
   - 自動動態統計當前篩選結果筆數。

7. **SEO 與 GEO (生成式 AI 搜尋引擎最佳化)**：
   - 內建 `EducationalOrganization`、`WebSite`、`ItemList` 與 `FAQPage` 之 Schema.org JSON-LD。
   - 內建符合自然語言搜尋意圖的常見問答（原生 `<details>`），便於 ChatGPT、Perplexity、SearchGPT、Copilot 快速提取權威答案。

---

### 🧪 工程師品質驗證成果
- **Hallmark Sloplint 規範檢查**：`0 FAIL, 0 REFLEX, 0 WARN` 完全通過。
- **色彩對比度**：所有文字與背景皆符合 WCAG AA 4.5:1 以上高對比標準。
- **純原生零依賴**：100% 原生 HTML5 + CSS3 + Vanilla ES6 JavaScript，方便直接部署於官網主機。
