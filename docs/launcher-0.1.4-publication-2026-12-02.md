# 官網啟動器 0.1.4 下載更新

本版官網同步提供 Windows x64 啟動器 UptoyouStudio-Setup-0.1.4.exe，新增槍林彈嶼遊戲介紹與新版下載進度介面。安裝檔為 103,027,102 bytes，SHA-256 07e89bba359eeb280f5cc51ed81ba9f11822734915beb478bddb20e44aa1b007，仍未簽署 Windows 程式碼憑證。

啟動器來源提交 75712eb3594c4f43b1c0e2c0a28a9d52ce9da9f3。官網維持手動部署至 neoncardweb（site ID 9787b30c-3ecc-4c08-8d7e-e013a8154b38），只部署 dist 白名單，安裝檔與內部雜湊驗證 JSON 不提交 Git，metadata 不公開。

3 項官網測試、建置與語法／差異檢查通過，4175／內建瀏覽器已確認下載入口顯示 v0.1.4、98.25 MiB 與正確檔名。啟動器按使用者要求只檢查桌面；本官網仍依自身規範檢查桌面與 390px 下載區。

官網應用來源提交 44fd99624d4c8f6338582d95bf4e4d8879edd2cd 已推送 main；Netlify production／ready 部署 6b0fca75309b0e8b39522fa7，臺北時間 2026-12-02 15:36:41 發布，正式網址 https://neoncardweb.netlify.app/ 。

正式下載 https://neoncardweb.netlify.app/downloads/UptoyouStudio-Setup-0.1.4.exe 已完整下載 103,027,102 bytes，SHA-256 與本文件一致；Content-Type 為 application/octet-stream、Content-Disposition 為 attachment。18 個網頁與素材資源符合 dist，HTML 只排除精確辨識的 Netlify 託管附註與 HUD 腳本；metadata、指南、預覽與建置來源路徑仍為 404。完整驗證報告在忽略的 artifacts/public-verification-launcher-0.1.4.json。

GitHub 正式 Release https://github.com/ythsc0529/StudioLauncher/releases/tag/v0.1.4 也已發布；隔離真實 Electron／electron-updater 已驗證 0.1.3 完整下載並驗證本版，0.1.4 判定 current。原生安裝被測試攔截，未覆寫使用者既有安裝。未改動遊戲 feed、登入、Android 或霓虹牌遊戲來源。
