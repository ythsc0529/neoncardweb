# 官網啟動器 0.1.6 下載更新

Windows 啟動器 0.1.6 修復霓虹牌背景音樂與好友對戰開房。啟動器應用來源提交 40a6e5d875b7ee7ac093ac2150df50adc0113b0a。

安裝檔 UptoyouStudio-Setup-0.1.6.exe：103027391 bytes，SHA-256 e9646d57ea159c824ecbc3579fa1f9ae6cf1a13ecae7566c1f08481f3d709801，未簽署 Windows 程式碼憑證。實際 EXE 內 20 個來源、3 個 runtime 與 latest.yml 已核對。

官網維持手動部署至 neoncardweb（9787b30c-3ecc-4c08-8d7e-e013a8154b38），只上傳 dist 白名單；安裝檔不提交，metadata 僅供建置驗證、不公開。

3 項官網測試與建置通過。4175／Codex 內建瀏覽器已檢查 1280px 桌面及 390px 官網下載區，顯示 v0.1.6、98.25 MiB 與正確下載網址。啟動器依使用者指示不測手機。

GitHub 正式 Release https://github.com/ythsc0529/StudioLauncher/releases/tag/v0.1.6 已於臺北時間 2026-12-02 22:56:59 公開完整 EXE／blockmap／latest.yml；公開前已核對精確來源提交、三資產大小與 SHA-256。

本次遊戲 feed 保持 2.8.14，沒有 Android 發布。
## 正式部署與驗證

- 官網應用來源提交 47cd49833d3b62855c8e6263f8dab2061e64ef6f 已推送 main；Netlify production／ready 部署 6b10322fbb775f7a698f96c7，臺北時間 2026-12-02 22:59:17 發布。
- 正式下載 https://neoncardweb.netlify.app/downloads/UptoyouStudio-Setup-0.1.6.exe 已完整下載 103027391 bytes，SHA-256 與本文件相符；Content-Type 為 application/octet-stream，Content-Disposition 為 attachment。
- 18 個公開資源與 dist 相符，HTML 僅精確排除 Netlify 託管附註與 HUD 腳本；metadata、指南、預覽與建置來源均為 404。報告位於忽略的 artifacts/public-verification-launcher-0.1.6.json。
- 隔離真實 electron-updater 已完整驗證 0.1.5→0.1.6 下載雜湊、必要更新阻擋與靜默安裝／重開派送；0.1.6 判定 current。原生安裝被攔截、未覆寫使用者安裝或操作真實帳號。後續文件提交不代表官網應用再次部署。