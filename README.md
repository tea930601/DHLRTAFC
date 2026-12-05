# 淡海輕軌時刻時鐘（桌面版 + iOS PWA 版）

本專案包含兩個完全離線、零外部依賴的淡海輕軌時刻工具：

1. **iOS / iPad 外出 PWA 版（`index.html`）**
   - 自動適應 **iPhone Pro（單欄）** 與 **iPad（雙欄 14 站路線速切）**。
   - 開啟自動透過 GPS 偵測最近輕軌站（純本機計算，不上傳定位），不在淡水沿線時停在「上次手動選的站」。
   - 即時顯示往綠山線、藍海線與 V01 紅樹林的發車分鐘數，以及預計抵達 **V01／V11／V26** 的時間（含 V09 濱海沙崙轉乘等候判定）。
   - 內建 Service Worker 離線快取，進站沒訊號也能開啟。

2. **Windows / macOS 桌面時鐘版（`danhai-clock.html`）**
   - 專為公司電腦設計的單一離線 HTML 檔（免安裝、無 `.exe`、不連外網）。
   - 鎖定 **V11 崁頂**出發倒數（預設建議提前 10 分鐘出門，剩不到 5 分鐘才自動改鎖定下一台）與 **V09 藍海線銜接判定**（預設 1–10 分鐘為可直轉）。
   - 支援 **📌 浮在最上層**（瀏覽器內建子母畫面）、**🗗 獨立小窗**、精簡模式與匯入官版班表後重新匯出單檔 HTML。

---

## 上傳 GitHub 並啟用 GitHub Pages 步驟

1. 在 GitHub 建立一個新的公開（Public）Repository（例如 `danhai-lrt-clock`）。
2. 點 **Add file → Upload files**，將解壓縮後的**所有檔案**直接拖曳上傳到根目錄並點 **Commit changes**。
3. 進入該 Repository 的 **Settings → Pages**：
   - **Source** 選擇 `Deploy from a branch`
   - **Branch** 選擇 `main`、資料夾選 `/ (root)` → 按 **Save**。
4. 等待約 1–2 分鐘，網址就會生效：
   - **iOS / iPad PWA 首頁**：`https://<你的帳號>.github.io/<repo名稱>/`
   - **桌面版線上開啟／下載**：`https://<你的帳號>.github.io/<repo名稱>/danhai-clock.html`
5. 在 iPhone Pro / iPad 用 **Safari** 開啟首頁網址 → 點底部 **分享 → 加入主畫面** 即可像原生 App 使用。

> **班表資料**：已內建新北捷運官網最新公告之 **115年10月正式平／假日時刻表**（由 V10／V28 實體支線反推校正，無支線錯標）。日後若改點，可直接在兩版介面右上角 `⚙` 貼上新班表更新。
