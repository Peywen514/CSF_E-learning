# CSF 線上課程一頁式網站 — 進度紀錄

## 2026-12-01 完成項目

1. **課程卡片「職能延伸方向：」分隔符號格式統一**
   - 移除 [index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html) 三處 `｜` 的 `<span class="card-sep">｜</span>` 漸層樣式，改為與內文一致的一般文字格式：
     - `用 AI 輔助寫程式 ｜ 把日常需求秒變實用工具`（第 531 行）
     - `網路資料自動抓取 ｜ 告別手動複製貼上`（第 680 行）
     - `多樣網頁資料採集 ｜ 圖文與動態資料整合`（第 712 行）

2. **「學習考照三部曲」視覺配色與文字對比優化（[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css)）**
   - `.ecosystem-step` 卡片漸層更新為極光青藍漸層（`#2563EB → #1D6FD8 → #127EBF → #0B6E68`），並同步調整邊框與 Hover 青藍發光陰影。
   - `.step-num` 膠囊改為薄荷白底 `#ECFEFF` 配深青藍字 `#0F3A4A`。
   - `.step-title`（主標）與 `.step-desc`（說明）改為純白 `#FFFFFF` 搭配深色 `text-shadow`；主標字距比照 `.slide-tag` 設為 `letter-spacing: 0.08em; word-spacing: 0.12em;`。
   - [index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html) 樣式表快取版本號已更新至 `styles.css?v=20261201_03`。

3. **「學習考照三部曲」文案定稿與外部連結設定（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html)）**
   - **步驟一**：`多元通路系統化學習` — 串聯 104、Hahow 與 PPA 精選課程，依個人步調系統化打底，快速累積職場核心戰力。
   - **步驟二**：`雲端練功坊題庫演練` — 運用雲端練功坊進行全真模擬題庫練習，即時抓出觀念盲點，有效提高正式考照通過率。（整張卡片連結至 `https://cloud.csf.org.tw/index.aspx?k=%E5%BC%8FAI%E6%87%89`，`target="_blank"`）
   - **步驟三**：`線上一站完成報考證照` — 經由 CSF 測驗服務網自由選擇考場與時段，順利考取 TQC／TQC+ 專業證照。（整張卡片連結至 `https://exam.csf.org.tw/examinee/tqcInfo`，`target="_blank"`）

## 2026-12-02 完成項目（全站設計體檢、RWD 與互動修正）

1. **互動邏輯與程式碼 Bug 修正（[app.js](file:///D:/Users/peggy_chien/csf-course-portal/app.js)、[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css)）**
   - 修復快捷篩選殘留搜尋字問題：重構 `initCatalogFilters()` 與 `initCompassShortcuts()`，點擊輪播「探索課程」或學習路徑卡片時會完整重置分類、搜尋欄與證照篩選狀態。
   - 修復「對接政府認定指引，考取專業證照」快捷篩選：改以 `data-has-cert="true"` / `data-compass-cert="true"` 精準篩選全部 6 門可挑戰官方證照課程（含附「產業」指引的《生成式AI全解析》），並新增「清除篩選條件」與空狀態「顯示全部課程」按鈕。
   - 修正手機版入鏡彈跳動畫選取器，限定為 `.compass-grid .compass-card`，不再誤觸輪播區按鈕。
   - 補齊無障礙與捲動鎖定：切換 Tab 同步更新 `aria-selected`、移除 `.tab-btn` 的 `outline: 0 !important`、學習路徑卡片改為語意化 `<button>`、最新消息側滑面板開啟時鎖定背景捲動。
   - 修正 `.course-card:hover` 未定義變數（`--shadow-overlay` → `--shadow-card-hover`），並清理未使用的舊樣式（`.trust-strip`、`.nav-cta-btn`、`.drawer-footer`、`.course-cover-placeholder`、`.step-click-arrow`、舊彈窗樣式等）。

2. **自適應設計（RWD）與效能優化（[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css)、[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html)）**
   - 移除 `.nowrap-desktop` 與 `.text-nowrap` 強制不斷行規則，消除平板與小筆電（769px～1280px）標題裁切與文字爆版問題。
   - 修正手機版（`<= 768px`）輪播底部 `padding-bottom: 64px`，避免 `.carousel-dots` 與按鈕重疊。
   - 新增平板斷點（`max-width: 960px`），提早切換漢堡選單並讓 `.compass-grid`、`.ecosystem-grid`、`.video-grid` 改為 2 欄排列。
   - 輪播第 2～9 張背景圖 `.slide-ambient-backdrop` 補上 `loading="lazy"`；更新快取版本號至 `styles.css?v=20261202_19` 與 `app.js?v=20261202_19`。

3. **訪客體驗與文案修正（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html)）**
   - 修正方案彈窗錯字：`無限期壓力` → `無期限壓力`，並標註 PressPlay／104 平台。
   - 統一文案為「三大核心職能」（移除不連貫的「第一／第四職能模組」編號，補充跨職能課程說明，靜態計數同步為 `6`），並統一《生成式AI全解析》課程名稱。
   - 所有課程卡片補上開課平台徽章（`Hahow` / `104 / PressPlay`），按鈕依行為區分為「選擇學習方案」與「前往 Hahow 查看」。
   - 移除 `.tab-btn:hover` 的 `letter-spacing` 動畫（消除頁籤左右抖動）與 `.carousel-slide` 的 `cursor: pointer`；學習路徑卡片補上「篩選推薦課程 →」點擊提示；手機版最新消息按鈕改為含文字的「最新消息」膠囊按鈕。
   - 最新消息合購連結由 `/member/cart` 暫時改導至 CSF PressPlay 官方專區。

## 2026-12-03 完成項目

1. **外部連結確認與調整（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html)）**
   - 「職場升級實戰包」最新消息卡片（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L1156-L1160)）：確認無專屬合購頁，需於單科 PressPlay 課程頁旁選購合購方案，因此將連結直接導向《生成式AI全解析》PressPlay 課程頁（`https://www.pressplay.cc/project/5C34C35673D3AAD4CF5C7CD8BD9D17CA/about`），並調整引導文案為「點擊前往 PressPlay 課程頁即可選購合購方案 →」。
   - 官方 YouTube 頻道連結（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L905)）：已確認 `@財團法人電腦技能基金/videos` 可正常開啟與搜尋，維持不變。

2. **課程封面圖檔壓縮轉 WebP（`assets/courses/*.webp`、[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html)）**
   - 將 `assets/courses/` 全部 10 張課程封面圖轉為壓縮 WebP（寬度上限 1200px、quality=82），總容量由 **3,245.4 KB（3.17 MB）降至 513.9 KB（減少 84.2%）**；其中 `hahow-py-crawler-adv` 由 813.7 KB 降至 57.6 KB、`genai-104` 由 669.7 KB 降至 57.4 KB，確認全部 10 張 `.webp` 皆可正常載入（HTTP 200）後已刪除舊的 `.jpg` 備份檔。
   - 已將 [index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html) 內全部 27 處課程圖片路徑（9 張輪播主圖＋背景圖、9 張課程卡片封面）替換為 `.webp`。

3. **桌機／平板／手機版實機畫面體檢與輪播修正（[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css)、[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html)）**
   - 啟動本地預覽伺服器（`http://127.0.0.1:8080/`）並針對桌機（1440px）、平板（820px）與手機版（<=768px）截圖檢查。
   - **修正平板（820px）輪播左右箭頭重疊標籤問題**：調整 `@media (max-width: 820px)` 下 `.carousel-slide` 左右內距為 `68px`，避免 `<` 按鈕蓋到 `AI 智慧商務賦能` 標籤。
   - **修正輪播主圖裁切問題**：將 `.slide-visual-stage` 比例由 `16 / 10` 改為 `16 / 9`、`max-height` 由 `240px` 放寬至 `360px`，並設定 `.slide-visual-img` 為 `object-position: center 20%; transform: scale(1);`，消除桌機版左側文字微裁切與平板版講師頭頂被截切的問題。
   - 更新樣式表快取版本號至 `styles.css?v=20261203_02`。

4. **Banner 輪播按鈕精簡與直連課程頁（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L163-L355)、[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css#L435-L452)）**
   - 移除全部 9 張輪播圖的次要按鈕（「前往 Hahow 查看 ↗」／「選擇學習方案」），每張輪播統一保留單一主按鈕「探索課程」。
   - 7 門 Hahow 課程的「探索課程」直接連結至各門 Hahow 課程頁（開新分頁）；2 門雙平台課程（《生成式AI全解析》、《AIＸ數據分析術》）的「探索課程」點擊後開啟方案選擇彈窗（可選擇 PressPlay 不限期方案或 104 一年期方案）。

5. **學習路徑羅盤「入門推薦」與「效率實戰」精準標籤篩選（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L387-L399)、[app.js](file:///D:/Users/peggy_chien/csf-course-portal/app.js#L225-L360)）**
   - **篩選入門推薦課程**（`data-compass-tag="beginner"`，共 4 門）：《生成式AI全解析》、《AI 程式開發特訓：Python 與 ChatGPT 高效應用》、《Python 入門特訓 - 基礎實作到證照攻略》、《AIＸ數據分析術》，狀態列顯示「顯示 4 門入門推薦課程」。
   - **篩選效率實戰課程**（`data-compass-tag="efficiency"`，共 3 門）：《生成式AI全解析》、《AI 程式開發特訓：Python 與 ChatGPT 高效應用》、《AIＸ數據分析術》，狀態列顯示「顯示 3 門效率實戰課程」。
   - 同步更新腳本快取版本號至 `app.js?v=20261203_02`。

6. **課程卡片按鈕統一與平台徽章移除（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L457-L805)）**
   - 移除全部 9 張課程卡片上的平台標註徽章（`104 / PressPlay`、`Hahow`），讓視覺更聚焦於課程本身與職能領域。
   - 全部 9 張課程卡片底部按鈕文案統一為「查看更多資訊」（7 門單平台課程直連原課程頁；2 門雙平台課程點擊開啟方案選擇彈窗）。

7. **「學習考照三部曲」步驟一右下角裝飾圖示放大（[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css#L1667-L1685)）**
   - 將 `.step-decor-img` 高度由 `44px` 放大至 `62px`，並將 `.step-desc` 下方預留內距調整為 `28px` 避免與文字重疊；快取版本號更新至 `styles.css?v=20261203_03`。

8. **頁尾北／中／南區聯絡電話移除分機號碼（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L1014-L1028)）**
   - 北區推廣中心：`02-2577-8806`、中區推廣中心：`04-2238-6572`、南區推廣中心：`07-311-9568`（移除 `#725`、`#417`、`#713` 分機）。
   - 數位影音專區三支 YouTube 影片起始播放秒數維持原設定不變。

9. **網站名稱移除「官方」二字與副標頭尾對齊排版（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L6-L83)、[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css#L95-L116)）**
   - 將頁首副標、`<title>`、`og:title` 與 Schema.org 結構化資料中的「官方線上學習地圖」全數改為「線上學習地圖」。
   - 放大頁首副標 `.brand-sub` 字體至 `0.875rem`（`font-weight: 500`）並以 Flex `justify-content: space-between` 均勻拉開字距，與上方「電腦技能基金會」精準頭尾對齊；快取版本號更新至 `styles.css?v=20261203_04`。

10. **手機版方案選擇視窗改為底部抽屜（Bottom Sheet）（[index.html](file:///D:/Users/peggy_chien/csf-course-portal/index.html#L1063-L1068)、[styles.css](file:///D:/Users/peggy_chien/csf-course-portal/styles.css#L2800-L2856)、[app.js](file:///D:/Users/peggy_chien/csf-course-portal/app.js#L502-L547)）**
    - 於 `<= 640px` 手機螢幕下，`#planModal` 改為由螢幕下方平滑往上滑出的底部抽屜樣式（保留上方收合拉條 `.plan-sheet-handle` 與右上角 `×` 關閉鈕）。
    - 支援手機下滑手勢收起（下滑超過 90px 自動收合）、點擊拉條、點擊 `×` 鈕或點擊上方遮罩皆可收起；桌機版維持置中彈窗不變。
    - 移除方案選擇視窗中的平台名稱標註（`PressPlay`、`104`），統一簡化為「前往不限期方案 →」與「前往一年期方案 →」。
    - 更新快取版本號至 `styles.css?v=20261203_05` 與 `app.js?v=20261203_03`。

11. **正式部署至 GitHub Pages**
    - 正式上線網址：`https://peywen514.github.io/CSF_E-learning/`（GitHub 專案：`peywen514/CSF_E-learning`）。

## 2026-12-03 後續調整與交接

- 輪播：只讓目前顯示的課程進入鍵盤及輔助工具讀取範圍；新增播放／暫停圖示，並修正重新播放時無法繼續的問題。使用者已確認播放恢復正常。
- 方案與影片視窗、手機導覽和最新消息側欄：加入焦點移入、Tab 循環及關閉後返回原按鈕；完整鍵盤和螢幕報讀測試尚待執行。
- 手機最新消息改成圓形鈴鐺，未讀時顯示「1」，開啟後記錄在瀏覽器。更新活動時須同步修改 `index.html` 的 `data-news-version`，才能再次顯示提示。
- 手機版頁首恢復顯示「線上學習地圖」。
- 手機版課程列表預設顯示生成式AI全解析、AIＸ數據分析術、AI程式開發特訓三門；可透過篩選、搜尋或「查看全部 9 門課程」查看其他課程。電腦版預設仍顯示全部。手機實機驗證尚待確認。
- 「學習考照三部曲」下方加入精簡的「延伸探索」，連結 AI 證照學習地圖及 AI 產業人才認定指引專區；標題均設為 `1.35rem`，說明設為 `1.05rem`。最新畫面和手機版尚待確認。
- 最新本機檔案版本：`styles.css?v=20261203_15`、`app.js?v=20261203_10`。以上變更是否均已推送 GitHub Pages 尚未確認，部署前應比對 GitHub 與本機檔案；`PROGRESS.md` 為工作紀錄。
- 後續：逐一核對課程、證照、影片及指引連結，測試手機、搜尋篩選、視窗鍵盤操作；正式官網網址確定後，與官網工程師確認 Search Console 權限、索引及部署安全設定。

## 接續待辦（可選進階優化）
- **本地測試預覽指令**：`python -m http.server 8080 --directory "D:\Users\peggy_chien\csf-course-portal" --bind 127.0.0.1`
- **可選進階優化**：
  1. 評估是否於 `<head>` 載入 Google Fonts（`Plus Jakarta Sans`、`Inter`、`Noto Sans TC`）及補上 `favicon`、`og:image`。

## 2026-12-07 接續檢查

- 本機資料夾不是 Git 儲存庫；透過 GitHub 連接工具確認 `Peywen514/CSF_E-learning` 預設分支的 `index.html` 使用 `styles.css?v=20261203_11`，本機使用 `20261203_15`，因此 GitHub 上的首頁尚未包含本機最新樣式版本。GitHub 首頁的 JavaScript 版本參數與本機同為 `20261203_10`；三個主要檔案的原始 Git blob 雜湊均不同，仍需逐項比對內容及換行差異，不能僅憑版本號判定 JS 內容相同。
- 本機 `node --check app.js` 通過；靜態檢查 HTML 引用的相對檔案、頁內錨點與重複 ID，未發現缺漏。
- 本次瀏覽器控制服務無法連線，網頁讀取工具亦無法開啟 GitHub Pages，故尚未完成手機實機、畫面、鍵盤操作、外部連結或已發布頁面驗證，也未部署。後續請在可用瀏覽器的環境進行上述驗證，再確認部署方式與目標。

## 2026-12-07 延伸探索排版調整

- 「延伸探索」與「學習考照三部曲」標題統一使用正常字距；延伸探索區最大寬度由 880px 調為 960px，使標題兩側線條延長，線條高度由 1px 調為 2px。
- 兩張延伸探索卡片的間距統一使用與三部曲卡片相同的 `--space-lg`（24px），手機版直向排列也維持相同間距。樣式快取版本更新為 `20261207_01`。
- 已檢查樣式及響應式規則；本次尚未完成瀏覽器畫面驗證或部署。

## 2026-12-07 AI 證照學習地圖圖示

- 將使用者提供的透明圖片存為 `assets/images/ai-learning-map.png`，替換 AI 證照學習地圖卡片原有箭頭；以樣式裁去圖片四周的透明空白，顯示高度 62px，位置比照步驟一卡片的右 16px、下 10px，並保留文字空間。
- 更新樣式快取版本為 `20261207_02`；尚待瀏覽器畫面驗證與部署。

## 2026-12-07 更換學習地圖圖示

- 依使用者提供的新圖片，將 AI 證照學習地圖卡片圖示改為 `assets/images/ai-learning-path.png`，調整透明空白的裁切位置，維持右下角及 62px 顯示高度。樣式快取版本更新為 `20261207_03`；尚待瀏覽器畫面確認與部署。

## 2026-12-07 學習地圖圖示位置與尺寸

- AI 證照學習地圖卡片圖示往左移 8px，顯示高度從 62px 加大至 74px，預留文字及卡片高度空間；樣式版本為 `20261207_04`。尚待畫面驗證與部署。

## 2026-12-07 AI 產業人才認定指引圖示

- 將使用者提供的 `assets/images/ai-talent-guide.png` 放入 AI 產業人才認定指引專區卡片，圖示容器與學習地圖同為高 74px、距右 24px、距下 10px，並依圖片透明空白調整裁切。樣式版本更新為 `20261207_05`；尚待瀏覽器畫面確認與部署。

## 2026-12-07 延伸探索卡片寬度

- 根據使用者提供的畫面，延伸探索區最大寬度由 960px 增至 1080px，兩張卡片各增加最多約 60px，維持 24px 間距與置中；窄於 400px 的螢幕縮小圖示並釋出文字空間。樣式版本為 `20261207_06`；尚待實際畫面及手機驗證與部署。

## 2026-12-07 頁尾聯絡我們

- 於頁尾「認證與考試服務」旁新增「聯絡我們」欄位，連至 `https://www.csf.org.tw/csfnew/Home/Contact`，沿用原有頁尾連結樣式與換行排列。尚待瀏覽器畫面確認與部署。

## 2026-12-07 企業與校園團體授權消息

- 在最新消息最前方新增「企業・校園團體授權」資訊，連至基金會聯絡我們頁面；更新 `data-news-version` 為 `20261207-1`，讓原本已讀的使用者再次看到未讀提示。尚待瀏覽器畫面確認與部署。

- 精簡團體授權消息說明為「企業培訓、校園教學，一起打造專屬優惠方案！歡迎聯絡我們 →」。
- 依使用者意見更新團體授權說明：「為團隊打造專屬學習方案！無論是企業人才培訓或校園教學，皆可依需求提供授權與規劃 →」。

## 2026-12-07 交接與上傳

- 已記錄延伸探索版面、兩張圖示、頁尾聯絡方式及最新消息團體授權文案；本次預備上傳首頁、樣式、兩張使用中的圖片與本紀錄至 GitHub `main`。
- 瀏覽器畫面、手機實機與外部連結仍待進一步驗證；GitHub Pages 實際更新狀態需在上傳後確認。
- GitHub `main` 已推送提交 `74c4d839b74f2e75c5e12161784e110e546a5f7d`；推送後確認遠端分支指向此提交，GitHub Pages 部署當時仍在執行中。
- 後續確認 GitHub Pages 部署作業成功；瀏覽器畫面與手機實機仍待驗證。

## 2026-12-07 手機版文字與插圖排版

- 依手機截圖，調整學習路徑卡片與三部曲卡片在手機版的段落換行，讓文字使用完整可用寬度；步驟一卡片在文字下方保留插圖所需空間，避免文字與插圖重疊。實際行數會隨螢幕寬度及字體設定變動。
- 樣式版本更新為 `20261207_07`；仍需手機實機驗證。本次修改尚未上傳 GitHub。
- 手機版課程卡片標題改為一般換行，避免平衡各行字數時過早換行；樣式版本更新為 `20261207_08`，待手機驗證與上傳。
- 調整手機版 AI 產業人才認定指引卡片，標題使用整張卡片寬度並維持單行，圖示留在右下方；樣式版本更新為 `20261207_09`，待手機畫面確認及上傳。
- 已確認 GitHub 頁面原使用 `20261207_06`，本機手機排版修正為 `20261207_09`，需上傳更新才能在 GitHub Pages 測試。
- 手機版排版修正已推送 GitHub 提交 `db2d6e8`；GitHub Pages 部署作業目前排程中，手機畫面仍需確認。
- 依手機截圖，將 AI 產業人才認定指引卡片的手機版最小高度調整為與學習地圖相同的 94px，並調整標題字級以維持單行；樣式版本為 `20261207_10`。

## 2026-12-07 影音卡片標題

- 僅調整「TQC+GenAI輔助資料擷取與分析Python證照重點解析」影音卡片的電腦版標題，於「證照」後換行，手機和平板版維持原有換行行為。樣式版本為 `20261207_11`，仍需瀏覽器畫面確認。
- 同一張影音卡片的手機版標題也調整為「TQC+GenAI輔助資料擷取與分析Python證照」及「重點解析」兩行；樣式版本更新為 `20261207_12`，其他卡片及版型未調整。
- 影音區第 2、3 張卡片標題字級改回與第 1 張相同，並分別在「證照」和「功能」後分段；窄螢幕或卡片不足以容納前半段時允許自然換行以免溢出。樣式版本 `20261207_13`。
- 兩張延伸探索卡片手機版標題字級統一為 1.35rem；手機版 TQC+GenAI 影音標題改用自然換行，減少固定斷行造成的多餘行數。樣式版本 `20261207_14`，待手機畫面確認。
- 依使用者要求，移除頁尾「本導覽門戶供學習者一站式查閱官方課程，點擊課程將跳轉至各合作平台。」說明。

## 2026-12-08 課程卡片精簡

- 九門課的重點清單改為確認後的精簡「適合對象」，保留證照、人才指引與職能延伸資訊。樣式版本為 `20261208_01`；待本機畫面確認，尚未上傳 GitHub。修正新增文字寫入時的編碼錯誤。

- 放大適合對象文字，滑鼠移入卡片時在標籤上顯示來回移動的放大鏡；觸控與減少動態效果設定保留靜態文字。樣式版本 `20261208_02`，待畫面確認，尚未上傳。
- 修正放大鏡造成的文字重疊：移除疊加文字，改以原標籤放大並變色，保留移動鏡框。樣式版本 `20261208_03`，尚未上傳。
- 觸控裝置捲動至各課程適合對象標籤時觸發放大鏡，離開畫面停止；滑鼠裝置維持移入觸發。樣式版本 `20261208_04`、腳本版本 `20261208_01`，尚未上傳。
- AI 程式開發特訓課程標題在「高效應用」之前換行；空間不足時前半段仍可自然換行。尚未上傳。
- AIＸ數據分析術課程標題在「職場決策力」之前換行；空間不足時前半段仍可自然換行。尚未上傳。
- 手機導覽改為由漢堡按鈕位置圓形展開的全螢幕選單，按鈕變形、選單項目依序進場；保留鍵盤與減少動態支援。樣式版本 `20261208_05`、腳本版本 `20261208_02`，尚未上傳，待畫面確認。
- 依手機畫面將 AIＸ數據分析術標題換行點移至「你的職場決策力」之前；實際行數仍依螢幕寬度而定，尚未上傳。

## 2026-12-08 上傳紀錄

- 依使用者確認，準備將上述課程卡片、放大鏡、標題斷行及手機選單更新上傳至 GitHub `main`；前述「尚未上傳」為各修改當時的狀態。部署狀態與手機實際呈現需於上傳後確認。

- GitHub `main` 已上傳提交 `daf14ce`。後續依使用者要求，將生成式 AI 全解析課程的電腦版標題在「技術核心黃金雙軌課」之前換行，手機版維持自然換行；樣式版本 `20261208_06`，此項尚未上傳。
- 修正放大鏡尚未啟動時手把單獨顯示的問題，手把僅在特效啟動時出現；樣式版本 `20261208_07`，尚未上傳。
- 放大鏡每次只播放一次來回：滑鼠移出再移入可重新播放；觸控裝置每張卡片在本次載入頁面期間僅播放一次。樣式版本 `20261208_08`、腳本版本 `20261208_03`，尚未上傳。
- 使用者已確認上述放大鏡調整，準備上傳 GitHub `main`；部署完成狀態需於推送後確認。
