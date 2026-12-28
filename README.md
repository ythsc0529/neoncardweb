# 霓虹牌官方網站

獨立來源倉庫：<https://github.com/ythsc0529/neoncardweb>。

正式官網：<https://neoncardweb.netlify.app/>。工作室：Up To you Studio／[隨便你工作室](https://uptoyouweb.netlify.app/)。

漫畫風靜態官網，採原生 HTML/CSS/JavaScript，沒有套件安裝步驟、玩家登入、資料庫或遊戲執行程式。遊戲及啟動器仍在各自倉庫維護，本倉庫不變更它們的登入與更新機制。

## 本機開發與驗證

使用 Node.js 22 以上：

```powershell
npm test
npm run dev
```

- 桌面：<http://127.0.0.1:4175/preview/index.html>
- 390px 手機：<http://127.0.0.1:4175/preview/index.html?mobile>
- 先辨認使用 4175 的既有程序，再切換預覽。使用 Codex 內建瀏覽器檢查。

## 下載與發布

`downloads/metadata.json` 記錄版本、檔名、大小、SHA-256 和簽章狀態。將**對應且已驗證**的啟動器放在 `downloads/`，再執行 `npm run build`。安裝檔不提交 Git；建置缺檔或 SHA-256 不符時會失敗，避免發布不存在或錯誤的下載入口。

部署只能使用產生的 `dist/`。它僅含官網資源與指定安裝檔，不包含來源腳本、指南、憑證、玩家資料或其他遊戲內容。`.netlify/` 與發布產物均受忽略。

`metadata.json` 僅供本機建置驗證，不部署到網站，也不提供檔案資訊／SHA-256 查詢頁。版本、檔案大小與下載網址由建置及本機預覽填入 HTML，不依賴前端取得 JSON。

目前維護的是手動部署：一般 Git clone 沒有 exe，需要從官網下載目前安裝檔到 downloads/ 並核對 metadata 才能建置。`netlify.toml` **不代表已接上 Git 自動部署**；如未先安排下載檔的可信來源，不應啟用會因缺檔失敗的 Git CD。

獨立 Netlify 專案為 `neoncardweb`（site ID `9787b30c-3ecc-4c08-8d7e-e013a8154b38`）。確認目前來源、安裝檔、測試與建置後，以明確的 site ID 部署：

```powershell
netlify deploy --prod --dir dist --site 9787b30c-3ecc-4c08-8d7e-e013a8154b38 --no-build
```

Windows 若需系統信任憑證，只對當次命令設定 `NODE_USE_SYSTEM_CA=1`，不關閉 TLS 驗證。首次發布與線上下載驗證見 [發布紀錄](docs/publication-2026-12-02.md)。

Android 使用邀請名單制封閉測試：寄信申請 → 等待開發者確認加入帳號 → 以相同帳號加入測試 → Google Play 安裝。官網不自行收集或儲存申請資料，使用郵件 App 寄送。測試資格由開發者管理。

## 美術來源

官網 SVG 插畫沿用霓虹牌 `js/ui/chronicleArt.js` 的原創人物造型，由本倉庫重新編排官網構圖；不包含遊戲邏輯。工作室 Logo 使用既有原圖。角色趣味台詞是官網文案，並非遊戲原始劇情台詞。

若需要重新輸出插畫，必須明確提供來源：

```powershell
node scripts/import-art.cjs --source C:/path/to/neoncard-main --studio C:/path/to/StudioLauncher
```

一般預覽、建置及部署不需要原遊戲或啟動器 checkout。

2026-12-02 已更新 Windows 啟動器下載至 UptoyouStudio 0.1.2，正式下載檔及完整性核對見 [0.1.2 發布紀錄](docs/launcher-0.1.2-publication-2026-12-02.md)。

2026-12-02 已更新至含開啟時強制更新流程的啟動器 0.1.3；官網與 GitHub 更新來源皆已發布。舊版需先手動安裝本版一次，驗證範圍見 [0.1.3 發布紀錄](docs/launcher-0.1.3-publication-2026-12-02.md)。

2026-12-02 啟動器下載更新至 0.1.4，新增槍林彈嶼與下載進度介面；詳見 [0.1.4 發布紀錄](docs/launcher-0.1.4-publication-2026-12-02.md)。

啟動器下載更新至 0.1.5，霓虹牌從片頭起自動全螢幕，可從遊戲設定退出回啟動器；詳見 [0.1.5 發布紀錄](docs/launcher-0.1.5-publication-2026-12-02.md)。

啟動器下載更新至 0.1.6，修復 Windows 背景音樂及好友房間建立；詳見 [0.1.6 發布紀錄](docs/launcher-0.1.6-publication-2026-12-02.md)。

2026-12-18 官網下載已正式更新至工作室啟動器0.2.0，支援霓虹牌Windows 2.9.0 EXE及啟動前驗證／修復。官方入口、完整下載雜湊、舊資源保留與更新驗證見[0.2.0發布紀錄](docs/launcher-0.2.0-publication-2026-12-18.md)。

2026-12-19 官網下載已更新至啟動器0.2.1，採1920×1080設計基準及依玩家螢幕自動縮放的16:9視窗；正式完整下載與自動更新驗證見[0.2.1發布紀錄](docs/launcher-0.2.1-publication-2026-12-19.md)。

2026-12-19 官網下載已更新至啟動器0.2.2，修正遊戲下載完成後app.asar ENOENT；真正Electron完整正式遊戲下載及修復通過，見[0.2.2發布紀錄](docs/launcher-0.2.2-publication-2026-12-19.md)。

2026-12-28 官網下載已更新至啟動器 0.3.0，詳見[發布紀錄](docs/launcher-0.3.0-publication-2026-12-28.md)。

2026-12-20 官網下載已更新至啟動器0.2.3，新增較粗速度直條與歷史時間／速度提示；完整下載、原資源保留與真正Electron更新驗證見[0.2.3發布紀錄](docs/launcher-0.2.3-publication-2026-12-20.md)。
