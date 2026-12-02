# 工作室啟動器 0.1.2 官網下載更新

- 使用者明確要求將新版安裝檔上傳官網。
- 正式網址：https://neoncardweb.netlify.app/
- 下載網址：https://neoncardweb.netlify.app/downloads/UptoyouStudio-Setup-0.1.2.exe
- 發布時間：臺北時間 2026-12-02 11:36:07。
- Netlify 專案：neoncardweb，site ID 9787b30c-3ecc-4c08-8d7e-e013a8154b38。
- 部署：6b0f921d58c9e6216c5dc928，production／ready。

## 發布來源

官網基礎提交為 32a583c3bddd5896b2f1f278065c85fd90289529，加上本機尚未提交的 app.js、index.html、downloads/metadata.json、scripts/downloads.cjs 與 tests/downloads.test.cjs 版本／檔名更新。本次直接部署經驗證的 dist 白名單，沒有推送 GitHub 或啟用 Git 自動部署。EXE 保持忽略，不提交 Git。

啟動器產物來自獨立 StudioLauncher 的 0.1.2 本機來源，安裝檔、選擇位置時的遊戲資料夾、partition 與更新快取均使用 uptoyou 命名；保留原 appId 及有效登入／下載服務來源。重建產物內 16 個來源檔與三個 runtime 檔已逐一核對，latest.yml SHA-512 一致。

## 驗證結果

- 官網 3 項測試、建置、語法與 git diff --check 通過。
- 4175 本機預覽與 Codex 內建瀏覽器確認桌面／390px 下載卡片顯示 v0.1.2、97.90 MiB 及新檔名。正式官網也已透過內建瀏覽器確認。
- 18 個公開網頁／素材符合 dist 產物。HTML 僅精確排除既有 Netlify hosting comment 與公開 HUD 注入，其他內容仍一致。
- 完整公開下載為 102,651,838 bytes，SHA-256 42fd5379479a8679a82e8ee20afc64db891d000018802944b1e621abb5a508d6。
- Content-Type 為 application/octet-stream，Content-Disposition 為 attachment。
- downloads/metadata.json、AI_GUIDE.md、AGENTS.md、preview/index.html、scripts/build.cjs 均為 404。
- 完整驗證報告在忽略的 artifacts/public-verification-launcher-0.1.2.json。

安裝檔仍未簽署 Windows 程式碼憑證，不內含遊戲。沒有建立 GitHub Release，未改動啟動器自身更新來源、遊戲 feed、原遊戲網站或 Android；不宣稱啟動器自身自動更新已可用。官網不提供 metadata／SHA-256 查詢入口。
