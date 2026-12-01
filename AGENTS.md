# 霓虹牌官方網站

- 本倉庫唯一遠端為 https://github.com/ythsc0529/neoncardweb.git。官網不得提交至 neoncard 或 StudioLauncher。
- 工作室英文名稱固定為「Up To you Studio」，工作室官網為 https://uptoyouweb.netlify.app/。不要改用中文音譯作為英文品牌名。
- 本專案是獨立靜態官網，不包含遊戲執行程式、登入回傳頁、Firebase 設定或玩家資料。
- 維持漫畫紙面、粗墨線、紅黃撞色及遊戲既有角色造型。所有裝置完整播放動態。
- Android 為邀請名單制封閉測試。必須先寄信申請、等待開發者加入 Google 帳號，再以相同帳號加入測試及前往 Google Play。不可宣稱按連結就能取得資格。
- 暫不提供網頁版遊玩連結。遊戲隱私政策可連到原政策頁。
- Windows 下載提供已核對的工作室啟動器安裝檔。檔案存在 downloads/，不提交 exe；更新 metadata.json 的大小及 SHA-256，建置時驗證。不可變更 StudioLauncher 自身更新來源。
- 使用者已要求移除檔案資訊／SHA-256 查詢頁。metadata.json 只供本機建置驗證，不部署、不在前端 fetch，也不提供查詢入口；版本、大小與下載檔名在建置及本機預覽時填入 HTML。仍須保留安裝檔雜湊驗證。
- 使用 npm run dev 的 4175 本機預覽及 Codex 內建瀏覽器檢查桌面與 /preview/index.html?mobile 的 390px 畫面。若連接埠被佔用先辨認既有程序。
- 發布只允許 dist/ 白名單輸出，不能把整個 checkout 部署。執行 npm test、npm run build 及 git diff --check；下載檔須實際下載並比對 SHA-256。
