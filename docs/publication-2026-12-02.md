# 霓虹牌官網首次發布

- 正式網址：<https://neoncardweb.netlify.app/>
- 工作室：Up To you Studio／<https://uptoyouweb.netlify.app/>
- 發布時間：臺北時間 2026-12-02 00:58:11。
- Netlify 專案：`neoncardweb`，site ID `9787b30c-3ecc-4c08-8d7e-e013a8154b38`。
- 正式部署：`6b0efc9a60034a69c08d4aa4`，production／ready。
- 應用來源提交：`96ca9d7d2c4c255ca60a2e84b5efebe25c101deb`。
- 本紀錄及 README 的後續提交只補充文件，未修改已發布應用內容。

## 發布範圍

官網來源只維護及推送至 `ythsc0529/neoncardweb`。部署僅使用經驗證的 `dist/`，包含遊戲主視覺、介紹、角色、公告、四類 20 題 FAQ、Android 封閉測試申請及 Windows 啟動器下載。

Android 仍是名單制測試：寄信申請 → 等待開發者確認加入帳號 → 以同一帳號加入測試 → Google Play 安裝。官網不提供網頁版遊玩入口、APK 或自動核准申請。

遊戲執行站、Android、工作室啟動器來源、Google 登入回傳頁及遊戲 feed 均未因本次官網發布而變更。沒有建立 StudioLauncher GitHub Release，也不宣稱啟動器自身自動更新已可用。

## Windows 下載驗證

- 檔案：`SuibianStudio-Setup-0.1.1.exe`，Windows x64。
- 完整線上下載：102,651,530 bytes。
- SHA-256：`22d53f08b77f9f30b37c432c3ac25ae014ec5c8f8c2808c5e398defb4f65062a`。
- Content-Type：`application/octet-stream`。
- Content-Disposition：`attachment`。
- 安裝檔仍未簽署 Windows 程式碼憑證，且不內含完整遊戲。

安裝檔已重新建置；從實際 EXE 解出 ASAR 與 runtime，核對 15 個啟動器來源、三個 runtime 檔及更新來源，並核對 `latest.yml`。正式網站下載的完整檔案與本機發行檔大小／SHA-256 一致。

依使用者要求，網站不提供檔案資訊／SHA-256 查詢頁。`downloads/metadata.json` 僅供建置時驗證，下載版本與大小由建置填入 HTML，前端不再 fetch 該 JSON；完整性驗證仍保留。

## 網站檢查

- 官網 3 項下載回歸測試、建置與 `git diff --check` 通過。
- 指定 4175 預覽及 Codex 內建瀏覽器已確認桌面、390px 手機，移除資訊入口後仍顯示正確版本與大小。
- 正式首頁 HTTPS 200，安全標頭及下載附件標頭正確。
- 18 個網頁／素材資源核對一致。HTML 比對精確排除 Netlify 自動附加的託管註解與公開 HUD 腳本；其餘 HTML 內容、JS、CSS 與圖片直接比對發布產物。
- `/downloads/metadata.json`、`/AI_GUIDE.md`、`/AGENTS.md`、`/preview/index.html`、`/scripts/build.cjs` 均回傳 404。
- 本機指南、驗證 JSON、預覽伺服器、原始腳本、憑證、玩家資料及 `.git` 未部署。

完整機器驗證報告保留在忽略的 `artifacts/public-verification-2026-12-02.json`。

## 後續維護

本站採獨立手動部署，未接 Git 自動部署；推送來源不代表正式站已更新。Fresh clone 不含 EXE，須先從官網取回正確版本並核對本機 metadata，才能建置。發布前使用明確 site ID，避免部署到原遊戲或啟動器站點。`.netlify/`、`dist/`、EXE 與驗證產物維持忽略。
