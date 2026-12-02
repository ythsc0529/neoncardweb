# 官網啟動器 0.1.5 下載更新

本版將槍林彈嶼改成僅在遊戲庫展示、霓虹牌自動全螢幕，並搭配 Windows 遊戲內容 2.8.14 在設定內退出遊戲。啟動器來源提交 3a6d36aad62b200b65163e1b4527d5e4dbf36b01，遊戲來源提交 75c83baa79a690a2a79cd22e908d8e962b684646。

Windows x64 安裝檔 UptoyouStudio-Setup-0.1.5.exe：103026967 bytes，SHA-256 5f1e6e24f97f4be2158a92c61bd94203bb2a5447aa615bbd51284f27d7468923，未簽署 Windows 程式碼憑證。實際 EXE 內 19 個來源與 3 個 runtime、latest.yml 均核對通過。

官網維持手動部署至 neoncardweb（9787b30c-3ecc-4c08-8d7e-e013a8154b38），僅上傳 dist 白名單。安裝檔不提交，metadata 僅供建置驗證不公開。官網應用提交 293d7774e1410d17fb499045391b46d7ba271a28 已推送 main；Netlify production／ready 部署 6b0fdd55665937ffe825aeda，臺北時間 2026-12-02 16:57:12 發布。

正式下載 https://neoncardweb.netlify.app/downloads/UptoyouStudio-Setup-0.1.5.exe 已完整下載 103,026,967 bytes，SHA-256 與本文件相符；Content-Type 為 application/octet-stream、Content-Disposition 為 attachment。18 個公開網頁與素材符合 dist，HTML 只精確排除 Netlify 託管附註與 HUD 腳本。metadata、指南、預覽、建置來源路徑仍為 404。

3 項官網測試、建置與語法／差異檢查通過，4175／Codex 內建瀏覽器已核對桌面及 390px 官網下載區顯示 v0.1.5、98.25 MiB 與正確網址；啟動器依使用者要求不測手機。報告留在忽略的 artifacts/public-verification-launcher-0.1.5.json。

GitHub 正式 Release https://github.com/ythsc0529/StudioLauncher/releases/tag/v0.1.5 已公開，隔離真實更新測試完整驗證 0.1.4→0.1.5 及新版 current 判定；原生安裝被攔截、未覆寫既有安裝。Windows feed 2.8.14 已完成實際下載器完整下載、逐檔驗證並啟用，185 檔、116,103,557 bytes，無損壞檔案。Android 沒有打包或送審。
